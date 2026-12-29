"""Gói để người dùng tự vẽ lại Hà Nhân: hình dáng, ref và prompt từng bộ phận. Đầu lấy điểm thẳng từ khung mẫu 3-564, 3-5310 (chóp mũ) và 3-424, thân theo 3-3745, 3-634.
  E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8 shared/phim/khung/ve-goi-ha-nhan.py     ra out/nhan-vat-can-ve/00-ha-nhan-<số>-<tên>/
Mọi hình nhìn sang trái như các vai khác. Thân tính theo bề ngang đầu W, gốc là giữa cổ áo; x sang phải, y xuống."""
import importlib.util
import shutil
from pathlib import Path

from PIL import Image, ImageDraw, ImageOps

DAY = Path(__file__).parent
_s = importlib.util.spec_from_file_location("v", DAY / "ve-vai.py")
V = importlib.util.module_from_spec(_s)
_s.loader.exec_module(V)
RA, MAU = DAY.parents[2] / "out/nhan-vat-can-ve", DAY.parent / "tham-khao/mau"
S, NEN, NET = 2, "#00ff00", "#111111"
AO, AO2, TRANG, DA, ROM, ROM2, BANG = "#4a4c54", "#383a42", "#f4f4f2", "#fbe6da", "#d08f33", "#b87a25", "#4a4653"

# điểm trên khung 3-564 (960x540), mẫu nhìn phải nên lật
DAU = [(320, 212), (268, 290), (248, 345), (250, 420), (275, 465), (330, 490), (430, 497), (540, 488), (608, 452), (634, 390), (632, 330), (615, 275), (590, 220), (540, 185), (470, 175), (380, 185)]
BONG = [(262, 300), (248, 345), (250, 420), (275, 465), (330, 490), (300, 420), (296, 340), (318, 225)]
VANH = [(190, 258), (140, 280), (117, 320), (130, 358), (165, 376), (300, 390), (560, 330), (650, 308), (695, 270), (716, 215), (708, 165), (665, 143), (560, 125), (450, 118), (330, 145), (250, 170)]
MEP = [(235, 185), (320, 150), (450, 120), (560, 125), (620, 140), (600, 170), (525, 172), (470, 176), (390, 188), (322, 214), (270, 230)]
CHOP = [(248, 160), (246, 112), (266, 58), (322, 24), (392, 12), (460, 22), (506, 58), (528, 120),  # đỉnh theo 3-5310, 3-564 bị thanh tiêu đề che
        (450, 122), (330, 150)]
DAI = [(248, 160), (246, 122), (320, 118), (420, 92), (516, 84), (528, 120), (450, 122), (330, 150)]
CO = [[(262, 175), (215, 130), (160, 90), (118, 60), (170, 85), (225, 115)], [(262, 180), (190, 150), (88, 130), (180, 140), (235, 155)], [(270, 170), (255, 120), (232, 68), (262, 115)]]
TAI = [((253, 226), 66, 74, 18), ((580, 188), 60, 50, 35)]
# khung 3-424
S_VANH = [(345, 262), (350, 312), (400, 340), (470, 345), (530, 312), (572, 250), (575, 205), (540, 178), (470, 166), (420, 172), (378, 205)]
S_CHOP = [(374, 262), (380, 215), (420, 176), (478, 167), (520, 184), (534, 222), (508, 272), (440, 292)]
S_DAI = [(370, 250), (366, 278), (432, 306), (512, 284), (546, 222), (532, 206), (505, 262), (438, 284)]
S_CO = [[(385, 212), (362, 178), (328, 157), (366, 164), (392, 190)], [(382, 225), (350, 200), (316, 190), (352, 188), (386, 208)], [(380, 240), (356, 226), (332, 240), (350, 214), (382, 222)]]
S_DAU = [(398, 325), (425, 352), (480, 358), (530, 342), (558, 300), (552, 255), (480, 300)]

