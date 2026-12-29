# Khung xương và khung đầu của 6 nhân vật phụ Vô Lượng Tông (../PROMPTS-VO-LUONG-TONG.md): không tai gấu, mỗi vai một kiểu tóc.
#   E:\Git\F5-TTS\.venv\Scripts\python.exe -X utf8 shared/phim/khung/ve-vo-luong-tong.py
# Ra vo-luong-tong/dau-chung.png (đầu trọc, gáy, tai dùng cho cả sáu), <vai>-1.png, <vai>-2.png (mảnh rời), <vai>-chuan.png (các mảnh lắp lại), khung.json (điểm cổ, vai, tỉ lệ từng ảnh) và bang-duyet.png.
# Người dùng chốt 29/12/2026: đầu và tóc là mảnh riêng, tóc không dính áo, thì mới điều khiển được. Thứ tự lớp: sau, duoi, thân, đầu, sung, truoc, rau, tai. Nhìn từ sau: thân, gáy, tai, sung, sau.
# Tóc chỉ là NHÁP nhạt màu cho biết kiểu và chỗ đặt, người dùng muốn ChatGPT vẽ phần đẹp (29/12/2026), nên đừng trau chuốt ở đây. Tóc: điểm tính theo đầu, x 0..1 mép trái..phải, y 0..1 đỉnh sọ..cằm. Mặt lắp vào x 0,15–0,66, y 0,29–0,83 nên mái phải dừng trên 0,28.
# Điểm ghi hai lần liền nhau là góc nhọn.
import importlib.util
import json
from pathlib import Path

from PIL import Image, ImageColor, ImageDraw, ImageFont

DAY = Path(__file__).parent
RA = DAY / "vo-luong-tong"


def nap(ten):
    s = importlib.util.spec_from_file_location(ten.replace("-", "_"), DAY / f"{ten}.py")
    m = importlib.util.module_from_spec(s)
    s.loader.exec_module(m)
    return m


B = nap("ve-bo")
X, M = B.X, B.M
W, H, S = 493, 462, 2  # đầu cùng cỡ với đầu Hà Nhân
LUNG = dict(xa=(93, 92, (200, 0.5)), gan=(86, 88, (200, 0.5)))  # chân nhìn từ sau

DANG = {
    "cam-kiem": dict(lung=90, tay=dict(xa=(125, 195, 195), gan=(65, 130, 150)), chan=B.CHAN),
    "chem": dict(lung=76, tay=dict(xa=(176, 182, 182), gan=(35, 20, 20)), chan=dict(xa=(135, 92, 165), gan=(62, 74, 155))),
    "khoanh-tay": B.DANG["khoanh-tay"],
    "chap-truoc": dict(lung=90, tay=dict(xa=(108, 40, 25), gan=(74, 145, 160)), chan=B.CHAN, truoc=True),
    "buong-tay": dict(lung=90, tay=dict(xa=(112, 95, 92), gan=(68, 85, 88)), chan=B.CHAN),
    "om-vat": dict(lung=92, tay=dict(xa=(112, 18, 0), gan=(76, 165, 180)), chan=B.CHAN, truoc=True),
    "cui-nhat": dict(lung=62, tay=dict(xa=(125, 110, 110), gan=(118, 125, 120)), chan=dict(xa=(120, 60, 160), gan=(95, 60, 150))),
    "chia-tay": dict(lung=84, tay=dict(xa=(165, 180, 180), gan=(80, 110, 110)), chan=B.CHAN),
    "giau-tay": dict(lung=90, tay=dict(xa=(112, 10, 0), gan=(70, 172, 180)), chan=B.CHAN, truoc=True),
    "lung-khoanh": dict(lung=90, tay=dict(xa=(102, 0, 0), gan=(78, 180, 180)), chan=LUNG, sau=("xa", "gan")),
    "gio-tay": dict(lung=94, tay=dict(xa=(196, 250, 260), gan=(-16, -70, -80)), chan=B.CHAN),
    "lung-gio": dict(lung=90, tay=dict(xa=(196, 250, 260), gan=(-16, -70, -80)), chan=LUNG),
}

