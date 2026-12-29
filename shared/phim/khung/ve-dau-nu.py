"""Đầu nhị sư tỷ quay ba phần tư, vẽ riêng một ảnh. Tỉ lệ đo ở nữ videoexample_3 (đơn vị: đầu rộng 370).
  <python F5> -X utf8 shared/phim/khung/ve-dau-nu.py    ra khung/phu-2/nhi-su-ty-dau.png, nhi-su-ty-dau-mat.png, chấm theo loại đại mĩ nhân
Lắp với thân và chấm ảnh thật: ve-vai.py kiem nhi-su-ty <ảnh đầu>."""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

O = Path(__file__).parent
sys.path.insert(0, str(O))
import loai as L  # noqa: E402

K, OX, OY = 1.75, 90, 105  # đơn vị khung -> điểm ảnh 1024x1024
MAT = [(182, 236), (120, 268), (85, 320), (77, 375), (88, 424), (118, 465), (157, 497), (197, 511), (240, 499), (289, 467), (336, 426), (349, 370), (322, 300), (262, 254)]
TOC = [(182, 244), (240, 258), (292, 300), (316, 356), (330, 392), (368, 406), (400, 392), (418, 346), (420, 274), (400, 200), (352, 144), (270, 116), (184, 122), (116, 158), (78, 214), (66, 284), (72, 352), (84, 330), (104, 290), (140, 262)]
BUI = [[(118, 152), (102, 112), (132, 80), (178, 84), (194, 122), (180, 148)], [(296, 148), (288, 100), (322, 80), (362, 98), (370, 140), (342, 164)], [(172, 138), (166, 84), (204, 48), (258, 46), (298, 80), (296, 132), (238, 146)]]
TAI = [(322, 392), (344, 374), (370, 384), (372, 414), (352, 442), (328, 440)]
MAI = [[(276, 262), (300, 330), (312, 410), (300, 482), (322, 410), (316, 330)], [(84, 292), (69, 380), (82, 450), (102, 506), (90, 440), (80, 380)]]
HOA = [(82, 172, 32), (382, 176, 19)]


def cong(ds, n=14):
    p = np.array(ds, float)
    t = np.linspace(0, 1, n, endpoint=False)[:, None]
    ra = []
    for i in range(len(p)):
        a, b, c, d = (p[(i + j) % len(p)] for j in (-1, 0, 1, 2))
        ra.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t**2 + (3 * b - a - 3 * c + d) * t**3))
    return [tuple(q) for q in np.concatenate(ra) * K + (OX, OY)]


def ve():
    im = Image.new("RGBA", (1024, 1024))
    d = ImageDraw.Draw(im)
    def mang(ds, mau):
        q = cong(ds)
        d.polygon(q, fill=mau)
        d.line(q + q[:2], fill="#4a4a50", width=4)
    for b in BUI:
        mang(b, "#8d8a92")
    mang(TAI, "#fdf1ea")
    mang(MAT, "#fdf1ea")
    mang(TOC, "#8d8a92")
    mang(TAI, "#fdf1ea")
    for m in MAI:
        d.polygon(cong(m), fill="#6d6a72")
    for x, y, r in HOA:
        d.ellipse([(x - r) * K + OX, (y - r) * K + OY, (x + r) * K + OX, (y + r) * K + OY], fill="#fff", outline="#4a4a50", width=4)
    return im


def gan_mat(im):
    """Gắn nét mặt lên khung như nữ mẫu 3: đuôi mắt và mày kéo qua viền mặt, đè lên tóc; mũi dài mảnh; má ửng nhẹ.
    Mắt, mày lấy từ mặt nu-lanh-nhat Gemini đã vẽ, kéo dài và xếch thêm."""
    g = Image.open(O.parent / "mat-ve/nu-lanh/nu-lanh-nhat-1.png").convert("RGBA")
    w, h = g.size
    im = im.copy()
    hong = Image.new("RGBA", im.size, (240, 120, 120, 0))
    d = ImageDraw.Draw(hong)
    for x, y, rx, ry in ((116, 424, 30, 13), (272, 422, 40, 14)):
        d.ellipse([(x - rx) * K + OX, (y - ry) * K + OY, (x + rx) * K + OX, (y + ry) * K + OY], fill=(240, 120, 120, 105))
    hong = hong.filter(ImageFilter.GaussianBlur(16))
    b = np.asarray(im).astype(int)
    da = (b[..., :3].min(2) > 215) & (b[..., 0] > b[..., 2] + 4)  # má hồng chỉ nằm trên da, không lem ra tóc
    hong.putalpha(Image.fromarray((np.asarray(hong)[..., 3] * da).astype("uint8")))
    im.alpha_composite(hong)
    giua = w * 0.46
    # (vùng trên ảnh mặt gốc, tâm đặt x y, bề rộng, cao so với rộng, độ xếch: dương là đuôi ngoài lên)
    for (x0, y0, x1, y1), cx, cy, rong, cao, xech in (
        ((0, 0, giua - 40, 26), 108, 334, 84, 0.13, -7), ((giua + 30, 0, w, 26), 280, 330, 116, 0.12, 8),
        ((0, 50, giua - 38, 130), 113, 386, 82, 0.5, -7), ((giua + 34, 50, w, 130), 280, 384, 112, 0.42, 9)):
        m = g.crop(tuple(round(v) for v in (x0, y0, x1, y1)))
        m = m.crop(m.getbbox())
        m = m.resize((round(rong * K), round(rong * cao * K)), Image.LANCZOS).rotate(xech, Image.BICUBIC, expand=True)
        im.alpha_composite(m, (round(cx * K + OX - m.width / 2), round(cy * K + OY - m.height / 2)))
    d = ImageDraw.Draw(im)
    mui = cong([(188, 372), (184, 398), (175, 426), (184, 432), (175, 427), (183, 398)])
    d.polygon(mui, fill="#5a4648")
    d.line(cong([(172, 468), (191, 466), (210, 468), (191, 467)]), fill="#5a3a40", width=4)
    d.ellipse([(180) * K + OX, 473 * K + OY, 200 * K + OX, 477 * K + OY], fill="#e2a3a3")
    return im


if __name__ == "__main__":
    k = ve()
    assert L.in_ra("mi-nhan", L.do_dau(gan_mat(k), "mi-nhan")[0]), "khung hỏng thì sửa khung, không gửi đi vẽ"
    for ten, im in (("nhi-su-ty-dau", k), ("nhi-su-ty-dau-mat", gan_mat(k))):
        nen = Image.new("RGBA", im.size, "#ff00ff")
        nen.alpha_composite(im)
        nen.convert("RGB").save(O / f"phu-2/{ten}.png")
