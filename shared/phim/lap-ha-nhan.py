"""Cắt từng dáng Hà Nhân từ thu/ha-nhan/G1..G9.png, kéo lùn và béo theo mức đã duyệt, ghi gau/ha-nhan/*.png + neo.json.
Chạy: E:/Git/F5-TTS/.venv/Scripts/python.exe shared/phim/lap-ha-nhan.py   (ảnh nào chưa có thì bỏ qua, có thêm thì chạy lại)
Đầu và mũ giữ nguyên cỡ, chỉ thân bị kéo."""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

GOC = Path(__file__).parent
ANH, RA = GOC / "thu/ha-nhan", GOC / "gau/ha-nhan"
BEO, LUN = 1.22, 0.74  # mức 3, người dùng chọn 29/12/2026: cao 2,4 đầu
CO_TAY = 0.95  # tay rời xoay được nên phóng đều hai chiều, căn (1,22 x 0,74)
CAM = 16  # cằm đè lên đỉnh cổ bao nhiêu px, tính trên thân đã kéo
# Tờ sáu dáng vẽ lùn sẵn (đơn out/dat-hinh/ha-nhan-hanh-dong), chỉ phóng đều. co: đỉnh cổ trên ảnh 1536x1024;
# goc, lat: góc và chiều đầu theo thân; truoc: vùng tay đè lên đầu (x0, y0, x1, y1)
PHONG = 1.57
HANH_DONG = {
    "bo": dict(co=(134, 166), goc=-16),
    "quy": dict(co=(704, 94)),
    "nam": dict(co=(990, 280), goc=-58, lat=True),
    "om-chan": dict(co=(206, 650), goc=-6),
    "nhay": dict(co=(673, 562), truoc=[(540, 535, 636, 670), (710, 535, 815, 660)]),
    "chi-thang": dict(co=(1244, 568)),
}
CO = json.loads((GOC / "khung/ha-nhan/bo/bo.json").read_text(encoding="utf8"))


def cat(f):
    """Tách ảnh thành từng hình rời: danh sách (hộp, ảnh RGBA cắt sát), trái sang phải."""
    a = np.asarray(Image.open(f).convert("RGBA").resize((1536, 1024))).copy()
    a[a[..., 3] < 10] = 0  # bụi gần như trong suốt
    nhan, _ = ndimage.label(a[..., 3] > 0)
    ra = []
    for i, (sy, sx) in enumerate(ndimage.find_objects(nhan), 1):
        m = nhan[sy, sx] == i
        if m.sum() > 4000:
            ra.append(((sx.start, sy.start), Image.fromarray(a[sy, sx] * m[..., None].astype("uint8"))))
    return sorted(ra, key=lambda r: r[0][0])


def keo(anh, rx, ry):  # nhân alpha trước khi co giãn, tránh viền trắng
    return anh.convert("RGBa").resize((round(anh.width * rx), round(anh.height * ry)), Image.LANCZOS).convert("RGBA")


def lap():
    RA.mkdir(parents=True, exist_ok=True)
    neo = {"dau": {}, "than": {}, "tay": {}}
    for khung, dang in CO.items():
        f = ANH / f"{khung[:2]}.png"
        if not f.exists():
            print(f"bỏ qua {khung}: chưa có {f.name}")
            continue
        hinh = cat(f)
        assert len(hinh) == len(dang), f"{f.name}: {len(hinh)} hình, cần {len(dang)}"
        for (ten, d), ((x0, y0), anh) in zip(dang.items(), hinh):
            if khung.startswith("G1"):
                x, y = d["co"]
                neo["dau"][ten] = {"neo": [x - x0, y - y0]}
                anh.save(RA / f"dau-{ten}.png")
            elif khung.startswith("G9"):
                x, y = d["vai_xa"]
                keo(anh, CO_TAY, CO_TAY).save(RA / f"tay-{ten}.png")
                neo["tay"][ten] = {"neo": [round((x - x0) * CO_TAY), round((y - y0) * CO_TAY)]}
            else:
                # đỉnh cổ đo trên ảnh thật, quanh điểm cổ của khung
                a = np.asarray(anh)[..., 3] > 128
                gx = d["co"][0] - x0
                cot = a[:, max(gx - 45, 0) : gx + 45]
                dinh = int(np.argmax(cot.any(1)))
                hang = np.flatnonzero(cot[dinh + 12]) + max(gx - 45, 0)
                co = [round(float(hang.mean()) * BEO), round(dinh * LUN) + CAM]
                t = keo(anh, BEO, LUN)
                t.save(RA / f"{ten}.png")
                neo["than"][ten] = {"co": co, "dat": t.height}
                if ten == "thieu-tay":
                    neo["than"][ten]["vai"] = [round((d["vai_xa"][0] - x0) * BEO) + 10, round((d["vai_xa"][1] - y0) * LUN) + 24]  # canh tay: vai tay nằm dưới vai áo
                print(f"{ten}: {t.width}x{t.height}, cổ {co}, lệch khung {hang.mean() - gx:+.0f}px")
    f = ANH / "hanh-dong-1-tach.png"
    if f.exists():
        hinh = cat(f)
        for ten, d in HANH_DONG.items():
            x, y = d["co"]
            (x0, y0), anh = next(h for h in hinh if h[0][0] <= x < h[0][0] + h[1].width and h[0][1] - 5 <= y < h[0][1] + h[1].height)
            t = keo(anh, PHONG, PHONG)
            t.save(RA / f"{ten}.png")
            neo["than"][ten] = {"co": [round((x - x0) * PHONG), round((y - y0) * PHONG) + CAM], "dat": t.height, **{k: d[k] for k in ("goc", "lat") if k in d}}
            if "truoc" in d:
                a = np.asarray(anh).copy()
                giu = np.zeros(a.shape[:2], bool)
                for u0, v0, u1, v1 in d["truoc"]:
                    giu[max(v0 - y0, 0) : v1 - y0, max(u0 - x0, 0) : u1 - x0] = True
                a[~giu] = 0
                keo(Image.fromarray(a), PHONG, PHONG).save(RA / f"{ten}-truoc.png")
                neo["than"][ten]["truoc"] = True
            print(f"{ten}: {t.width}x{t.height}")
    (RA / "neo.json").write_text(json.dumps(neo, indent=1), encoding="utf-8")


def do_mau():  # ChatGPT vẽ mỗi ảnh lệch màu một chút: in ra để biết có phải kéo về không
    for f in sorted(ANH.glob("G[2-8].png")):
        p = np.asarray(Image.open(f).convert("RGBA")).reshape(-1, 4).astype(int)
        p = p[p[:, 3] > 250][:, :3]
        r, g, b = p.T
        vung = {"áo": (b - r > 15) & (r > 55) & (r < 100), "xám": (abs(r - b) < 14) & (r > 150) & (r < 195), "da": (r > 215) & (g > 200)}
        print(f.name, {k: np.median(p[v], 0).astype(int).tolist() for k, v in vung.items()})


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    lap()
    do_mau()
