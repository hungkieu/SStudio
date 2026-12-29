# Vẽ bộ khung G1..G9 đính kèm cho prompt trọn gói của Hà Nhân (../PROMPTS-HA-NHAN.md): đầu, 16 dáng thân, 3 tay rời.
#   E:\Git\F5-TTS\.venv\Scripts\python.exe shared/phim/khung/ve-bo.py
# Mỗi ảnh 1536x1024, thân cùng cỡ với ảnh thân 1024x1536 (cổ tới đất 850px). Ra ha-nhan/bo/*.png và bo.json (điểm cổ, vai từng dáng, dùng khi lắp).
# Dáng mới: ghi góc từng xương (độ, 0 = sang phải, 90 = xuống, 180 = sang trái, 270 = lên), độ dài xương tự đúng. Thêm số thứ hai để rút ngắn khi xương hướng về người xem.
import importlib.util
import json
import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

DAY = Path(__file__).parent
RA = DAY / "ha-nhan/bo"
RA.mkdir(exist_ok=True)


def nap(ten):  # tên file có gạch nối nên không import thẳng được; nạp không vẽ gì: file nào cũng chỉ vẽ khi chạy trực tiếp
    s = importlib.util.spec_from_file_location(ten.replace("-", "_"), DAY / f"{ten}.py")
    m = importlib.util.module_from_spec(s)
    s.loader.exec_module(m)
    return m


X, M = nap("ve-xuong"), nap("ve-mu")
R, C, DAT = 1536, 1024, 985
DAI = {"khuyu": 190, "co_tay": 130, "ban_tay": 62, "goi": 198, "co_chan": 196, "mui_chan": 100}
CHAN = {"xa": (93, 93, 156), "gan": (82, 84, 152)}  # hai chân đứng thường

# tên: lung = góc sống lưng (90 = thẳng, nhỏ hơn = chúi về trái, lớn hơn = ngả ra sau), tay và chân mỗi bên 3 góc.
# sau: tay khuất sau lưng; truoc: cả hai tay nằm trước ngực; bo: bên không vẽ tay; vat: đồ cầm
DANG = {
    "dung": dict(goc="dung", sau=("xa", "gan")),
    "thieu-tay": dict(goc="dung", sau=("gan",), bo="xa"),
    "quay-lung": dict(lung=90, tay=dict(xa=(117, 21, 14), gan=(63, 160, 166)), chan=dict(xa=(93, 92, (200, 0.5)), gan=(86, 88, (200, 0.5))), truoc=True),
    "ngoi": dict(goc="ngoi"),
    "doc-lich": dict(goc="ngoi", tay=dict(xa=(120, (-20, 0.7), (270, 0.5)), gan=(95, (215, 0.8), (270, 0.5))), truoc=True, vat="sach"),
    "co-ro": dict(lung=72, tay=dict(xa=(120, 62, 40), gan=(112, 172, 190)), chan=dict(xa=(208, 100, 172), gan=(203, 97, 168)), truoc=True),
    "vai-chao": dict(lung=84, tay=dict(xa=(115, -25, (-30, 0.6)), gan=(95, 205, (205, 0.6))), chan=CHAN, truoc=True),
    "khoanh-tay": dict(lung=91, tay=dict(xa=(100, 0, -5), gan=(82, 185, 180)), chan=CHAN, truoc=True),
    "nhun-vai": dict(lung=90, tay=dict(xa=(110, (195, 0.75), 205), gan=(70, (-15, 0.75), -25)), chan=CHAN),
    "giat-lui": dict(lung=100, tay=dict(xa=(150, 278, 270), gan=(30, 266, 270)), chan=dict(xa=(112, 82, 168), gan=(68, 86, 160))),
    "ron-ren": dict(lung=80, tay=dict(xa=(118, 300, 150), gan=(84, 228, 150)), chan=dict(xa=(135, 72, 125), gan=(84, 62, 118)), truoc=True),
    "dung-do": dict(lung=90, tay=dict(xa=(97, 92, 90), gan=(83, 88, 90)), chan=dict(xa=(91, 91, 156), gan=(89, 89, 152))),
    "chay": dict(lung=76, tay=dict(xa=(140, 225, 235), gan=(35, 115, 130)), chan=dict(xa=(158, 80, 165), gan=(68, (20, 0.75), 78))),
    "khung-lai": dict(lung=98, tay=dict(xa=(118, (165, 0.6), (175, 0.7)), gan=(62, (15, 0.6), (0, 0.7))), chan=dict(xa=((160, 0.85), 98, 172), gan=(86, 89, 158))),
    "dam": dict(lung=80, tay=dict(xa=(178, (180, 0.85), 180), gan=(80, 185, 185)), chan=dict(xa=(128, 92, 170), gan=(66, 80, 155))),
    "da": dict(lung=100, tay=dict(xa=(140, 300, 290), gan=(75, 225, 235)), chan=dict(xa=((200, 0.88), (194, 0.85), 268), gan=(92, 90, 158))),
}
ANH = {"G2-dung": ["dung", "thieu-tay", "quay-lung"], "G3-ngoi": ["ngoi", "doc-lich"], "G4-noi": ["vai-chao", "khoanh-tay", "dung-do"], "G5-so": ["giat-lui", "khung-lai"],
       "G6-biet-than": ["co-ro", "nhun-vai"], "G7-chay": ["chay", "ron-ren"], "G8-danh": ["dam", "da"]}


