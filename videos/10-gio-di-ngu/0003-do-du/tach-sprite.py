# Cắt bảng sprite (3×2 khung, nền #00FF00) thành khung PNG trong suốt: assets/meo/sprite/<tam>.png → assets/meo/<tam>-0..5.png
#   python3 tach-sprite.py        (cần pillow, numpy)
# Mọi khung được đẩy sát đáy và sát mép phải, để thân mèo đứng yên khi chạy khung.
from pathlib import Path
import numpy as np
from PIL import Image

NET = 190  # cạnh khung xuất (gốc 512): cố ý thấp cho mèo xấu kiểu meme, Meo.tsx phóng lên dạng pixelated
meo = Path(__file__).parent / "assets/meo"
for f in sorted((meo / "sprite").glob("*.png")):
    a = np.asarray(Image.open(f).convert("RGB")).astype(float) / 255
    h, w = a.shape[0] // 2, a.shape[1] // 3
    for i in range(6):
        o = a[i // 3 * h:(i // 3 + 1) * h, i % 3 * w:(i % 3 + 1) * w].copy()
        r, g, b = o[..., 0], o[..., 1], o[..., 2]
        al = np.clip(1.06 - (g - np.maximum(r, b)) * 2.2, 0, 1)  # xanh hơn hẳn đỏ và lam thì trong suốt
        al[al < 0.12] = 0
        o[..., 1] = np.minimum(g, (r + b) / 2 + 0.03)  # khử ám xanh ở viền lông
        ys, xs = np.where(al > 0.9)
        y1, x1 = int(np.percentile(ys, 99.95)) - 2, int(np.percentile(xs, 99.95)) - 2  # bỏ 2px mép cắt
        assert y1 > h * 0.8 and x1 > w * 0.8, (f.name, i, y1, x1)
        out = np.zeros((h, w, 4))
        out[h - y1:, w - x1:, :3] = o[:y1, :x1]
        out[h - y1:, w - x1:, 3] = al[:y1, :x1]
        Image.fromarray((out * 255).round().astype("uint8"), "RGBA").resize((NET, NET), Image.BOX).save(meo / f"{f.stem}-{i}.png")
        print(f.stem, i, "đáy", y1, "phải", x1)
