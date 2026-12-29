"""Xem hình khi làm nhân vật phim gấu. Chạy từ gốc repo bằng Python có PIL (E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8).
  xem.py luoi <ảnh> <ra.png> [x0 y0 x1 y1]                  phóng to một vùng, kẻ lưới ghi tọa độ ảnh gốc
  xem.py khung <id> <ra.png> <khung...> [--mau ảnh] [--cot 3]  chụp vài khung của một composition, ghép thành bảng; nhận 26, 100-120, 100-120/4"""
import argparse
import shutil
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image, ImageDraw


def chu(d, x, y, t):
    d.text((x + 3, y + 2), t, fill="yellow", stroke_width=2, stroke_fill="black")


def luoi(a):
    im = Image.open(a.anh).convert("RGB")
    if len(a.vung) not in (0, 4):
        sys.exit("vùng cần đủ 4 số: x0 y0 x1 y1")
    x0, y0, x1, y1 = a.vung or (0, 0, *im.size)
    if not (0 <= x0 < x1 <= im.width and 0 <= y0 < y1 <= im.height):
        sys.exit(f"vùng nằm ngoài ảnh {im.width}x{im.height}")
    k = 1300 / max(x1 - x0, y1 - y0)
    buoc = next(b for b in (5, 10, 20, 50, 100, 200, 500, 1000) if b * k >= 60)
    c = im.crop((x0, y0, x1, y1)).resize((round((x1 - x0) * k), round((y1 - y0) * k)), Image.LANCZOS)
    d = ImageDraw.Draw(c)
    for v in range(-(-x0 // buoc) * buoc, x1, buoc):
        d.line(((v - x0) * k, 0, (v - x0) * k, c.height), fill="#ff3030" if v % (buoc * 5) == 0 else "#40a0ff")
        chu(d, (v - x0) * k, 0, str(v))
    for v in range(-(-y0 // buoc) * buoc, y1, buoc):
        d.line((0, (v - y0) * k, c.width, (v - y0) * k), fill="#ff3030" if v % (buoc * 5) == 0 else "#40a0ff")
        chu(d, 0, (v - y0) * k, str(v))
    c.save(a.ra)


def so(ds):
    ra = []
    for s in ds:
        doan, _, buoc = s.partition("/")
        a, _, b = doan.partition("-")
        ra += range(int(a), int(b or a) + 1, int(buoc or 1))
    return list(dict.fromkeys(ra))


def khung(a):
    fs = so(a.khung)
    if len(fs) > 24:
        sys.exit(f"{len(fs)} khung là quá nhiều cho một bảng, tối đa 24: thưa bớt bằng a-b/bước")
    npx = shutil.which("npx")
    goc = Path("out/tam")
    goc.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=goc, prefix="xem-") as t:
        def chay(*c):
            r = subprocess.run([npx, "remotion", *c, "--log=error"], capture_output=True, text=True, encoding="utf8", errors="replace")
            if r.returncode:
                raise SystemExit((r.stderr or r.stdout)[-1500:])

        chay("bundle", "src/index.ts", "--out-dir", f"{t}/b")
        with ThreadPoolExecutor(4) as p:  # quá 4 trình duyệt cùng lúc thì máy nghẽn
            list(p.map(lambda f: chay("still", f"{t}/b", a.id, f"{t}/{f}.png", f"--frame={f}", "--scale=0.5"), fs))
        o = [(str(f), Image.open(f"{t}/{f}.png").convert("RGB")) for f in fs]
    if a.mau:
        o.append(("mẫu", Image.open(a.mau).convert("RGB")))
    cot = min(a.cot, len(o))
    w = 1920 // cot
    h = round(w * o[0][1].height / o[0][1].width)
    bang = Image.new("RGB", (w * cot, h * -(-len(o) // cot)))
    d = ImageDraw.Draw(bang)
    for i, (ten, im) in enumerate(o):
        im.thumbnail((w, h), Image.LANCZOS)
        x, y = i % cot * w, i // cot * h
        bang.paste(im, (x, y))
        chu(d, x, y, ten if ten.isdigit() else "MAU")
    bang.save(a.ra)


if __name__ == "__main__":
    assert so(["5", "10-16/3", "5"]) == [5, 10, 13, 16]
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    s = p.add_subparsers(required=True)
    q = s.add_parser("luoi")
    q.add_argument("anh")
    q.add_argument("ra")
    q.add_argument("vung", nargs="*", type=int)
    q.set_defaults(lam=luoi)
    q = s.add_parser("khung")
    q.add_argument("id")
    q.add_argument("ra")
    q.add_argument("khung", nargs="+")
    q.add_argument("--mau")
    q.add_argument("--cot", type=int, default=3)
    q.set_defaults(lam=khung)
    a = p.parse_args()
    a.lam(a)
    print(a.ra)
