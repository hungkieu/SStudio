"""Khung góc mặt và dáng ngoài chính diện, số đo từ videoexample_4 (29/12/2026). <python F5> -X utf8 shared/phim/khung/ve-goc.py
  goc/nhi-su-ty-goc.png   ba đầu: chính diện, nghiêng hẳn, sau lưng (đính kèm Gemini)
  goc/ha-nhan-dang.png    ba thân: ngồi xổm nhìn từ trước, bò bốn chân, tì khuỷu lên bệ
  goc/ha-nhan-xom.png     ngồi xổm nhìn từ sau, tách lớp: mông, thân kèm tay, chân; hai cụm khói
  goc/dan-lang-xom.png    dân làng cùng dáng: mông, thân kèm tay, đầu búi khăn, đầu tóc bạc (áo ông lão đổi màu bằng code, chân dùng chung)
  ve-goc.py mong <ảnh>    chấm đường viền lớp mông đã tách nền
  goc/<mảnh>.png          từng mảnh nền trong, ChumDau.tsx dùng tạm tới khi có hình vẽ
Đơn vị đầu: H = 300, gốc (0, 0) ở cằm, y âm là lên. Đơn vị thân: gốc ở cổ, đầu Hà Nhân rộng 493."""
import importlib.util
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

O = Path(__file__).parent
s = importlib.util.spec_from_file_location("vai", O / "ve-vai.py")
V = importlib.util.module_from_spec(s)
s.loader.exec_module(V)
RA = O / "goc"
S = 1100
DA, TOC, MAI, HOA = "#fdf1ea", "#8d8a92", "#6d6a72", "#ffffff"
AO, VIEN, TRONG, GIAY = "#2d384e", "#4a5873", "#3f4046", "#2b2b30"


