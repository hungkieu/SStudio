"""Mặt tự vẽ, mỗi tờ 4 mặt; mắt và hai miệng là mảnh rời. Tờ 1, 2: nhị sư tỷ. Tờ 3: nam trẻ. Tờ 4: lão bà. Tờ 5: dân thường, lão ông (mặt mực loang kiểu meme).
Khoảng cách mắt, mũi, miệng không theo ảnh vẽ mà xếp lại theo THUOC trong loai.py, đo từ phim mẫu.
  <python F5> -X utf8 shared/phim/khung/ve-mat-nu.py                    vẽ khung/mat-nu/to-<n>.png rồi tự kiểm lệnh tách
  <python F5> -X utf8 shared/phim/khung/ve-mat-nu.py tach <tờ> <ảnh>   tách tờ đã vẽ ra mat-ve/<bộ>/<id>-<1|2>.png và ảnh ghép thử"""
import importlib.util
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

O = Path(__file__).parent
sys.path.insert(0, str(O))
import loai as L  # noqa: E402

KE, KH = 600, 620  # khổ khuôn mặt chuẩn: E, H
RA, THU, KHO = O / "mat-nu", O.parent / "thu" / "mat-nu", O.parent / "mat-ve"
BO = [("nu-lanh", "nu"), ("nu-lanh", "nu"), ("nam-hiep", "hiep"), ("lao-ba", "ba"), ("dan-meme", "dan")]  # thư mục và đầu tên của từng tờ; đuôi -meme thì xếp theo thước meme
W, H, CW, CH = 1536, 1024, 768, 512
X_MIENG = 520  # trong ô: bên trái là mắt mũi, bên phải là miệng khép (trên), miệng mở (dưới)

# (mí khép 0-1, đồng tử lệch ngang, dọc, cỡ đồng tử, mày: đầu trong và đầu ngoài cao thêm, miệng khép, miệng mở)
MAT = [
    {"lanh-nhat": (0.38, 0, 0, 1, 0, 0, "ngang", "nho"), "liec-khinh": (0.5, 26, 4, 1, -8, 26, "lech", "nho"),
     "canh-cao": (0.42, 0, 0, 0.85, -30, 22, "tre", "rong"), "cuoi-nhat": (0.42, 6, 0, 1, 2, 10, "cuoi", "cuoi-mo")},
    {"sung-sot": (0, 0, 0, 0.62, 26, 30, "ngang", "tron"), "can-loi": (0.55, 0, -4, 0.45, 4, 4, "ngang", "nho"),
     "tho-dai": (1, 0, 0, 1, 14, -4, "tre", "nho"), "nen-buon": (0.3, -14, 14, 1, 30, -8, "tre", "nho")},
    {"thuong": (0.36, 0, 0, 0.9, -6, 12, "ngang", "nho"), "cuoi": (2, 0, 0, 1, 10, 6, "cuoi", "cuoi-mo"),
     "gian": (0.4, 0, 0, 0.7, -36, 24, "tre", "rong"), "hoang": (0, 0, 0, 0.5, 30, 6, "ngang", "tron")},
    {"thuong": (0.5, 14, 4, 0.8, -8, 14, "lech", "nho"), "cuoi": (2, 0, 0, 1, 12, 0, "cuoi", "cuoi-mo"),
     "gian": (0.35, 0, 0, 0.6, -36, 24, "tre", "rong"), "hoang": (0, 0, 0, 0.5, 30, 6, "ngang", "tron")},
    {"thuong": (0.5, 10, 0, 0.8, -10, 10, "ngang", "nho"), "cuoi": (2, 0, 0, 1, 10, 0, "cuoi", "cuoi-mo"),
     "gian": (0.45, 0, 0, 0.6, -34, 20, "tre", "rong"), "hoang": (0.1, 0, 0, 0.4, 24, -6, "ngang", "tron")},
]


