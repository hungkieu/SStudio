"""Khung và đơn cho dáng thêm của vai phụ: ra đòn, quỳ thua. Thân theo số đo của thân đứng đã duyệt (gau/vai/<vai>-than.png).
  E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8 shared/phim/khung/ve-dang-vai.py     ra out/nhan-vat-can-ve/dang-<vai>/ và bảng duyệt khung-dang-vai.png
Vẽ xong: tach-nen.py ra thu/phu-2/dang-<vai>.png, rồi `ve-dang-vai.py lap <vai> …`: thân ghi vào gau/vai/<vai>-than-ra-don.png, -quy.png, chỗ đặt ghi vào neo.json ("dang"),
dùng <Vai dang="ra-don">, <Vai dang="quy">. ve-vai.py dang chỉ hợp dáng đứng tay gọn: nó phóng theo cả bề cao, căn giữa theo cả bề ngang. Đơn vị: px trên ảnh thân, gốc là giữa cổ áo; x sang phải, y xuống. Mặt nhìn trái."""
import importlib.util
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage
from scipy.cluster.vq import kmeans2

DAY = Path(__file__).parent
_s = importlib.util.spec_from_file_location("g", DAY / "ve-goi-ha-nhan.py")
G = importlib.util.module_from_spec(_s)
_s.loader.exec_module(G)
LOP, RA = DAY.parent / "gau/vai", G.RA
K = 0.7  # px thân -> px trên khung
CX, CO = 545, 725  # giữa cổ áo trên ảnh thân, chung cho cả ba vai
# vay: nửa bề ngang gấu; cao: cổ áo tới đế giày; eo: nửa eo; tay: ống tay rộng hay bó
VAI = {
    "phan-dien": dict(cao=995, vay=298, eo=175, rong=1, don="chuong", chap=1,
        ao="deep plum-purple robe, wide crimson bands at collar, sash and sleeve hems, black inner collar, heavy wide sleeves",
        tay_don="a flat open hand, seen from the back: four fingers together pointing LEFT, the thumb along the upper edge", tay_quy="both hands joined in front of the chest, begging: one fist wrapped by the other hand, four fingers of the covering hand visible side by side, thumbs on top"),
    "dai-su-huynh": dict(cao=1192, vay=318, eo=112, rong=1, don="kiem", chap=0,
        ao="off-white robe with cobalt blue collar band, front band and sleeve lining, black inner collar, black belt with one small silver buckle, black wrist guards",
        tay_don="the sword-finger gesture: index and middle finger straight and pressed together pointing LEFT, the thumb folded over the two curled fingers", tay_quy="each hand lying palm down on its thigh, four fingers side by side, the thumb on the inner side"),
    "soi-do": dict(cao=1238, vay=345, eo=118, rong=0, don="dam", chap=0,
        ao="off-white crossed robe over a dark red undershirt, white sash over a wide dark red belt, black and red patterned arm guards, narrow sleeves",
        tay_don="a closed fist punching to the LEFT: four knuckles in front, the thumb folded across the fingers below", tay_quy="each hand lying palm down on its thigh, four fingers side by side, the thumb on the inner side"),
}


def doi(ds):
    return [(-x, y) for x, y in ds]


