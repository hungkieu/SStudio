"""Khung thân Hà Nhân bản 2 (docs/PHIM-GAU.md, "Chuẩn thẩm mỹ nhân vật"): cao 2,9 đầu, thân rộng 95% đầu, áo tới mắt cá, cằm đè cổ áo.
  E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8 shared/phim/khung/ve-ha-nhan-2.py                 vẽ ha-nhan-2/than.png (đính kèm) và lap.png (xem tỉ lệ cả người)
  E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8 shared/phim/khung/ve-ha-nhan-2.py kiem <ảnh.png>  chấm ảnh ChatGPT vẽ, ghép đầu ra <ảnh>-lap.png
Đầu dùng lại gau/ha-nhan/dau-cheo.png. Tọa độ tính theo cả người đã lắp: x = 0 ở cổ, y = 0 ở đỉnh sọ, cằm ở 462, đế giày ở 1340."""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

DAY = Path(__file__).parent
RA = DAY / "ha-nhan-2"
GAU = DAY / "../gau/ha-nhan"
DAU_R, DAU_C, CAO = 493, 462, 1340  # đầu rộng, cao; cả người: 1340 / 462 = 2,9 đầu
K, OX, OY = 1.5, 512, -590  # ảnh thân 1024x1536: px = OX + x*K, OY + y*K
S = 2
AO, VIEN_AO, TRONG, DAI, GIAY, NET = "#c9d2e2", "#aab6cc", "#e6e6e6", "#b9b9b9", "#8a8a8a", "#6f7684"

NGOAI = [(-78, 462), (-150, 505), (-212, 610), (-234, 715), (-208, 815), (-190, 900), (-203, 1080), (-218, 1262), (-218, 1262), (-110, 1284), (0, 1290), (110, 1284), (212, 1262), (212, 1262), (200, 1080), (190, 900), (210, 810), (234, 710), (212, 605), (150, 505), (78, 462), (78, 462), (0, 440)]
LONG = [(-52, 452), (-52, 452), (-66, 640), (-84, 900), (-112, 1296), (-112, 1296), (-20, 1304), (62, 1296), (62, 1296), (50, 900), (42, 640), (52, 452), (52, 452)]
CO_AO = [[(-66, 446), (-40, 440), (44, 640), (22, 668)], [(66, 446), (40, 440), (-58, 700), (-62, 760), (-40, 740)]]
GIAY_ = [[(-190, 1322), (-160, 1290), (-105, 1272), (-52, 1280), (-48, 1326), (-60, 1336), (-180, 1336)], [(-32, 1326), (0, 1294), (52, 1276), (108, 1284), (112, 1330), (100, 1340), (-22, 1340)]]
XUONG = dict(co=(0, 470), hong_giua=(5, 880), vai_x=(-118, 535), vai_g=(128, 535), khuyu_x=(-200, 712), khuyu_g=(200, 708), tay_x=(-55, 800), tay_g=(70, 800),
             hong_x=(-68, 880), hong_g=(78, 880), goi_x=(-80, 1085), goi_g=(82, 1085), chan_x=(-88, 1272), chan_g=(74, 1280), mui_x=(-160, 1312), mui_g=(0, 1320))
NOI = [("co", "hong_giua", "#d62728"), ("co", "vai_x", "#d62728"), ("co", "vai_g", "#d62728"), ("hong_x", "hong_g", "#d62728")] + [
    (a + b, c + b, m) for b, m in (("_x", "#1a5fe0"), ("_g", "#e07b00")) for a, c in (("vai", "khuyu"), ("khuyu", "tay"), ("hong", "goi"), ("goi", "chan"), ("chan", "mui"))]


def cong(ds, buoc=14):  # đường cong kín; điểm ghi hai lần là góc nhọn
    n, ra = len(ds), []
    for i in range(n):
        a, b, c, d = (ds[(i + t) % n] for t in (-1, 0, 1, 2))
        if b == c:
            ra.append(b)
            continue
        for u in (v / buoc for v in range(buoc)):
            ra.append(tuple(0.5 * (2 * b[z] + (c[z] - a[z]) * u + (2 * a[z] - 5 * b[z] + 4 * c[z] - d[z]) * u * u + (3 * b[z] - a[z] - 3 * c[z] + d[z]) * u**3) for z in (0, 1)))
    return ra