guong = lambda ds: [(1 - x, y) for x, y in ds]
DAU = [(0.05, 0.32), (0.1, 0.13), (0.27, 0.01), (0.61, 0.01), (0.85, 0.12), (0.94, 0.33), (0.94, 0.56), (0.88, 0.76), (0.72, 0.91), (0.5, 0.995), (0.32, 0.985), (0.16, 0.89), (0.06, 0.74), (0.02, 0.56)]
TAI = [(0.92, 0.5), (0.99, 0.45), (1.05, 0.5), (1.05, 0.6), (0.99, 0.72), (0.92, 0.7)]
DUOI_NGUA = [(0.62, -0.14), (0.76, -0.36), (0.98, -0.38), (1.17, -0.18), (1.29, 0.2), (1.32, 0.65), (1.25, 1.08), (1.13, 1.36), (1.13, 1.36), (1.13, 0.95), (1.08, 0.5), (0.98, 0.15), (0.84, -0.04)]
TOC_DAI = [(0.08, 0.05), (0.5, -0.06), (0.92, 0.05), (1.06, 0.4), (1.09, 0.95), (1.12, 1.62), (1.12, 1.62), (0.95, 1.7), (0.78, 1.66), (0.62, 1.74), (0.4, 1.68), (0.2, 1.73), (-0.06, 1.62), (-0.06, 1.62), (-0.06, 0.95), (-0.08, 0.4)]
DUOI_NGAN = [(0.06, 0.02), (-0.06, -0.07), (-0.2, -0.05), (-0.3, 0.12), (-0.33, 0.36), (-0.3, 0.6), (-0.3, 0.6), (-0.22, 0.44), (-0.15, 0.52), (-0.15, 0.52), (-0.12, 0.32), (-0.05, 0.16)]  # rủ xuống: dựng lên thì trông như tai thú
SUNG = [(0.13, 0.02), (0.01, -0.12), (-0.05, -0.32), (0.04, -0.52), (0.04, -0.52), (0.09, -0.3), (0.28, -0.08)]
BUI = lambda x, y, r: [(x - r, y + r * 0.5), (x - r * 0.8, y - r * 0.7), (x, y - r), (x + r * 0.8, y - r * 0.7), (x + r, y + r * 0.5), (x, y + r * 0.9)]
BOM = [(0.0, 0.1), (0.4, -0.15), (0.82, -0.1), (1.08, 0.12), (1.2, 0.5), (1.24, 1.15), (1.24, 1.15), (1.1, 1.0), (1.03, 1.27), (1.03, 1.27), (0.9, 1.06), (0.5, 1.12), (0.1, 1.06), (-0.03, 1.27), (-0.03, 1.27), (-0.1, 1.0), (-0.22, 1.15), (-0.22, 1.15), (-0.18, 0.5)]
NGANG_VAI = [(0.0, 0.1), (0.5, -0.1), (1.0, 0.06), (1.1, 0.42), (1.13, 0.9), (1.06, 1.1), (1.06, 1.1), (0.8, 1.04), (0.2, 1.04), (-0.06, 1.1), (-0.06, 1.1), (-0.11, 0.9), (-0.08, 0.42)]
DEN, TIM_THAN, NAU, BAC, DEN_TIM, NAU_DEN = "#33343a", "#4a3a55", "#7a5236", "#dcdcd8", "#352c42", "#4b3a30"
VANG, DO, HONG, XANH, SUNG_MAU = "#d9b45b", "#c9443a", "#e58fae", "#a9c4e4", "#6b5a52"