class Giay:
    """Một mảnh: vẽ mảng cong hoặc thẳng, gốc tọa độ (ox, oy)."""

    def __init__(self, ox=S // 2, oy=S // 2):
        self.o, self.im = np.array([ox, oy]), Image.new("RGBA", (S, S))
        self.d = ImageDraw.Draw(self.im)

    def m(self, mau, *ds, muot=True):
        V.mang(self.d, [tuple(np.array(p) + self.o) for p in ds], mau, muot)
        return self

    def tron(self, mau, x, y, rx, ry=None):
        return self.m(mau, *[(x + rx * np.cos(t), y + (ry or rx) * np.sin(t)) for t in np.linspace(0, 2 * np.pi, 10, endpoint=False)])

    def net(self, *ds, day=4, mau=V.NET):
        self.d.line([tuple(np.array(p) + self.o) for p in V.cong(ds + ds[::-1])[: len(ds) * 12 - 11]], fill=mau, width=day)
        return self

    def dan(self, anh, x, y, rong, xoay=0, lat=False):
        g = anh.crop(anh.getbbox())
        g = g.transpose(Image.FLIP_LEFT_RIGHT) if lat else g
        g = g.resize((round(rong), round(rong * g.height / g.width)), Image.LANCZOS).rotate(xoay, Image.BICUBIC, expand=True)
        self.im.alpha_composite(g, (round(self.o[0] + x - g.width / 2), round(self.o[1] + y - g.height / 2)))
        return self

    def cat(self):
        return self.im.crop(self.im.getbbox())


def mat_roi():  # mắt, mày phía gần của nhị sư tỷ, cắt từ mặt đã vẽ
    g = Image.open(O.parent / "mat-ve/nu-lanh/nu-lanh-nhat-1.png").convert("RGBA")
    x = round(g.width * 0.46)
    return g.crop((x + 34, 50, g.width, 130)), g.crop((x + 30, 0, g.width, 26))


def dau_chinh_dien():
    g, (mat, may) = Giay(oy=800), mat_roi()
    for x in (-105, 105):
        g.tron(TOC, x, -520, 72, 52)
    g.tron(TOC, 0, -545, 96, 66)
    # khối tóc rộng 1,43 H, cao 0,63 H trên chân tóc; ôm sát má
    g.m(TOC, (0, -500), (-120, -480), (-195, -400), (-216, -290), (-212, -180), (-180, -110), (-130, -110), (130, -110), (180, -110), (212, -180), (216, -290), (195, -400), (120, -480))
    # mặt: rộng 0,90 H ở mắt, 0,62 ở mức miệng, 0,42 gần cằm
    g.m(DA, (0, -286), (-70, -300), (-118, -250), (-134, -150), (-126, -92), (-93, -46), (-62, -22), (-24, -3), (0, 0), (24, -3), (62, -22), (93, -46), (126, -92), (134, -150), (118, -250), (70, -300))
    for k in (-1, 1):
        g.m(MAI, (k * 112, -290), (k * 142, -200), (k * 138, -90), (k * 122, 20), (k * 150, -90), (k * 162, -210))
        g.dan(mat, k * 71, -146, 88, k * 8, k < 0).dan(may, k * 74, -196, 92, k * 8, k < 0)
    g.net((3, -120), (-2, -98), (2, -90)).net((-16, -48), (0, -45), (16, -48), day=5, mau="#5a3a40")
    return g.tron(HOA, -190, -400, 42).tron(HOA, 188, -410, 26).cat()


def dau_nghieng():  # nhìn sang trái; mũi nhô 0,11 H, mặt sâu 0,61 H, khối tóc sâu 1,45 H
    g, (mat, may) = Giay(oy=800), mat_roi()
    g.tron(TOC, 200, -520, 88, 62).tron(TOC, 110, -512, 66, 50).tron(TOC, 286, -480, 60, 50)
    g.m(TOC, (60, -494), (-10, -440), (-50, -350), (-62, -300), (0, -250), (110, -90), (180, -40), (300, -70), (362, -160), (378, -290), (340, -410), (240, -486), (140, -504))
    g.m(DA, (-62, -296), (-70, -240), (-60, -196), (-54, -172), (-72, -146), (-90, -128), (-70, -108), (-50, -98), (-54, -84), (-60, -76), (-52, -66), (-57, -56), (-46, -44), (-44, -22), (-30, -4), (-4, 0), (50, -14), (104, -40), (122, -80), (120, -180), (90, -240), (30, -290), (-20, -306), muot=True)
    g.m(MAI, (52, -280), (116, -200), (128, -90), (112, 30), (142, -80), (142, -200))
    g.m(DA, (150, -170), (182, -184), (198, -150), (186, -112), (160, -98))
    g.dan(mat, -8, -160, 66, -4, True).dan(may, -12, -206, 72, -10, True)
    return g.net((-48, -70), (-30, -66), (-20, -68), day=5, mau="#5a3a40").tron(HOA, 214, -380, 44).cat()


def dau_sau():
    g = Giay(oy=640)
    g.m(DA, (-150, -170), (-172, -150), (-168, -110), (-146, -96)).m(DA, (150, -170), (172, -150), (168, -110), (146, -96))
    for x in (-105, 105):
        g.tron(TOC, x, -520, 72, 52)
    g.tron(TOC, 0, -545, 96, 66)
    g.m(MAI, (0, -200), (-130, -160), (-150, 0), (-138, 200), (-120, 380), (-70, 410), (-30, 380), (0, 420), (40, 382), (76, 412), (120, 376), (140, 200), (150, 0), (130, -160))
    g.m(TOC, (0, -500), (-120, -480), (-195, -400), (-212, -290), (-200, -160), (-140, -80), (0, -50), (140, -80), (200, -160), (212, -290), (195, -400), (120, -480))
    return g.tron(HOA, -178, -400, 40).tron(HOA, 180, -404, 26).m("#c9ccd6", (-60, -330), (0, -300), (60, -330), (54, -250), (0, -274), (-54, -250)).cat()


def nam_dam(g, x, y, r=34):
    return g.tron(DA, x, y, r, r * 0.86).net((x - r * 0.3, y - r * 0.2), (x + r * 0.2, y - r * 0.05))


# Ngồi xổm chúi về phía đám khói, nhìn từ sau, đọc theo đường viền ở videoexample_4 giây 984. Từ dưới lên: chân, đầu, thân kèm tay, mông.
# Mọi lớp vẽ trên cùng một khung XOM, gốc ở giữa hai bàn chân, nên chồng lên nhau là khớp và nhún riêng được.
XOM = (400, 1050)


def xom_chan():
    g = Giay(*XOM)
    for k in (-1, 1):
        g.m("#f4f4f4", (k * 200, -190), (k * 90, -190), (k * 104, -76), (k * 178, -70))
        g.m(GIAY, (k * 106, -110), (k * 176, -104), (k * 178, -62), (k * 226, -58), (k * 242, -28), (k * 194, 14), (k * 150, 2), (k * 84, -48))
        g.net((k * 86, -42), (k * 148, 2), (k * 194, 14), (k * 238, -22), day=7, mau="#ffffff")
    return g.im


def xom_than(ao=AO, tay_ao=VIEN):  # chỉ là mảng vai và ống tay ló ra sau mông; cẳng tay, nắm đấm trần
    g = Giay(*XOM)
    g.m(DA, (270, -330), (290, -268), (326, -250), (384, -300), (410, -312), (446, -326), (456, -372), (420, -410), (382, -390), (376, -354))
    g.m(ao, (-60, -480), (0, -500), (90, -508), (190, -520), (286, -518), (318, -486), (346, -410), (372, -334), (320, -312), (262, -300), (150, -260), (0, -300))
    g.m(tay_ao, (366, -356), (374, -330), (270, -298), (262, -324), muot=False)
    return g.net((262, -440), (256, -390), (262, -350)).im


def xom_mong(ao=AO, vien=VIEN, dai="#23262f", va=None):  # hai múi có khe ở trên, eo thót, tà áo ngắn xoè ở dưới
    g = Giay(*XOM)
    g.m(vien, (-268, -190), (-280, -122), (-160, -96), (-40, -80), (100, -84), (200, -116), (278, -158), (262, -206), (0, -240))
    g.m(ao, (-34, -478), (-80, -506), (-148, -518), (-222, -484), (-270, -400), (-272, -330), (-252, -270), (-268, -210), (-272, -172), (-140, -138), (-24, -112), (110, -146), (268, -194), (268, -232), (246, -262), (262, -310), (268, -372), (240, -440), (176, -494), (100, -514), (24, -504))
    g.net((-34, -480), (-26, -440), (-34, -396), (-30, -366), day=6)
    g.m(dai, (-256, -284), (-120, -252), (0, -246), (130, -254), (250, -282), (254, -258), (130, -228), (0, -220), (-120, -226), (-258, -258))
    g.net((-150, -222), (-162, -184), (-168, -152)).net((120, -224), (134, -190), (140, -164))
    if va:  # miếng vá khâu vụng trên một múi, nét riêng của Hà Nhân
        g.m(va, (72, -432), (168, -446), (182, -352), (82, -340), muot=False)
        for x, y in ((84, -440), (120, -446), (156, -450), (80, -338), (118, -342), (160, -346)):
            g.net((x, y - 10), (x + 4, y + 12))
    return g.im


def xom_ngoai():  # ngồi xổm quay về phía máy, ngoái đầu nhìn lên; hai tay buông giữa hai gối
    g = Giay(oy=250)
    for k in (-1, 1):
        g.m(GIAY, (k * 90, 446), (k * 120, 410), (k * 190, 420), (k * 250, 458), (k * 236, 480), (k * 96, 480))
    g.m(AO, (-70, 4), (-176, 50), (-236, 160), (-270, 300), (-276, 400), (-140, 424), (0, 412), (140, 424), (276, 400), (270, 300), (236, 160), (176, 50), (70, 4))
    for k in (-1, 1):
        g.m(TRONG, (k * 60, 210), (k * 190, 200), (k * 236, 290), (k * 200, 400), (k * 110, 420), (k * 50, 330))
        g.m(AO, (k * 150, 60), (k * 214, 150), (k * 196, 250), (k * 96, 320), (k * 48, 290), (k * 110, 200))
        nam_dam(g, k * 44, 324)
    return g.m(VIEN, (-64, -2), (-34, -6), (50, 170), (14, 190), muot=False).m(VIEN, (64, -2), (34, -6), (-52, 200), (-16, 220), muot=False).cat()


def bo():  # bò bốn chân, đầu bên trái; mông là khối tròn cao nhất, thân võng xuống
    g = Giay(ox=330, oy=420)
    g.m(TRONG, (70, 40), (140, 40), (140, 200), (66, 200)).tron(DA, 100, 214, 40, 34)
    g.m("#f4f4f4", (420, 120), (520, 120), (600, 200), (590, 236), (440, 226))
    g.m(GIAY, (560, 190), (620, 176), (664, 214), (650, 250), (560, 244))
    g.m(AO, (-10, -60), (60, -86), (180, -50), (320, -70), (400, 60), (320, 120), (150, 90), (20, 90))
    g.m(VIEN, (300, 120), (560, 90), (590, 140), (470, 214), (330, 196))
    g.m(AO, (270, -90), (320, -180), (420, -214), (520, -176), (576, -80), (572, 40), (590, 120), (470, 176), (330, 160), (270, 60))
    g.net((548, -130), (500, -70), (512, 0), day=6)
    g.m("#23262f", (262, -76), (290, -98), (318, 40), (330, 158), (304, 160), (276, 60))
    g.m(AO, (0, -40), (80, -44), (88, 90), (66, 200), (-20, 200), (-20, 80))
    return nam_dam(g, 20, 222, 46).cat()


def ti_khuyu():  # chỉ nửa trên: hai khuỷu tì lên bệ, bàn tay chồng nhau; cắt ngang ở mép bệ
    g = Giay(oy=300)
    g.m(AO, (-70, 4), (-180, 40), (-226, 130), (-230, 260), (0, 270), (230, 260), (226, 130), (180, 40), (70, 4))
    g.m(TRONG, (-50, 0), (50, 0), (70, 240), (-70, 240)).m(VIEN, (-64, -2), (-34, -6), (40, 170), (4, 190), muot=False).m(VIEN, (64, -2), (34, -6), (-42, 190), (-6, 210), muot=False)
    for k in (-1, 1):
        g.m(AO, (k * 176, 70), (k * 290, 190), (k * 336, 270), (k * 270, 304), (k * 60, 296), (k * 50, 232), (k * 180, 226))
    return nam_dam(nam_dam(g, 44, 262, 40), -36, 268, 42).cat()


def dau_dan(toc, khan, bac=False):  # nhìn từ sau chếch sang phải: thấy tai và một dải má; cùng khung XOM với thân
    g = Giay(*XOM)
    g.m(DA, (440, -700), (496, -676), (490, -590), (470, -520), (486, -450), (430, -362), (320, -340), (280, -440))
    g.m(toc, (12, -470), (0, -600), (30, -720), (112, -806), (260, -866), (390, -826), (474, -734), (484, -676), (440, -640), (416, -540), (392, -566), (356, -500), (352, -390), (200, -380))
    g.m(DA, (396, -552), (430, -540), (430, -470), (404, -432), (370, -450), (368, -520)).net((398, -528), (412, -500), (404, -462))
    g.m(toc, (104, -830), (92, -920), (130, -984), (220, -986), (258, -920), (254, -830), (180, -806))
    g.m(khan, (98, -846), (180, -826), (262, -862), (268, -824), (182, -786), (102, -804))
    if bac:
        for a, b in (((40, -960), (330, -870)), ((30, -900), (340, -900))):
            g.net(a, ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), b, day=12, mau="#4a3f42")
        g.m(khan, (104, -820), (60, -790), (24, -720), (66, -700), (120, -740), (140, -800))
        return g.im
    return g.m(khan, (12, -756), (130, -690), (260, -668), (400, -688), (490, -742), (498, -690), (400, -634), (250, -614), (110, -642), (4, -704)).im


