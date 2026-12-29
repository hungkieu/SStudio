"""Mượn dáng của bộ Hà Nhân cũ (gau/ha-nhan, áo lam) cho bộ ha-nhan-4 (áo đen): đổi màu áo, bỏ ngọc bội, ép cùng cỡ, ghi thêm vào neo.json.
Gói 3, 4 đã vẽ, có chi-tay, ngoi-thien mới; dáng mượn giữ lại vì các tập đã dựng đang gọi. Chạy sau lap-ha-nhan-4.py:
  E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8 shared/phim/doi-ao-ha-nhan.py"""
import json
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

G = Path(__file__).parent / "gau"
MUON = {"chay": 1.24, "ngoi": 1.24, "doc-lich": 1.24, "nam": 1.24, "ron-ren": 1.24, "chi-thang": 1.24}  # tỉ lệ: thân đứng cũ 646 px, mới 795
CAM = 24


def ao_den(im):
    a = np.asarray(im).astype(float).copy()
    r, g, b, al = a[..., 0], a[..., 1], a[..., 2], a[..., 3]
    sang, rong = a[..., :3].max(2), a[..., :3].max(2) - a[..., :3].min(2)
    m = ndimage.median_filter(a[..., :3], size=(7, 7, 1))  # phân loại trên ảnh đã lọc, kẻo lấm tấm
    boi = (al > 0) & (((r > 120) & (g < 0.55 * r) & (b < 0.6 * r)) | ((g > r * 1.06) & (g > 130)))  # tua đỏ, ngọc xanh
    boi = ndimage.binary_dilation(ndimage.binary_opening(boi, iterations=1), iterations=10)
    lam = (al > 0) & (m[..., 2] - m[..., 0] > 9) & (sang > 34) & (sang < 190)
    da = ndimage.binary_dilation((r > 225) & (r - b > 12) & (b > 150), iterations=3)  # viền da giữ nguyên
    xam = (al > 0) & (rong < 22) & (sang > 60) & (sang < 215) & ~lam & ~da
    a[lam, :3] = (sang[lam] / np.median(sang[lam]))[:, None] * np.array([62, 57, 62])
    a[xam, :3] = (sang[xam] / 165)[:, None] * np.array([40, 37, 38])
    a[boi, :3] = (38, 35, 36)
    vang = (al > 0) & (r > 170) & (b < r * 0.72) & (g > r * 0.7)  # quyển lịch vàng -> bìa sách xanh
    a[vang, :3] = (sang[vang] / 240)[:, None] * np.array([52, 74, 122])
    return Image.fromarray(a.clip(0, 255).astype("uint8"))


if __name__ == "__main__":
    cu = json.loads((G / "ha-nhan/neo.json").read_text(encoding="utf8"))["than"]
    f = G / "ha-nhan-4/neo.json"
    neo = json.loads(f.read_text(encoding="utf8"))
    for t, k in MUON.items():
        im = ao_den(Image.open(G / f"ha-nhan/{t}.png").convert("RGBA"))
        im = im.convert("RGBa").resize((round(im.width * k), round(im.height * k)), Image.LANCZOS).convert("RGBA")
        im.save(G / f"ha-nhan-4/{t}.png", optimize=True)
        c = cu[t]
        neo["than"][t] = {**{x: c[x] for x in ("goc", "lat") if x in c}, "co": [round(c["co"][0] * k), round(c["co"][1] * k) + (CAM - 21 if t != "nam" else 0)], "dat": round(c["dat"] * k)}
        print(t, im.size, neo["than"][t])
    f.write_text(json.dumps(neo, indent=1), encoding="utf8")
    for t, tag in {"dam": "nắm đấm, thể chất, sức mạnh; mép phải sát khung", "chi": "chỉ tay; mép phải sát khung", "xoe": "xòe tay; mép phải sát khung"}.items():
        im = ao_den(Image.open(G / f"ha-nhan/tay-{t}.png").convert("RGBA"))
        im.save(G.parent / f"do/tay-{t}.png", optimize=True)
        k = G.parent / "do/kho.json"
        kho = json.loads(k.read_text(encoding="utf8"))
        kho[f"tay-{t}"] = dict(nhom="tay", tag=f"Hà Nhân áo đen, {tag}", rong=im.width, cao=im.height)
        k.write_text(json.dumps(kho, ensure_ascii=False, indent=1), encoding="utf8", newline="\n")
