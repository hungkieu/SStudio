"""Lắp nhân vật từ ảnh rời trong thu/ để nghiệm thu. Chạy: python shared/phim/lap-thu.py (cần PIL, numpy).
Ảnh ra: out/nghiem-thu/gd2/. Điểm neo dưới đây là số canh tay, máy dựng dùng lại."""
import json
from functools import lru_cache
from pathlib import Path

import numpy as np
from PIL import Image

GOC = Path(__file__).parent
RA = GOC.parents[1] / "out/nghiem-thu/gd2"
# neo: điểm xoay trên từng ảnh. Đầu xoay quanh cằm, tay xoay quanh vai trái ảnh.
DAU = {"anh": "2-dau.webp", "neo": (620, 1150), "co": 0.497}  # co: đầu cao 462px trên khổ 1024x1536
THAN = {
    "dung": {"anh": "3-dung.png", "co": (521, 622), "dat": 1472},
    "ngoi": {"anh": "4-ngoi-sua.png", "co": (527, 788), "dat": 1374},
    "thieu-tay": {"anh": "5-dung-thieu-tay.png", "co": (521, 618), "vai": (430, 712), "dat": 1467},
}
TAY = {"chi": (0, 418), "xoe": (505, 900), "dam": (1000, 1380)}  # mép trái vùng cắt, x của vai
TAY_Y, TAY_CO, TAY_GOC = 436, 0.85, 20


# màu ảnh 1 người dùng đã chốt; ChatGPT vẽ mỗi ảnh lệch một chút nên kéo về đây
MAU = {"ao": (194, 208, 237), "ca-vat": (141, 47, 43), "da": (246, 235, 231), "quan": (81, 78, 80)}
SEP = {**MAU, "ao": (122, 132, 156), "ca-vat": (196, 150, 58)}  # áo xám xanh, cà vạt vàng: vai thứ hai khi thử


def vung(r, g, b):  # vùng rộng gồm cả mép pha với nét đen, và lõi để đo màu
    return {
        "ao": (b - r > 12, (b - r > 25) & (b > 190)),
        "ca-vat": (r - g > 40, (r - g > 70) & (r > 120)),
        "da": ((r - b > 3) & (r - g <= 40) & (r > 120), (r - b > 4) & (r - b < 45) & (r > 225) & (g > 200)),
        "quan": ((abs(r - b) < 14) & (r > 65) & (r < 115), (abs(r - b) < 14) & (r > 65) & (r < 110)),
    }


def do_mau(a):
    p = a[a[..., 3] > 250][:, :3].astype(float)
    return {k: np.median(p[loi], 0) for k, (_, loi) in vung(*p.T).items() if loi.sum() > 1500}


@lru_cache
def mo(ten, sep=False):
    a = np.asarray(Image.open(GOC / "thu" / ten).convert("RGBA")).copy()
    a[a[..., 3] < 10] = 0  # bụi gần như trong suốt quanh hình
    mau = do_mau(a)
    if "ao" in mau:  # ảnh đầu chỉ có trắng, xám, đen: để nguyên
        c = a[..., :3].astype(float)
        for k, (rong, _) in vung(*np.moveaxis(c, 2, 0)).items():
            if k in mau:
                c[rong] = np.clip(c[rong] * (np.array((SEP if sep else MAU)[k]) / mau[k]), 0, 255)
        a[..., :3] = c.round().astype("uint8")
    return Image.fromarray(a)


def dat(nen, anh, neo, toi, co=1.0, goc=0.0):
    """Đặt anh lên nen: điểm neo trùng điểm toi, phóng co, xoay goc độ (dương = thuận kim đồng hồ)."""
    import math

    r = math.radians(goc)
    c, s = math.cos(r) / co, math.sin(r) / co
    x, y = toi
    m = (c, s, neo[0] - c * x - s * y, -s, c, neo[1] + s * x - c * y)
    # nhân alpha trước khi nội suy, tránh viền sẫm/trắng quanh hình
    lop = anh.convert("RGBa").transform(nen.size, Image.AFFINE, m, Image.BICUBIC).convert("RGBA")
    nen.alpha_composite(lop)


