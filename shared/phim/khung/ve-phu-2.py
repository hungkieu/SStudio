"""Chấm cảnh nền của phim gấu: E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8 shared/phim/khung/ve-phu-2.py canh <cảnh>
Đọc thu/phu-2/canh-<cảnh>.png, ghép Hà Nhân đứng thử ra canh-<cảnh>-thu.png. Khung và lệnh chấm nhân vật ở ve-vai.py."""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

THU = Path(__file__).parent / "../thu/phu-2"


def do_mau(im):  # (sáng, rực, phần vùng tối) theo CIELAB; đích là khoảng 10–90% của 239 khung videoexample_3
    r = np.asarray(im.convert("RGB").resize((300, 200))) / 255
    r = np.where(r > 0.04045, ((r + 0.055) / 1.055) ** 2.4, r / 12.92)
    x = r @ np.array([[0.4124, 0.2126, 0.0193], [0.3576, 0.7152, 0.1192], [0.1805, 0.0722, 0.9505]]) / [0.9505, 1, 1.089]
    x = np.where(x > 0.008856, np.cbrt(x), 7.787 * x + 16 / 116)
    sang = 116 * x[..., 1] - 16
    return sang.mean(), np.hypot(500 * (x[..., 0] - x[..., 1]), 200 * (x[..., 1] - x[..., 2])).mean(), (sang < 30).mean()


def canh(t):  # nền phải kín, 3:2; ghép người đứng thử để xem có nổi không
    im = Image.open(THU / f"canh-{t}.png").convert("RGBA")
    ok = im.width >= 1500 and abs(im.width / im.height - 1.5) < 0.02 and np.asarray(im)[..., 3].min() > 250
    print("ĐẠT " if ok else "HỎNG", f"{im.width}x{im.height}, cần 3:2 từ 1536x1024, không trong suốt")
    sang, ruc, toi = do_mau(im)
    for ten, x, a, b in (("độ sáng (lightness)", sang, 34, 60), ("độ rực (chroma)", ruc, 10, 28), ("vùng tối (dark area, %)", toi * 100, 15, 60)):
        dat = a <= x <= b
        ok &= dat
        print("ĐẠT " if dat else "HỎNG", f"{ten} {x:.0f}, cần {a}-{b}")
    g = Image.open(THU / "../ha-nhan-2/than-lap.png").convert("RGBA")
    a = np.asarray(g).copy()
    a[..., 3] = np.where(np.abs(a[..., :3].astype(int) - (95, 143, 134)).sum(2) < 30, 0, 255)
    g = Image.fromarray(a)
    g = g.resize((round(g.width * im.height * 0.72 / g.height), round(im.height * 0.72)), Image.LANCZOS)
    im.alpha_composite(g, (round(im.width * 0.2), round(im.height * 0.95 - g.height)))
    im.convert("RGB").save(THU / f"canh-{t}-thu.png")
    print("ảnh ghép:", THU / f"canh-{t}-thu.png")
    return bool(ok)


if __name__ == "__main__":
    sys.exit(0 if canh(sys.argv[2]) else 1)
