"""Mặt mực loang cho Hà Nhân, cắt từ video mẫu (kênh của anh người dùng, được phép dùng: docs/PHIM-GAU.md mục 6).
Nguồn: bảng nền xanh out/thu-mat-gom-dang-mieng/bang-mat-theo-dang-mieng.png và moc-khung.csv (mốc từng khung) ở cùng thư mục, bản giữ lại ở thu/mat-nu/.
  E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8 shared/phim/khung/cat-mat-mau.py   ra mat-ve/mau/m-<tên>-<1|2>.png (1 ngậm, 2 há) và thu/mat-nu/mat-mau.png, rồi chạy mieng.py
Khung há giữ nửa trên của khung ngậm để mắt không nhảy khi nói. Mặt chỉ có một dáng miệng (MOT) thì khung nói là chính ảnh đó, bẻ cong riêng vùng miệng: phim mẫu cũng nhép kiểu này, mắt mày đứng yên."""
from pathlib import Path

import numpy as np
from PIL import Image, ImageOps
from scipy import ndimage, optimize

G = Path(__file__).parent.parent
THU, KHO = G / "thu/mat-nu", G / "mat-ve/mau"
# theo thứ tự nhóm trong bảng
TEN = "mom-thu ngo-ngac nham-nho mat-ac vui-ve khinh-bi lanh-lung say-do tu-dac gian-ngoac meu-mao mo-gian cuoi-gian ngua-mat-cuoi cuoi-tit cau-co tron-mat cuoi-nham-hiem het-gian quat le-luoi nham-mat hoang-hot u-am cuoi-ngoac anh-tuan".split()
# mặt chỉ có một dáng miệng: tâm miệng, bán kính vùng bẻ (px trên ảnh 500), độ bẻ ngang, dọc. Dương = nở (môi khép thì hé ra), âm = bóp (miệng đang há thì khép bớt); số cuối nếu có: xoay miệng mấy độ, dương = mép phải hạ xuống (mẫu cười nhếch: khoảng 10 độ)
MOT = {
    "nham-nho": (305, 395, 200, 78, 0.15, -0.5, 9),
    "mat-ac": (219, 402, 190, 95, 0, -0.7),
    "vui-ve": (225, 389, 170, 110, 0, -0.75),
    "lanh-lung": (243, 434, 130, 62, -0.2, 0.5, 13),
    "cuoi-gian": (243, 395, 230, 100, 0, 0.6),
    "ngua-mat-cuoi": (305, 368, 210, 125, 0, -0.75),
    "cuoi-nham-hiem": (198, 368, 230, 125, 0, -0.6),
    "het-gian": (243, 361, 170, 135, 0, -0.75),
    "u-am": (236, 444, 150, 56, -0.25, 0.5, 9),
    "cuoi-ngoac": (208, 378, 220, 120, 0, -0.7),
    "anh-tuan": (191, 441, 130, 58, -0.25, 0.5, -12),
}
LAT = set()  # mặt nhìn sang phải thì lật cho mũi hướng trái như đầu gấu
ROI = {"tron-mat", "hoang-hot"}  # hai dáng miệng khác hẳn nhau: không ghép nửa trên
LE = 40  # lề quanh nét, giữ phần xám tan dần
GIAY, TO, LON = 500, 430, 4  # khổ vuông; cạnh trung bình của nét mặt; phóng khi xử lý


def o_bang(im):
    a = np.asarray(im).astype(int)
    xanh = (a[..., 1] - np.maximum(a[..., 0], a[..., 2])) > 60
    nhan, _ = ndimage.label(~xanh)
    ds = [(s[0].start, s[1].start, s[0].stop, s[1].stop) for i, s in enumerate(ndimage.find_objects(nhan), 1) if (nhan[s] == i).sum() > 6000]
    hang = sorted({round(d[0] / 239) for d in ds})
    return [d for h in hang for d in sorted((d for d in ds if round(d[0] / 239) == h), key=lambda d: d[1])]