def lap(than="dung", goc_dau=0.0, tay=None, goc_tay=0.0, nen=(0, 0, 0, 0), dau=True):
    t = THAN[than]
    ra = Image.new("RGBA", (1024, 1536), nen)
    if tay:
        x0, vai = TAY[tay]
        a = mo("6-tay.png")
        a = a.crop((x0, 0, min(x0 + 485, a.width), a.height))
        dat(ra, a, (vai - x0, TAY_Y), t["vai"], TAY_CO, TAY_GOC + goc_tay)
    ra.alpha_composite(mo(t["anh"]))
    if dau:
        dat(ra, mo(DAU["anh"]), DAU["neo"], t["co"], DAU["co"], goc_dau)
    return ra


def ghep(ds, ten, cao=760):
    ds = [d.convert("RGB").resize((round(d.width * cao / d.height), cao), Image.LANCZOS) for d in ds]
    b = Image.new("RGB", (sum(d.width for d in ds) + 6 * (len(ds) - 1), cao), "white")
    x = 0
    for d in ds:
        b.paste(d, (x, 0))
        x += d.width + 6
    b.save(RA / ten)


def xuat():
    """Ghi mảnh đã chuẩn màu và điểm neo ra gau/ cho Remotion (Gau.tsx)."""
    ra = GOC / "gau"
    ra.mkdir(exist_ok=True)
    mo(DAU["anh"]).save(ra / "dau.png")
    for k, t in THAN.items():
        mo(t["anh"]).save(ra / f"{k}.png")
    tay = {}
    for k, (x0, vai) in TAY.items():
        a = mo("6-tay.png")
        a.crop((x0, 0, min(x0 + 485, a.width), a.height)).save(ra / f"tay-{k}.png")
        tay[k] = [vai - x0, TAY_Y]
    mo(THAN["dung"]["anh"], True).save(ra / "dung-sep.png")
    a = mo("6-tay.png", True)
    a.crop((TAY["dam"][0], 0, min(TAY["dam"][0] + 485, a.width), a.height)).save(ra / "tay-dam-sep.png")
    neo = {"dau": {"neo": DAU["neo"], "co": DAU["co"]}, "than": {k: {n: v for n, v in t.items() if n != "anh"} for k, t in THAN.items()}, "tay": {"neo": tay, "co": TAY_CO, "goc": TAY_GOC}}
    (ra / "neo.json").write_text(json.dumps(neo, indent=1), encoding="utf-8")


if __name__ == "__main__":
    RA.mkdir(parents=True, exist_ok=True)
    xuat()
    HONG = (255, 0, 140, 255)
    ghep([lap("dung", g, nen=HONG) for g in (-5, 0, 5)], "2.3-dau-dung.png")
    ghep([lap("ngoi", g, nen=HONG) for g in (-5, 0, 5)], "2.3-dau-ngoi.png")
    for k in TAY:
        ghep([lap("thieu-tay", 0, k, g, HONG) for g in (-15, 0, 15)], f"2.4-tay-{k}.png")
    DAM = (28, 42, 58, 255)
    ghep([lap("dung", nen=DAM), lap("ngoi", nen=DAM)] + [lap("thieu-tay", 0, k, 0, DAM) for k in TAY], "2.5-bang-ghep.png")
    # 2.2: đầu đo từ đỉnh sọ tới cằm trên ảnh đầu (y 226..1155), không tính tai và tóc
    cao = (1155 - 226) * DAU["co"]
    for k, t in THAN.items():
        cam = t["co"][1] + (1155 - DAU["neo"][1]) * DAU["co"]
        print(f"2.2 {k}: đầu {cao:.0f}px, {cao / (t['dat'] - cam + cao):.1%} chiều cao")
    for ten in [t["anh"] for t in THAN.values()] + ["6-tay.png"]:
        m = do_mau(np.asarray(mo(ten)))
        lech = max(float(abs(v - np.array(MAU[k])).max()) for k, v in m.items())
        print(f"màu {ten}: lệch ảnh chuẩn nhiều nhất {lech:.0f}/255")
        assert lech <= 4, ten