# mỗi vai: truoc = tóc phía trước, giữa để trống cho mặt; sau = tóc sau lưng áo, cũng là mái tóc khi nhìn từ sau; duoi, sung = một chiếc bên trái, code lật ra chiếc kia; rau = râu
TOC = {
    "dai-su-huynh": dict(
        sau=[(DEN, DUOI_NGUA)],
        truoc=[
            (DEN, [(0.0, 0.42), (0.0, 0.42), (-0.03, 0.2), (0.06, 0.02), (0.24, -0.09), (0.5, -0.13), (0.78, -0.09), (0.96, 0.05), (1.04, 0.28), (1.0, 0.5), (1.0, 0.5), (0.92, 0.32), (0.82, 0.2), (0.62, 0.13), (0.44, 0.27), (0.44, 0.27), (0.4, 0.13), (0.2, 0.16), (0.08, 0.28)]),
            (DEN, [(-0.04, 0.2), (0.07, 0.2), (0.05, 0.5), (-0.02, 0.9), (-0.02, 0.9), (-0.08, 0.55)]),
            (DEN, [(0.91, 0.24), (1.03, 0.24), (1.05, 0.55), (0.98, 0.92), (0.98, 0.92), (0.93, 0.6)]),
            (VANG, [(0.56, -0.1), (0.56, -0.1), (0.58, -0.24), (0.58, -0.24), (0.68, -0.3), (0.78, -0.24), (0.78, -0.24), (0.82, -0.08), (0.82, -0.08)]),
        ],
    ),
    "nhi-su-ty": dict(
        sau=[(TIM_THAN, TOC_DAI)],
        truoc=[
            (TIM_THAN, BUI(0.68, -0.16, 0.17)),
            (TIM_THAN, [(0.4, -0.09), (0.42, 0.06), (0.62, 0.17), (0.82, 0.32), (0.9, 0.6), (0.98, 0.92), (0.98, 0.92), (1.06, 0.62), (1.06, 0.28), (0.96, 0.05), (0.78, -0.08), (0.58, -0.11)]),
            (TIM_THAN, [(0.42, -0.09), (0.41, 0.06), (0.27, 0.19), (0.1, 0.36), (0.04, 0.6), (-0.03, 0.9), (-0.03, 0.9), (-0.08, 0.58), (-0.07, 0.25), (0.05, 0.03), (0.22, -0.08)]),
            (HONG, [(0.5, -0.285), (0.9, -0.115), (0.9, -0.085), (0.5, -0.255)]),
            (HONG, BUI(0.5, -0.27, 0.04)),
        ],
    ),
    "tieu-su-muoi": dict(
        duoi=[(NAU, DUOI_NGAN), (DO, BUI(-0.02, 0.05, 0.07))],
        truoc=[(NAU, [(-0.03, 0.66), (-0.03, 0.66), (-0.07, 0.4), (-0.03, 0.14), (0.1, -0.03), (0.34, -0.1), (0.62, -0.1), (0.88, -0.03), (1.02, 0.14), (1.07, 0.4), (1.03, 0.68), (1.03, 0.68), (0.93, 0.5), (0.91, 0.26), (0.91, 0.26), (0.7, 0.24), (0.5, 0.26), (0.3, 0.24), (0.09, 0.26), (0.09, 0.26), (0.06, 0.5)])],
    ),
    "nguyen-anh": dict(
        truoc=[
            (BAC, [(0.06, 0.12), (0.16, 0.0), (0.34, -0.07), (0.62, -0.09), (0.86, -0.02), (1.0, 0.16), (1.05, 0.4), (1.02, 0.62), (1.02, 0.62), (0.93, 0.45), (0.88, 0.24), (0.76, 0.1), (0.5, 0.03), (0.24, 0.05)]),
        ],
        rau=[
            (BAC, [(0.12, 0.86), (0.12, 0.86), (0.28, 0.93), (0.42, 0.94), (0.56, 0.92), (0.7, 0.85), (0.7, 0.85), (0.62, 1.12), (0.44, 1.5), (0.44, 1.5), (0.26, 1.15)]),
        ],
        sau=[(BAC, BUI(0.5, -0.19, 0.16)), (BAC, [(-0.01, 0.48), (0.04, 0.12), (0.2, -0.05), (0.5, -0.1), (0.8, -0.05), (0.96, 0.12), (1.01, 0.48), (0.95, 0.74), (0.75, 0.84), (0.5, 0.8), (0.25, 0.84), (0.05, 0.74)])],
    ),
    "phan-dien": dict(
        sau=[(DEN_TIM, BOM)],
        sung=[(SUNG_MAU, SUNG)],
        truoc=[
            (DEN_TIM, [(0.0, 0.42), (0.0, 0.42), (-0.03, 0.18), (0.1, -0.02), (0.36, -0.12), (0.7, -0.11), (0.94, 0.02), (1.05, 0.28), (1.04, 0.62), (1.04, 0.62), (0.93, 0.36), (0.8, 0.17), (0.54, 0.07), (0.4, 0.22), (0.4, 0.22), (0.28, 0.08), (0.1, 0.18)]),
            (BAC, [(0.56, -0.12), (0.67, -0.115), (0.83, 0.08), (0.95, 0.4), (0.95, 0.4), (0.76, 0.13)]),
        ],
    ),
    "thien-kieu": dict(
        truoc=[
            (NAU_DEN, [(-0.02, 0.62), (-0.02, 0.62), (-0.06, 0.3), (0.02, 0.06), (0.2, -0.08), (0.5, -0.12), (0.8, -0.07), (0.98, 0.08), (1.05, 0.32), (1.03, 0.66), (1.03, 0.66), (0.93, 0.4), (0.88, 0.18), (0.6, 0.08), (0.3, 0.09), (0.1, 0.18), (0.05, 0.38)]),
            (XANH, [(-0.03, 0.18), (0.2, 0.1), (0.5, 0.07), (0.8, 0.1), (1.03, 0.19), (1.04, 0.29), (0.8, 0.2), (0.5, 0.17), (0.2, 0.2), (-0.04, 0.29)]),
        ],
        sau=[(NAU_DEN, BUI(0.5, -0.15, 0.13)), (NAU_DEN, NGANG_VAI), (XANH, [(0.52, 0.2), (0.52, 0.2), (0.68, 0.5), (0.7, 0.8), (0.7, 0.8), (0.59, 0.78), (0.59, 0.78), (0.56, 0.5)]), (XANH, [(-0.08, 0.16), (0.2, 0.2), (0.5, 0.22), (0.8, 0.2), (1.08, 0.16), (1.09, 0.27), (0.8, 0.32), (0.5, 0.34), (0.2, 0.32), (-0.09, 0.27)]), (XANH, BUI(0.5, 0.27, 0.07))],
    ),
}
VAI = [
    ("dai-su-huynh", "Đại sư huynh", "cam-kiem", [["truoc", "sau", "cam-kiem"], ["khoanh-tay", "chem"]]),
    ("nhi-su-ty", "Nhị sư tỷ", "chap-truoc", [["truoc", "sau", "chap-truoc"]]),
    ("tieu-su-muoi", "Tiểu sư muội", "buong-tay", [["truoc", "duoi", "buong-tay", "om-vat"], ["cui-nhat", "chia-tay"]]),
    ("nguyen-anh", "Nguyên Anh", "khoanh-tay", [["truoc", "rau", "sau"], ["khoanh-tay", "lung-khoanh"]]),
    ("phan-dien", "Đại phản diện", "giau-tay", [["truoc", "sung", "sau"], ["giau-tay", "lung-khoanh"]]),
    ("thien-kieu", "Thiên kiêu", "buong-tay", [["truoc", "sau"], ["gio-tay", "lung-gio"]]),
]