SUON = [(-0.14, 0), (-0.29, 0.06), (-0.35, 0.2), (-0.32, 0.5), (-0.34, 0.8), (-0.38, 1.12), (-0.4, 1.26), (0, 1.3)]
G = lambda ds: [(-x, y) for x, y in ds]
AO_DAI = SUON + G(SUON[:-1])[::-1]
GIAY = [[(-0.3, 1.36), (-0.32, 1.28), (-0.2, 1.22), (-0.06, 1.24), (-0.05, 1.36)], [(0.06, 1.36), (0.05, 1.28), (0.16, 1.22), (0.28, 1.24), (0.3, 1.36)]]
CO_AO = [([(-0.15, -0.01), (0, 0.2), (0.15, -0.01), (0.08, -0.03), (-0.08, -0.03)], TRANG)]
VAT = [([(0.15, 0), (0.22, 0.02), (0, 0.42), (-0.12, 0.56), (-0.19, 0.56), (-0.02, 0.22)], AO2), ([(-0.15, 0), (-0.22, 0.02), (-0.08, 0.28), (0, 0.2)], AO2)]
DAI_LUNG = [([(-0.33, 0.56), (0.33, 0.56), (0.33, 0.66), (-0.33, 0.66)], AO2)]
SAU_LUNG = [(-0.28, 0.07), (-0.41, 0.24), (-0.5, 0.45), (-0.43, 0.6), (-0.3, 0.6), (-0.26, 0.36)]
DANG = {
    "khoanh-tay": dict(ao=[AO_DAI], tay=[[(-0.28, 0.07), (-0.4, 0.24), (-0.47, 0.42), (-0.38, 0.56), (-0.08, 0.6), (0.17, 0.54), (0.18, 0.4), (-0.1, 0.42), (-0.24, 0.34)], [(0.28, 0.07), (0.4, 0.24), (0.47, 0.42), (0.38, 0.55), (0.12, 0.56), (-0.14, 0.44), (-0.12, 0.34), (0.1, 0.38), (0.24, 0.33)]], ban=[(-0.19, 0.36, 0.08, 0.05), (0.16, 0.47, 0.08, 0.055)]),
    "sau-lung": dict(ao=[AO_DAI], tay=[SAU_LUNG, G(SAU_LUNG)], ban=[]),
    "quay-lung": dict(ao=[AO_DAI], tay=[[(-0.28, 0.07), (-0.41, 0.24), (-0.48, 0.44), (-0.36, 0.62), (-0.06, 0.68), (-0.05, 0.56), (-0.26, 0.45)], [(0.28, 0.07), (0.41, 0.24), (0.48, 0.44), (0.36, 0.62), (0.06, 0.68), (0.05, 0.56), (0.26, 0.45)]], ban=[(0, 0.62, 0.1, 0.06)], lung=1),
    "dang-tay": dict(ao=[AO_DAI], tay=[[(-0.27, 0.06), (-0.46, 0.2), (-0.74, 0.34), (-0.8, 0.52), (-0.66, 0.62), (-0.42, 0.52), (-0.28, 0.4)], G([(-0.27, 0.06), (-0.46, 0.2), (-0.74, 0.34), (-0.8, 0.52), (-0.66, 0.62), (-0.42, 0.52), (-0.28, 0.4)])], ban=[(-0.87, 0.43, 0.08, 0.05), (0.87, 0.43, 0.08, 0.05)]),
    "chi-tay": dict(ao=[AO_DAI], tay=[[(-0.27, 0.06), (-0.5, 0.12), (-0.78, 0.16), (-0.82, 0.34), (-0.62, 0.42), (-0.34, 0.36)], G(SAU_LUNG)], ban=[(-0.88, 0.22, 0.07, 0.055), (-1.0, 0.2, 0.08, 0.018)]),
    "chap-tay": dict(ao=[AO_DAI], tay=[[(-0.28, 0.07), (-0.4, 0.22), (-0.44, 0.38), (-0.34, 0.62), (-0.14, 0.66), (-0.04, 0.4), (-0.06, 0.28), (-0.24, 0.32)], [(0.28, 0.07), (0.4, 0.22), (0.44, 0.38), (0.34, 0.62), (0.14, 0.66), (0.0, 0.4), (0.0, 0.28), (0.24, 0.32)]], ban=[(-0.04, 0.32, 0.08, 0.07)]),
    # hai thân ra đòn, đo ở mẫu 3 giây 179 và 180; không vung tay, chỉ đổi thân trong 1 khung
    "gio-tay": dict(ao=[AO_DAI], tay=[[(-0.26, 0.06), (-0.36, 0.18), (-0.4, 0.3), (-0.28, 0.48), (0.0, 0.62), (0.18, 0.72), (0.28, 0.66), (0.22, 0.34), (0.14, 0.26), (-0.1, 0.24)], [(0.22, 0.05), (0.5, 0.03), (0.8, 0.0), (0.95, -0.14), (1.22, -0.19), (1.42, -0.1), (1.36, 0.04), (1.0, 0.16), (0.6, 0.25), (0.3, 0.4)]], ban=[(0.2, 0.27, 0.08, 0.06), (1.05, -0.27, 0.08, 0.13)]),
    "tat": dict(ao=[AO_DAI], tay=[SAU_LUNG, [(0.28, 0.06), (0.4, 0.22), (0.3, 0.42), (0.0, 0.46), (-0.3, 0.45), (-0.54, 0.42), (-0.56, 0.16), (-0.25, 0.14), (0.05, 0.12)]], ban=[(-0.68, 0.26, 0.13, 0.06)]),
    "ngoi": dict(ao=[[(-0.14, 0), (-0.29, 0.06), (-0.34, 0.2), (-0.32, 0.6), (0, 0.72), (0.32, 0.6), (0.34, 0.2), (0.29, 0.06), (0.14, 0)], [(-0.3, 0.58), (-0.55, 0.66), (-0.66, 0.8), (-0.52, 0.93), (0, 0.97), (0.52, 0.93), (0.66, 0.8), (0.55, 0.66), (0.3, 0.58), (0, 0.72)]], tay=[[(-0.28, 0.07), (-0.41, 0.24), (-0.5, 0.48), (-0.52, 0.7), (-0.36, 0.72), (-0.27, 0.4)], G([(-0.28, 0.07), (-0.41, 0.24), (-0.5, 0.48), (-0.52, 0.7), (-0.36, 0.72), (-0.27, 0.4)])], ban=[(-0.45, 0.74, 0.08, 0.05), (0.45, 0.74, 0.08, 0.05)], ngan=1),
    "quy": dict(ao=[[(-0.14, 0), (-0.29, 0.06), (-0.34, 0.2), (-0.33, 0.55), (-0.42, 0.86), (-0.34, 0.97), (0.1, 0.99), (0.52, 0.96), (0.62, 0.86), (0.42, 0.66), (0.34, 0.45), (0.34, 0.2), (0.29, 0.06), (0.14, 0)]], tay=[[(-0.28, 0.07), (-0.4, 0.22), (-0.44, 0.38), (-0.34, 0.62), (-0.14, 0.66), (-0.04, 0.4), (-0.06, 0.28), (-0.24, 0.32)], [(0.28, 0.07), (0.4, 0.22), (0.44, 0.38), (0.34, 0.62), (0.14, 0.66), (0.0, 0.4), (0.0, 0.28), (0.24, 0.32)]], ban=[(-0.04, 0.32, 0.08, 0.07)], ngan=1, giay=[[(0.56, 0.98), (0.6, 0.86), (0.72, 0.84), (0.76, 0.92), (0.7, 0.99)]]),
    "bo": dict(ao=[[(-0.08, 0.1), (0.05, -0.08), (0.35, -0.2), (0.7, -0.2), (1.0, -0.04), (1.1, 0.22), (1.06, 0.5), (0.84, 0.54), (0.74, 0.36), (0.3, 0.34), (0.02, 0.28)]], tay=[[(0.04, 0.12), (0.26, 0.14), (0.24, 0.4), (0.18, 0.5), (-0.06, 0.5), (0.0, 0.34)]], ban=[(0.02, 0.53, 0.09, 0.04)], ngan=1, bo=1, giay=[[(1.02, 0.54), (1.05, 0.42), (1.18, 0.4), (1.24, 0.48), (1.18, 0.55)]]),
}


