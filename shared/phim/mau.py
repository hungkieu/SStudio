"""Thư viện tra cứu từ video mẫu: mỗi dòng mau.csv là một khung đã xem và gắn nhãn, tra bằng chữ thay vì quét lại video.
  <python F5> -X utf8 shared/phim/mau.py tim <từ> [<từ> ...] [--ra out/tam/mau.png]   có đủ các từ; ra bảng ảnh và ghi chú, tối đa 12 khung
  <python F5> -X utf8 shared/phim/mau.py nhan                                       các nhãn đang có và số khung
  <python F5> -X utf8 shared/phim/mau.py lay                                        trích sẵn mọi khung (đường dẫn ảnh: tham-khao/mau/<mã>.jpg)
  <python F5> -X utf8 shared/phim/mau.py kiem                                       kiểm mau.csv
Mã là <số video>-<giây>. Thêm khung: thêm một dòng mau.csv (trong ô dùng ";" thay dấu phẩy). Tìm không phân biệt dấu, hoa thường.
Ảnh nằm ngoài git. Được cắt làm ref và đính kèm khi nhờ vẽ (người dùng cho phép 29/12/2026): tọa độ cắt của từng vai ở khung/ref-mau.json."""
import collections
import csv
import subprocess
import sys
import unicodedata
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

G = Path(__file__).parent
ANH, GOC = G / "tham-khao" / "mau", G.parent.parent
NHOM = {"mat": "biểu cảm", "vai": "loại nhân vật", "goc": "góc mặt, góc quay", "dang": "dáng, tay chân", "ao": "đồ mặc", "canh": "bố cục khung", "nhom": "đông người", "do": "đồ vật", "nen": "bối cảnh", "hieu-ung": "hiệu ứng"}


def phang(s):
    return unicodedata.normalize("NFD", s.lower().replace("đ", "d")).encode("ascii", "ignore").decode()


def doc():
    with open(G / "mau.csv", encoding="utf8", newline="") as f:
        return list(csv.DictReader(f))


def lay(ds):
    ANH.mkdir(parents=True, exist_ok=True)

    def mot(r):
        p, (v, t) = ANH / f"{r['ma']}.jpg", r["ma"].split("-")
        if not p.exists():
            subprocess.run(["ffmpeg", "-v", "error", "-ss", t, "-i", str(GOC / f"videoexample_{v}.mp4"), "-frames:v", "1", "-vf", "scale=960:-2", "-q:v", "3", str(p)], check=True)
        return p
    with ThreadPoolExecutor(8) as e:
        return list(e.map(mot, ds))


def bang(kq, ra):
    """Bảng tối đa 12 khung, ghi mã ở góc."""
    chu = ImageFont.load_default(20)
    hien = kq[:12]
    cot = min(3, len(hien))
    B = Image.new("RGB", (cot * 640, -(-len(hien) // cot) * 360))
    for i, (r, p) in enumerate(zip(hien, lay(hien))):
        im = Image.open(p).resize((640, 360))
        ImageDraw.Draw(im).text((6, 4), r["ma"], fill="yellow", font=chu, stroke_width=3, stroke_fill="black")
        B.paste(im, (i % cot * 640, i // cot * 360))
    Path(ra).parent.mkdir(parents=True, exist_ok=True)
    B.save(ra)


def tim(tu, ra, ds):
    """Từ nào cũng phải khớp nguyên chữ trong mã, nhóm, nhãn hoặc ghi chú; khớp ở nhãn xếp trước."""
    kq = []
    for r in ds:
        het, tag = (f" {' '.join(phang(x).replace(';', ' ').replace(':', ' ').split())} " for x in (" ".join(r.values()), r["tag"]))
        if all(f" {phang(t)} " in het for t in tu):
            kq.append((-sum(f" {phang(t)} " in tag for t in tu), r))
    kq = [r for _, r in sorted(kq, key=lambda x: x[0])]
    if ra and kq:
        bang(kq, ra)
    return kq


def kiem(ds):
    ma = [r["ma"] for r in ds]
    assert len(set(ma)) == len(ma), [m for m, n in collections.Counter(ma).items() if n > 1]
    for r in ds:
        assert None not in r and all(r.values()), f"dòng hỏng: {r}"
        assert set(r["nhom"].split()) <= set(NHOM), f"nhóm lạ: {r['ma']} {r['nhom']}"
    assert [r["ma"] for r in tim(["mom thu", "vuong gia"], None, ds)] == ["2-1560"] and not tim(["khongco"], None, ds)
    print(len(ds), "khung, đạt")


if __name__ == "__main__":
    a = sys.argv[1:]
    ds = doc()
    if a[:1] == ["tim"] and len(a) > 1:
        ra = "out/tam/mau.png"
        if "--ra" in a:
            i = a.index("--ra")
            ra = a[i + 1]
            del a[i:i + 2]
        kq = tim(a[1:], ra, ds)
        for r in kq:
            print(f"{r['ma']} [{r['nhom']}] {r['tag']}\n    {r['hoc']}")
        print(f"{len(kq)} khung" + (f", ảnh {ra}" + (" (12 khung đầu)" if len(kq) > 12 else "") if kq else ": đổi từ, xem `nhan`"))
    elif a == ["nhan"]:
        n = collections.Counter(x for r in ds for x in r["nhom"].split())
        print("NHÓM:", ", ".join(f"{k} ({NHOM[k]}) {c}" for k, c in n.most_common()))
        print("NHÃN:", ", ".join(f"{k} {c}" for k, c in collections.Counter(t.strip() for r in ds for t in r["tag"].split(";")).most_common() if c > 1))
    elif a == ["lay"]:
        print(len(lay(ds)), "ảnh ở", ANH)
    elif a == ["kiem"]:
        kiem(ds)
    else:
        sys.exit(__doc__)
