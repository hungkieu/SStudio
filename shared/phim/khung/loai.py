"""Tiêu chí hình dạng theo loại vai (trừ Hà Nhân), đo trên videoexample_3 ngày 29/12/2026. Dựng khung và chấm ảnh đều lấy số ở đây.
Đơn vị đầu: H = chân tóc tới cằm. Đơn vị thân: R = bề ngang khối tóc ở hàng chân tóc. "Số đầu" = cao cả người / (đỉnh tóc tới cằm).
  ma    bề ngang mặt ở mức miệng (0,155 H trên cằm)      cam  bề ngang ở 0,08 H trên cằm: nhỏ là nhọn, lớn là vuông
  mat   bề ngang mặt ở mắt                              toc  tóc cao trên chân tóc, kể búi, không kể đuôi ngựa       dau  R / H
  so    số đầu       vai  bề ngang vai / R       tay  chỗ rộng nhất nửa trên / R       vay  gấu áo / R
Loại có khóa "uoc" thì các số ở đó là ước lượng: phim mẫu không có cảnh trọn thân của loại đó."""
import numpy as np
from scipy import ndimage
from scipy.signal import find_peaks

LOAI = {
    "mi-nhan": dict(ten="Đại mĩ nhân", ma=(0.57, 0.63), cam=(0.36, 0.42), mat=(0.84, 0.92), toc=(0.45, 0.80), dau=(1.2, 1.42), so=(2.55, 2.85), vai=(0.76, 0.95), tay=(0.88, 1.08), vay=(1.0, 1.25)),
    "nu-thuong": dict(ten="Nữ bình thường", ma=(0.69, 0.79), cam=(0.48, 0.57), mat=(0.90, 1.0), toc=(0.50, 0.80), dau=(1.35, 1.6), so=(2.45, 2.75), vai=(0.76, 1.0), tay=(0.9, 1.15), vay=(0.95, 1.2), uoc=("so", "vai", "tay", "vay")),
    "ac-nu": dict(ten="Ác nữ", ma=(0.61, 0.69), cam=(0.43, 0.51), mat=(0.87, 1.05), toc=(0.55, 0.80), dau=(1.3, 1.65), so=(2.65, 2.95), vai=(0.88, 1.05), tay=(1.0, 1.4), vay=(1.0, 1.3), uoc=("so", "tay", "vay")),
    "lao-ba": dict(ten="Lão bà", ma=(0.74, 0.82), cam=(0.54, 0.62), mat=(0.92, 1.0), toc=(0.60, 1.25), dau=(1.4, 1.6), so=(2.6, 2.85), vai=(1.05, 1.25), tay=(1.25, 1.45), vay=(1.1, 1.35)),
    "my-nam": dict(ten="Mỹ nam", ma=(0.69, 0.79), cam=(0.50, 0.61), mat=(0.88, 1.0), toc=(0.50, 0.90), dau=(1.35, 1.6), so=(2.95, 3.25), vai=(0.95, 1.12), tay=(1.05, 1.35), vay=(0.9, 1.2)),
    "nam-thuong": dict(ten="Nam bình thường", ma=(0.74, 0.95), cam=(0.56, 0.78), mat=(0.88, 1.05), toc=(0.45, 0.70), dau=(1.3, 1.55), so=(2.6, 2.95), vai=(0.8, 1.2), tay=(1.15, 1.42), vay=(0.95, 1.3), uoc=("so", "vay")),
    "ac-nam": dict(ten="Ác nam", ma=(0.88, 1.0), cam=(0.72, 0.90), mat=(0.95, 1.1), toc=(0.55, 0.80), dau=(1.5, 1.8), so=(2.75, 3.0), vai=(0.85, 1.05), tay=(1.08, 1.3), vay=(0.95, 1.2)),
    "lao-ong": dict(ten="Lão ông", rau=True, ma=(0.74, 0.95), cam=(0.56, 0.78), mat=(0.86, 0.97), toc=(0.50, 0.85), dau=(1.35, 1.6), so=(2.6, 2.95), vai=(0.88, 1.1), tay=(1.1, 1.35), vay=(1.0, 1.25)),
}
GOI = dict(ma="má ngang mức miệng", cam="bề ngang gần cằm", mat="mặt rộng ở mắt", toc="tóc cao trên trán", dau="khối tóc rộng", so="số đầu", vai="vai", tay="tay áo", vay="gấu áo")


def manh(im):  # các mảnh rời lớn, trái sang phải: (mặt nạ, hộp)
    a = np.asarray(im)[..., 3] > 128
    nhan, _ = ndimage.label(a)
    dem = np.bincount(nhan.ravel())
    ds = []
    for i in np.nonzero(dem > 4000)[0]:
        if i:
            ys, xs = np.nonzero(nhan == i)
            ds.append((nhan == i, (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1)))
    return sorted(ds, key=lambda d: d[1][0])