def than(t, v, ma, dang, cx, oy, k=K):
    m = G.V.VAI[ma]
    f = lambda p: (cx + p[0] * k, oy + p[1] * k)
    ao, vien, da = m["ao"], m["vien"], m["da"]
    B, e, h = v["cao"], v["eo"], v["vay"]
    t.hinh([(-44, -40), (44, -40), (44, 60), (-44, 60)], f, da, 4, False)  # cổ
    vai = [(-60, 0), (-150, 48), (-175, 130), (-e, 330)]
    if dang == "ra-don":
        for s in (-1, 1):
            t.hinh([(s * 75 - 65, B - 5), (s * 75 - 60, B - 50), (s * 75 + 60, B - 50), (s * 75 + 65, B - 5)], f, "#2b2b30")
        # tay sau: nắm đấm thu ở hông phải
        cx2 = [(120, 40), (175, 90), (270, 250), (250, 360), (150, 400), (110, 340), (170, 270), (130, 170)]
        t.hinh(cx2, f, ao)
        t.hinh(vai + [(-h, B - 85), (0, B - 58), (h, B - 85)] + doi(vai)[::-1], f, ao)
        y2 = 330 if v["rong"] else 215
        t.hinh([(-100, 30), (-190, 70), (-400, 90), (-470, 95), (-480 + (30 if v["rong"] else 0), y2), (-340, y2 - 25), (-190, 250), (-120, 230)], f, ao)
        if v["rong"]:
            t.hinh([(-450, 95), (-480, 95), (-460, y2 + 6), (-425, y2 - 6)], f, vien, 4, False)
        else:
            t.hinh([(-360, 95), (-480, 100), (-480, 205), (-360, 208)], f, vien, 4, False)
        t.bau(-530, 145, 52, 42, 0, f, k, da, 3)
        if v["don"] == "chuong":
            t.bau(-600, 145, 62, 32, 0, f, k, da, 3)
        elif v["don"] == "kiem":
            t.bau(-612, 125, 60, 17, 0, f, k, da, 3)
        t.bau(170, 385, 50, 42, 0, f, k, da, 3)
    else:
        yq = 800  # quỳ ngồi lên gót: cổ áo tới đất
        t.hinh([(h - 20, yq - 90), (h + 90, yq - 95), (h + 120, yq - 40), (h + 60, yq), (h - 20, yq)], f, "#2b2b30")
        t.hinh(vai + [(-e - 60, 480), (-h - 10, 640), (-h - 20, yq - 40), (-h + 60, yq), (h - 60, yq), (h + 40, yq - 40), (h, 600), (e + 40, 440)] + doi(vai)[::-1], f, ao)
        if v["chap"]:
            c = [(-120, 40), (-215, 190), (-235, 330), (-150, 470), (-60, 460), (-40, 330), (-50, 250), (-120, 250)]
            t.hinh(c, f, ao)
            t.hinh(doi(c), f, ao)
            t.bau(0, 290, 58, 52, 0, f, k, da, 3)
        else:
            c = [(-120, 40), (-190, 120), (-255, 330), (-235, 490), (-150, 490), (-150, 330), (-125, 200)]
            if v["rong"]:
                c = [(-120, 40), (-190, 120), (-290, 340), (-300, 520), (-140, 500), (-150, 330), (-125, 200)]
            for s, q in ((-1, c), (1, doi(c))):
                t.hinh(q, f, ao)
                t.bau(s * 190, 530, 60, 38, 0, f, k, da, 3)
    yd = 330
    if not (dang == "quy" and v["chap"]):
        t.hinh([(-e, yd), (e, yd), (e + 4, yd + 62), (-e - 4, yd + 62)], f, vien, 3, False)
    t.hinh([(-62, -8), (-20, 0), (60, 190), (0, 200)], f, vien, 3, False)
    t.hinh([(62, -8), (20, 0), (-60, 260), (0, 240)], f, vien, 3, False)


def co(a):  # mẩu cổ ở đỉnh thân: hàng đầu, giữa, bề ngang
    y = int(np.flatnonzero((a[..., 3] > 128).sum(1) > 20)[0])
    x = np.flatnonzero(a[y + 14, :, 3] > 128)
    return y, (x[0] + x[-1]) / 2, x[-1] - x[0]


def mau_co(a):  # màu da ở mẩu cổ
    y, x, w = co(a)
    o = a[y + 15 : y + 40, round(x - w / 4) : round(x + w / 4), :3]
    return np.median(o.reshape(-1, 3), 0)


def da_nhu(a, dich):  # đưa da (cổ, tay) về đúng màu da của thân đứng, giữ đậm nhạt
    goc = mau_co(a)
    hong = a[..., 0].astype(int) - a[..., 2] > 0.75 * (goc[0] - goc[2])  # da ấm hơn áo trắng ngà, độ sáng thì gần nhau
    gan = (np.abs(a[..., :3].astype(int) - goc).sum(2) < 55) & (a[..., 3] > 0) & hong
    n, k = ndimage.label(gan)
    m = np.isin(n, 1 + np.flatnonzero(ndimage.sum(gan, n, range(1, k + 1)) > 250))
    m = ndimage.binary_dilation(m, iterations=3) & (a[..., 0] > 150) & hong
    a[m, :3] = np.clip(a[m, :3] * (dich / goc), 0, 255)
    return a


