# Vẽ khung dáng mũ của Hà Nhân trên đầu gấu, để đính kèm khi nhờ ChatGPT vẽ mũ (../PROMPTS-HA-NHAN.md). Chỉ là khung mẫu, không đưa vào phim.
#   E:\Git\F5-TTS\.venv\Scripts\python.exe shared/phim/khung/ve-mu.py
# Điểm tính theo đầu: x 0..1 là mép trái..phải của đầu, y 0..1 là đỉnh sọ..cằm (không tính tai). Đo theo ảnh mẫu người dùng gửi; màu và vân rơm theo videoplayback.mp4.
import math
from pathlib import Path
from PIL import Image, ImageDraw

DAY = Path(__file__).parent
S = 3  # vẽ to gấp 3 rồi thu lại cho mịn
SAM, NHAT, DEN, VAN, VAI = "#b07404", "#cf8e2c", "#141414", "#7d5200", "#2f4560"
DAU = (125, 220, 1118, 1150)  # hộp đầu trên ảnh dau.png: trái, đỉnh sọ, phải, cằm
# Lớp sau lên trước; đầu (kèm tai) đặt trên cùng. Mảnh vành trái, phải khuất dần sau đầu.
MANH = [
    (SAM, [(0.93, -0.06), (1.07, 0.05), (1.20, 0.17), (1.28, 0.32), (1.28, 0.45), (1.21, 0.56), (1.10, 0.61), (0.97, 0.60), (0.80, 0.35)]),
    (SAM, [(0.12, -0.08), (0.08, -0.16), (0.00, -0.15), (-0.10, -0.08), (-0.16, 0.03), (-0.16, 0.15), (-0.09, 0.26), (0.05, 0.33), (0.30, 0.20)]),
    (NHAT, [(0.32, -0.18), (0.42, -0.33), (0.53, -0.41), (0.60, -0.38), (0.66, -0.32), (0.78, -0.29), (0.88, -0.28), (0.925, -0.23), (0.95, -0.02), (0.60, 0.05)]),
    (VAI, [(0.325, -0.19), (0.375, -0.255), (0.52, -0.262), (0.72, -0.225), (0.935, -0.155), (0.95, -0.02), (0.60, 0.03)]),  # dải vải: nét riêng của mình
    (SAM, [(0.085, -0.17), (0.22, -0.20), (0.42, -0.195), (0.62, -0.16), (0.80, -0.10), (0.96, -0.04), (0.95, 0.08), (0.55, 0.12), (0.20, 0.08), (0.125, -0.08)]),
]
# vân rơm: gạch ngắn chạy theo mép vành
ROM = [(-0.11, 0.00, -60), (-0.12, 0.12, 80), (-0.05, 0.22, 40), (-0.04, -0.07, -30), (0.25, -0.13, 0), (0.45, -0.12, 6), (0.68, -0.07, 14), (1.10, 0.15, 40), (1.19, 0.25, 55), (1.22, 0.38, 80), (1.17, 0.49, -45), (1.08, 0.55, -15), (1.12, 0.36, 60)]
LO = [(-0.12, 0.05), (-0.08, 0.17), (1.14, 0.44)]  # lỗ sờn: chấm đen nhỏ

# ba sợi tóc chọc thủng đỉnh mũ: nét riêng của mình
TOC = [[(0.50, -0.36), (0.485, -0.48), (0.505, -0.55), (0.55, -0.59)], [(0.53, -0.36), (0.535, -0.47), (0.565, -0.53), (0.61, -0.55)], [(0.56, -0.36), (0.58, -0.44), (0.61, -0.48), (0.66, -0.49)]]


def cong(ds, buoc=16):  # đường cong kín đi qua các điểm (Catmull-Rom)
    n, ra = len(ds), []
    for k in range(n):
        a, b, c, d = (ds[(k + t) % n] for t in (-1, 0, 1, 2))
        for u in (v / buoc for v in range(buoc)):
            ra.append(tuple(0.5 * (2 * b[z] + (c[z] - a[z]) * u + (2 * a[z] - 5 * b[z] + 4 * c[z] - d[z]) * u * u + (3 * b[z] - a[z] - 3 * c[z] + d[z]) * u**3) for z in (0, 1)))
    return ra