def cong(ds):  # như ve-mu.py, nhưng điểm ghi hai lần thì bỏ đoạn dài bằng 0, để góc nhọn không bị nút
    n, ra = len(ds), []
    for k in range(n):
        a, b, c, d = (ds[(k + t) % n] for t in (-1, 0, 1, 2))
        if b == c:
            continue
        for u in (i / 16 for i in range(16)):
            ra.append(tuple(0.5 * (2 * b[z] + (c[z] - a[z]) * u + (2 * a[z] - 5 * b[z] + 4 * c[z] - d[z]) * u * u + (3 * b[z] - a[z] - 3 * c[z] + d[z]) * u**3) for z in (0, 1)))
    return ra


def nhat(mau):  # pha trắng: khung chỉ cho biết chỗ đặt, để ChatGPT khỏi bắt chước mảng màu phẳng
    return tuple(round(c * 0.4 + 255 * 0.6) for c in ImageColor.getrgb(mau))


def dau(vai, lop):  # ảnh RGBA 1200x1400, điểm cổ ở (600, 800)
    im = Image.new("RGBA", (1200 * S, 1400 * S))
    v = ImageDraw.Draw(im)
    q = lambda p: ((600 + (p[0] - 0.498) * W) * S, (800 + (p[1] - 1) * H) * S)

    def manh(mau, ds):
        d = [q(p) for p in cong(ds)]
        v.polygon(d, fill=nhat(mau))
        v.line(d + d[:2], fill="#8a8a8a", width=4 * S, joint="curve")

    if lop in ("mat", "gay"):
        manh("#ffffff", DAU)
    elif lop == "tai":
        manh("#ffffff", TAI)
    else:
        for m in TOC[vai].get(lop, []):
            manh(*m)
    return im.resize((1200, 1400), Image.LANCZOS)


def hop_than(ten):
    d = DANG[ten]
    ben, hong = B.dung_xuong(d)
    ds = [p for b in ben.values() for p in b.values()]
    xs = [p[0] for p in ds] + [hong[0] - 140, hong[0] + 140]
    return ben, hong, min(xs) - 42, max(xs) + 42, max(p[1] for p in ds) + 34, min(min(p[1] for p in ds) - 42, -52)