def tach(im, o):
    y0, x0, y1, x1 = o
    a = np.asarray(im.crop((x0, y0, x1, y1))).astype(float)
    trong = ndimage.binary_fill_holes((a[..., 1] - np.maximum(a[..., 0], a[..., 2])) < 14)
    trong = ndimage.binary_erosion(np.pad(trong, 1), iterations=3)[1:-1, 1:-1]
    a[~trong] = 255
    f = lambda x, k=3: np.asarray(Image.fromarray(x.clip(0, 255).astype("uint8")).resize((x.shape[1] * LON, x.shape[0] * LON), k)).astype(float)
    b = ndimage.gaussian_filter(f(a, Image.LANCZOS), (2.2, 2.2, 0))
    trang = np.percentile(b.min(2), 80)
    b = ((b - 26) / (min(trang, 250) - 14 - 26) * 255).clip(0, 255)  # đen ra đen, giấy ra trắng
    dac = 1 - b.min(2) / 255
    # nét dính mép vùng cắt là viền đầu gấu, tai, nền: bỏ nếu nằm sát mép
    T = ndimage.zoom(trong.astype(float), LON, order=1) > 0.5
    sau = ndimage.distance_transform_edt(np.pad(T, 1))[1:-1, 1:-1] / LON
    nhan, n = ndimage.label(dac > 0.25)
    for i, s in enumerate(ndimage.find_objects(nhan), 1):
        k = nhan[s] == i
        if sau[s][k].max() < 11 and sau[s][k].min() < 3:
            vung = ndimage.binary_dilation(nhan == i, iterations=3 * LON)
            dac[vung] = 0
    xam = np.clip((0.75 - dac) / 0.3, 0, 1)  # vệt xám chạm mép thì tan dần, nét đen giữ sắc
    dac *= np.clip(sau / (4 + 14 * xam), 0, 1)
    mau = np.where(dac[..., None] > 0.01, (b - 255 * (1 - dac[..., None])) / np.maximum(dac[..., None], 0.01), 0)
    return np.dstack([mau.clip(0, 255) * dac[..., None], dac * 255])  # màu đã nhân alpha


