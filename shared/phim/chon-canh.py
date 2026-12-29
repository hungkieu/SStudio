"""Bốc ngẫu nhiên cách dựng cho từng cảnh phim gấu, từ file dung-canh.md của tập.

  python -X utf8 shared/phim/chon-canh.py videos/phim-gau/NNNN-<slug>               bốc các cảnh chưa chọn
  python -X utf8 shared/phim/chon-canh.py videos/phim-gau/NNNN-<slug> --lai 1.2 7.1  bốc lại, ra cách khác cách đang chọn
  python -X utf8 shared/phim/chon-canh.py videos/phim-gau/NNNN-<slug> --lai het      bốc lại tất cả
  thêm --thu: chỉ in kết quả, không ghi file
  python -X utf8 shared/phim/chon-canh.py --tu-kiem

Mẫu một cảnh (đúng 3 cách, 3 góc khác nhau; [x] là cách được chọn, sửa tay cũng được):

  ## 1.2 · "chữ trong lời, chỗ cảnh bắt đầu" · Tên cảnh
  - [ ] A · chi-tiet · mô tả
  - [x] B · toan · mô tả
  - [ ] C · can · mô tả

Hai cảnh liền nhau không trùng góc, trừ khi hết cách tránh (có báo).
"""
import argparse
import random
import re
import sys
from pathlib import Path

GOC = {
    "toan": "toàn cảnh, thấy đủ người và chỗ",
    "trung": "từ hông hoặc ngực trở lên",
    "can": "cận mặt",
    "can-mieng": "cận cực đại cái miệng",
    "chi-tiet": "chỉ quay tay, chân, đồ vật",
    "qua-vai": "lưng một người choán khung, người kia nhỏ",
    "lech-co": "một người cận ở trước, một người nhỏ ở sau",
    "sau-lung": "nhìn từ sau lưng nhân vật hoặc đám đông",
    "mat-nhin": "máy là mắt nhân vật: dưới vành mũ, qua khe cửa",
    "nghieng": "mặt nghiêng hẳn một bên",
    "lo-dau": "ló ra sau cây, bụi, tường, mái",
    "nam-ngang": "nhân vật nằm, mặt xoay ngang khung",
    "tu-tren": "nhìn từ trên xuống",
    "tu-duoi": "nhìn từ dưới lên",
    "toi-nen": "nền tối đen, chỉ mặt sáng",
    "bong": "bóng đen, giấu mắt hoặc giấu cả người",
    "noi-chon": "chỉ có nơi chốn, không người",
    "do-hoa": "sơ đồ, bảng, trang truyện",
}
CACH = re.compile(r"- \[([ x])\] ([ABC]) · ([\w-]+) · (.+)")


def doc(dong):
    canh = []
    for i, d in enumerate(dong):
        if d.startswith("## "):
            p = d[3:].split(" · ", 2)
            if len(p) != 3:
                sys.exit(f"dòng {i + 1}: tiêu đề phải là ## số · \"chữ\" · tên cảnh")
            canh.append({"so": p[0], "ten": p[2], "cach": [], "chon": None})
        elif d.startswith("- ["):
            m = CACH.fullmatch(d)
            if not m or not canh:
                sys.exit(f"dòng {i + 1}: sai mẫu, cần '- [ ] A · góc · mô tả'")
            if m[3] not in GOC:
                sys.exit(f"dòng {i + 1}: góc '{m[3]}' không có. Các góc: {', '.join(GOC)}")
            c = canh[-1]
            if m[1] == "x":
                if c["chon"] is not None:
                    sys.exit(f"cảnh {c['so']}: đánh dấu hai cách")
                c["chon"] = len(c["cach"])
            c["cach"].append({"dong": i, "chu": m[2], "goc": m[3], "ta": m[4]})
    for c in canh:
        if "".join(x["chu"] for x in c["cach"]) != "ABC" or len({x["goc"] for x in c["cach"]}) != 3:
            sys.exit(f"cảnh {c['so']}: cần đúng 3 cách A, B, C với 3 góc khác nhau")
    if len({c["so"] for c in canh}) != len(canh):
        sys.exit("có hai cảnh trùng số")
    return canh


def goc(c):
    return None if c["chon"] is None else c["cach"][c["chon"]]["goc"]


def boc(canh, lai=()):
    het = "het" in lai
    la = [s for s in lai if s != "het" and s not in {c["so"] for c in canh}]
    if la:
        sys.exit(f"không có cảnh {', '.join(la)}")
    cu = {}
    for c in canh:
        if het or c["so"] in lai:
            cu[c["so"]] = None if het else c["chon"]
            c["chon"] = None
    for i, c in enumerate(canh):
        if c["chon"] is not None:
            continue
        ke = {goc(canh[j]) for j in (i - 1, i + 1) if 0 <= j < len(canh)}
        duoc = [k for k in range(3) if k != cu.get(c["so"])]
        c["chon"] = random.choice([k for k in duoc if c["cach"][k]["goc"] not in ke] or duoc)


def trung(canh):
    return [(a["so"], b["so"], goc(a)) for a, b in zip(canh, canh[1:]) if goc(a) == goc(b)]


def tu_kiem():
    ten = list(GOC)
    for _ in range(3000):
        canh = [{"so": str(i), "ten": "", "chon": None,
                 "cach": [{"goc": g} for g in random.sample(ten[:4], 3)]} for i in range(12)]
        giu = random.randrange(12)
        canh[giu]["chon"] = 1
        boc(canh)
        assert canh[giu]["chon"] == 1, "cảnh đã chọn bị đổi"
        assert not trung(canh), "trùng góc dù tránh được"
        truoc = [c["chon"] for c in canh]
        boc(canh, ["5"])
        sau = [c["chon"] for c in canh]
        assert sau[5] != truoc[5], "bốc lại ra cách cũ"
        assert sau[:5] + sau[6:] == truoc[:5] + truoc[6:], "bốc lại làm đổi cảnh khác"
    print("tự kiểm đạt")


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("tap", nargs="?")
    p.add_argument("--lai", nargs="+", default=[])
    p.add_argument("--thu", action="store_true")
    p.add_argument("--tu-kiem", action="store_true")
    a = p.parse_args()
    if a.tu_kiem:
        tu_kiem()
        sys.exit()
    if not a.tap:
        p.error("thiếu thư mục tập")
    f = Path(a.tap) / "dung-canh.md"
    dong = f.read_text(encoding="utf-8").splitlines()
    canh = doc(dong)
    truoc = [c["chon"] for c in canh]
    boc(canh, a.lai)
    for c, t in zip(canh, truoc):
        for k, x in enumerate(c["cach"]):
            dong[x["dong"]] = f"- [{'x' if k == c['chon'] else ' '}] {x['chu']} · {x['goc']} · {x['ta']}"
        x = c["cach"][c["chon"]]
        print(f"{'*' if c['chon'] != t else ' '} {c['so']:<4} {x['chu']} {x['goc']:<9} {c['ten']}: {x['ta']}")
    for s1, s2, g in trung(canh):
        print(f"! cảnh {s1} và {s2} cùng góc {g}")
    if not a.thu:
        f.write_bytes(("\n".join(dong) + "\n").encode())
