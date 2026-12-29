"""Kiểm ảnh nền N1..N5, đồ vật D1..D6 và mảnh rời 6 nhân vật phụ của Vô Lượng Tông ngay sau khi tạo: khổ, trong suốt hay kín, số hình rời.
Chạy: E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8 shared/phim/kiem-do-nen.py [N1 D3 ...]   (bỏ trống = đủ 23 ảnh)
Không kiểm được: chữ lạ, đúng nét, đúng đồ vật. Mấy thứ đó phải nhìn."""
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ANH = Path(__file__).parent / "thu/vo-luong-tong"
SO = {"N1": 0, "N2": 0, "N3": 0, "N4": 0, "N5": 0, "D1": 3, "D2": 2, "D3": 4, "D4": 2, "D5": 2, "D6": 3,
      "dau-chung": 3, "dai-su-huynh-1": 3, "dai-su-huynh-2": 2, "nhi-su-ty-1": 3, "tieu-su-muoi-1": 4, "tieu-su-muoi-2": 2, "nguyen-anh-1": 3, "nguyen-anh-2": 2, "phan-dien-1": 3, "phan-dien-2": 2, "thien-kieu-1": 2, "thien-kieu-2": 2}  # 0 = nền


def kiem(im, so):
    if im.width < 1500 or abs(im.width / im.height - 1.5) > 0.02:
        return [f"khổ {im.width}x{im.height}, cần tỉ lệ 3:2, từ 1536x1024"]
    a = np.asarray(im.convert("RGBA").resize((1536, 1024)))[..., 3]
    if not so:
        return [] if a.min() > 250 else ["nền có chỗ trong suốt"]
    if (a < 10).mean() < 0.15:
        return ["nền không trong suốt thật"]
    m = a > 128
    loi = ["có hình chạm mép ảnh"] if m[0].any() or m[-1].any() or m[:, 0].any() or m[:, -1].any() else []
    n = int((np.bincount(ndimage.label(m)[0].ravel())[1:] > 4000).sum())
    return loi + ([f"có {n} hình rời, cần {so} (dính nhau, thiếu hoặc thừa)"] if n != so else [])


def tu_kiem():
    kin = Image.new("RGB", (1536, 1024), "white")
    rong = Image.new("RGBA", (1536, 1024))
    for x in (100, 600, 1100):
        rong.paste("red", (x, 200, x + 300, 800))
    assert not kiem(kin, 0) and kiem(rong, 0)
    assert not kiem(rong, 3) and kiem(rong, 2) and kiem(kin, 3)
    rong.paste("red", (0, 0, 50, 200))
    assert kiem(rong, 4) and kiem(kin.resize((1024, 1024)), 0)


if __name__ == "__main__":
    tu_kiem()
    hong = 0
    for ten in sys.argv[1:] or SO:
        f = ANH / f"{ten}.png"
        loi = kiem(Image.open(f), SO[ten]) if f.exists() else [f"chưa có {f.name}"]
        hong += bool(loi)
        print(f"{ten}: " + ("ĐẠT phần đo" if not loi else "HỎNG: " + "; ".join(loi)))
    sys.exit(hong > 0)
