# Vẽ khung xương của nhân vật, làm TRƯỚC khi nhờ ChatGPT vẽ (bước 2, ../README.md). Dáng mới thì thêm vào DANG.
#   E:\Git\F5-TTS\.venv\Scripts\python.exe shared/phim/khung/ve-xuong.py
# Ra ha-nhan/xuong-*.png (không chữ, để đính kèm ChatGPT) và ha-nhan/xuong-bang.png (để người dùng duyệt).
# Tọa độ theo ảnh thân 1024x1536, cổ và vai tay rời lấy từ ../gau/neo.json. "xa" là bên trái ảnh, nằm sau thân.
import json
import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

DAY = Path(__file__).parent
RA = DAY / "ha-nhan"
NEO = json.loads((DAY / "../gau/neo.json").read_text(encoding="utf8"))
R, C = 1024, 1536
GIUA, XA, GAN, KHOI, VIEN = "#d62828", "#1560e0", "#e07b00", "#e6e6e6", "#a8a8a8"
CHAN = [("hong", "goi", 104), ("goi", "co_chan", 92), ("co_chan", "mui_chan", 62)]
TAY = [("vai", "khuyu", 84), ("khuyu", "co_tay", 76), ("co_tay", "ban_tay", 70)]  # số cuối: bề dày khối người
# Độ dài tối đa của từng xương (px). Trên hình phẳng xương chỉ ngắn đi khi hướng về phía người xem, không dài ra.
DAI = {"khuyu": 197, "co_tay": 132, "goi": 200, "co_chan": 200}
TEN = ["1 đầu", "2 cổ", "3 vai", "4 khuỷu", "5 cổ tay", "6 bàn tay", "7 hông", "8 gối", "9 cổ chân", "10 mũi chân"]
SO = {"dau": 1, "co": 2, "vai": 3, "khuyu": 4, "co_tay": 5, "ban_tay": 6, "hong": 7, "goi": 8, "co_chan": 9, "mui_chan": 10}


def tay_roi(x, y):  # điểm trên ảnh tay rời, tính từ vai -> tọa độ thân (Gau.tsx: xoay rồi phóng quanh vai)
    a, k = math.radians(NEO["tay"]["goc"]), NEO["tay"]["co"]
    vx, vy = NEO["than"]["thieu-tay"]["vai"]
    return (vx + k * (x * math.cos(a) - y * math.sin(a)), vy + k * (x * math.sin(a) + y * math.cos(a)))


TAY_ROI = {"vai": (0, 0), "khuyu": (-195, 120), "co_tay": (-310, 20), "ban_tay": (-370, -20)}
# Dáng đứng theo ảnh mẫu người dùng gửi 29/12/2026: hai tay chắp sau lưng, hai chân hơi dạng, mũi giày sang trái
DUNG_XA = {"hong": (460, 1000), "goi": (450, 1195), "co_chan": (440, 1385), "mui_chan": (335, 1430)}
DUNG_GAN = {"vai": (645, 700), "khuyu": (730, 865), "co_tay": (608, 908), "ban_tay": (545, 925), "hong": (590, 1000), "goi": (618, 1196), "co_chan": (640, 1394), "mui_chan": (540, 1446)}
DANG = {  # tên: (nhãn, thân trong neo.json, xương hai bên, tay nằm sau lưng)
    "dung": ("đứng, tay chắp sau lưng", "dung", {
        "xa": {"vai": (405, 700), "khuyu": (322, 865), "co_tay": (443, 912), "ban_tay": (505, 928), **DUNG_XA},
        "gan": DUNG_GAN,
    }, ("xa", "gan")),
    "ngoi": ("ngồi xếp bằng, tay đặt gối", "ngoi", {
        "xa": {"vai": (411, 866), "khuyu": (362, 1050), "co_tay": (312, 1165), "ban_tay": (292, 1225), "hong": (466, 1200), "goi": (290, 1270), "co_chan": (480, 1325), "mui_chan": (560, 1345)},
        "gan": {"vai": (651, 866), "khuyu": (703, 1050), "co_tay": (752, 1165), "ban_tay": (770, 1225), "hong": (596, 1200), "goi": (772, 1270), "co_chan": (582, 1325), "mui_chan": (500, 1345)},
    }, ()),
    "tay-roi": ("đứng, một tay cử động", "thieu-tay", {
        "xa": {**{k: tay_roi(*p) for k, p in TAY_ROI.items()}, **DUNG_XA},
        "gan": DUNG_GAN,
    }, ("gan",)),
}


def khoi(v, p, q, day):  # khối người mờ bọc quanh xương
    for r, mau in ((day / 2, VIEN), (day / 2 - 4, KHOI)):
        v.line([p, q], fill=mau, width=round(r * 2))
        for x, y in (p, q):
            v.ellipse([x - r, y - r, x + r, y + r], fill=mau)


def xuong(v, p, q, mau, khuat=False):  # nét đứt: xương nằm khuất sau lưng
    dai = math.dist(p, q)
    n = max(1, round(dai / 30)) if khuat else 1
    for i in range(n):
        a, b = i / n, (i + (0.55 if khuat else 1)) / n
        v.line([tuple(p[j] + (q[j] - p[j]) * t for j in (0, 1)) for t in (a, b)], fill=mau, width=14)