def khop(a, b):
    """Dời và co b cho nửa trên (mày, mắt) trùng a, trả b mới cùng khổ a và hàng ghép."""
    h, w = a.shape[:2]
    ys = np.nonzero((a[..., 3] > 90).sum(1) > 4)[0]
    y0, cao = ys[0], ys[-1] - ys[0]
    tren = slice(y0, y0 + round(cao * 0.45))
    nho = lambda x: ndimage.gaussian_filter(x[..., 3], 6)[::LON, ::LON]
    A, tot = nho(a), None
    t = slice(tren.start // LON, tren.stop // LON)
    for co in (0.92, 0.96, 1, 1.04, 1.08):
        c = ndimage.zoom(b, (h * co / b.shape[0], h * co / b.shape[0], 1), order=1)
        n = np.zeros_like(a)
        n[: min(h, c.shape[0]), : min(w, c.shape[1])] = c[:h, :w]
        B = nho(n)
        for dy in range(-14, 15):
            for dx in range(-14, 15):
                s = np.abs(np.roll(B, (dy, dx), (0, 1))[t] - A[t]).mean()
                if tot is None or s < tot[0]:
                    tot = s, co, dy * LON, dx * LON, n
    s, co, dy, dx, n = tot
    n = np.roll(n, (dy, dx), (0, 1))
    muc = ndimage.gaussian_filter1d((a[..., 3] + n[..., 3]).sum(1), 6)
    d0, d1 = y0 + round(cao * 0.55), y0 + round(cao * 0.8)
    cat = d0 + int(np.argmin(muc[d0:d1]))
    m = np.clip((np.arange(h) - cat + 12) / 24, 0, 1)[:, None, None]
    return a * (1 - m) + n * m, s, co


def dat(ds):  # các khung của một mặt: cùng cỡ, cùng chỗ
    ys, xs = np.nonzero(max(ds, key=lambda x: (x[..., 3] > 60).sum())[..., 3] > 60)
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    c = min(TO / ((x1 - x0) * (y1 - y0)) ** 0.5, 0.97 * GIAY / max(x1 - x0, y1 - y0))
    for x in ds:
        g = np.where(x[..., 3:] > 0, x[..., :3] * 255 / np.maximum(x[..., 3:], 1), 0)
        g = Image.fromarray(np.dstack([g, x[..., 3]]).clip(0, 255).astype("uint8")).crop((x0 - LE, y0 - LE, x1 + LE, y1 + LE))
        g = g.convert("RGBa").resize((round(g.width * c), round(g.height * c)), Image.LANCZOS).convert("RGBA")
        ra = Image.new("RGBA", (GIAY, GIAY))
        ra.paste(g, ((GIAY - g.width) // 2, (GIAY - g.height) // 2))
        yield ra


def be_mieng(g, x, y, rx, ry, kx, ky, xoay=0):
    """Bẻ cong trong elip quanh miệng, tan dần ra mép; ngoài elip không đổi một điểm ảnh nào."""
    a = np.asarray(g.convert("RGBa")).astype(float)
    Y, X = np.mgrid[: a.shape[0], : a.shape[1]].astype(float)
    w = np.clip(1 - ((X - x) / rx) ** 2 - ((Y - y) / ry) ** 2, 0, 1) ** 2
    t = np.radians(xoay) * w
    dx, dy = (X - x) * np.cos(t) + (Y - y) * np.sin(t), (Y - y) * np.cos(t) - (X - x) * np.sin(t)
    cho = [y + dy * (1 - ky * w), x + dx * (1 - kx * w)]
    b = np.dstack([ndimage.map_coordinates(a[..., i], cho, order=1) for i in range(4)])
    b = np.asarray(Image.fromarray(b.round().astype("uint8"), "RGBa").convert("RGBA"))
    return Image.fromarray(np.where(w[..., None] > 0, b, np.asarray(g)))


def nhech():
    """Mặt cười nhếch từ hai ảnh người dùng gửi (thu/mat-nu/cuoi-nhech-*.png): xoay, dời ảnh 2 cho mắt mũi trùng ảnh 1, rồi chỉ lấy miệng của ảnh 2."""
    a, b = (tach(im, (0, 0, im.height, im.width)) for im in (Image.open(THU / f"cuoi-nhech-{i}.png").convert("RGB") for i in (1, 2)))
    h, w = a.shape[:2]
    # đường chia mũi | miệng trên ảnh 1, px ảnh gốc: vòng dưới lỗ mũi rồi lên trên mép phải của miệng
    cat = np.interp(np.arange(w) / LON, (47, 74, 91, 105), (120, 123.5, 119, 110)) * LON
    duoi = np.clip((np.arange(h)[:, None] - cat) / (1.5 * LON) + 0.5, 0, 1)[..., None]

    def doi(x, p, buoc=1):
        g, dy, dx = np.radians(p[0]), p[1] * LON / buoc, p[2] * LON / buoc
        m = np.array([[np.cos(g), -np.sin(g)], [np.sin(g), np.cos(g)]])
        c = np.array(x.shape[:2]) / 2
        return np.dstack([ndimage.affine_transform(x[..., i], m, c - m @ c - m @ [dy, dx], order=1) for i in range(x.shape[2])])

    nho = lambda x: ndimage.gaussian_filter(x[..., 3:], (4, 4, 0))[::LON, ::LON]
    A, B, tren = nho(a), nho(b), 1 - duoi[::LON, ::LON]
    lech = lambda p: (np.abs(doi(B, p, LON) - A) * tren).mean()
    p = min((optimize.minimize(lech, (g, dy, 0), method="Nelder-Mead", options=dict(initial_simplex=[(g, dy, 0), (g + 2, dy, 0), (g, dy + 4, 0), (g, dy, 4)])) for g in (-4, 0, 4) for dy in (0, 7)), key=lambda k: k.fun)
    print("cuoi-nhech: xoay, dời dọc, ngang", p.x.round(1), f"lệch mắt mũi {p.fun:.2f}, chưa khớp {lech((0, 0, 0)):.2f}")
    return [a, a * (1 - duoi) + doi(b, p.x) * duoi]


if __name__ == "__main__":
    im = Image.open(THU / "bang-mat-mau.png").convert("RGB")
    o = o_bang(im)
    assert len(o) == 2 * len(TEN) - len(MOT) == 41, len(o)
    KHO.mkdir(parents=True, exist_ok=True)
    B = Image.new("RGB", (9 * 210, 6 * 210), "white")
    for i, ten in enumerate([*TEN, "cuoi-nhech"]):
        ds = nhech() if ten == "cuoi-nhech" else [tach(im, o.pop(0)) for _ in range(1 if ten in MOT else 2)]
        if len(ds) == 2 and ten not in ROI and ten in TEN:
            ghep, s, co = khop(*ds)
            print(f"{ten}: lệch {s:.1f}, co {co}")
            ds[1] = ghep
        hai = [g for x in ds for g in dat([x])] if ten in ROI else list(dat(ds))
        if ten in MOT:
            hai.append(be_mieng(hai[0], *MOT[ten]))
        for j in (1, 2):
            g = hai[j - 1]
            g = ImageOps.mirror(g) if ten in LAT else g
            g.save(KHO / f"m-{ten}-{j}.png", optimize=True)
            x = g.resize((200, 200))
            B.paste(x, (i % 9 * 210, i // 9 * 420 + (j - 1) * 210), x)
    B.save(THU / "mat-mau.png")