class To:
    def __init__(s):
        s.im = Image.new("RGB", (1536 * S, 1024 * S), NEN)
        s.d = ImageDraw.Draw(s.im)

    def hinh(s, ds, f, mau, vien=5, muot=True):
        q = [tuple(v * S for v in f(p)) for p in (V.cong(ds) if muot else ds)]
        s.d.polygon(q, fill=mau)
        if vien:
            s.d.line(q + q[:2], fill=NET, width=vien * S, joint="curve")

    def bau(s, cx, cy, a, b, goc, f, k, mau, vien=0):
        n = int(2.4 * max(a, b) * k * S)
        for them, m in ((vien * S, NET), (0, mau)) if vien else ((0, mau),):
            e = Image.new("L", (n, n), 0)
            ImageDraw.Draw(e).ellipse((n / 2 - a * k * S - them, n / 2 - b * k * S - them, n / 2 + a * k * S + them, n / 2 + b * k * S + them), fill=255)
            e = e.rotate(goc)
            x, y = f((cx, cy))
            s.im.paste(m, (round(x * S - n / 2), round(y * S - n / 2)), e)

    def dau(s, ox, oy, k):  # (ox, oy): góc trái trên của hình
        f = lambda p: (ox + (720 - p[0]) * k, oy + (p[1] - 12) * k)
        for c in CO:
            s.hinh(c, f, "#b9b56a", 3)
        s.hinh(VANH, f, ROM2)
        s.hinh(DAU, f, "#ffffff", 7)
        s.hinh(BONG, f, "#d0d0d2", 0)
        s.hinh(DAU, f, None, 7)
        s.hinh(MEP, f, ROM)
        s.hinh(CHOP, f, ROM)
        s.hinh(DAI, f, BANG)
        for (cx, cy), a, b, g in TAI:
            s.bau(cx, cy, a, b, -g, f, k, "#1b1b1d")

    def dau_sau(s, ox, oy, k):
        f = lambda p: (ox + (580 - p[0]) * k, oy + (p[1] - 160) * k)
        for c in S_CO:
            s.hinh(c, f, "#b9b56a", 3)
        s.hinh(S_DAU, f, "#ffffff", 7)
        for h, m in ((S_VANH, ROM2), (S_CHOP, ROM), (S_DAI, BANG)):
            s.hinh(h, f, m)

    def than(s, ten, cx, oy, W):
        t, f = DANG[ten], lambda p: (cx + p[0] * W, oy + p[1] * W)
        for g in t.get("giay", [] if t.get("ngan") else GIAY):
            s.hinh(g, f, "#1b1b1d")
        for h in t["ao"]:
            s.hinh(h, f, AO)
        if t.get("lung"):
            s.hinh([(-0.13, 0.0), (0, 0.05), (0.13, 0.0), (0.09, -0.04), (-0.09, -0.04)], f, AO2)
        elif not t.get("bo"):
            for h, m in VAT + CO_AO + ([] if t.get("ngan") else DAI_LUNG):
                s.hinh(h, f, m, 3, muot=False)
        for h in t["tay"]:
            s.hinh(h, f, AO)
        for x, y, a, b in t["ban"]:
            s.bau(x, y, a, b, 0, f, W, DA, 3)

    def luu(s, p):
        s.im.resize((1536, 1024), Image.LANCZOS).save(p)