def xep(vai, ten, ds):
    hinh, neo = [], {}
    for t in ds:
        if t in DANG:
            hinh.append((t, *hop_than(t)))
        else:
            a = dau(vai, t)
            hinh.append((t, a, a.getbbox()))
    rong = [h[2][2] - h[2][0] if len(h) == 3 else h[4] - h[3] for h in hinh]
    cao = max(h[2][3] - h[2][1] if len(h) == 3 else h[5] - h[6] for h in hinh)
    k = round(min(1, B.R / (sum(rong) + 50 * (len(hinh) + 1)), B.C / (cao + 50)), 3)  # quá rộng hoặc quá cao thì cả ảnh nhỏ lại; khi lắp phóng bù
    r, c = round(B.R / k), round(B.C / k)
    im = Image.new("RGB", (r, c), "white")
    v = ImageDraw.Draw(im)
    ho = (r - sum(rong)) / (len(hinh) + 1)
    x = ho
    for h, w in zip(hinh, rong):
        if len(h) == 3:
            t, a, (x0, y0, x1, y1) = h
            ox, oy = round(x - x0), round((c - y0 - y1) / 2)
            im.paste(a, (ox, oy), a)
            neo[t] = {"co": [round((ox + 600) * k), round((oy + 800) * k)]}
        else:
            t, ben, hong, trai, _, day, _ = h
            oy = c - 19 - day
            neo[t] = {a: [round(z * k) for z in p] for a, p in B.ve(v, DANG[t], ben, hong, x - trai, oy).items()}
        x += w + ho
    im = im.resize((B.R, B.C), Image.LANCZOS)
    ImageDraw.Draw(im).text((14, 10), "GUIDE", fill="#b0b0b0", font=ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 26))
    im.save(RA / f"{ten}.png", optimize=True)
    print(ten, [round(w) for w in rong], f"hở {ho:.0f}px, tỉ lệ {k}")
    return {"tile": k, **neo}


def lap(vai, dang):  # lắp các mảnh lại, dọc 1024x1536
    ben, hong, trai, phai, day, _ = hop_than(dang)
    r, c = round(1024 / 0.86), round(1536 / 0.86)
    im = Image.new("RGB", (r, c), "white")
    ox, oy = round((r - trai - phai) / 2), round(c - 30 - day)

    def dat(lop, lat=False):
        a = dau(vai, lop)
        if lat:  # lật qua trục giữa đầu, x = 0,5
            a = a.transpose(Image.FLIP_LEFT_RIGHT)
        im.paste(a, (ox - 600 + 2 * lat, oy - 800), a)

    lung = dang.startswith("lung-")
    if not lung:
        dat("sau"), dat("duoi"), dat("duoi", True)
    B.ve(ImageDraw.Draw(im), DANG[dang], ben, hong, ox, oy)
    if lung:
        dat("tai"), dat("tai", True)
    dat("gay" if lung else "mat"), dat("sung"), dat("sung", True)
    if lung:
        dat("sau")
    else:
        dat("truoc"), dat("rau"), dat("tai")
    return im.resize((1024, 1536), Image.LANCZOS)


TEN = {"truoc": "tóc trước", "sau": "tóc sau", "duoi": "đuôi tóc", "sung": "sừng", "rau": "râu", "cam-kiem": "cầm kiếm", "chem": "chém", "khoanh-tay": "khoanh tay", "chap-truoc": "chắp tay trước", "buong-tay": "buông tay", "om-vat": "ôm yêu thú",
       "cui-nhat": "cúi nhặt", "chia-tay": "chìa tay", "giau-tay": "giấu tay trong áo", "lung-khoanh": "quay lưng", "gio-tay": "giơ tay", "lung-gio": "giơ tay, từ sau"}
if __name__ == "__main__":
    neo, bang = {"dau-chung": xep("", "dau-chung", ["mat", "gay", "tai"])}, Image.new("RGB", (6 * 520, 850 + 2 * 420), "white")
    v = ImageDraw.Draw(bang)
    chu = lambda p, s, co: v.text(p, s, fill="#111111", font=ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", co), anchor="mm")
    for i, (vai, ten, dang, anh) in enumerate(VAI):
        mau = lap(vai, dang)
        mau.save(RA / f"{vai}-chuan.png", optimize=True)
        bang.paste(mau.resize((500, 750), Image.LANCZOS), (i * 520 + 10, 90))
        chu((i * 520 + 260, 45), ten, 40)
        for j, ds in enumerate(anh, 1):
            neo[f"{vai}-{j}"] = xep(vai, f"{vai}-{j}", ds)
            bang.paste(Image.open(RA / f"{vai}-{j}.png").resize((510, 340), Image.LANCZOS), (i * 520 + 5, 850 + (j - 1) * 420))
            chu((i * 520 + 260, 850 + (j - 1) * 420 + 365), " · ".join(TEN[t] for t in ds), 26)
    bang.save(RA / "bang-duyet.png", optimize=True)
    (RA / "khung.json").write_bytes((json.dumps(neo, indent=1) + "\n").encode())
