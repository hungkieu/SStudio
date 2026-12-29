"""Sổ tra cảnh: gặp tình huống nào thì có những cách dựng nào, góc máy gì, cảnh nào có sẵn, còn thiếu hình gì.

  <python F5> -X utf8 shared/phim/tra-canh.py tim "phi chu bay tới"      các cách dựng hợp câu đó, kèm bảng khung mẫu out/tam/canh.png
  <python F5> -X utf8 shared/phim/tra-canh.py tap videos/phim-gau/NNNN-<slug> [--ghi]
                                                                       tra từng dòng lời của tập, mỗi dòng bốc 3 cách khác góc. --ghi: ghi ra dung-canh.md
  <python F5> -X utf8 shared/phim/tra-canh.py so                         danh sách tình huống, số cách có sẵn
  <python F5> -X utf8 shared/phim/tra-canh.py thieu                      hình còn thiếu, xếp theo số cách dựng mở ra được
  <python F5> -X utf8 shared/phim/tra-canh.py kiem                       kiểm sổ

Sổ là tinh-huong.csv. tu_khoa chỉ ghi ở dòng đầu mỗi tình huống, cách nhau bằng ";". Cột dung, cách nhau bằng ";":
  san:<tên trong SAN của CanhSan.tsx hoặc HANH_DONG của HanhDong.tsx>   gọi thẳng, chỉ đổi mốc giây và mặt        nen:<ảnh trong canh/tu-tien>   do:<món trong do/kho.json>
  manh:<component trong CanhSan.tsx, tap.tsx>   vai:<vai phụ>   dang:<dáng của ha-nhan-4>   thieu:<hình chưa có, phải xin>
Cột uu_tien: để trống là thường, "thấp" là người dùng chấm chưa đẹp: xếp cuối, khó bốc trúng, có cách khác thì nhường.
Có san: là "sẵn", có thieu: là "thiếu", còn lại là "ghép" (đủ hình, phải viết cảnh). Dựng xong một cảnh ghép hay thì đưa vào CanhSan.tsx rồi đổi thành san:."""
import collections
import csv
import importlib.util
import json
import random
import re
import sys
import unicodedata
from pathlib import Path

G = Path(__file__).parent
sys.path.insert(0, str(G))
import mau  # noqa: E402

_s = importlib.util.spec_from_file_location("chon", G / "chon-canh.py")
chon = importlib.util.module_from_spec(_s)
_s.loader.exec_module(chon)


def tach(s):
    return [x.strip() for x in s.split(";") if x.strip()]


def doc():
    so = {}
    with open(G / "tinh-huong.csv", encoding="utf8", newline="") as f:
        for r in csv.DictReader(f):
            t = so.setdefault(r["tinh_huong"], {"khoa": [], "cach": []})
            t["khoa"] += tach(r["tu_khoa"])
            d = tach(r["dung"])
            muc = "thiếu" if any(x.startswith("thieu:") for x in d) else "sẵn" if any(x.startswith("san:") for x in d) else "ghép"
            t["cach"].append({"goc": r["goc"], "ta": r["cach"], "dung": d, "mau": tach(r["mau"]), "muc": muc, "thap": r["uu_tien"] == "thấp"})
    return so


def chu(s):
    s = re.sub(r"[^\w ]", " ", unicodedata.normalize("NFC", s).lower())
    return f" {' '.join(s.split())} "


def khop(cau, so):
    """Tình huống hợp câu, hợp nhất đứng trước: cộng số chữ của các từ khóa có trong câu. Gõ không dấu cũng tìm được."""
    diem = {}
    khong_dau = mau.phang(cau) == cau.lower()
    for ten, t in so.items():
        c = f" {mau.phang(cau)} " if khong_dau else chu(cau)
        n = sum(len(k.split()) ** 1.5 for k in t["khoa"] + [ten] if (f" {mau.phang(k)} " if khong_dau else chu(k)) in c)
        if n:
            diem[ten] = n
    return sorted(diem, key=lambda k: -diem[k])


def boc(ung, dung_roi):
    """Bốc 3 cách khác góc trong các cách ứng viên. Cảnh sẵn dễ trúng hơn, cảnh vừa dùng trong tập khó trúng lại, cách thiếu hình chỉ lấy khi hết."""
    ra, con = [], list(ung)
    while len(ra) < 3:
        con = [c for c in con if c["goc"] not in {r["goc"] for r in ra}]
        if not con:
            break
        nang = [{"sẵn": 3, "ghép": 2, "thiếu": 0.01}[c["muc"]] * 0.15 ** dung_roi[c["ta"]] * (0.1 if c["thap"] else 1) for c in con]
        ra.append(random.choices(con, nang)[0])
    return ra


def dong(c):
    return f"{c['ta']} [{'; '.join(c['dung'])}]" + (" (ưu tiên thấp)" if c["thap"] else "")


