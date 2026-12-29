"""Cắt Hà Nhân bản 4 (người dùng vẽ, theo mẫu 3) thành gau/ha-nhan-4/: hai đầu và các thân, cùng một cỡ. Thêm gói mới: khai vào GOI. Xong chạy lại doi-ao-ha-nhan.py (dáng mượn của bộ cũ).
  E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8 shared/phim/lap-ha-nhan-4.py"""
import json
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

GOC = Path(__file__).parent
VAO, RA = GOC / "thu/ha-nhan-4", GOC / "gau/ha-nhan-4"
DA = (250, 232, 221)
MAT_RONG, THAN_CAO, CAM = 493, 795, 24  # mặt trắng rộng như bản 3; thân đứng cao; cằm đè cổ áo bấy nhiêu px
GOI = {"goi-1": ["dau", "dau-sau", "khoanh-tay"], "goi-2": ["dung", "quay-lung", "dang-tay"],
       "goi-3": ["chi-tay", "gio-tay", "tat", "chap-tay"], "goi-4": ["ngoi-thien", "quy", "bo"]}  # theo mép trái của mảnh, trái sang phải
# Gói 3, 4 đo tay: [x, y] đỉnh giữa cổ áo tính từ góc mảnh, tỉ lệ phóng (cổ áo rộng bằng dáng đứng). Tay giơ cao hơn cổ nên không dò tự động được
DO = {"chi-tay": (328, 0, 1.72), "gio-tay": (131, 103, 1.72), "tat": (238, 0, 1.72), "chap-tay": (139, 0, 1.72), "ngoi-thien": (223, 0, 1.56), "quy": (142, 0, 1.56), "bo": (36, 108, 1.56)}


def manh(a):
    n, k = ndimage.label(a[..., 3] > 40)
    dien = np.bincount(n.ravel())
    o = ndimage.find_objects(n)
    for i in sorted((i for i in range(1, k + 1) if dien[i] > 20000), key=lambda i: o[i - 1][1].start):
        c = a[o[i - 1]].copy()
        c[..., 3] *= n[o[i - 1]] == i
        yield c


def mat_trang(a):
    v = a[..., :3].astype(int)
    n, _ = ndimage.label((v.min(2) > 175) & (v.max(2) - v.min(2) < 14) & (a[..., 3] > 200))
    d = np.bincount(n.ravel())
    d[0] = 0
    ys, xs = np.nonzero(n == d.argmax())
    return xs.min(), xs.max(), ys.max()


def va(a):  # vết máy vẽ chép từ khung mẫu: đốm trắng trên vành mũ, mảng đỏ sau tai
    v = a[..., :3].astype(int)
    n, k = ndimage.label((v.min(2) > 200) & (a[..., 3] > 200))
    d = np.bincount(n.ravel())
    dom = ndimage.binary_dilation(np.isin(n, [i for i in range(1, k + 1) if 30 < d[i] < 600]), iterations=5)
    a[dom, :3] = (212, 155, 50)
    r = np.maximum(v[..., 0], 1)
    do = ndimage.binary_opening((v[..., 0] > 60) & (v[..., 1] / r < 0.45) & (a[..., 3] > 200), iterations=2)
    do = ndimage.binary_dilation(do, iterations=7)
    do[:, : a.shape[1] // 2] = False
    a[do & (v[..., 0] > 48) & (v[..., 1] / r < 0.6), :3] = (176, 112, 32)
    return a


def cho_co(a):  # hai mép cổ áo hở chữ V ở giữa: lót trắng để cằm nhún không lộ nền
    x = np.flatnonzero(a[8, :, 3] > 200)
    g = (x[0] + x[-1]) // 2
    o = a[6:60, g - 38 : g + 38]  # chỉ trong lòng cổ, không đụng viền vai
    o[o[..., 3] < 250] = (240, 240, 240, 255)
    return a


def tay_hong(a):  # da tay gói 2 ngả xám, đưa về màu gói 1
    v = a[..., :3].astype(int)
    da = (v.min(2) > 130) & (v[..., 0] - v[..., 2] > 5) & (a[..., 3] > 0)
    if da.sum() > 500:
        a[da, :3] = np.clip(v[da] * (np.array(DA) / np.median(v[da], 0)), 0, 255)
    return a


def nho(a, k):
    im = Image.fromarray(a)
    return im.convert("RGBa").resize((round(im.width * k), round(im.height * k)), Image.LANCZOS).convert("RGBA")


RA.mkdir(parents=True, exist_ok=True)
neo = {"dau": {}, "than": {}}
for goi, ten in GOI.items():
    ds = list(manh(np.array(Image.open(VAO / f"{goi}.png").convert("RGBA"))))
    assert len(ds) == len(ten), (goi, len(ds))
    for t, a in zip(ten, ds):
        if t.startswith("dau"):
            a = va(a)
            x0, x1, y1 = mat_trang(a)
            if t == "dau":
                kd = MAT_RONG / (x1 - x0 + 10)
            nho(a, kd).save(RA / f"{t}.png")
            neo["dau"][t] = [round((x0 + x1) / 2 * kd), round((y1 + 5) * kd)]
        else:
            a = tay_hong(a if t in ("quay-lung", "bo") or goi == "goi-3" else cho_co(a))
            if t in DO:
                x, y, k = DO[t]
                im = nho(a, k)
                im.save(RA / f"{t}.png")
                neo["than"][t] = dict(co=[round(x * k), round(y * k) + CAM], dat=im.height)
                continue
            im = nho(a, THAN_CAO / a.shape[0])
            im.save(RA / f"{t}.png")
            b = np.asarray(im)
            co = np.flatnonzero(b[24, :, 3] > 128)
            neo["than"][t] = dict(co=[round(float(co.min() + co.max()) / 2), CAM], dat=im.height)
        print(t, Image.open(RA / f"{t}.png").size)
(RA / "neo.json").write_text(json.dumps(neo, indent=1), encoding="utf8")
print(neo)