def ve_mat(d, x, y, p, meme=False):
    khep, nx, ny, co, trong, ngoai, m1, m2 = p
    hai_mat = ((x + 156, 92, -1), (x + 290, 104, 1)) if meme else ((x + 125, 124, -1), (x + 352, 146, 1))  # mặt quay trái: mắt trái hẹp hơn
    for cx, w, ben in hai_mat:
        cy, h = y + 215, 50 if meme else 80
        if khep == 2:  # mắt cười
            d.arc((cx - w / 2, cy - 20, cx + w / 2, cy + 50), 200, 340, "#30343c", 9)
        elif khep >= 1:
            d.arc((cx - w / 2, cy - 40, cx + w / 2, cy + 30), 20, 160, "#30343c", 9)
        else:
            tren = cy - h / 2 + h * khep
            hinh = Image.new("L", (W, H))
            e = ImageDraw.Draw(hinh)
            e.ellipse((cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2), fill=255)
            e.rectangle((0, 0, W, tren), fill=0)
            lop = Image.new("RGB", (W, H), "white")
            r = (22 if meme else 34) * co
            ImageDraw.Draw(lop).ellipse((cx + nx - r, cy + ny - r * 1.15, cx + nx + r, cy + ny + r * 1.15), fill="#8fa3b5")
            d._image.paste(lop, (0, 0), hinh)
            nua = w / 2 * (1 - (1 - 2 * khep) ** 2) ** 0.5 if khep else w * 0.3
            d.line((cx - nua - 6, tren, cx + nua + 6, tren), fill="#30343c", width=10)
        d.line((cx - ben * w * 0.42, cy - 88 - trong, cx + ben * w * 0.55, cy - 96 - ngoai), fill="#30343c", width=16 if meme else 5)
    if meme:
        d.arc((x + 186, y + 270, x + 258, y + 312), 0, 180, "#30343c", 12)  # bóng dưới mũi
    else:
        d.line((x + 226, y + 218, x + 214, y + 280, x + 224, y + 286), fill="#8a6a62", width=4)
    c, do = x + 655, "#b8737a"
    for (yy, k) in ((y + 90, m1), (y + 265, m2)):
        if k == "ngang": d.line((c - 28, yy, c + 28, yy), fill="#30343c", width=6)
        if k == "lech": d.line((c - 30, yy + 4, c + 8, yy, c + 32, yy - 10), fill="#30343c", width=6)
        if k == "tre": d.arc((c - 34, yy - 6, c + 34, yy + 30), 200, 340, "#30343c", 6)
        if k == "cuoi": d.arc((c - 38, yy - 30, c + 38, yy + 8), 20, 130, "#30343c", 6)
        if k == "nho": d.ellipse((c - 26, yy - 13, c + 26, yy + 13), fill=do, outline="#30343c", width=5)
        if k == "rong": d.rounded_rectangle((c - 46, yy - 20, c + 46, yy + 22), 16, fill=do, outline="#30343c", width=5)
        if k == "tron": d.ellipse((c - 26, yy - 34, c + 26, yy + 34), fill=do, outline="#30343c", width=5)
        if k == "cuoi-mo": d.chord((c - 42, yy - 40, c + 42, yy + 30), 0, 180, fill=do, outline="#30343c", width=5)