def di(p, goc, dai):
    goc, k = goc if isinstance(goc, tuple) else (goc, 1)
    a = math.radians(goc)
    return (p[0] + dai * k * math.cos(a), p[1] + dai * k * math.sin(a))


def dung_xuong(d):  # tọa độ các khớp, gốc ở cổ
    goc = d.get("goc")
    if goc:  # dáng người dùng đã duyệt: lấy nguyên tọa độ từ ve-xuong.py
        _, than, ben, _ = X.DANG[goc]
        cx, cy = X.NEO["than"][than]["co"]
        ben = {t: {k: (x - cx, y - cy) for k, (x, y) in b.items()} for t, b in ben.items()}
        hong = tuple((ben["xa"]["hong"][i] + ben["gan"]["hong"][i]) / 2 for i in (0, 1))
    else:
        a = math.radians(d["lung"] - 90)
        xoay = lambda x, y: (x * math.cos(a) - y * math.sin(a), x * math.sin(a) + y * math.cos(a))
        ben = {"xa": {"vai": xoay(-118, 78), "hong": xoay(-62, 378)}, "gan": {"vai": xoay(122, 78), "hong": xoay(68, 378)}}
        hong = xoay(3, 378)
    for t, b in ben.items():
        for dau, chuoi, goc3 in (("vai", ("khuyu", "co_tay", "ban_tay"), d.get("tay")), ("hong", ("goi", "co_chan", "mui_chan"), d.get("chan"))):
            p = b[dau]
            for k, g in zip(chuoi, goc3[t] if goc3 else ()):
                p = b[k] = di(p, g, DAI[k])
    return ben, hong


