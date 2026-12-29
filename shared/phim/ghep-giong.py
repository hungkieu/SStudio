"""Ghép giọng từng câu của một cụm phim gấu, lấy mốc từng chữ, ra phụ đề. Chạy từ gốc repo, cần ffmpeg và GPU:
  E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8 shared/phim/ghep-giong.py videos/<kênh>/NNNN-<slug>
Vào: assets/loi.txt (mỗi câu một dòng "B01-01|dòng phụ đề|dòng phụ đề", dòng im "im|giây"; câu của một vai thì thêm mã vai sau mã câu: "B02-01 V01|…", câu nghĩ thầm thêm chữ n: "V01n") và out/giong/<mã câu>.wav.
Ra:  assets/vo/Bxx.m4a, assets/vo.json (start tính trong file cụm; thêm dong = từng dòng phụ đề), out/<slug>.srt."""
import hashlib, json, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np

NGHI = 0.35  # giây lặng giữa hai câu
SR = 48000
MAY_NGHE = r"E:\Git\PhoWhisper\PhoWhisper-medium"
V = Path(sys.argv[1])
SLUG = V.name.split("-", 1)[1]
ff = lambda *a, **k: subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, a)], check=True, capture_output=True, **k).stdout


def gop_chu(yeu):
    """Chuỗi chữ yếu liền nhau dài nhất."""
    dai = k = 0
    for y in yeu:
        k = k + 1 if y else 0
        dai = max(dai, k)
    return dai


