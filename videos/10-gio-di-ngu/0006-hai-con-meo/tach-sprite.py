# Cắt bảng tư thế 3×2 nền xanh (assets/meo/sprite/<ten>.png) thành khung trong suốt: assets/meo/khung/<ten>-0..5.png
#   E:\Git\F5-TTS\.venv\Scripts\python.exe tach-sprite.py
# Ghi khung.json: hộp bao của từng khung (0..1 cạnh khung) để đặt nhân vật theo chân, xem Meo trong Canh.tsx.
# Bảng hát, cận mặt: mọi khung được dời cho trùng khung 0, để thân đứng yên khi miệng đổi. In độ dời để soát.
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import binary_erosion

goc = Path(__file__).parent / "assets/meo"
(goc / "khung").mkdir(exist_ok=True)
CANH = {"den-hat", "tam-the-hat", "den-nam", "den-can", "tam-the-can"}


def xoa_xanh(im):
    a = np.asarray(im.convert("RGB")).astype(float) / 255
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    d = np.clip(1.4 - 1.5 * (g - np.maximum(r, b)), 0, 1)  # lá cây xanh nhạt vẫn đục
    d[d < 0.15] = 0  # nhiễu nén của phông xanh
    mep = ~binary_erosion(d > 0.98, iterations=2)
    a[..., 1] = np.where(mep, np.minimum(g, np.maximum(r, b)), g)  # khử ám xanh, chỉ ở mép
    return np.dstack([a, d])


def do_doi(x, y):  # dời y bao nhiêu để trùng x (tương quan pha trên độ đục)
    f = np.fft.ifft2(np.fft.fft2(x) * np.conj(np.fft.fft2(y))).real
    v = np.array(np.unravel_index(f.argmax(), f.shape)); n = np.array(x.shape)
    return tuple(int(k) for k in np.where(v > n // 2, v - n, v))


def goc_duoi(o):  # gốc đuôi đen: giữa đáy của phần đục
    h, w = np.nonzero(o[..., 3] > 0.5); d = h.max()
    return d, int(w[h > d - 12].mean())


hop = {}


def luu(o, ten):
    h, w = np.nonzero(o[..., 3] > 0.5); n = o.shape[1]
    hop[ten] = [round(float(v) / n, 3) for v in (w.min(), h.min(), w.max(), h.max())]
    Image.fromarray((o * 255).round().astype("uint8"), "RGBA").save(goc / f"khung/{ten}.png")


for f in sorted((goc / "sprite").glob("*.png")):
    a = xoa_xanh(Image.open(f))
    if f.stem == "giu-chan":
        h, w = np.nonzero(a[..., 3] > 0.5); luu(a[h.min() : h.max() + 1, w.min() : w.max() + 1], f.stem); continue
    h, w = a.shape[0] // 2, a.shape[1] // 3
    o = [a[i // 3 * h : (i // 3 + 1) * h, i % 3 * w : (i % 3 + 1) * w] for i in range(6)]
    doi = []
    for i in range(6):
        if f.stem in CANH and i:
            v = do_doi(o[0][..., 3], o[i][..., 3]); doi.append(v)
            if max(map(abs, v)) <= 24: o[i] = np.roll(o[i], v, (0, 1))
        if f.stem == "duoi" and i:
            p, q = goc_duoi(o[0]), goc_duoi(o[i]); o[i] = np.roll(o[i], (p[0] - q[0], p[1] - q[1]), (0, 1)); doi.append((p[0] - q[0], p[1] - q[1]))
        luu(o[i], f"{f.stem}-{i}")
    print(f.stem, doi, "chạm mép:", [i for i in range(6) if max(o[i][0, :, 3].max(), o[i][-1, :, 3].max(), o[i][:, 0, 3].max(), o[i][:, -1, 3].max()) > 0.5])
(Path(__file__).parent / "khung.json").write_text(json.dumps(hop, indent=1), encoding="utf-8")