def ao_nhu(a, dung):  # áo và viền: mỗi mảng màu dời về màu gần nó nhất trên thân đứng, kẻo đổi dáng giữa cảnh là nháy màu
    # không khớp phân bố từng kênh: đã thử, giày đen hóa xanh, đai đen hóa tím
    x, d = (z[z[..., 3] > 200][:, :3].astype(float) for z in (a, dung))
    tam, nhan = kmeans2(x[:: max(1, len(x) // 20000)], 8, seed=1, minit="++")
    tam = tam[np.bincount(nhan, minlength=8) > 0]
    d = d[:: max(1, len(d) // 40000)]
    doi = []
    for t in tam:
        gan = d[np.linalg.norm(d - t, axis=1) < 45]
        doi.append(np.median(gan, 0) - t if len(gan) > 50 else np.zeros(3))
    m = a[..., 3] > 0
    c = a[m][:, :3].astype(np.float32)
    w = np.stack([np.exp(-((c - t) ** 2).sum(1) / (2 * 25**2)) for t in tam], 1) + 1e-6
    a[m, :3] = np.clip(c + (w @ np.array(doi)) / w.sum(1, keepdims=True), 0, 255).round()
    return a


def lap(ma):
    a = np.asarray(Image.open(DAY.parent / f"thu/phu-2/dang-{ma}.png").convert("RGBA"))
    n, _ = ndimage.label(a[..., 3] > 40)
    manh = sorted((o for i, o in enumerate(ndimage.find_objects(n), 1) if (n[o] == i).sum() > 20000), key=lambda o: o[1].start)
    assert len(manh) == 2, f"{ma}: {len(manh)} mảnh, cần 2"
    dung = np.asarray(Image.open(LOP / f"{ma}-than.png").convert("RGBA"))
    y0, x0, w0 = co(dung)
    j = LOP / "neo.json"
    neo = json.loads(j.read_text(encoding="utf8"))
    ra, k = {}, None
    for ten, o in zip(("ra-don", "quy"), manh):
        m = ao_nhu(a[o].copy(), dung)
        m = da_nhu(m, mau_co(dung))
        m[..., 3] = np.minimum(m[..., 3], ndimage.uniform_filter(ndimage.grey_erosion(m[..., 3], size=3), 2))  # viền ngoài mảnh lại 1 px như dáng đứng
        y, x, w = co(m)
        k = k or (neo[ma]["dat"] - y0) / (m.shape[0] - y)  # hai thân vẽ cùng cỡ: dáng đứng định tỉ lệ
        im = Image.fromarray(m).convert("RGBa").resize((round(m.shape[1] * k), round(m.shape[0] * k)), Image.LANCZOS).convert("RGBA")
        im.save(LOP / f"{ma}-than-{ten}.png", optimize=True)
        ra[ten] = [round(x0 - x * k), round(y0 - y * k), im.width, im.height]
        print(ma, ten, f"phóng {k:.2f}, cổ rộng {w * k / w0:.2f} lần thân đứng", ra[ten])
    neo[ma]["dang"] = ra
    j.write_text(json.dumps(neo, indent=1), encoding="utf8")


PROMPT = """Create one landscape 3:2 picture for our own 2D web cartoon set in a Chinese xianxia world. It shows EXACTLY TWO separate paper-doll bodies of the same man, with clear empty space between them. Nothing touches the edge.

IMAGE 1 is the layout guide: copy position, size, proportions, pose and outlines exactly. It is flat on purpose; turn it into a finished drawing. IMAGE 2 is the finished drawing of this man, already in the series: match his robe, colours, contrast, line and number of folds exactly. IMAGE 3 shows another character of the series only to show how we draw hands and these poses: do not copy his clothes.

THE BODIES, left to right:
1. ATTACK. Standing, chest turned slightly to the left, the arm on the LEFT side thrust straight out to the left at shoulder height; the hand is {tay_don}. The other hand is a closed fist pulled back at the hip on the right side.
2. DEFEATED. Kneeling and sitting back on the heels, turned slightly to the left, shoulders dropped, the robe spread on the ground, the toe of one dark shoe showing at the right; {tay_quy}.
Both bodies have NO head and NO hair. At the top a short plain neck stub, cut straight, exactly like the body in IMAGE 2. Same size, same robe, same line on both.

CLOTHES: {ao}.
HANDS, the most important detail (the blobs in IMAGE 1 only mark where they are): every hand has exactly four fingers and one thumb, never more, never fewer, each finger clearly outlined, short and rounded, the thumb on the anatomically correct side, the wrist going straight into the sleeve.
LINES: thin, even dark contour as in IMAGE 2, inner lines thinner. Flat cel shading, two tones per area, few folds. No gradients, no texture, no single threads.

BACKGROUND: one perfectly flat solid green #00ff00, also in every gap between arm and body. No shadow, ground, glow, text or watermark.
"""

if __name__ == "__main__":
    if sys.argv[1:2] == ["lap"]:
        for x in sys.argv[2:]:
            lap(x)
        sys.exit()
    bang = Image.new("RGB", (1536, 3 * 760), "#d9c9a3")
    for i, (ma, v) in enumerate(VAI.items()):
        d = RA / f"dang-{ma}"
        d.mkdir(parents=True, exist_ok=True)
        t = G.To()
        than(t, v, ma, "ra-don", 540, 1000 - v["cao"] * K, K)
        than(t, v, ma, "quy", 1160, 1000 - 800 * K, K)
        t.luu(d / "1-hinh-dang.png")
        lop = [Image.open(LOP / f"{ma}-{x}.png").convert("RGBA") for x in ("sau", "than", "dau") if (LOP / f"{ma}-{x}.png").exists()]
        r = Image.new("RGBA", (2 * 1300, 2150), "white")
        r.alpha_composite(lop[1 if len(lop) == 3 else 0], (0, 0))
        for x in lop:
            r.alpha_composite(x, (1300, 0))
        r.convert("RGB").resize((1240, 1025), Image.LANCZOS).save(d / "2-hinh-da-ve.png")
        h = Image.new("RGB", (1500, 620), "white")
        ten = {"chuong": "tat", "kiem": "chi-tay", "dam": "chi-tay"}[v["don"]], "quy" if v["chap"] else "ngoi-thien"
        for j, x in enumerate(ten):
            q = Image.open(DAY.parent / f"gau/ha-nhan-4/{x}.png").convert("RGBA")
            q.thumbnail((720, 600))
            h.paste(q, (15 + 750 * j, 10), q)
        h.save(d / "3-ref-tay.png")
        (d / "prompt.txt").write_text(PROMPT.format(**v), encoding="utf8", newline="\n")
        # bảng duyệt: khung ghép đầu thật (đứng, ra đòn, quỳ)
        k = 0.4
        to = G.To()
        to.d.rectangle([0, 0, 9999, 9999], fill="#d9c9a3")
        than(to, v, ma, "ra-don", 740, 735 - v["cao"] * k, k)
        than(to, v, ma, "quy", 1240, 735 - 800 * k, k)
        o = to.im.resize((1536, 1024), Image.LANCZOS).convert("RGBA")
        nho = [x.resize((520, 860), Image.LANCZOS) for x in lop]
        dau, sau = nho[-1], nho[0] if len(lop) == 3 else None
        for cx, cao in ((740, v["cao"]), (1240, 800)):
            g = (round(cx - CX * k), round(735 - cao * k - CO * k))
            if sau:
                duoi = Image.new("RGBA", o.size)
                duoi.paste(sau, g, sau)
                nen = Image.new("RGBA", o.size, "#d9c9a3")
                m = np.abs(np.asarray(o.convert("RGB")).astype(int) - (217, 201, 163)).sum(2) > 12
                nen.alpha_composite(duoi)
                nen.paste(o, (0, 0), Image.fromarray((m * 255).astype("uint8")))
                o = nen
            o.paste(dau, g, dau)
        for x in nho:
            o.paste(x, (round(230 - CX * k), round(735 - v["cao"] * k - CO * k)), x)
        bang.paste(o.convert("RGB").crop((0, 0, 1536, 750)), (0, i * 760))
        print("đơn:", d)
    bang.save(RA / "khung-dang-vai.png")