def do_moc(viec):
    """Dò mốc từng chữ khi đã biết lời: đưa thẳng lời cho PhoWhisper, đọc xem lúc viết mỗi chữ nó nhìn vào đoạn tiếng nào. Không nhận dạng nên không nghe nhầm.
    viec: {mã câu: (tiếng 16 kHz, [chữ])}. Ra {mã câu: ([[đầu, cuối], …], số chữ liền nhau không nghe ra)}; mốc đã gọt khoảng lặng hai đầu mỗi chữ.
    Từ 3 chữ liền nhau không nghe ra là nghi đọc thiếu: đo trên 0003, xóa thử 4 tới 6 chữ ở 93 câu thì bắt được 89, 107 câu đủ thì báo nhầm 5."""
    import torch
    from transformers import WhisperForConditionalGeneration, WhisperProcessor
    from transformers.models.whisper.generation_whisper import _dynamic_time_warping, _median_filter  # hàm nội bộ: nâng transformers thì chạy lại một tập để so

    pr = WhisperProcessor.from_pretrained(MAY_NGHE, local_files_only=True)
    m = WhisperForConditionalGeneration.from_pretrained(MAY_NGHE, local_files_only=True, dtype=torch.float16, attn_implementation="eager").to("cuda").eval()
    c, tk, ra = m.config, pr.tokenizer, {}
    dau_nghe = getattr(m.generation_config, "alignment_heads", None) or [[l, h] for l in range(c.decoder_layers // 2, c.decoder_layers) for h in range(c.decoder_attention_heads)]
    dau = [tk.convert_tokens_to_ids(x) for x in ("<|startoftranscript|>", "<|vi|>", "<|transcribe|>", "<|notimestamps|>")]
    for ma, (y, chu) in viec.items():
        assert len(y) < 30 * 16000, f"{ma} dài hơn 30 giây, PhoWhisper không nhận: tách câu"
        ids = [tk.encode((" " if i else "") + w, add_special_tokens=False) for i, w in enumerate(chu)]
        d = torch.tensor([dau + sum(ids, []) + [tk.eos_token_id]], device="cuda")
        with torch.no_grad():
            o = m(input_features=pr(y, sampling_rate=16000, return_tensors="pt").input_features.to("cuda", torch.float16), decoder_input_ids=d, output_attentions=True)
        tin = o.logits[0].float().log_softmax(-1)[len(dau) - 1:-2].gather(1, d[0, len(dau):-1, None])[:, 0].exp().cpu().numpy()
        w = torch.stack([o.cross_attentions[l][0, h] for l, h in dau_nghe])[:, :, : len(y) // 320 + 1].float()
        w = _median_filter(w[None], 7)[0]
        w = ((w - w.mean(-2, keepdim=True)) / (w.std(-2, keepdim=True) + 1e-6)).mean(0)[len(dau) - 1:-1]
        ti, fi = _dynamic_time_warping(-w.double().cpu().numpy())
        t = fi[np.flatnonzero(np.diff(ti, prepend=-1))]  # khung 0,02 giây bắt đầu mỗi mảnh chữ
        n = len(y) // 320
        to = np.sqrt((y[: n * 320].reshape(n, 320) ** 2).mean(1))
        tieng, moc, yeu, k = to > to.max() * 0.03, [], [], 0
        for z in ids:
            i, j = int(t[k]), max(int(t[k]) + 1, min(n, int(t[min(k + len(z), len(t) - 1)])))
            q = np.flatnonzero(tieng[i:j])
            if len(q):
                i, j = i + int(q[0]), i + int(q[-1]) + 1
            moc.append([round(i * 0.02, 2), round(j * 0.02, 2)])
            yeu.append(j - i < 3 or tin[k:k + len(z)].mean() < 0.05)
            k += len(z)
        ra[ma] = (moc, gop_chu(yeu))
    return ra


def main():
    vo, pcm, viec = [], {}, {}
    nho = V / "out/giong/moc.json"  # câu không đổi tiếng, không đổi lời thì khỏi dò lại
    cu = json.loads(nho.read_text(encoding="utf-8")) if nho.exists() else {}
    khoa = {}
    lo = [d for d in (V / "assets/loi.txt").read_text(encoding="utf-8").splitlines() if d.strip()]
    may = ThreadPoolExecutor(6)
    wav = {ma: may.submit(ff, "-i", V / f"out/giong/{ma}.wav", "-f", "s16le", "-ar", SR, "-ac", 1, "-") for ma in (d.split("|")[0].split()[0] for d in lo) if ma != "im"}
    for d in lo:
        ma, *dong = d.split("|")
        if ma == "im":  # khoảng im cộng vào sau câu trước
            pcm[vo[-1]["block"]] += bytes(round(float(dong[0]) * SR) * 2)
            continue
        ma, _, ai = ma.partition(" ")
        cum, i = ma.split("-")
        tieng = wav[ma].result()
        khoa[ma] = hashlib.md5(tieng + " ".join(dong).encode()).hexdigest()
        if cu.get(ma, {}).get("khoa") != khoa[ma]:
            viec[ma] = (np.frombuffer(ff("-f", "s16le", "-ar", SR, "-ac", 1, "-i", "-", "-f", "f32le", "-ar", 16000, "-", input=tieng), "<f4"), " ".join(dong).split())
        dau = len(pcm.setdefault(cum, b"")) / 2 / SR
        vo.append({"block": cum, "i": int(i), **({"ai": ai} if ai else {}), "text": " ".join(dong), "start": round(dau, 3), "dur": round(len(tieng) / 2 / SR, 3), "dong": dong})
        pcm[cum] += tieng + bytes(round(NGHI * SR) * 2)
    t = {c: len(p) / 2 / SR for c, p in pcm.items()}
    for ma, (moc, thieu) in (do_moc(viec) if viec else {}).items():
        cu[ma] = {"khoa": khoa[ma], "moc": moc, "thieu": thieu}
    cu = {ma: cu[ma] for ma in khoa}
    nho.write_text(json.dumps(cu), encoding="utf-8")
    for v in vo:
        dau, dai, dong = v["start"], v["dur"], v["dong"]
        moc = cu[f"{v['block']}-{v['i']:02}"]["moc"]
        v["words"] = [{"w": w, "s": round(dau + a, 3), "e": round(dau + min(b, dai), 3)} for w, (a, b) in zip(v["text"].split(), moc, strict=True)]
        dl, k = [], 0
        for s in dong:
            m = len(s.split())
            dl.append({"chu": s, "s": v["words"][k]["s"], "e": v["words"][k + m - 1]["e"]})
            k += m
        dl[0]["s"], dl[-1]["e"] = dau, round(dau + dai, 3)
        for a, b in zip(dl, dl[1:]):  # hở dưới 0,4 giây thì giữ dòng trước tới dòng sau cho khỏi chớp
            if b["s"] - a["e"] < 0.4:
                a["e"] = b["s"]
        v["dong"] = dl
    (V / "assets/vo").mkdir(parents=True, exist_ok=True)
    list(may.map(lambda c: ff("-f", "s16le", "-ar", SR, "-ac", 1, "-i", "-", "-c:a", "aac", "-b:a", "160k", V / f"assets/vo/{c}.m4a", input=pcm[c]), pcm))
    (V / "assets/vo.json").write_text(json.dumps(vo, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")
    tc = lambda x: (lambda m: f"{m // 3600000:02}:{m // 60000 % 60:02}:{m // 1000 % 60:02},{m % 1000:03}")(round(x * 1000))
    dau, ra = {}, []
    for c in pcm:
        dau[c] = sum(t[x] for x in pcm if x < c)
    for v in vo:
        ra += [(dau[v["block"]] + x["s"], dau[v["block"]] + x["e"], x["chu"]) for x in v["dong"]]
    assert all(a < b for a, b, _ in ra) and all(x[1] <= y[0] + 1e-6 for x, y in zip(ra, ra[1:])), "phụ đề chồng nhau"
    if not (V / "khoi.ts").exists():  # tập chia block có đoạn giữ cuối block và màn tên phim: .srt do kiem-bo-cuc.mjs ghi theo giờ của video
        (V / f"out/{SLUG}.srt").write_text("\n".join(f"{i}\n{tc(a)} --> {tc(b)}\n{s}\n" for i, (a, b, s) in enumerate(ra, 1)), encoding="utf-8", newline="\n")
    print(f"{len(ra)} dòng phụ đề, tổng {sum(t.values()):.2f} giây; dò mốc {len(viec)} câu, {len(cu) - len(viec)} câu lấy lại")
    if nghi := [f"{ma} ({x['thieu']} chữ)" for ma, x in cu.items() if x["thieu"] >= 3]:
        print("NGHI ĐỌC THIẾU, nghe lại:", ", ".join(nghi))


if __name__ == "__main__":
    assert gop_chu([1, 0, 1, 1, 1, 0]) == 3 and gop_chu([]) == 0
    main()
