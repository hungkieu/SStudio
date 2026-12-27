# Tách tranh thủy mặc thành lớp mực rời (assets/lop/) để từng lớp lướt vào khung.
# Mực trên giấy là phép nhân: lớp = tranh / nền giấy, trắng = không có mực. Trong video đặt mix-blend-mode: multiply lên giay.jpg.
# Chạy: E:\Git\F5-TTS\.venv\Scripts\python.exe tach-lop.py   (cần numpy, scipy, PIL)
import os
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, percentile_filter, zoom

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "assets"))
doc = lambda f: np.asarray(Image.open(f).convert("RGB")).astype(np.float32) / 255
mo = lambda a, s: gaussian_filter(a, (s, s, 0) if a.ndim == 3 else s)
def luu(f, a): Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8)).save("lop/" + f, quality=95)
def doc_len(x, a, b): return np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))

C = doc("chieu.png"); H, W, _ = C.shape
Y, X = np.mgrid[0:H, 0:W].astype(np.float32)

def hop(x0, y0, x1, y1, m):  # mặt nạ hộp mép mềm m px (mép trùng cạnh ảnh thì để cứng)
    a = np.ones((H, W), np.float32)
    if x0 > 0: a *= doc_len(X, x0, x0 + m)
    if x1 < W: a *= doc_len(-X, -x1, -x1 + m)
    if y0 > 0: a *= doc_len(Y, y0, y0 + m)
    if y1 < H: a *= doc_len(-Y, -y1, -y1 + m)
    return a

# 1. Thuyền: nền trong hộp suy từ mép hộp (phương trình Laplace), lấy tỉ số
x0, y0, x1, y1 = 868, 462, 1350, 712
b = mo(C, 5)[y0:y1, x0:x1][::4, ::4].copy(); inn = b[1:-1, 1:-1]
inn[:] = b[[0, -1]].mean((0, 1))
for _ in range(6000): b[1:-1, 1:-1] = (b[:-2, 1:-1] + b[2:, 1:-1] + b[1:-1, :-2] + b[1:-1, 2:]) / 4
nen = C.copy()
to = np.stack([zoom(b[..., k], ((y1 - y0) / b.shape[0], (x1 - x0) / b.shape[1]), order=1) for k in range(3)], -1)
nen[y0:y1, x0:x1] = to
mt = hop(x0, y0, x1, y1, 22)[..., None]
thuyen = 1 + (np.minimum(C / nen, 1) - 1) * mt
sach = C * (1 - mt) + nen * mt

# 2. Lau: nét mảnh, nền là phân vị sáng của vùng quanh
rx, ry = 600, 560
v = sach[ry:, :rx]
n = np.stack([percentile_filter(v[::3, ::3, k], 88, size=31, mode="nearest") for k in range(3)], -1)
n = np.stack([zoom(mo(n, 5)[..., k], (v.shape[0] / n.shape[0], v.shape[1] / n.shape[1]), order=1) for k in range(3)], -1)
nl = sach.copy(); nl[ry:, :rx] = n
ml = hop(0, ry, rx, H, 30)
ml = (ml * doc_len(Y, *(np.interp(X, [0, 300, 335, 435, 475], v) for v in ([560, 575, 715, 735, 840], [590, 605, 745, 765, 870]))))[..., None]  # bỏ vệt nắng trên nước
lau = 1 + (np.minimum(sach / nl, 1) - 1) * ml
lau = 1 - np.maximum(1 - lau - 0.035, 0) * 1.05  # bỏ mực rất nhạt để lớp không lộ viền
sach = sach * (1 - ml) + nl * ml

# 3. Mực núi và nước: đo ở kênh đỏ, vì quầng nắng cam gần như không đổi kênh đỏ
tong = np.percentile(mo(sach, 6).reshape(-1, 3), 93, axis=0)
r = np.clip(mo(sach, 0.7)[..., 0] / tong[0], 0.05, 1)
vung = (X > 1000) & (Y < 400) & (r < 0.9)  # núi phải, xa mặt trời: đo màu mực
mu = [1.0] + [float(np.median(np.log(np.clip(sach[..., k] / tong[k], 0.05, 1))[vung] / np.log(r[vung]))) for k in (1, 2)]
print("màu giấy", np.round(tong * 255), "số mũ mực", np.round(mu, 2))
muc = np.stack([r**m for m in mu], -1)
la = lambda w: 1 + (muc - 1) * w[..., None]
troi = 1 - doc_len(Y, 500, 600)
phai = doc_len(X, 640, 860)
gan = doc_len(X, 1180, 1330) * doc_len(Y - (X - 1280) * -0.12, 205, 285)  # rặng gần góc phải
luu("nui-trai.png", la(troi * (1 - phai)))
luu("nui-phai.png", la(troi * phai * (1 - gan)))
luu("nui-gan.png", la(troi * phai * gan))
# Chỗ lau và thuyền đã gọt không còn gợn nước: vá bằng nước bên phải lật ngang và nước ngay dưới thuyền
va = (1 - doc_len(X, 430, 720)) * doc_len(Y, 520, 600)
vb = hop(820, 545, 1400, 745, 70)
nc = muc * (1 - va[..., None]) + muc[:, ::-1] * va[..., None]
nc = nc * (1 - vb[..., None]) + np.roll(muc, -170, 0) * vb[..., None]
luu("nuoc.png", 1 + (nc - 1) * (1 - troi)[..., None])
luu("thuyen.png", thuyen)
luu("lau.png", lau)

# 4. Mặt trời và vệt nắng: phần sáng còn dư, lưu kèm alpha mép mềm
du = np.clip(mo(sach, 0.7) / muc, 0, 1)
def nang(f, a):
    Image.fromarray((np.dstack([du, a]).clip(0, 1) * 255 + 0.5).astype(np.uint8)).save("lop/" + f)
d = np.hypot(X - 453, (Y - 250) * 1.15)
nang("mat-troi.png", 1 - doc_len(d, 70, 235))
nang("vet-nang.png", hop(330, 530, 590, 790, 70))

# 5. Giấy: vân từ nuoc.png (bỏ hai mép có lau), màu giấy của tranh chiều. nuoc-ten.jpg: nền tên bài cùng tông
N = doc("nuoc.png")
van = np.clip(N / mo(N, 7), 0.93, 1.05)[:, 330:1340]
van = np.concatenate([van, van[:, ::-1]], 1)[:, :W]
luu("giay.jpg", tong * van)
luu("nuoc-ten.jpg", N / np.percentile(mo(N, 6).reshape(-1, 3), 80, axis=0) * tong)
# Ghép lại để soi
g = tong * van
def dat(g, f):
    p = np.asarray(Image.open("lop/" + f)).astype(np.float32) / 255; 
    g[:] = g * (1 - p[..., 3:]) + p[..., :3] * p[..., 3:]
dat(g, "mat-troi.png"); dat(g, "vet-nang.png")
g = g * muc * thuyen * lau
import sys
if len(sys.argv) > 1:
    o = [g, C, thuyen, lau, la(troi * (1 - phai)), la(troi * phai * (1 - gan)), la(troi * phai * gan), sach]
    o = [np.clip(i, 0, 1)[::2, ::2] for i in o]
    Image.fromarray((np.concatenate([np.concatenate(o[i:i+2], 1) for i in range(0, 8, 2)]) * 255).astype(np.uint8)).save(sys.argv[1])