def co_ao(than):  # hàng đầu tiên cổ áo loe ra khỏi cổ; cằm đặt theo đây nên cổ vẽ dài ngắn thế nào cũng không hở
    r = (np.asarray(than)[..., 3] > 128).sum(1)
    return int(np.argmax(r > 1.25 * np.median(r[2:8])))


def giua(loai, k):
    a, b = LOAI[loai][k]
    return (a + b) / 2


# Ô mặt chung: mắt mày mũi miệng nằm trong hình chữ nhật nào, đo 15 khuôn mặt ở videoexample_3 và 4 ngày 29/12/2026.
# (tâm ngang tính từ mép trái mặt / E, rộng / E, mép dưới cách cằm / H, mép trên cách cằm / H). Ba phần tư và chính diện gần như một ô, tâm lệch 0,01-0,03.
# meme: mặt chụp (mat-nguoi). ve: mặt vẽ, mắt tràn ra sát mép (nam-phu, nu-mat-do, mat-ve/). mat-ve/<bộ>-meme là meme. Nghiêng hẳn không có ô: mẫu vẽ mặt riêng, một mắt, liền với đầu.
O_MAT = dict(ve=(0.48, 0.97, 0.12, 0.69), meme=(0.45, 0.66, 0.14, 0.74), chuan=(0.5, 1.2, 0, 1))
# chuan: mặt tự vẽ, ảnh phủ cả khuôn mặt (rộng 1,2 E để đuôi mắt tràn ra), mắt mũi miệng đã nằm đúng thước dưới đây.
# Thước khoảng cách, trung vị 9 mặt vẽ và 7 mặt meme ở mẫu 3 và 4: bề ngang một mắt / E, khe giữa hai mắt / E, giữa hai mắt cách mép trái / E,
# rồi tâm mắt, đầu mũi, tâm miệng cách cằm / H. Mắt tới miệng khoảng 0,36 E; xa hơn là mặt dài, già.
THUOC = dict(ve=dict(mat=0.35, khe=0.23, tam=0.49, y_mat=0.46, y_mui=0.265, y_mieng=0.16), meme=dict(mat=0.25, khe=0.09, tam=0.45, y_mat=0.64, y_mui=0.41, y_mieng=0.235))


def o_mat(trai, cam, E, H):  # {kiểu: [trái, trên, rộng, cao]}; trai, cam, E, H lấy từ do_dau
    return {k: [round(trai + (x - r / 2) * E), round(cam - tren * H), round(r * E), round((tren - duoi) * H)] for k, (x, r, duoi, tren) in O_MAT.items()}


def vua_o(o, ti_le):  # mặt có tỉ lệ rộng/cao bất kỳ vào ô: cùng tâm, cùng diện tích với ô. Vai.tsx tính y hệt
    x, y, w, h = o
    cao = (w * h / ti_le) ** 0.5
    return [x + (w - cao * ti_le) / 2, y + (h - cao) / 2, cao * ti_le, cao]


# Độ chi tiết: số nét tối cắt ngang một đoạn dài bằng R. Mẫu (640x360, phóng lên): tóc 5–8, áo 2–5. Đã duyệt: áo nhị sư tỷ 6. Tóc 14–15, áo 9–10 là bị chê quá chi tiết.
NET_TOC, NET_AO = 11, 9.5  # ba vai người dùng vẽ (hong-y, toc-bac, ac-nu): tóc tới 10,4, áo tới 9,4; chỉ chặn trên; quá trống thì nhìn bằng mắt, cạnh mẫu


def do_net(im, R, dau):  # dau: chỉ tính tóc phía trên chân tóc; không thì tính cả áo
    im = im.crop(im.getbbox())
    im = im.resize((round(im.width * 330 / R), round(im.height * 330 / R)))
    a = np.asarray(im).astype(int)
    trong = ndimage.binary_erosion(a[..., 3] > 250, iterations=8)
    if dau:
        da = ndimage.binary_opening((a[..., :3].min(2) > 150) & (a[..., 0] > a[..., 2] + 4), iterations=6)
        trong[np.nonzero(da)[0].min() :] = False
    g = ndimage.gaussian_filter(np.asarray(im.convert("L")).astype(float), 1.2)
    ds = []
    for y in range(0, len(g), 3):
        xs = np.nonzero(trong[y])[0]
        if len(xs) > 0.35 * 330:
            v, o = g[y, xs[0] : xs[-1] + 1], trong[y, xs[0] : xs[-1] + 1]
            ds.append(o[find_peaks(-v, prominence=9)[0]].sum() / o.sum() * 330)
    return float(np.median(ds)) if ds else 0.0


