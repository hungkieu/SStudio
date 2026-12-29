"""Cắt Hà Nhân bản 3 (nét mới) thành đầu và thân: gau/ha-nhan-3/. Mỗi dáng một ảnh trong thu/ha-nhan-3/, đầu lấy từ ảnh dáng đứng.
  E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8 shared/phim/lap-ha-nhan-3.py"""
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

GOC = Path(__file__).parent
VAO, RA = GOC / "thu/ha-nhan-3", GOC / "gau/ha-nhan-3"
DAU_RONG, CAM = 493, 20  # đầu rộng như bản cũ để thay thẳng vào cảnh; cằm đè cổ áo bấy nhiêu px

im = Image.open(VAO / "dung-tach.png").convert("RGBA")
# vạt trắng thừa trước ngực, máy vẽ chép từ khung
q = [(1203, 233), (1231, 189), (1243, 218), (1242, 272), (1224, 288), (1200, 246)]
ImageDraw.Draw(im).polygon(q, fill=im.getpixel((1200, 306)))
a = np.array(im)
o = a[180:295, 1194:1250]
o[(o[..., :3].min(2) > 120) & (o[..., 3] > 0)] = (24, 24, 32, 255)  # viền trắng còn sót quanh vạt
nhan, _ = ndimage.label(a[..., 3] > 0)
dau, than = (Image.fromarray(a[o] * (nhan[o] == i)[..., None].astype("uint8")) for i, o in sorted(enumerate(ndimage.find_objects(nhan), 1), key=lambda x: x[1][1].start))
trang = np.asarray(dau).astype(int)
trang = (trang[..., :3].min(2) > 190) & (trang[..., 3] > 200)  # mặt, không tính mũ, tai
n, _ = ndimage.label(trang)
ys, xs = np.nonzero(n == 1 + int(np.argmax(np.bincount(n.ravel())[1:])))
k = DAU_RONG / (xs.max() - xs.min() + 14)
RA.mkdir(parents=True, exist_ok=True)
nho = lambda x: x.convert("RGBa").resize((round(x.width * k), round(x.height * k)), Image.LANCZOS).convert("RGBA")
nho(dau).save(RA / "dau.png")
t = nho(than)
t.save(RA / "dung.png")
co = np.flatnonzero(np.asarray(t)[12, :, 3] > 128)
neo = dict(dau=dict(neo=[round((xs.min() + xs.max()) / 2 * k), round((ys.max() + 6) * k)]), than=dict(dung=dict(co=[round(float(co.mean())), CAM], dat=t.height)))
(RA / "neo.json").write_text(json.dumps(neo, indent=1), encoding="utf8")
print(neo, "phóng", round(k, 3), "đầu", dau.size, "thân", t.size)
