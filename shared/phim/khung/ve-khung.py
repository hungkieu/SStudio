# Vẽ khung người mẫu 2,9 đầu để đính kèm khi nhờ ChatGPT vẽ nhân vật (prompt: ../PROMPTS.md). Đổi tỉ lệ thì sửa ở đây rồi chạy lại.
#   E:\Git\F5-TTS\.venv\Scripts\python.exe shared/phim/khung/ve-khung.py
# Ra dung, ngoi, dung-thieu-tay, tay, dau (.png) và khung.json: cỡ đầu, điểm cổ, vai, đất của từng khung (px).
# Chấm đỏ = cổ, chấm xanh dương = vai, vòng nét đứt = chỗ đầu sẽ lắp vào.
import json
import math
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw

DAY = Path(__file__).parent
S = 3  # vẽ to gấp 3 rồi thu lại cho mịn
NEN, THAN, VIEN, MO = "#ffffff", "#dcdcdc", "#333333", "#9a9a9a"
DO, XANH, HONG = "#e02020", "#1560e0", "#d040b0"
DAU = (510, 472)  # rộng, cao; không tính tai, tóc, mũ
DAT = 1479  # mặt đất
DINH = 110  # đỉnh sọ khi đứng
N = 6  # nét viền

ve = None


def tron(x, y, rx, ry, mau, vien=N):
    if vien:
        ve.ellipse([(x - rx) * S, (y - ry) * S, (x + rx) * S, (y + ry) * S], fill=VIEN)
    rx, ry = rx - vien, ry - vien
    ve.ellipse([(x - rx) * S, (y - ry) * S, (x + rx) * S, (y + ry) * S], fill=mau)


def chi(diem, rong):  # một chi: đường gấp khúc bo tròn, có viền
    for r, mau in ((rong / 2, VIEN), (rong / 2 - N, THAN)):
        ve.line([(x * S, y * S) for x, y in diem], fill=mau, width=round(r * 2 * S))
        for x, y in diem:
            ve.ellipse([(x - r) * S, (y - r) * S, (x + r) * S, (y + r) * S], fill=mau)


def hop(x0, y0, x1, y1, r):
    ve.rounded_rectangle([x0 * S, y0 * S, x1 * S, y1 * S], r * S, fill=VIEN)
    ve.rounded_rectangle([(x0 + N) * S, (y0 + N) * S, (x1 - N) * S, (y1 - N) * S], (r - N) * S, fill=THAN)


def cham(p, mau):
    tron(*p, 13, 13, mau, 0)


# Đường viền đầu, tỉ lệ 0..1 trong hộp DAU, mặt quay chéo trái: đỉnh hẹp hơi phẳng, má phình ở 2/3 dưới, cằm bè.
VIEN_DAU = [(0.52, 0), (0.30, 0.025), (0.15, 0.14), (0.065, 0.34), (0.005, 0.58), (0.03, 0.77), (0.16, 0.92), (0.36, 0.985), (0.56, 1), (0.78, 0.955), (0.93, 0.82), (1, 0.62), (0.965, 0.36), (0.88, 0.14), (0.74, 0.03)]


def cong(ds, kin=True, buoc=14):  # đường cong trơn đi qua các điểm (Catmull-Rom)
    n, ra = len(ds), []
    lay = (lambda k: ds[k % n]) if kin else (lambda k: ds[min(max(k, 0), n - 1)])
    for k in range(n if kin else n - 1):
        a, b, c, d = (lay(k + t) for t in (-1, 0, 1, 2))
        for u in (v / buoc for v in range(buoc)):
            ra.append(tuple(0.5 * (2 * b[z] + (c[z] - a[z]) * u + (2 * a[z] - 5 * b[z] + 4 * c[z] - d[z]) * u * u + (3 * b[z] - a[z] - 3 * c[z] + d[z]) * u**3) for z in (0, 1)))
    return ra if kin else ra + [ds[-1]]


def dau(cx, cy, dac):
    tam = cong(VIEN_DAU)
    x0, x1, y0, y1 = (f(p[z] for p in tam) for z in (0, 1) for f in (min, max))
    d = lambda x, y: ((cx + (x - 0.5) * DAU[0]) * S, (cy + (y - 0.5) * DAU[1]) * S)
    vien = [d((x - x0) / (x1 - x0), (y - y0) / (y1 - y0)) for x, y in tam]  # co cho khít hộp DAU
    if not dac:  # nét đứt: chỗ trống cho đầu
        for k in range(0, len(vien) - 3, 6):
            ve.line(vien[k : k + 4], fill=HONG, width=5 * S)
        return
    ve.polygon(vien, fill=NEN)
    # bóng phía sau đầu: phần nằm bên phải đường cong, cắt theo viền đầu
    bong = cong([d(0.83, 0), d(0.87, 0.25), d(0.88, 0.55), d(0.80, 0.80), d(0.66, 1.02)], False)
    lop, mat = Image.new("L", ve.im.size, 0), Image.new("L", ve.im.size, 0)
    ImageDraw.Draw(lop).polygon(bong + [d(1.1, 1.1), d(1.1, -0.1)], fill=255)
    ImageDraw.Draw(mat).polygon(vien, fill=255)
    ve._image.paste("#c9c9c9", (0, 0), ImageChops.multiply(lop, mat))
    ve.line(cong([d(0.40, 0.02), d(0.33, 0.45), d(0.42, 0.98)], False), fill=MO, width=3 * S)  # giữa mặt
    ve.line(cong([d(0.03, 0.50), d(0.35, 0.55), d(0.86, 0.48)], False), fill=MO, width=3 * S)  # đường mắt
    ve.line(vien + vien[:2], fill=VIEN, width=N * S, joint="curve")
    for x, y, r in ((0.13, 0.13, -28), (0.90, 0.14, 24)):  # tai úp lên hai góc trán, trước đầu
        tai = Image.new("L", (300 * S, 300 * S), 0)
        ImageDraw.Draw(tai).ellipse([80 * S, 62 * S, 220 * S, 238 * S], fill=255)
        tai = tai.rotate(r, Image.BICUBIC)
        px, py = d(x, y)
        ve._image.paste("#2b2b2b", (round(px - 150 * S), round(py - 150 * S)), tai)