def in_net(ten, x, tran):
    print("ĐẠT  " if x <= tran else "HỎNG ", f"số nét {ten} {x:.1f}, tối đa {tran}", "" if x <= tran else "-> chi tiết quá mẫu, vẽ lại đơn giản hơn")
    return x <= tran


def in_ra(loai, do):
    ok = True
    for k, x in do.items():
        a, b = LOAI[loai][k]
        dat = a - 0.005 <= x <= b + 0.005
        ok &= dat
        print("ĐẠT  " if dat else "HỎNG ", f"{GOI[k]} {x:.2f}, {LOAI[loai]['ten']} {a}–{b}", "" if dat else "-> nhỏ quá" if x < a else "-> lớn quá", "(ước lượng)" if k in LOAI[loai].get("uoc", ()) else "")
    return ok


def do_dau(im, loai):
    """Ảnh đầu nền trong suốt, mặt trống hoặc có mắt mũi. Trả số đo và (hàng đỉnh tóc, hàng cằm, R), (mép trái mặt, bề rộng mặt, H) theo điểm ảnh."""
    a = np.asarray(im).astype(int)
    da = (a[..., :3].min(2) > LOAI[loai].get("da_toi", 150)) & (a[..., 0] > a[..., 2] + 4) & (a[..., 3] > 200) & (a[..., 0] - a[..., 1] < LOAI[loai].get("da_hong", 256))  # da_hong: tóc hồng thì chặn đỏ trội
    nhan, n = ndimage.label(da)
    to = ndimage.sum(da, nhan, range(1, n + 1))
    khoi = nhan == 1 + int(np.argmax(to))
    ys, xs = np.nonzero(khoi)
    da = khoi if LOAI[loai].get("mot_khoi") else np.isin(nhan, 1 + np.nonzero(to > 0.02 * to.max())[0])  # bỏ khuyên tai, đốm sáng; giữ má bị lọn tóc cắt rời
    tren, cam = np.percentile(ys, 0.1), ys.max()
    dinh = np.nonzero((a[..., 3] > 128).sum(1) > 6)[0][0]
    rau = LOAI[loai].get("rau")
    trai, phai = np.percentile(xs, 0.2), np.percentile(xs, 99.8)
    cao = (phai - trai) / giua(loai, "mat") if rau else cam - tren
    if rau:  # tai dính liền mặt thì chỉ lấy dải da chứa giữa mặt, không nhảy qua tóc mai sang tai
        def mep(y):
            x = int((trai + phai) / 2) - round(0.1 * (phai - trai))
            het = np.nonzero(~khoi[y, x:])[0]
            return x + het[0] - 1 if khoi[y, x] and len(het) else np.nonzero(khoi[y])[0].max()
    else:
        mep = lambda y: np.nonzero(khoi[y])[0].max()
    phai = min(phai, max(mep(round(tren + f * cao)) for f in (0.35, 0.4, 0.45) + (() if rau else (0.8,))))  # bỏ dải má luồn dưới tóc mai tới tai
    rong_mat = phai - trai
    H = rong_mat / giua(loai, "mat") if rau else cam - tren  # râu che cằm: suy H từ bề ngang mặt
    if rau:
        cam = tren + H
    hang = lambda f: np.ptp(np.nonzero(da[round(cam - f * H)])[0]) / H
    ngang = lambda y: np.ptp(np.nonzero(a[round(y), :, 3] > 128)[0])
    R = max(ngang(tren + f * H) for f in (0.3, 0.4, 0.5, 0.6)) if LOAI[loai].get("troc") else ngang(tren)  # trọc: không có tóc ở hàng chân tóc
    do = dict(toc=(tren - dinh) / H, dau=R / H) if rau else dict(ma=hang(0.155), cam=hang(0.08), mat=rong_mat / H, toc=(tren - dinh) / H, dau=R / H)
    return do, (dinh, cam, R), (trai, rong_mat, H)


def do_than(than, dinh, cam, R, y_than):
    """Thân nền trong suốt, cùng tỉ lệ với đầu; y_than: hàng đầu của ảnh thân trong hệ của đầu."""
    a = np.asarray(than)[..., 3] > 128
    r = np.array([np.ptp(np.nonzero(h)[0]) + 1 if h.any() else 0 for h in a])
    day = np.nonzero(r)[0][-1]
    c = round(cam - y_than)  # hàng ngang cằm
    cao = day - c
    return dict(so=(y_than + day - dinh) / (cam - dinh), vai=r[c + round(0.13 * cao)] / R, tay=r[c : c + round(0.6 * cao)].max() / R, vay=np.median(r[c + round(0.82 * cao) : c + round(0.9 * cao)]) / R)