def tach(im, to):
    """Trả {id: (ảnh khép, ảnh mở)}. Mảnh thuộc ô nào tính theo trọng tâm nên vẽ xê dịch chút vẫn đúng."""
    s = importlib.util.spec_from_file_location("tach_nen", O.parent / "tach-nen.py")
    m = importlib.util.module_from_spec(s)
    s.loader.exec_module(m)
    f, ngan = im.width / W, X_MIENG
    a = np.asarray(m.tach(im, 40 * f * f))
    t = L.THUOC["meme" if BO[to][0].endswith("-meme") else "ve"]
    dam = a[..., 3] > (150 if to == 4 else 0)  # mực loang: mép nhòe của mày, mắt dính nhau, nên chia mảnh theo phần đậm rồi trả mép về mảnh gần nhất
    nhan, n = ndimage.label(dam, np.ones((3, 3)))
    if to == 4:
        gan = ndimage.distance_transform_edt(~dam, return_distances=False, return_indices=True)
        nhan = np.where(a[..., 3] > 0, nhan[tuple(gan)], 0)
    tam = ndimage.center_of_mass(nhan > 0, nhan, range(1, n + 1))
    nhom, to_nho = {}, np.bincount(nhan.ravel())
    for i, (y, x) in enumerate(tam, 1):
        o = int(y / f // CH) * 2 + int(x / f // CW)
        k = "mat" if x / f % CW < ngan else "khep" if y / f % CH < 180 else "mo"
        if o == 3 and k == "mo" and y / f % CH > 330 and to_nho[i] < 3000 * f * f:
            continue  # dấu sao của Gemini
        nhom.setdefault((o, k), []).append(i)
    kq = {}
    hop = ndimage.find_objects(nhan)
    x_hop = lambda i: (hop[i - 1][1].start, hop[i - 1][1].stop)
    y_hop = lambda i: (hop[i - 1][0].start, hop[i - 1][0].stop)

    def cat(ds):  # một nhóm mảnh thành ảnh, kèm góc trái trên
        x0, y0 = min(x_hop(i)[0] for i in ds), min(y_hop(i)[0] for i in ds)
        o = (slice(y0, max(y_hop(i)[1] for i in ds)), slice(x0, max(x_hop(i)[1] for i in ds)))
        return Image.fromarray(np.dstack([a[o][..., :3], np.where(np.isin(nhan[o], ds), a[o][..., 3], 0)]).astype("uint8")), x0, y0

    for o, ten in enumerate(MAT[to]):
        thieu = [k for k in ("mat", "khep", "mo") if (o, k) not in nhom]
        assert not thieu, f"{ten}: thiếu mảnh {thieu}"
        x0, y0 = o % 2 * CW * f, o // 2 * CH * f
        # mắt: mảnh lớn nhất mỗi bên ở nửa dưới; mũi: mảnh nằm giữa hai mắt, thấp hơn mắt; còn lại theo mắt gần hơn
        thap = [i for i in nhom[o, "mat"] if tam[i - 1][0] - y0 > 165 * f]
        ben = [max((i for i in thap if (tam[i - 1][1] - x0 > 226 * f) == p and abs(tam[i - 1][1] - x0 - 226 * f) > 40 * f), key=lambda i: x_hop(i)[1] - x_hop(i)[0]) for p in (False, True)]
        (t0, t1), (p0, p1) = map(x_hop, ben)
        y_mat = np.mean([sum(y_hop(i)) / 2 for i in ben])
        mui = [i for i in thap if i not in ben and t1 - 40 * f < tam[i - 1][1] < p0 + 40 * f and y_hop(i)[1] > y_mat + 45 * f]
        assert mui, f"{ten}: không thấy mũi rời giữa hai mắt"
        nua = [[i for i in nhom[o, "mat"] if i not in mui and (tam[i - 1][1] > (t1 + p0) / 2) == p] for p in (False, True)]
        s = 2 * t["mat"] * KE / (t1 - t0 + p1 - p0)
        X, Y = lambda v: (0.1 + v) * KE, lambda v: (1 - v) * KH
        giua = X(t["tam"])

        def dat(nen, ds, moc_x, dich_x, moc_y, dich_y, cao_max=1e9):  # đưa điểm (moc_x, moc_y) của ảnh vẽ về (dich_x, dich_y) của khuôn mặt
            g, gx, gy = cat(ds)
            k = min(s, cao_max / g.height)
            nen.alpha_composite(g.resize((max(1, round(g.width * k)), max(1, round(g.height * k))), Image.LANCZOS), (max(0, round(dich_x + (gx - moc_x) * k)), max(0, round(dich_y + (gy - moc_y) * k))))

        hai = []
        for k in ("khep", "mo"):
            nen = Image.new("RGBA", (round(1.2 * KE), KH))
            dat(nen, nua[0], t1, giua - t["khe"] * KE / 2, y_mat, Y(t["y_mat"]))
            dat(nen, nua[1], p0, giua + t["khe"] * KE / 2, y_mat, Y(t["y_mat"]))
            dat(nen, mui, (t1 + p0) / 2, giua, max(y_hop(i)[1] for i in mui), Y(t["y_mui"]))
            m = nhom[o, k]
            dat(nen, m, (min(x_hop(i)[0] for i in m) + max(x_hop(i)[1] for i in m)) / 2, giua - 0.015 * KE, (min(y_hop(i)[0] for i in m) + max(y_hop(i)[1] for i in m)) / 2, Y(t["y_mieng"] - (0.02 if k == "mo" else 0)), 0.22 * KH)
            hai.append(nen)
        kq[ten] = hai  # hai khung cùng khổ, mắt không nhảy khi nói
    return kq


def khop_mau(g, nhan):  # kéo màu về tờ đã duyệt của cùng người: nhân từng kênh, màu đen giữ nguyên
    a = np.asarray(g).astype(float)
    a[..., :3] = (a[..., :3] * nhan).clip(0, 255)
    return Image.fromarray(a.round().astype("uint8"))


def bang(kq, ra):
    B = Image.new("RGB", (4 * 380, 2 * 330), "#fdf1ea")
    for i, hai in enumerate(kq.values()):
        for j, g in enumerate(hai):
            g = g.copy()
            g.thumbnail((340, 290))
            B.paste(g, (i * 380 + 20, j * 330 + 20), g)
    B.save(ra)


if __name__ == "__main__":
    THU.mkdir(parents=True, exist_ok=True)
    if sys.argv[1:2] == ["tach"]:
        to = int(sys.argv[2])
        kq = tach(Image.open(sys.argv[3]), to - 1)
        if to == 2:  # ảnh ChatGPT ngả xanh lá, vàng so với tờ 1: đo lòng trắng, môi, mắt 29/12/2026
            kq = {k: [khop_mau(g, (1.06, 1.025, 1.1)) for g in hai] for k, hai in kq.items()}
        bo, dau = BO[to - 1]
        (KHO / bo).mkdir(parents=True, exist_ok=True)
        for ten, hai in kq.items():
            for j, g in enumerate(hai, 1):
                g.save(KHO / bo / f"{dau}-{ten}-{j}.png", optimize=True)
        bang(kq, THU / f"to-{to}-ghep.png")
        print("đã tách", *kq, "| xem", THU / f"to-{to}-ghep.png")
    else:
        RA.mkdir(exist_ok=True)
        for to, ds in enumerate(MAT):
            im = Image.new("RGB", (W, H), "#00ff00")
            d = ImageDraw.Draw(im)
            for o, p in enumerate(ds.values()):
                ve_mat(d, o % 2 * CW, o // 2 * CH, p, meme=to == 4)
            im.save(RA / f"to-{to + 1}.png")
            d.regular_polygon((1388, 876, 28), 4, fill="#66ff66")  # giả dấu sao của Gemini, lệnh tách phải bỏ được
            kq = tach(im.resize((1248, 832), Image.LANCZOS), to)  # đúng cỡ Gemini hay trả
            assert len(kq) == 4 and all(a.getbbox() and a.size == b.size and a.tobytes() != b.tobytes() for a, b in kq.values())
            bang(kq, Path("out/tam") / f"mat-nu-{to + 1}.png")
