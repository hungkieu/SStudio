"""Tạo giọng HoatNgon cho những câu còn thiếu của một tập. Chạy từ gốc repo, cần GPU trống:
  E:/Git/Zerotts/.venv/Scripts/python.exe -X utf8 shared/phim/tao-giong.py videos/<kênh>/NNNN-<slug> [B02-04 …]
Đọc assets/loi.txt, ghi out/giong/<mã câu>.wav. Kể mã câu thì tạo lại đúng những câu đó.
Làm từng lô 24 câu, xong lô nào ghi lô đó. Câu máy nghe lại thấy sai từ 3 chữ thì tạo lại một lượt nhiều bản hơn; vẫn sai thì KHÔNG đưa vào out/giong, để riêng ở out/giong/hong/ cho người nghe quyết."""
import contextlib, io, json, re, shutil, sys
from pathlib import Path

sys.path.insert(0, "E:/tts-studio/giong-hoatngon")
SAI = 3
doc_log = lambda log: {m[1]: int(m[2]) for m in re.finditer(r"^(?:CAN NGHE LAI|dung loi) \| (\S+) \| sai (\d+) chu", log, re.M)}


def main():
    import tao

    goc = tao.to

    def to(a, b):  # câu quá ngắn không lên đủ âm lượng: vẫn nhận, đừng bỏ cả lô
        try:
            goc(a, b)
        except AssertionError:
            print("NHỎ HƠN -14 LUFS:", Path(b).stem, file=sys.stderr)

    tao.to = to
    V, chon = Path(sys.argv[1]), sys.argv[2:]
    G = V / "out/giong"
    loi = {}
    for d in (V / "assets/loi.txt").read_text(encoding="utf-8").splitlines():
        ma, *dong = d.split("|")
        if ma != "im":
            loi[ma.split()[0]] = " ".join(dong)
    assert set(chon) <= set(loi), f"không có câu {set(chon) - set(loi)}"
    can = chon or [k for k in loi if not (G / f"{k}.wav").exists()]
    hong, tam = {}, G / "tam"
    for i in range(0, len(can), 24):
        lo = can[i:i + 24]
        for ban in (8, 16):
            tam.mkdir(parents=True, exist_ok=True)
            vao = tam / "cau.json"
            vao.write_text(json.dumps({k: loi[k] for k in lo}, ensure_ascii=False), encoding="utf-8")
            with contextlib.redirect_stdout(io.StringIO()) as log:
                tao.main(vao, tam, ban)
            sai = doc_log(log.getvalue())
            assert set(sai) == set(lo), "tao.py đổi cách in, sửa doc_log"
            for k in lo:
                noi = G if sai[k] < SAI else G / "hong"
                noi.mkdir(exist_ok=True)
                (tam / f"{k}.wav").replace(noi / f"{k}.wav")
                hong.pop(k, None)
                if sai[k] >= SAI:
                    hong[k] = sai[k]
            lo = [k for k in lo if k in hong]
            if not lo:
                break
        print(f"xong {min(i + 24, len(can))}/{len(can)} câu", flush=True)
    shutil.rmtree(tam, ignore_errors=True)
    if hong:
        sys.exit("CHƯA ĐẠT, nghe ở out/giong/hong/. Câu dài hay bị bỏ khúc cuối: tách làm hai dòng trong loi.txt rồi tạo lại: " + ", ".join(f"{k} sai {n} chữ" for k, n in hong.items()))


if __name__ == "__main__":
    assert doc_log("dung loi | B01-01 | sai 0 chu, giong 0.9 | a\nCAN NGHE LAI | B08-12 | sai 8 chu, giong 0.8 | b") == {"B01-01": 0, "B08-12": 8}
    main()
