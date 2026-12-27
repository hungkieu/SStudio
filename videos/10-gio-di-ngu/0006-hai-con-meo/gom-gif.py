# Xóa nền mèo meme: assets/gif/<ten>.gif → assets/meo/gif/<ten>-0..5.png (6 khung một vòng nhảy, viền trắng kiểu nhãn dán)
#   E:\Git\F5-TTS\.venv\Scripts\python.exe gom-gif.py
# Mỗi GIF một kiểu nền nên một cách tách riêng: hàm nhận ảnh RGB (số thực), trả về (màu, độ đục 0..1).
# Khung chọn bằng mắt cho đúng một vòng. Canh ngang theo thân mèo, giữ nguyên độ cao để còn thấy cú nhảy.
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import binary_closing, binary_fill_holes, binary_opening, distance_transform_edt, gaussian_filter, label

O = 512  # cạnh khung xuất
VIEN = 9  # bề dày viền trắng, che mép răng cưa của GIF


def lon_nhat(m, n):
    lb, _ = label(m)
    c = np.bincount(lb.ravel()); c[0] = 0
    return np.isin(lb, [k for k in np.argsort(c)[-n:] if c[k] > 0.1 * c.max()])  # ngưỡng 10%: bỏ nền (nhãn 0) và đốm bụi


def nen_trang(a):  # nền trắng đặc: chỉ bỏ vùng nối với mép ảnh, giữ lông trắng bên trong
    lb, _ = label(a.min(-1) > 243)
    mep = np.unique(np.concatenate([lb[0], lb[-1], lb[:, 0], lb[:, -1]]))
    return a, ~np.isin(lb, mep[mep > 0]) * 1.0


def phong_xanh(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    d = 1 - np.clip((g - np.maximum(r, b) - 90) / 90, 0, 1)
    h, w = d.shape
    d[: h // 11, : w // 4] = 0; d[-h // 11 :, -w // 4 :] = 0  # chữ ở hai góc nằm trên phông
    a = a.copy(); a[..., 1] = np.minimum(g, (r + b) / 2 + 6)
    return a, d


def lac_lu(a):  # nền trời đổi màu theo chiều dọc: khác màu mép ảnh cùng hàng là mèo. Nét bị nhòe màu nên đưa về đen trắng
    nen = np.median(np.concatenate([a[:, :12], a[:, -12:]], 1), 1)[:, None]
    m = np.pad(np.abs(a - nen).max(-1) > 48, 20)
    m = binary_fill_holes(binary_closing(m, iterations=5))[20:-20, 20:-20]
    v = np.clip((gaussian_filter(a.min(-1), 0.6) - 105) / 70, 0, 1)[..., None]  # kênh thấp nhất: viền nhòe cam, xanh đều tính là nét
    return np.array([28, 28, 30]) * (1 - v) + 255 * v, lon_nhat(binary_opening(m, iterations=3), 1) * 1.0


def cap_doi(a):  # hai mèo sáng trên cát tối: sáng hơn nền cùng hàng. Phía đầu lấy sát nền hơn để giữ chỏm lông nâu
    a = np.asarray(Image.fromarray(a[185:305, 55:205].astype("uint8")).resize((900, 720), Image.BICUBIC)).astype(float)
    L = gaussian_filter(a.mean(-1), 3)
    nen = gaussian_filter(np.percentile(L, 30, axis=1), 12)[:, None]
    m = L > nen + np.interp(np.arange(720), [230, 330], [15, 42])[:, None]
    m = binary_closing(np.pad(lon_nhat(binary_opening(m, iterations=4), 2), 30), iterations=16)[30:-30, 30:-30]
    m = binary_opening(binary_fill_holes(m), iterations=9)
    return np.clip(a * 1.18, 0, 255), lon_nhat(m, 2) * 1.0


CON = {
    "happy": ([8, 9, 21, 22, 23, 24], nen_trang),
    "vuong-mien": ([0, 5, 7, 10, 17, 19], phong_xanh),
    "lac-lu": ([0, 4, 5, 7, 8, 5], lac_lu),
    "cap-doi": ([22, 24, 25, 26, 28, 30], cap_doi),
}
goc = Path(__file__).parent / "assets"
(goc / "meo/gif").mkdir(parents=True, exist_ok=True)
for ten, (khung, tach) in CON.items():
    im = Image.open(goc / f"gif/{ten}.gif")
    anh = []
    for k in khung:
        im.seek(k)
        anh.append(tach(np.asarray(im.convert("RGB")).astype(float)))
    co = [np.argwhere(d > 0.5) for _, d in anh]
    y0, y1 = min(c[:, 0].min() for c in co), max(c[:, 0].max() for c in co)
    giua = [int(np.median(c[:, 1])) for c in co]
    nua = max(max(m - c[:, 1].min(), c[:, 1].max() - m) for c, m in zip(co, giua))
    canh = int(max(y1 - y0, 2 * nua) * 1.12)
    for i, ((a, d), m) in enumerate(zip(anh, giua)):
        x, y = m - canh // 2, (y0 + y1) // 2 - canh // 2
        p = np.dstack([np.pad(a, ((canh,) * 2, (canh,) * 2, (0, 0)), constant_values=255), np.pad(d, canh) * 255])
        p = p[y + canh : y + 2 * canh, x + canh : x + 2 * canh].clip(0, 255).astype("uint8")
        q = np.asarray(Image.fromarray(p[..., 3]).resize((O, O), Image.BICUBIC)) / 255.0
        trong = np.clip((gaussian_filter(q, 2.2) - 0.5) * 3 + 0.35, 0, 1)[..., None]  # làm trơn mép, co nhẹ vào trong
        ngoai = np.clip(VIEN + 0.5 - distance_transform_edt(trong[..., 0] < 0.5), 0, 1)
        mau = np.asarray(Image.fromarray(p[..., :3]).resize((O, O), Image.LANCZOS)) * trong + 255 * (1 - trong)
        ra = np.dstack([mau, np.maximum(trong[..., 0], ngoai) * 255]).round().clip(0, 255).astype("uint8")
        Image.fromarray(ra, "RGBA").save(goc / f"meo/gif/{ten}-{i}.png")
    print(ten, canh)
