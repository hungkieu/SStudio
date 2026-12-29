"""Kiểm ảnh G1..G9 của Hà Nhân ngay sau khi tạo: khổ, nền trong suốt, số hình, lỡ vẽ đầu, cỡ và chỗ đặt so với khung.
Chạy: E:/Git/F5-TTS/.venv/Scripts/python.exe shared/phim/kiem-bo.py [G2 G5 ...]   (bỏ trống = đủ 9 ảnh)
Không kiểm được: đủ ngón, đúng quần áo, đúng động tác. Mấy thứ đó phải nhìn."""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

GOC = Path(__file__).parent
ANH, KHUNG = GOC / "thu/ha-nhan", GOC / "khung/ha-nhan/bo"
CO = json.loads((KHUNG / "bo.json").read_text(encoding="utf8"))  # điểm cổ từng dáng
SO = {"G1": 2, "G2": 3, "G3": 2, "G4": 3, "G5": 2, "G6": 2, "G7": 2, "G8": 2, "G9": 3}


def hop(m):  # hộp bao từng hình, trái sang phải, bỏ mảnh vụn
    nhan, _ = ndimage.label(m)
    ra = [(s[1].start, s[0].start, s[1].stop, s[0].stop) for i, s in enumerate(ndimage.find_objects(nhan), 1) if (nhan[s] == i).sum() > 4000]
    return sorted(ra)


def kiem(ten, anh=None):
    f = anh or ANH / f"{ten}.png"
    if not f.exists():
        return [f"chưa có {f.name}"]
    im = Image.open(f)
    if im.mode != "RGBA":
        return [f"không có kênh trong suốt (đang là {im.mode})"]
    loi = []
    if abs(im.width / im.height - 1.5) > 0.02:
        return [f"khổ {im.width}x{im.height}, cần tỉ lệ 3:2 (1536x1024)"]
    a = np.asarray(im.resize((1536, 1024)))[..., 3]
    if max(a[0, 0], a[0, -1], a[-1, 0], a[-1, -1]) > 5 or (a < 10).mean() < 0.3:
        loi.append("nền không trong suốt thật")
    co = hop(a > 128)
    if len(co) != SO[ten]:
        return loi + [f"có {len(co)} hình rời, cần {SO[ten]} (dính nhau, thiếu hoặc thừa)"]
    k = np.asarray(Image.open(next(KHUNG.glob(f"{ten}-*.png"))).convert("L")) < 250
    k[:45, :180] = False  # chữ GUIDE
    for i, (h, g) in enumerate(zip(co, hop(k)), 1):
        # quần áo rộng hơn xương, nên chỉ so chiều cao và đáy; thân được cao hơn khung chút vì cổ và vai áo
        cao, cao_k = h[3] - h[1], g[3] - g[1]
        if ten != "G9" and not 0.92 <= cao / cao_k <= 1.10:
            loi.append(f"hình {i} cao {cao}px, khung {cao_k}px")
        if abs(h[3] - g[3]) > 45 and ten != "G9":
            loi.append(f"hình {i} lệch đáy {h[3] - g[3]}px so với khung")
        if abs((h[0] + h[2]) - (g[0] + g[2])) / 2 > 90:
            loi.append(f"hình {i} lệch ngang {((h[0] + h[2]) - (g[0] + g[2])) // 2}px so với khung")
    if ten not in ("G1", "G9"):  # ngang cổ phải hẹp: rộng hơn 200px là đã vẽ đầu
        for dang, d in next(v for t, v in CO.items() if t.startswith(ten)).items():
            x, y = d["co"]
            hang = ndimage.label(a[max(y - 25, 0)] > 128)[0]
            rong = max(((hang == n).sum() for n in set(hang[x - 40 : x + 40]) - {0}), default=0)
            if rong > 200:
                loi.append(f"dáng {dang}: chỗ cổ rộng {rong}px, có vẻ đã vẽ đầu hoặc mũ")
    return loi


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    hong = 0
    for ten in sys.argv[1:] or SO:
        loi = kiem(ten)
        hong += bool(loi)
        print(f"{ten}: " + ("ĐẠT phần đo" if not loi else "HỎNG: " + "; ".join(loi)))
    sys.exit(hong > 0)