DAU_TA = """HEAD, wherever it appears: a big soft SQUARE-ROUND shape, about as wide as it is high, with a broad flat forehead, straight full sides and a wide jaw. NOT a pear, NOT a drop, NOT a ball. Pure white, one pale grey crescent of shade #cfcfd1 along the back edge, clean-edged. The two ears are LARGE upright black ovals that grow out of the upper corners of the head, half on the white head, half over the hat brim, each with one or two thin short grey reflections on the outer side. No glossy highlight, no 3D ball.
HAT: an old straw hat, LOW and soft, pulled down close on the head: the crown is lower than half the height of the face, the brim follows the head and hangs down beside the cheeks. Ochre brown #c8862c, darker #a86a1e under the crown and inside the brim. One dark grey-purple cloth band. The weave is drawn with a few crossing short brown strokes in small groups; the brim edge has two or three torn notches and a few small holes. A tuft of five or six long pale dry grass blades is stuck behind the band on the RIGHT side, just above the larger ear, and fans out to the right.
"""
CHUNG = """Create one landscape 3:2 picture for our own 2D web cartoon set in a Chinese xianxia world. It shows EXACTLY {n} separate paper-doll parts of the main character of our series, with clear empty space between them. Nothing touches the edge.

IMAGE 1 is the layout guide, traced from our episodes: copy position, size, proportions, pose and outlines exactly. It is flat on purpose; turn it into a finished drawing. IMAGE 2 shows the character himself in our episodes (small, blurry stills): this is the look to reach: the same head shape, ears, hat, robe, colours and line. Redraw him clean and sharp. Leave out the background, other people and all lettering of IMAGE 2.{them}

THE PARTS, left to right. I stack them like paper dolls.
{manh}

{dau}CLOTHES: a simple BLACK crossed robe and over it a loose, open black over-robe whose two plain front bands run straight down on both sides of the chest. Colour #26272c with charcoal shade shapes #18191d and thin fold lines in a lighter grey #4b4d56, about ten in all, where cloth bends. Crossed collar bands, a narrow white under-collar at the throat. Narrow sloping shoulders, clearly narrower than the head. No blue, no embroidery, no ornament. Plain black cloth shoes. Hands small and white-pink, simple, five fingers.
LINES: clean black contour of medium width, the same on head, hat and body; inner lines thinner and tapered. Flat cel shading, two tones per area. No gradients, no texture.

BACKGROUND: fully transparent PNG. If you cannot make it transparent: one perfectly flat solid green #00ff00. No shadow, ground, glow, text or watermark.
"""
THAN = "Every body has NO head and NO neck: at the top the collar closes softly, because the chin will rest on it. All bodies have the same size, the same robe and the same line."
GOI = {
    "1-dau-va-than": (["head", "head-sau", "khoanh-tay"], """1. HEAD three-quarters to the left, with hat, ears and grass. THE FACE IS COMPLETELY EMPTY: no eyes, eyebrows, nose, mouth or blush, only white.
2. The same HEAD WITH HAT SEEN FROM BEHIND: crown, band and brim cover almost everything, only a strip of the white head shows below. The ears are hidden by the hat.
3. BODY standing, arms crossed in front of the chest, one hand resting on the other sleeve. No head, no neck: at the top the collar closes softly, because the chin will rest on it."""),
    "2-than-dung": (["sau-lung", "quay-lung", "dang-tay"], f"""1. BODY standing at ease, both hands behind the back, no hand visible.
2. BODY SEEN FROM BEHIND, hands clasped at the lower back.
3. BODY standing, both arms spread wide to the sides, palms up, as if to say "look what I have".
{THAN}"""),
    "3-than-tay": (["chi-tay", "chap-tay", "gio-tay", "tat"], f"""The parts stand in TWO ROWS of two: 1 and 2 in the upper row, 3 and 4 in the lower row.
1. BODY standing, one arm stretched out to the left, index finger pointing; the other hand behind the back.
2. BODY standing, both hands joined in front of the chest in a respectful cupped-fist greeting, sleeves hanging.
3. BODY about to slap, a martial arts pose: the arm on the RIGHT is swung far out to the right and bent up at the elbow, the open palm raised at head height, the wide sleeve hanging down from the forearm like a wing. The other arm is bent across the belly, its hand relaxed, its long sleeve hanging.
4. BODY just after the slap: the slapping arm has crossed the chest and points to the LEFT at shoulder height, fingers together, flat open hand. The other arm is behind the back.
{THAN}"""),
    "4-than-thap": (["ngoi", "quy", "bo"], f"""1. BODY sitting cross-legged on the ground, hands on the knees, the robe spread over the legs.
2. BODY kneeling, turned to the left, sitting on the heels, both hands joined in front of the chest.
3. BODY crawling on hands and knees to the left, back round, the robe trailing. The collar opening is at the far left end, where the head will be attached.
{THAN}"""),
}