def ve(rong, cao, x, y, k):
    """x, y: chỗ đặt điểm cổ (620, 1150) của dau.png; k: tỉ lệ so với dau.png."""
    im = Image.new("RGB", (rong * S, cao * S), "white")
    v = ImageDraw.Draw(im)
    tx, ty, px, cy = DAU
    q = lambda p: ((x + (tx + p[0] * (px - tx) - 620) * k) * S, (y + (ty + p[1] * (cy - ty) - 1150) * k) * S)
    for ds in TOC:  # vẽ trước chóp mũ để chân tóc khuất trong mũ
        d = [q(p) for p in cong(ds + ds[-2:0:-1])]
        v.line(d, fill=DEN, width=round(16 * k * S), joint="curve")
    for mau, ds in MANH:
        d = [q(p) for p in cong(ds)]
        v.polygon(d, fill=mau)
        v.line(d + d[:2], fill=DEN, width=round(12 * k * S), joint="curve")
    for px_, py_, g in ROM:
        (a, b), r, w = q((px_, py_)), 17 * k * S, math.radians(g)
        v.line([a - r * math.cos(w), b - r * math.sin(w), a + r * math.cos(w), b + r * math.sin(w)], fill=VAN, width=round(6 * k * S))
    for p in LO:
        (a, b), r = q(p), 7 * k * S
        v.ellipse([a - r, b - r, a + r, b + r], fill=DEN)
    d = Image.open(DAY / "../gau/dau.png").convert("RGBA")
    d.paste((0, 0, 0, 0), (460, 0, 800, 230))  # bỏ ba sợi tóc, đã nằm trong mũ
    d = d.resize((round(d.width * k * S), round(d.height * k * S)), Image.LANCZOS)
    im.paste(d, (round((x - 620 * k) * S), round((y - 1150 * k) * S)), d)
    return im.resize((rong, cao), Image.LANCZOS)



def ve_lung(rong, cao, x, y, k):
    """Đầu nhìn từ sau lưng: vành mũ che kín tai, chỉ lộ phần dưới đầu."""
    im = Image.new("RGB", (rong * S, cao * S), "white")
    v = ImageDraw.Draw(im)
    tx, ty, px, cy = DAU
    q = lambda p: ((x + (tx + p[0] * (px - tx) - 620) * k) * S, (y + (ty + p[1] * (cy - ty) - 1150) * k) * S)
    vien = round(12 * k * S)
    manh = [("#ffffff", [(0.10, 0.20), (0.0, 0.62), (0.05, 0.82), (0.25, 0.97), (0.5, 1.0), (0.75, 0.97), (0.95, 0.82), (1.0, 0.62), (0.90, 0.20), (0.5, 0.05)]),
            (SAM, [(-0.22, 0.10), (-0.05, -0.06), (0.5, -0.14), (1.05, -0.06), (1.22, 0.10), (1.05, 0.29), (0.5, 0.39), (-0.05, 0.29)]),
            (NHAT, [(0.20, 0.08), (0.27, -0.25), (0.37, -0.40), (0.50, -0.35), (0.62, -0.38), (0.72, -0.25), (0.80, 0.08), (0.5, 0.15)]),
            (VAI, [(0.20, 0.09), (0.23, -0.04), (0.5, 0.02), (0.77, -0.04), (0.80, 0.09), (0.5, 0.16)])]
    for ds in TOC:
        v.line([q((a - 0.13, b)) for a, b in cong(ds + ds[-2:0:-1])], fill=DEN, width=round(16 * k * S), joint="curve")
    for mau, ds in manh:
        d = [q(p) for p in cong(ds)]
        v.polygon(d, fill=mau)
        v.line(d + d[:2], fill=DEN, width=vien, joint="curve")
    return im.resize((rong, cao), Image.LANCZOS)


if __name__ == "__main__":
    ve(1024, 1024, 500, 850, 0.497).save(DAY / "ha-nhan/xuong-2-dau-mu.png", optimize=True)
    print("đã vẽ xuong-2-dau-mu.png")
