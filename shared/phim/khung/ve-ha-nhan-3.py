"""Khung Hà Nhân bản 3: đầu đội mũ rơm vành liền theo tỉ lệ đo ở mẫu 3 (khung 3-564, 3-3745), thân lấy của bản 2.
  E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8 shared/phim/khung/ve-ha-nhan-3.py      ra out/dat-hinh/ha-nhan-3/1-dinh-kem.png và prompt.txt
Số đo tính theo bề ngang đầu R, gốc ở mép trái đầu và đỉnh trán (mẫu nhìn phải, ở đây lật sang trái)."""
import importlib.util
from pathlib import Path

from PIL import Image, ImageDraw

DAY = Path(__file__).parent
_s = importlib.util.spec_from_file_location("b2", DAY / "ve-ha-nhan-2.py")
B = importlib.util.module_from_spec(_s)
_s.loader.exec_module(B)
RA = DAY.parents[2] / "out/dat-hinh/ha-nhan-3"
S, R, NEN, NET = 2, 505, "#00ff00", "#303030"

DAU = [(0.16, 0.06), (0.05, 0.28), (0.0, 0.52), (0.04, 0.68), (0.16, 0.80), (0.34, 0.85), (0.55, 0.86), (0.77, 0.82), (0.93, 0.71), (1.0, 0.53), (0.97, 0.33), (0.88, 0.10), (0.70, -0.02), (0.34, -0.04)]
VANH = [(-0.02, -0.10), (-0.17, -0.04), (-0.22, 0.06), (-0.18, 0.2), (-0.06, 0.32), (0.2, 0.36), (0.75, 0.5), (1.03, 0.56), (1.2, 0.50), (1.32, 0.36), (1.29, 0.2), (1.12, 0.04), (0.86, -0.07), (0.5, -0.15), (0.2, -0.16)]
VANH_TRUOC = [(-0.02, -0.10), (0.2, -0.16), (0.5, -0.15), (0.86, -0.07), (0.95, 0.0), (0.88, 0.08), (0.7, 0.01), (0.45, -0.035), (0.2, 0.0), (0.1, 0.07)]
CHOP = [(0.16, -0.12), (0.16, -0.12), (0.22, -0.33), (0.36, -0.42), (0.52, -0.38), (0.66, -0.40), (0.76, -0.30), (0.84, -0.06), (0.84, -0.06), (0.5, -0.15)]
BANG = [(0.165, -0.13), (0.165, -0.13), (0.18, -0.21), (0.18, -0.21), (0.5, -0.235), (0.81, -0.15), (0.81, -0.15), (0.84, -0.06), (0.84, -0.06), (0.5, -0.15)]


def ve():
    im = Image.new("RGB", (1536 * S, 1024 * S), NEN)
    d = ImageDraw.Draw(im)

    def hinh(ds, ox, oy, k, mau, vien=6):
        q = [((ox + x * k) * S, (oy + y * k) * S) for x, y in B.cong(ds)]
        d.polygon(q, fill=mau)
        d.line(q + q[:2], fill=NET, width=vien * S, joint="curve")

    ox, oy = 165, 400
    hinh(VANH, ox, oy, R, "#d08a2a")
    hinh(DAU, ox, oy, R, "#ffffff")
    hinh(VANH_TRUOC, ox, oy, R, "#d08a2a")
    hinh(CHOP, ox, oy, R, "#d99a3c")
    hinh(BANG, ox, oy, R, "#2f4560")
    for cx, cy, a, b, goc in ((0.125, 0.045, 0.145, 0.185, 24), (0.93, 0.13, 0.155, 0.195, -22)):
        e = Image.new("L", (int(R * S), int(R * S)), 0)
        m = R * S / 2
        ImageDraw.Draw(e).ellipse((m - a * R * S, m - b * R * S, m + a * R * S, m + b * R * S), fill=255)
        e = e.rotate(-goc)
        im.paste("#1c1c1e", (round((ox + cx * R) * S - m), round((oy + cy * R) * S - m)), e)
    k, bx, by = 1.06, 1235, -425
    for g in B.GIAY_:
        hinh(g, bx, by, k, "#2a2a2c", 3)
    hinh(B.NGOAI, bx, by, k, "#3a4560", 4)
    hinh(B.LONG, bx, by, k, "#5a5f6b", 3)
    for i, c in enumerate(B.CO_AO):
        hinh([p for q in c for p in (q, q)], bx, by, k, "#f2f2f0" if i == 0 else "#33353c", 3)
    return im.resize((1536, 1024), Image.LANCZOS)