def khoi(hat):
    r, g = np.random.default_rng(hat), Giay()
    ds = [(t, r.uniform(0.86, 1.12)) for t in np.linspace(0, 2 * np.pi, 11, endpoint=False)]
    for t, k in ds:
        g.tron("#e9ecec", 330 * k * np.cos(t), 190 * k * np.sin(t), 120 * k, 92 * k)
    g.d.polygon([tuple(g.o + (360 * k * np.cos(t), 215 * k * np.sin(t))) for t, k in ds], fill="#e9ecec")
    for t, k in ds[::3]:
        g.d.ellipse([*(g.o + (190 * np.cos(t) - 90, 100 * np.sin(t) - 40)), *(g.o + (190 * np.cos(t) + 90, 100 * np.sin(t) + 40))], fill="#d3d8d8")
    return g.cat()


def to(ten, manh, nen, hang=1):
    cot = -(-len(manh) // hang)
    w, h = 1536 / cot, 1024 / hang
    k = min(min((w - 70) / m.width, (h - 60) / m.height) for m in manh)
    im = Image.new("RGBA", (1536, 1024), nen)
    for i, m in enumerate(manh):
        m = m.resize((round(m.width * k), round(m.height * k)), Image.LANCZOS)
        im.alpha_composite(m, (round((i % cot + 0.5) * w - m.width / 2), round((i // cot + 0.5) * h - m.height / 2)))
    im.convert("RGB").save(RA / f"{ten}.png")


def do_mong(im):  # chấm đường viền lớp mông: hai múi có khe, eo thót, gấu xoè, bè ngang. Khoảng lấy quanh videoexample_4 giây 984
    a = np.array(im.convert("RGBA").crop(im.convert("RGBA").getbbox()))[..., 3] > 128
    h, w = a.shape
    dinh = np.where(a.any(0), a.argmax(0), h)
    trai, phai = dinh[: int(w * 0.42)].min(), dinh[int(w * 0.58):].min()
    rong = a.sum(1)
    mui, eo, gau = rong[: int(h * 0.5)].max(), rong[int(h * 0.42): int(h * 0.72)].min(), rong[int(h * 0.72):].max()
    do = {"khe sâu / rộng": ((dinh[int(w * 0.3): int(w * 0.7)].max() - max(trai, phai)) / w, 0.04, 0.12),
          "eo / múi": (eo / mui, 0.84, 0.96), "gấu / múi": (gau / mui, 0.98, 1.12), "cao / rộng": (h / w, 0.68, 0.9)}
    for t, (v, a0, b0) in do.items():
        print("ĐẠT " if a0 <= v <= b0 else "HỎNG", t, round(float(v), 3), f"cần {a0}-{b0}")
    return all(a0 <= v <= b0 for v, a0, b0 in do.values())


if __name__ == "__main__":
    if sys.argv[1:2] == ["mong"]:
        sys.exit(not do_mong(Image.open(sys.argv[2])))
    RA.mkdir(exist_ok=True)
    M = {
        "dau-chinh-dien": dau_chinh_dien(), "dau-nghieng": dau_nghieng(), "dau-sau": dau_sau(),
        "xom-ngoai": xom_ngoai(), "bo": bo(), "ti-khuyu": ti_khuyu(),
        "khoi-1": khoi(3), "khoi-2": khoi(8), "xom-chan": xom_chan(),
        "xom-mong": xom_mong(va="#62749a"), "xom-than": xom_than(),
        "dan-mong": xom_mong("#a4825f", "#7d5f42"), "dan-than": xom_than("#a4825f", "#7d5f42"), "dan-dau": dau_dan("#4c4040", "#a4825f"),
        "lao-mong": xom_mong("#6e5560", "#503a46"), "lao-than": xom_than("#6e5560", "#503a46"), "lao-dau": dau_dan("#e4e4e6", "#6b4f5e", True),
    }
    im = Image.open(O / "../thu/phu-2/nhi-su-ty.png").convert("RGBA")  # gấu váy và giày thật của nhị sư tỷ, cho góc nhìn từ dưới vành mũ
    than = im.crop([h for _, h in V.L.manh(im)][2])
    than.crop((0, round(than.height * 0.6), than.width, than.height)).save(RA / "gau-vay.png")
    for t, m in M.items():
        m.save(RA / f"{t}.png")
    lay = lambda *ts: [M[t].crop(M[t].getbbox()) for t in ts]
    to("nhi-su-ty-goc", lay("dau-chinh-dien", "dau-nghieng", "dau-sau"), "#ff00ff")
    to("ha-nhan-dang", lay("xom-ngoai", "bo", "ti-khuyu"), "#00ff00", 2)
    to("ha-nhan-xom", lay("xom-mong", "xom-than", "xom-chan", "khoi-1", "khoi-2"), "#00ff00", 2)
    to("dan-lang-xom", lay("dan-mong", "dan-than", "dan-dau", "lao-dau"), "#ff00ff", 2)