def khop(v, p, mau, so=None):
    (x, y), r = p, 21 if so else 14
    v.ellipse([x - r, y - r, x + r, y + r], fill="white", outline=mau, width=6)
    if so:
        v.text((x, y), str(so), fill="#111111", font=ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 26), anchor="mm")


def ve(ten, bang=False, bo_tay_xa=False):
    _, than, ben, sau = DANG[ten]
    co = tuple(NEO["than"][than]["co"])
    for b in ben.values():
        for a, z, _ in TAY + CHAN:
            dai = math.dist(b[a], b[z])
            assert dai <= DAI.get(z, 999), f"{ten}: xương {a}-{z} dài {dai:.0f}px, quá {DAI[z]}"
    im = Image.new("RGB", (R, C), "white")
    v = ImageDraw.Draw(im)
    xa, gan = ben["xa"], ben["gan"]
    hong = tuple((xa["hong"][i] + gan["hong"][i]) / 2 for i in (0, 1))
    tay = {"gan": gan} if bo_tay_xa else ben
    # khối: tay sau lưng và tay xa, chân, thân, rồi tay gần nằm trước
    for t, b in tay.items():
        if t == "xa" or t in sau:
            for a, z, d in reversed(TAY):
                khoi(v, b[a], b[z], d)
    for b in (xa, gan):
        for a, z, d in reversed(CHAN):
            khoi(v, b[a], b[z], d)
    khoi(v, co, (co[0], co[1] + 70), 104)
    x0, y0, x1, y1 = xa["vai"][0] - 40 if than != "thieu-tay" else 365, co[1] + 40, gan["vai"][0] + 40, hong[1] + 50
    v.rounded_rectangle([x0, y0, x1, y1], 90, fill=KHOI, outline=VIEN, width=4)
    if "gan" not in sau:
        for a, z, d in TAY:
            khoi(v, gan[a], gan[z], d)
    k, (nx, ny) = NEO["dau"]["co"], NEO["dau"]["neo"]
    d0 = Image.open(DAY / "../gau/dau.png").convert("RGBA")
    d0 = d0.resize((round(d0.width * k), round(d0.height * k)), Image.LANCZOS)
    trang = Image.new("RGBA", d0.size, "white")
    im.paste(Image.blend(trang, Image.alpha_composite(trang, d0), 0.35), (round(co[0] - nx * k), round(co[1] - ny * k)), d0.getchannel("A"))
    dau = (co[0] - 10, co[1] - 235)
    for t, b in ben.items():
        mau = XA if t == "xa" else GAN
        for a, z, _ in CHAN + (TAY if t in tay else []):
            xuong(v, b[a], b[z], mau, t in sau and a in ("vai", "khuyu", "co_tay"))
    for p, q in ((dau, co), (co, hong), (xa["hong"], gan["hong"]), *((co, b["vai"]) for b in ben.values())):
        xuong(v, p, q, GIUA)
    khop(v, dau, GIUA, bang and SO["dau"]); khop(v, co, GIUA, bang and SO["co"])
    for t, b in ben.items():
        for ten_khop, p in b.items():
            if t in tay or ten_khop not in ("khuyu", "co_tay", "ban_tay"):
                khop(v, p, XA if t == "xa" else GAN, bang and SO[ten_khop])
    return im


def ve_tay():  # ba cánh tay rời cạnh nhau, vai ở bên phải, cùng chỗ với tay.png
    im = Image.new("RGB", (1536, 1024), "white")
    v = ImageDraw.Draw(im)
    for i in range(3):
        d = {k: (440 + 512 * i + x, 470 + y) for k, (x, y) in TAY_ROI.items()}
        for a, z, day in reversed(TAY):
            khoi(v, d[a], d[z], day)
        for a, z, _ in TAY:
            xuong(v, d[a], d[z], XA)
        for p in d.values():
            khop(v, p, XA)
    return im


def luu(im, ten):
    im.save(RA / f"{ten}.png", optimize=True)


# ảnh 1 có mũ nên thu nhỏ 86%, chân giữ nguyên chỗ, chừa trời cho chóp mũ
if __name__ == "__main__":
    nho = ve("dung").resize((round(R * 0.86), round(C * 0.86)), Image.LANCZOS)
    nv = Image.new("RGB", (R, C), "white")
    nv.paste(nho, ((R - nho.width) // 2, C - nho.height - 10))
    luu(nv, "xuong-1-nhan-vat")

    bang = Image.new("RGB", (R * 3, C + 230), "white")
    v = ImageDraw.Draw(bang)
    for i, ten in enumerate(DANG):
        bang.paste(ve(ten, True), (R * i, 0))
        v.text((R * i + R / 2, C + 40), DANG[ten][0], fill="#111111", font=ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 52), anchor="mm")
    v.text((R * 1.5, C + 140), "   ".join(TEN) + "   (nét đứt: khuất sau lưng)", fill="#444444", font=ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 44), anchor="mm")
    luu(bang.resize((bang.width // 2, bang.height // 2), Image.LANCZOS), "xuong-bang")
    print("đã vẽ", ", ".join(DANG))
