# Tách vật rời (assets/vat/*.png, mực trên giấy trống) thành ảnh nền trong: assets/lop/vat-<tên>.png
# Bên trong viền: đặc, giữ màu tranh. Bên ngoài (tóc bay, tua, mây): chỉ giữ mực, độ đậm thành alpha.
# Chạy: E:\Git\F5-TTS\.venv\Scripts\python.exe tach-vat.py [tên ...]   (không ghi tên: làm mọi ảnh mới hơn bản tách)
import glob, os, sys
import numpy as np
from PIL import Image
from scipy.ndimage import binary_closing, binary_erosion, gaussian_filter, label

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "assets"))
TONG = np.array([237, 212, 184], np.float32) / 255  # màu giấy của cảnh chiều

for f in sorted(glob.glob("vat/*.png")):
    ten = os.path.basename(f)[:-4]; ra = f"lop/vat-{ten}.png"
    if ten not in sys.argv[1:] and (len(sys.argv) > 1 or (os.path.exists(ra) and os.path.getmtime(ra) > os.path.getmtime(f))): continue
    C = np.asarray(Image.open(f).convert("RGB")).astype(np.float32) / 255
    H, W, _ = C.shape
    vien = np.concatenate([C[:24].reshape(-1, 3), C[:H // 3, :12].reshape(-1, 3), C[:H // 3, -12:].reshape(-1, 3)])
    giay = np.median(vien, 0)
    r = np.clip(C / giay, 0, 1); toi = 1 - gaussian_filter(r.min(-1), 0.8)
    # Ngoài = vùng giấy trống nối với mép trên, trái, phải. Mép dưới không tính, vì người bị cắt ở đó.
    net = binary_closing(np.pad(toi > 0.10, 6), iterations=3)[6:-6, 6:-6]
    lb, _ = label(~net)
    mep = np.unique(np.concatenate([lb[0], lb[:H * 2 // 3, 0], lb[:H * 2 // 3, -1]])); mep = mep[mep > 0]
    trong = ~np.isin(lb, mep)
    lb2, n = label(trong)  # bỏ đốm lẻ của vân giấy
    trong = np.isin(lb2, 1 + np.flatnonzero(np.bincount(lb2.ravel())[1:] > H * W * 0.0006))
    if ten == "may": trong[:] = False
    if ten == "den": trong &= net  # khoảng hở giữa hai dây treo là giấy trống, không phải đèn
    dac = gaussian_filter(binary_erosion(trong, iterations=3, border_value=1).astype(np.float32), 1.0)  # co 3 px, bỏ viền giấy sáng quanh nét
    muc = np.clip((toi - 0.05) * 1.35, 0, 1)
    a = np.maximum(dac, muc)
    mau = C / giay * TONG
    amu = np.clip(muc, 0.05, 1)[..., None]
    mau_ngoai = np.clip((mau - TONG * (1 - amu)) / amu, 0, 1)  # gỡ màu giấy khỏi nét mảnh
    mau = mau * dac[..., None] + mau_ngoai * (1 - dac[..., None])
    Image.fromarray((np.dstack([np.clip(mau, 0, 1), a]) * 255 + 0.5).astype(np.uint8)).save(ra)
    print(ten, (W, H), f"đặc {trong.mean():.0%}")