def ref():  # mọi ô nhìn sang trái, không dính chữ và người khác
    o = [("3-5310", (20, 44, 436, 436), 1), ("3-634", (335, 44, 890, 496), 0), ("3-3745", (240, 44, 655, 496), 1), ("3-424", (322, 150, 590, 458), 1)]
    B = Image.new("RGB", (1536, 1024), "white")
    for i, (ma, h, lat) in enumerate(o):
        g = Image.open(MAU / f"{ma}.jpg").convert("RGB").crop(h)
        g = ImageOps.contain(ImageOps.mirror(g) if lat else g, (752, 500), Image.LANCZOS)
        B.paste(g, (8 + i % 2 * 768 + (752 - g.width) // 2, 8 + i // 2 * 512))
    return B


if __name__ == "__main__":
    R = ref()
    for ten, (ds, manh) in GOI.items():
        d = RA / f"00-ha-nhan-{ten}"
        d.mkdir(parents=True, exist_ok=True)
        t = To()
        if ds[0] == "head":
            t.dau(30, 270, 0.86)
            t.dau_sau(640, 330, 1.45)
            t.than("khoanh-tay", 1260, 260, 0.86 * 387 * 1.3)
        elif ten.startswith("2"):
            for x, cx in zip(ds, (215, 610, 1150)):
                t.than(x, cx, 270, 340)
        elif ten.startswith("3"):
            for x, cx in zip(ds, (430, 1130, 330, 1180)):
                t.than(x, cx, 40 if ds.index(x) < 2 else 545, 325)
        else:
            for x, cx in zip(ds, (260, 750, 1115)):
                t.than(x, cx, 340, 320)
        t.luu(d / "1-hinh-dang.png")
        R.save(d / "2-ref.png")
        if ten[0] in "34":
            shutil.copy(DAY.parent / "thu/ha-nhan-4/goi-2.png", d / "3-hinh-da-ve.png")
        them = "" if ds[0] == "head" else " IMAGE 3 is the finished new drawing of him: match its line, colours and robe exactly."
        (d / "prompt.txt").write_text(CHUNG.format(dau=DAU_TA if ds[0] == "head" else "", n={3: "THREE", 4: "FOUR"}[len(ds)], manh=manh, them=them), encoding="utf8", newline="\n")
        print("gói:", d)
