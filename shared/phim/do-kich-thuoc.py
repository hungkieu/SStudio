"""Đo sẵn kích thước để tính bố cục trước khi vẽ. Chạy lại khi thêm đồ, dáng, vai, font bảng:
  E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8 shared/phim/do-kich-thuoc.py
Ra kich-thuoc.json, bo-cuc.tsx đọc:
  do:  tên -> [cao/rộng, trái, trên, phải, dưới] phần có hình, theo tỉ lệ ảnh; thêm 1 ở cuối nếu món phải đặt sát mép khung
  luoi: tên đồ -> 16 hàng × 16 cột, ô nào có hình là 1 (mỗi hàng một số): tính che theo dáng thật, xoay chéo vẫn đúng
  gau, vai: dáng hoặc vai -> {nguoi, mat}: [trái, trên, phải, dưới] so với điểm đặt chân, nhân với `cao` là ra px (người quay trái)
  chu: bề rộng từng chữ của font bảng, nhân với cỡ chữ là ra px"""
import json, math, sys
from pathlib import Path
from PIL import Image
from fontTools.ttLib import TTFont

G = Path(__file__).parent
doc = lambda p: json.loads((G / p).read_text(encoding="utf8"))
tron = lambda h: [round(x, 4) for x in h]


def co_hinh(p):
    a = Image.open(p).convert("RGBA").getchannel("A")
    return a.size, a.point(lambda v: 255 if v > 40 else 0).getbbox()


gop = lambda *h: [min(x[0] for x in h), min(x[1] for x in h), max(x[2] for x in h), max(x[3] for x in h)]


def quay(h, tam, goc, lat):
    c, s = math.cos(math.radians(goc)), math.sin(math.radians(goc))
    d = [((-1 if lat else 1) * (x - tam[0]), y - tam[1]) for x in (h[0], h[2]) for y in (h[1], h[3])]
    q = [(tam[0] + x * c - y * s, tam[1] + x * s + y * c) for x, y in d]
    return [min(x for x, _ in q), min(y for _, y in q), max(x for x, _ in q), max(y for _, y in q)]


def main():
    ra = {"do": {}, "luoi": {}, "gau": {}, "vai": {}, "chu": {}}
    for ten, m in doc("do/kho.json").items():
        (w, h), (l, t, r, b) = co_hinh(G / f"do/{ten}.png")
        ra["do"][ten] = tron([h / w, l / w, t / h, r / w, b / h]) + ([1] if "sát khung" in m["tag"] else [])
        o = Image.open(G / f"do/{ten}.png").convert("RGBA").getchannel("A").resize((16, 16), Image.BOX)
        ra["luoi"][ten] = [sum((o.getpixel((c, d)) > 110) << c for c in range(16)) for d in range(16)]
    # Gau.tsx: khung 1024×1536, Dat kéo về giữa và 96% bề cao; ô mặt 250 px đặt ở cổ + [-181, -292]
    neo, xco = doc("gau/ha-nhan-4/neo.json"), doc("gau/neo.json")["than"]["dung"]["co"][0]
    so = lambda h: tron([(h[0] - 512) / 1536, h[1] / 1536 - 0.96, (h[2] - 512) / 1536, h[3] / 1536 - 0.96])
    for ten, t in neo["than"].items():
        co = [xco, t["co"][1] + 1472 - t["dat"]]
        dich = lambda h, n: [h[0] + co[0] - n[0], h[1] + co[1] - n[1], h[2] + co[0] - n[0], h[3] + co[1] - n[1]]
        sau = ten == "quay-lung"
        dau = quay(dich(co_hinh(G / f"gau/ha-nhan-4/{'dau-sau' if sau else 'dau'}.png")[1], neo["dau"]["dau-sau" if sau else "dau"]), co, t.get("goc", 0), "lat" in t)
        than = dich(co_hinh(G / f"gau/ha-nhan-4/{ten}.png")[1], t["co"])
        # mặt chỉ chiếm phần giữa của ô 250 px
        mat = quay([co[0] - 181 + 40, co[1] - 292 + 40, co[0] - 181 + 210, co[1] - 292 + 215], co, t.get("goc", 0), "lat" in t)
        ra["gau"][ten] = {"nguoi": so(gop(dau, than)), **({} if sau else {"mat": so(mat)})}
    for ten, n in doc("gau/vai/neo.json").items():
        lop = [p for p in (G / f"gau/vai/{ten}-{x}.png" for x in ("than", "dau", "sau")) if p.exists()]
        k, giua = n["dat"] - n["dinh"], (n["trai"] + n["phai"]) / 2
        so = lambda h: tron([(h[0] - giua) / k, (h[1] - n["dat"]) / k, (h[2] - giua) / k, (h[3] - n["dat"]) / k])
        x, y, w, h = n["mat"]["ve"]
        ra["vai"][ten] = {"nguoi": so(gop(*(co_hinh(p)[1] for p in lop))), "mat": so([x, y, x + w, y + h])}
    nguon = [G / "font/cherry-bomb-one-vn.woff2", *sorted((G / "../../node_modules/@fontsource/cherry-bomb-one/files").glob("*latin*400*.woff2"))]
    for f in nguon:  # bản có dấu được ưu tiên, như FONT_BANG
        ft = TTFont(f)
        for ma, g in ft.getBestCmap().items():
            ra["chu"].setdefault(chr(ma), round(ft["hmtx"][g][0] / ft["head"].unitsPerEm, 3))
    assert all(v["nguoi"][1] < v["mat"][1] < v["mat"][3] < 0.05 for v in [*ra["gau"].values(), *ra["vai"].values()] if "mat" in v), "ô mặt nằm ngoài người"
    assert ra["chu"].get("Ố") and ra["chu"].get("Ạ"), "thiếu chữ có dấu"
    (G / "kich-thuoc.json").write_text("{\n" + ",\n".join(f' "{k}": {{\n' + ",\n".join(f"  {json.dumps(a, ensure_ascii=False)}: {json.dumps(b)}" for a, b in v.items()) + "\n }" for k, v in ra.items()) + "\n}\n", encoding="utf8", newline="\n")
    print(", ".join(f"{k} {len(v)}" for k, v in ra.items()))


main()