def than(v, k, ox, oy, xuong=True):
    q = lambda ds: [((ox + x * k) * S, (oy + y * k) * S) for x, y in ds]
    w = round(4 * k * S)

    def mang(ds, mau):
        d = q(ds)
        v.polygon(d, fill=mau)
        v.line(d + d[:2], fill=NET, width=w, joint="curve")
    for g in GIAY_:
        mang(cong(g), GIAY)
    mang(cong(NGOAI), AO)
    mang(cong(LONG), TRONG)
    for c in CO_AO:
        mang(c, DAI)
    mang([(-78, 800), (46, 800), (48, 838), (-81, 838)], DAI)  # đai
    for ds in ([(-52, 452), (-66, 640), (-84, 900), (-112, 1290)], [(52, 452), (42, 640), (50, 900), (62, 1290)]):  # nẹp vạt áo khoác
        v.line(q(ds), fill=VIEN_AO, width=round(26 * k * S), joint="curve")
    mang([(-34 + 17 * a, 862 + 17 * b) for a, b in ((1, 0), (0.7, 0.7), (0, 1), (-0.7, 0.7), (-1, 0), (-0.7, -0.7), (0, -1), (0.7, -0.7))], "#bfe3d2")  # ngọc bội
    mang([(-42, 882), (-26, 882), (-22, 940), (-46, 940)], "#d9534f")
    if xuong:
        for a, b, mau in NOI:
            (x0, y0), (x1, y1) = q([XUONG[a], XUONG[b]])
            if "tay" in b:  # khuất sau lưng: nét đứt
                for i in range(0, 10, 2):
                    v.line([x0 + (x1 - x0) * i / 10, y0 + (y1 - y0) * i / 10, x0 + (x1 - x0) * (i + 1) / 10, y0 + (y1 - y0) * (i + 1) / 10], fill=mau, width=round(6 * k * S))
            else:
                v.line([x0, y0, x1, y1], fill=mau, width=round(7 * k * S))
        r = 7 * k * S
        for x, y in q(XUONG.values()):
            v.ellipse([x - r, y - r, x + r, y + r], fill="white", outline="#333", width=round(2 * k * S))


def dan_dau(im, x, y, k):  # đặt cằm của đầu đội mũ vào (x, y)
    d = json.loads((GAU / "neo.json").read_text(encoding="utf8"))["dau"]["cheo"]
    a, c = Image.open(GAU / "dau-cheo.png").convert("RGBA"), k  # Gau.tsx cũng đặt đầu này ở tỉ lệ 1
    a = a.resize((round(a.width * c), round(a.height * c)), Image.LANCZOS)
    im.alpha_composite(a, (round(x - d["neo"][0] * c), round(y - d["neo"][1] * c)))
    return im


def kiem(p):
    im = Image.open(p).convert("RGBA")
    a = np.asarray(im)[..., 3] > 128
    nhan, n = ndimage.label(a)
    to = max(ndimage.sum(a, nhan, range(1, n + 1)), default=0)
    ys, xs = np.nonzero(nhan == 1 + int(np.argmax(ndimage.sum(a, nhan, range(1, n + 1)))))
    cao, rong, tren = ys.max() - ys.min(), xs.max() - xs.min(), ys.min()
    be = lambda t: np.ptp(xs[abs(ys - (tren + cao * t)) < 3])  # bề ngang ở độ cao t
    chuan = dict(ti_le=468 / 900)
    rgb = np.asarray(im)[..., :3].astype(int)[a]
    xg = ((abs(rgb - (26, 95, 224)).sum(1) < 40) | (abs(rgb - (224, 123, 0)).sum(1) < 40)).mean()
    ds = [("bốn góc trong suốt", not np.asarray(im)[[0, 0, -1, -1], [0, -1, 0, -1], 3].any()), (f"một hình liền, {to / a.sum():.0%}", to / a.sum() > 0.995),
          (f"rộng / cao {rong / cao:.2f}, cần {chuan['ti_le']:.2f} ± 0,04", abs(rong / cao - chuan["ti_le"]) < 0.04),
          (f"đỉnh chỉ là cổ áo, rộng {be(0.015) / rong:.0%}", be(0.015) / rong < 0.45), (f"vạt áo gần mắt cá, rộng {be(0.9) / rong:.0%}", be(0.9) / rong > 0.8), (f"không còn xương mẫu, {xg:.1%}", xg < 0.01)]
    for t, ok in ds:
        print("ĐẠT " if ok else "HỎNG", t)
    k = cao / 900  # 900: từ mép cổ áo 440 tới đế giày 1340
    nen = Image.new("RGBA", (round(900 * k), round(1720 * k)), "#5f8f86")
    nen.alpha_composite(im.crop((xs.min(), tren, xs.max() + 1, ys.max() + 1)), (round(450 * k - rong / 2), round(780 * k)))
    q = Path(p).with_name(Path(p).stem + "-lap.png")
    dan_dau(nen, 450 * k, 802 * k, k).convert("RGB").save(q)
    print("ảnh ghép:", q)
    return all(ok for _, ok in ds)


if len(sys.argv) > 2 and sys.argv[1] == "kiem":
    sys.exit(0 if kiem(sys.argv[2]) else 1)
RA.mkdir(exist_ok=True)
im = Image.new("RGB", (1024 * S, 1536 * S), "white")
than(ImageDraw.Draw(im), K, OX, OY)
im.resize((1024, 1536), Image.LANCZOS).save(RA / "than.png", optimize=True)
im = Image.new("RGBA", (1000 * S, 1700 * S), "white")
than(ImageDraw.Draw(im), 1, 480, 320, xuong=False)
im = dan_dau(im.resize((1000, 1700), Image.LANCZOS), 480, 320 + DAU_C, 1)
im.convert("RGB").save(RA / "lap.png", optimize=True)
xs = [x for x, _ in cong(NGOAI)]
print(f"cao {CAO / DAU_C:.2f} đầu; thân rộng {(max(xs) - min(xs)) / DAU_R:.0%} đầu; vạt áo cách đế giày {(CAO - 1290) / DAU_C:.0%} đầu")