PROMPT = """Create one landscape 3:2 picture for my own original 2D web cartoon set in a Chinese xianxia world. It shows EXACTLY 2 separate paper-doll parts of the main character, a lazy, sly wandering disciple with a panda-like head: on the LEFT his HEAD with hat, on the RIGHT his BODY without a head. Clear empty space between them, nothing touches the edge.

IMAGE 1 is a rough layout guide. Copy exactly the position, size and proportions of head, ears, hat and body. It is stiff and flat on purpose: you must turn it into a beautiful, lively, professionally inked cartoon drawing.

HEAD
- A big smooth steamed-bun shape, narrower at the forehead, full heavy cheeks, broad soft chin, turned three-quarters to the left. Pure white, one flat pale grey crescent of shade along the right side with a clean edge.
- THE FACE IS COMPLETELY EMPTY: no eyes, eyebrows, nose, mouth, blush, eye patches. Plain white.
- Two thick, rounded, deep black ears on the upper corners of the forehead, in FRONT of the hat brim, each with one soft charcoal reflection along the outer edge so that they look plump.
- An old farmer's straw hat, pushed back on the head. ONE wide, continuous, slightly wavy round brim, drawn in correct perspective: its front edge crosses the top of the forehead between the ears, both sides swing out behind the ears and hang down behind the head, lower on the right. A soft, slightly dented crown. A dark navy cloth band around the crown. Warm golden ochre straw #cf8a28 with a darker ochre tone #a9691a under the crown and at the inner brim, a lighter tone on top.
- The straw is DRAWN: short, thin, irregular curved strokes that follow the weave, grouped in a few places, not everywhere. The brim edge is worn: three or four small V-shaped nicks with loose straw ends, and one small stitched blue patch on the right side of the brim.
- Three thin, tapered strands of black hair stick out through the top of the crown.

BODY
- Standing relaxed like an idle old master, turned slightly to the left, both hands clasped behind the back, so no hand is visible. Broad and comfortable, slightly round belly, sloping soft shoulders, big heavy sleeves that bulge at the elbows and hang down in real folds.
- NO head, NO neck, no skin. At the top the collars stand up a little and close, because the chin rests on them.
- Three layers: an outer long open coat in deep ink blue #2b3650, almost black-blue in the shade #1c2438, with a slightly lighter flat edge band; under it a crossed robe in charcoal grey #4a4d57; at the throat a wide white crossed under-collar in two layers. A dark cloth sash, wrapped, with a loose end. A small pale jade ring with a red tassel hangs from it.
- The hem reaches the ankles and swings a little, not a straight tube. Black cloth shoes, both pointing left.
- FOLDS: this is what makes it look professional. About fifteen to twenty thin tapered fold lines, gathered where cloth really bends: armpits, inside of the elbows, above the sash, falling from the sash, at the hem. Beside them hard-edged shade shapes in a second tone and, only in the deepest places, a third one.

INK
- Head, ears and hat: a confident black contour of medium weight that swells and thins, like a brush pen.
- Clothes: clearly thinner contour, very dark blue-black, and the fold lines thinner still, tapering to nothing at both ends. No line has the same thickness from end to end. Nothing may look like a sticker, a mascot, clip art or a vector icon.

COLOUR: cel shading, two to three tones per area. No photo texture, no paper grain, no blurry gradients.

BACKGROUND: one perfectly flat solid green #00ff00. No shadow, ground, glow, text or watermark. Original design.
"""

if __name__ == "__main__":
    RA.mkdir(parents=True, exist_ok=True)
    ve().save(RA / "1-dinh-kem.png")
    (RA / "prompt.txt").write_text(PROMPT, encoding="utf8", newline="\n")
    print("đơn đặt hình:", RA)