def tap(thu_muc, ghi):
    so, d = doc(), Path(thu_muc)
    if ghi and (d / "dung-canh.md").exists():
        sys.exit("đã có dung-canh.md, không ghi đè. Bỏ --ghi để chỉ xem.")
    vo = json.loads((d / "assets/vo.json").read_text(encoding="utf8"))
    dung_roi, trong, ra = collections.Counter(), 0, [f"# Cách dựng: {d.name}\n\nGợi ý bốc từ sổ `tinh-huong.csv`. Sửa cho đúng câu, thêm cách mới nếu nghĩ ra, rồi chạy `chon-canh.py`."]
    for cau in vo:
        for n, x in enumerate(cau["dong"], 1):
            th = khop(x["chu"], so)
            ung = [c for t in th[:2] for c in so[t]["cach"]]
            ba = boc(ung, dung_roi)
            for c in ba:
                dung_roi[c["ta"]] += 1
            trong += not ba
            ra.append(f"\n## {cau['i']}.{n} · \"{' '.join(x['chu'].split()[:3]).strip(',.?!')}\" · {' + '.join(th[:2]) or 'CHƯA CÓ TRONG SỔ, tự nghĩ 3 cách'}\n"
                      + "\n".join(f"- [ ] {'ABC'[k]} · {c['goc']} · {dong(c)}" for k, c in enumerate(ba)))
    if ghi:
        (d / "dung-canh.md").write_bytes(("\n".join(ra) + "\n").encode())
    else:
        print("\n".join(ra))
    print(f"\n{sum(len(c['dong']) for c in vo)} dòng lời, {trong} dòng chưa có trong sổ", file=sys.stderr)


def kho():
    ma = "\n".join((G / x).read_text(encoding="utf8") for x in ("CanhSan.tsx", "HanhDong.tsx"))
    xuat = set(re.findall(r"^export const (\w+)", ma + (G / "tap.tsx").read_text(encoding="utf8"), re.M))
    return {
        "san": set(re.findall(r'^  "([\w-]+)": \[', ma, re.M)),
        "manh": xuat,
        "nen": {p.stem for p in (G / "canh/tu-tien").glob("*.jpg")},
        "do": set(json.loads((G / "do/kho.json").read_text(encoding="utf8"))),
        "vai": set(json.loads((G / "gau/vai/neo.json").read_text(encoding="utf8"))),
        "dang": {p.stem for p in (G / "gau/ha-nhan-4").glob("*.png")} - {"dau", "dau-sau"},
    }


def kiem():
    so, k, loi = doc(), kho(), []
    khung = {r["ma"] for r in mau.doc()}
    for ten, t in so.items():
        if len({c["goc"] for c in t["cach"]}) < 3:
            loi.append(f"{ten}: cần ít nhất 3 góc khác nhau")
        if not t["khoa"]:
            loi.append(f"{ten}: thiếu từ khóa")
        for c in t["cach"]:
            if c["goc"] not in chon.GOC:
                loi.append(f"{ten}: góc lạ {c['goc']}")
            loi += [f"{ten}: khung mẫu {m} không có trong mau.csv" for m in c["mau"] if m not in khung]
            for x in c["dung"]:
                loai, _, v = x.partition(":")
                if loai != "thieu" and v not in k.get(loai, ()):
                    loi.append(f"{ten}: không có {x}")
    chua = k["san"] - {x[4:] for t in so.values() for c in t["cach"] for x in c["dung"] if x.startswith("san:")}
    loi += [f"cảnh sẵn {x} chưa có trong sổ" for x in sorted(chua)]
    assert khop("Ngồi siêu cấp phi chu", so)[0] == khop("phi chu", so)[0] == "Phi chu" and not khop("xyz", so), "tra sai"
    ba = boc(so["Phi chu"]["cach"], collections.Counter())
    assert len({c["goc"] for c in ba}) == 3, "bốc trùng góc"
    thu = [dict(goc="toan", ta=x, muc="sẵn", thap=x == "a") for x in "ab"]
    assert sum(boc(thu, collections.Counter())[0]["ta"] == "a" for _ in range(500)) < 100, "ưu tiên thấp mà vẫn hay trúng"
    if loi:
        sys.exit("HỎNG\n" + "\n".join(loi))
    n = collections.Counter(c["muc"] for t in so.values() for c in t["cach"])
    print(f"đạt: {len(so)} tình huống, {sum(n.values())} cách dựng ({', '.join(f'{a} {b}' for a, b in n.items())}), {len(k['san'])} cảnh sẵn")


if __name__ == "__main__":
    a = sys.argv[1:]
    if a[:1] == ["tim"] and len(a) > 1:
        so = doc()
        th = khop(" ".join(a[1:]), so)[:3]
        ds, can = {r["ma"]: r for r in mau.doc()}, []
        for t in th:
            print(f"\n{t}")
            for c in sorted(so[t]["cach"], key=lambda c: (c["thap"], ["sẵn", "ghép", "thiếu"].index(c["muc"]))):
                print(f"  {c['muc']:<5} {c['goc']:<9} {dong(c)}" + (f" mẫu {', '.join(c['mau'])}" if c["mau"] else ""))
                can += [m for m in c["mau"] if m not in can]
        if not th:
            print("chưa có trong sổ. Xem `so`, hoặc tìm khung mẫu bằng mau.py tim")
        elif can:
            mau.bang([ds[m] for m in can], "out/tam/canh.png")
            print("\nkhung mẫu: out/tam/canh.png")
    elif a[:1] == ["tap"] and len(a) > 1:
        tap(a[1], "--ghi" in a)
    elif a == ["so"]:
        for t, v in doc().items():
            n = collections.Counter(c["muc"] for c in v["cach"])
            print(f"{t:<32} sẵn {n['sẵn']}  ghép {n['ghép']}  thiếu {n['thiếu']}   {'; '.join(v['khoa'][:5])}")
    elif a == ["thieu"]:
        n = collections.defaultdict(list)
        for t, v in doc().items():
            for c in v["cach"]:
                for x in c["dung"]:
                    if x.startswith("thieu:"):
                        n[x[6:]].append(t)
        for x, ts in sorted(n.items(), key=lambda p: -len(p[1])):
            print(f"{len(ts)}  {x}: {'; '.join(ts)}")
    elif a == ["kiem"]:
        kiem()
    else:
        sys.exit(__doc__)