def ve(v, d, ben, hong, ox, oy):
    T = lambda p: (p[0] + ox, p[1] + oy)
    ben = {t: {k: T(p) for k, p in b.items()} for t, b in ben.items()}
    co, hong, sau, truoc = T((0, 0)), T(hong), d.get("sau", ()), d.get("truoc")
    tay = {t: b for t, b in ben.items() if t != d.get("bo")}
    lop = lambda t: "truoc" if truoc or (t == "gan" and t not in sau) else "sau"
    khoi_tay = lambda n: [X.khoi(v, b[a], b[z], day) for t, b in tay.items() if lop(t) == n for a, z, day in reversed(X.TAY)]
    khoi_tay("sau")
    for b in ben.values():
        for a, z, day in reversed(X.CHAN):
            X.khoi(v, b[a], b[z], day)
    giua = lambda t: tuple(co[i] + (hong[i] - co[i]) * t for i in (0, 1))
    X.khoi(v, co, giua(0.25), 104)
    X.khoi(v, giua(0.45), giua(0.80), 280)
    khoi_tay("truoc")
    if d.get("vat") == "sach":
        x, y = (ben["xa"]["ban_tay"][0] + ben["gan"]["ban_tay"][0]) / 2, (ben["xa"]["ban_tay"][1] + ben["gan"]["ban_tay"][1]) / 2 - 22
        v.polygon([(x, y + 62), (x - 105, y + 42), (x - 105, y - 78), (x, y - 58), (x + 105, y - 78), (x + 105, y + 42)], fill="#f3d98b", outline="#555555", width=5)
        v.line([(x, y - 58), (x, y + 62)], fill="#555555", width=5)
    for t, b in ben.items():
        mau = X.XA if t == "xa" else X.GAN
        for a, z, _ in X.CHAN + (X.TAY if t in tay else []):
            X.xuong(v, b[a], b[z], mau, t in sau and a in ("vai", "khuyu", "co_tay"))
    for p, q in ((co, hong), (ben["xa"]["hong"], ben["gan"]["hong"]), (co, ben["xa"]["vai"]), (co, ben["gan"]["vai"])):
        X.xuong(v, p, q, X.GIUA)
    X.khop(v, co, X.GIUA)
    for t, b in ben.items():
        for k, p in b.items():
            if t in tay or k not in ("khuyu", "co_tay", "ban_tay"):
                X.khop(v, p, X.XA if t == "xa" else X.GAN)
    return {"co": co, "vai_xa": ben["xa"]["vai"], "vai_gan": ben["gan"]["vai"]}


def nen():
    im = Image.new("RGB", (R, C), "white")
    return im, ImageDraw.Draw(im)


def luu(im, ten):
    ImageDraw.Draw(im).text((14, 10), f"GUIDE {ten[:2]}", fill="#b0b0b0", font=ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 26))
    im.save(RA / f"{ten}.png", optimize=True)


if __name__ == "__main__":  # ve-vo-luong-tong.py nạp file này để dùng lại cách vẽ xương
    neo = {}
    for ten, ds in ANH.items():
        im, v = nen()
        hinh = []
        for t in ds:
            ben, hong = dung_xuong(DANG[t])
            diem = [p for ten_ben, b in ben.items() for k, p in b.items() if not (ten_ben == DANG[t].get("bo") and k in ("khuyu", "co_tay", "ban_tay"))]
            xs = [p[0] for p in diem] + [hong[0] - 140, hong[0] + 140]
            hinh.append((t, ben, hong, min(xs) - 38, max(xs) + 38, max([p[1] for p in diem]) + 34))
        ho = (R - sum(h[4] - h[3] for h in hinh)) / (len(hinh) + 1)
        print(ten, [round(h[4] - h[3]) for h in hinh], f"hở {ho:.0f}px")
        assert ho >= 20, f"{ten}: các dáng rộng quá khổ, khoảng hở chỉ còn {ho:.0f}px"
        x = ho
        neo[ten] = {}
        for t, ben, hong, trai, phai, day in hinh:
            neo[ten][t] = {k: [round(c) for c in p] for k, p in ve(v, DANG[t], ben, hong, x - trai, DAT + 20 - day).items()}
            x += phai - trai + ho
        luu(im, ten)

    dau, v = nen()  # G1: đầu góc chéo và đầu nhìn từ sau, cùng cỡ 462px
    dau.paste(M.ve(768, 1024, 370, 850, 0.497), (0, 0))
    dau.paste(M.ve_lung(768, 1024, 380, 850, 0.497), (768, 0))
    luu(dau, "G1-dau")
    neo["G1-dau"] = {"cheo": {"co": [370, 850]}, "lung": {"co": [1148, 850]}}
    luu(X.ve_tay(), "G9-tay")
    neo["G9-tay"] = {k: {"vai_xa": [440 + 512 * i, 470]} for i, k in enumerate(("chi", "xoe", "dam"))}
    (RA / "bo.json").write_text(json.dumps(neo, indent=1) + "\n", encoding="utf8", newline="\n")
    print("đã vẽ", len(neo), "khung,", sum(len(a) for a in ANH.values()), "dáng thân")