def than(dy, ngoi, tay_trai, co_dau):
    """dy: dời phần thân trên so với dáng đứng. Trả về điểm neo."""
    giua = DINH + DAU[1] / 2 + dy  # tâm đầu
    cam = DINH + DAU[1] + dy
    co, vt, vp = (520, cam - 14), (405, cam + 78), (645, cam + 78)
    if tay_trai:  # tay phía trái ảnh nằm SAU thân
        t = [vt, (300, 1215), (330, 1345)] if ngoi else [vt, (310, 870), (280, 1020)]
        chi(t, 84); tron(*t[-1], 48, 48, THAN)
    chi([(520, cam - 60), (520, cam + 80)], 116)  # cổ thò vào trong đầu khoảng 100px, đầu nghiêng không hở
    if ngoi:
        hop(370, cam - 8, 685, DAT - 35, 95)
        chi([(600, DAT - 80), (770, DAT - 85), (560, DAT - 45)], 90)
        chi([(450, DAT - 80), (280, DAT - 85), (500, DAT - 45)], 90)
    else:
        for x, y in ((455, DAT - 115), (593, DAT - 85)):
            chi([(x, 1010), (x, y)], 118)
        for x, y in ((418, 62), (562, 36)):  # chân xa cao hơn chân gần
            tron(x, DAT - y, 92, 36, THAN)
        hop(370, cam - 8, 685, 1075, 95)
    t = [vp, (755, 1215), (725, 1345)] if ngoi else [vp, (742, 870), (772, 1020)]
    chi(t, 84); tron(*t[-1], 48, 48, THAN)
    ve.line(cong([(x * S, (cam + y) * S) for x, y in ((478, 20), (446, 200), (470, 430))], False), fill=MO, width=3 * S)  # giữa ngực
    dau(512, giua, co_dau)
    cham(co, DO); cham(vt, XANH); cham(vp, XANH)
    return {"dau": [512, giua], "co": co, "vai_trai": vt, "vai_phai": vp, "dat": DAT}


def anh(ten, rong, cao, ham):
    global ve
    im = Image.new("RGB", (rong * S, cao * S), NEN)
    ve = ImageDraw.Draw(im)
    d = ham()
    im.resize((rong, cao), Image.LANCZOS).save(DAY / f"{ten}.png", optimize=True)
    return {"kho": [rong, cao], **d}


def ba_tay():  # ba cánh tay rời, cùng cỡ với tay trên thân, vai ở bên phải
    vai = []
    for k in range(3):
        x = 512 * k
        d = [(x + 440, 470), (x + 245, 590), (x + 130, 490)]  # dài bằng tay trên thân
        chi(d, 84); tron(*d[-1], 48, 48, THAN)
        if k == 0:  # chỉ tay
            chi([(x + 102, 465), (x + 52, 432)], 30)
        if k == 1:  # xòe tay
            for g in (150, 178, 206, 234):
                a = math.radians(g); chi([(x + 130 + 38 * math.cos(a), 490 + 38 * math.sin(a)), (x + 130 + 82 * math.cos(a), 490 + 82 * math.sin(a))], 28)
        cham(d[0], XANH); vai.append(d[0])
    return {"vai": vai}


def chi_dau():
    dau(512, 540, True); cham((520, 762), DO)
    return {"dau": [512, 540], "co": [520, 762]}


ra = {
    "co_dau": DAU,
    "dung": anh("dung", 1024, 1536, lambda: than(0, False, True, True)),
    "dung-khong-dau": anh("dung-khong-dau", 1024, 1536, lambda: than(0, False, True, False)),
    "dung-thieu-tay": anh("dung-thieu-tay", 1024, 1536, lambda: than(0, False, False, False)),
    "ngoi-khong-dau": anh("ngoi-khong-dau", 1024, 1536, lambda: than(377, True, True, False)),
    "tay": anh("tay", 1536, 1024, ba_tay),
    "dau": anh("dau", 1024, 1024, chi_dau),
}
d = ra["dung"]
ti_le = DAU[1] / (d["dat"] - (d["dau"][1] - DAU[1] / 2))
assert abs(1 / ti_le - 2.9) < 0.02, ti_le
(DAY / "khung.json").write_text(json.dumps(ra, indent=1) + "\n", encoding="utf8", newline="\n")
print(f"đầu {ti_le:.1%} chiều cao, cao {1 / ti_le:.2f} đầu")
