"""Hai ảnh Gemini của cảnh chụm đầu -> từng lớp trên khung XOM (khung/ve-goc.py), ChumDau.tsx chồng lên là khớp.
  E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8 shared/phim/lap-chum-dau.py
Vào: thu/goc/gemini-ha-nhan-xom.webp, gemini-dan-lang-xom.webp. Ra: gau/chum-dau/<lớp>.png. Mỗi lớp được phóng cho trùng hộp của khung cùng tên."""
import importlib.util
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

O = Path(__file__).parent


def nap(ten, tep):
    s = importlib.util.spec_from_file_location(ten, O / tep)
    m = importlib.util.module_from_spec(s)
    s.loader.exec_module(m)
    return m


G, T = nap("goc", "khung/ve-goc.py"), nap("tach", "tach-nen.py")
KHUNG, RA = O / "khung/goc", O / "gau/chum-dau"
MAU_DOM = (211, 216, 216)  # màu đốm trong khoi() của ve-goc.py


def cat(tep):  # các mảnh theo hàng trên rồi hàng dưới, trái sang phải; bỏ dấu sao mờ của Gemini
    im = T.tach(Image.open(O / "thu/goc" / tep), 1500)
    ds = sorted((h for _, h in G.V.L.manh(im)), key=lambda h: (h[1] > im.height * 0.45, h[0]))
    if len(ds) == 6:  # hai chiếc giày là một lớp
        (a, b, _, d), (_, b2, c2, d2) = ds[2:4]
        ds[2:4] = [(a, min(b, b2), c2, max(d, d2))]
    return [im.crop(h) for h in ds]


def vien(im, day):  # viền ngoài đều, dày bằng viền mũ Hà Nhân; phủ luôn mép nhoè do phóng to
    a = np.asarray(im).astype(float).copy()
    dac = a[..., 3] > 128
    ngoai, trong = ndimage.distance_transform_edt(~dac), ndimage.distance_transform_edt(dac)
    muc = np.clip(4.5 - trong, 0, 1)[..., None]
    a[..., :3] = a[..., :3] * (1 - muc) + np.array([27, 25, 30]) * muc
    a[..., 3] = 255 * np.clip(day + 0.5 - ngoai, 0, 1)
    return Image.fromarray(a.astype("uint8"))


def dat(im, ten, day=2, khung=KHUNG, thu_muc=RA):
    k = Image.open(khung / f"{ten}.png").convert("RGBA")
    h, le = k.getbbox(), day + 2  # khung khói sát mép giấy: chừa chỗ cho viền, không thì đỉnh khói bị xén phẳng
    h = (max(h[0], le), max(h[1], le), min(h[2], k.width - le), min(h[3], k.height - le))
    w, c = h[2] - h[0], h[3] - h[1]
    lech = (im.width / im.height) / (w / c) - 1
    print("ĐẠT " if abs(lech) < 0.05 else "HỎNG", f"{ten}: tỉ lệ lệch {lech:+.1%}, phóng {w / im.width:.2f} lần")
    ra = Image.new("RGBA", k.size)
    ra.paste(im.resize((w, c), Image.LANCZOS), h[:2])
    ra = vien(ra, day)
    ra.save(thu_muc / f"{ten}.png", optimize=True)
    return ra


def xoa_dom(im, ten):  # bốn đốm bầu dục trong khói là dấu của khung, Gemini chép lại: tô về màu khói
    a = np.asarray(im).astype(float).copy()
    k = Image.open(KHUNG / f"{ten}.png").convert("RGBA")
    k = np.asarray(k.crop(k.getbbox()).resize(im.size, Image.NEAREST)).astype(int)
    dom = (abs(k[..., :3] - np.array(MAU_DOM)).max(2) < 6) & (k[..., 3] > 200)
    dom = ndimage.binary_dilation(dom, iterations=5)
    vien = ndimage.binary_dilation(dom, iterations=6) & ~dom & (a[..., :3].min(2) > 222)
    a[dom, :3] = np.median(a[vien, :3], 0)
    return Image.fromarray(a.astype("uint8"))


def da_trang(im):  # Hà Nhân da trắng tinh, Gemini tô hồng
    a = np.asarray(im).astype(float).copy()
    da = (a[..., 0] > 150) & (a[..., 0] > a[..., 2] + 6)
    a[da, :3] = np.minimum(255, a[da, :3].mean(1, keepdims=True) * 1.07)
    return Image.fromarray(a.astype("uint8"))


def ao_ha_nhan(im):  # khung cũ đưa Gemini màu xanh sáng quá: về đúng xanh của thân đã duyệt (thu/ha-nhan-2/than.png)
    a = np.asarray(im).astype(float).copy()
    r, b = a[..., 0], a[..., 2]
    xanh = (b > r * 1.25) & (b > 55)
    for vung, cu, moi in ((xanh & (b < 150), 114, (52, 65, 91)), (xanh & (b >= 150), 196, (90, 108, 143))):
        muc = b[vung] / cu
        a[vung, :3] = np.where(muc < 0.9, muc ** 1.7, muc)[:, None] * np.array(moi)  # nếp tối kéo tối thêm cho khe còn rõ
    return Image.fromarray(a.clip(0, 255).astype("uint8"))


def doi_ao(im):  # nâu dân làng -> tím mận ông lão, giữ nguyên đậm nhạt; da và đai không đổi
    a = np.asarray(im).astype(float).copy()
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    ao = (r > b * 1.25) & (r < 190)
    a[ao, :3] = (r[ao] / 0xA4)[:, None] * np.array([0x74, 0x59, 0x68])
    return Image.fromarray(a.clip(0, 255).astype("uint8"))


if __name__ == "__main__":
    RA.mkdir(exist_ok=True)
    mong, than, chan, k1, k2 = cat("gemini-ha-nhan-xom.webp")
    G.do_mong(dat(ao_ha_nhan(mong), "xom-mong", 4))
    dat(da_trang(ao_ha_nhan(than)), "xom-than", 4)
    dat(chan, "xom-chan", 4)
    dat(xoa_dom(k1, "khoi-1"), "khoi-1")
    dat(xoa_dom(k2, "khoi-2"), "khoi-2")
    than = Image.open(O / "thu/ha-nhan-2/than.png").convert("RGBA")  # thân đã duyệt, nửa trên, cổ ở (300, 50)
    than.crop((0, 0, 1024, 1000)).resize((594, 580), Image.LANCZOS).save(RA / "ha-nhan-than.png", optimize=True)
    mong, than, dan, lao = cat("gemini-dan-lang-xom.webp")
    G.do_mong(dat(mong, "dan-mong"))
    dat(than, "dan-than")
    dat(dan, "dan-dau")
    dat(lao, "lao-dau")
    dat(doi_ao(mong), "lao-mong")
    dat(doi_ao(than), "lao-than")
