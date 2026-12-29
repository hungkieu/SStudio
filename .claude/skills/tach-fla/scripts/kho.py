"""Tách biểu cảm từ file .fla và lưu danh mục vào SQLite. Chỉ dùng thư viện chuẩn Python 3.8+.

  kho.py liet-ke <file.fla> [symbol]          tìm symbol danh sách, hoặc xem bên trong một symbol
  kho.py tach <file.fla> <symbol> <tạm>       tách ra SVG đánh số và chụp bảng xem
  kho.py xem <tạm> [số ...]                   chụp lại bảng, phóng to vài số
  kho.py nap <tạm> <bộ> --nguon --giay-phep   kiểm nhãn trong <tạm>/nhan.txt rồi ghi database
  kho.py tim [từ ...]                         tìm biểu cảm khớp mọi từ
  kho.py sql "<câu lệnh>"                     truy vấn tự do, chỉ đọc
  kho.py bang                                 dựng lại trang xem bang-mau.html
"""
import argparse, collections, html, json, os, re, shutil, sqlite3, subprocess, sys, tempfile, unicodedata
from pathlib import Path

import fla_svg as F

KHO = Path(__file__).resolve().parents[4] / "shared/phim/tham-khao"
CAM_XUC = "vui,cười lớn,đắc ý,đểu,ngầu,tức giận,khó chịu,khinh bỉ,nghi ngờ,ngạc nhiên,sợ hãi,lo lắng,buồn,khóc,đau,ngượng,mê mẩn,mệt mỏi,bình thản,choáng".split(",")
MIENG = ("ngậm", "hé", "mở")
BANG = f"""
create table if not exists bo(
  id text primary key, fla text not null, symbol text not null, bo_symbol text not null, lat text not null,
  loai text not null, nguon text not null, giay_phep text not null);
create table if not exists bieu_cam(
  id text primary key, bo text not null references bo(id) on delete cascade, goc integer not null,
  cam_xuc text not null check(cam_xuc in ({",".join(f"'{c}'" for c in CAM_XUC)})),
  muc integer not null check(muc between 1 and 3), mo_ta text not null, dung_khi text not null, unique(bo, goc));
create table if not exists khung(
  bieu_cam text not null references bieu_cam(id) on delete cascade, so integer not null,
  mieng text not null check(mieng in ('ngậm','hé','mở')), file text not null, primary key(bieu_cam, so));
create table if not exists tag(
  bieu_cam text not null references bieu_cam(id) on delete cascade, tag text not null, primary key(bieu_cam, tag));
create index if not exists tag_ten on tag(tag);
create table if not exists bo_qua(
  bo text not null references bo(id) on delete cascade, goc integer not null, ly_do text not null, primary key(bo, goc));
create table if not exists mon(
  id text primary key, loai text not null check(loai in ('nền','tiền cảnh','đồ vật')), file text not null, goi text not null,
  tag text not null, mo_ta text not null, dung_khi text not null, nguon text not null, giay_phep text not null);
"""


def chuan(s):
    return unicodedata.normalize("NFC", s).strip()


def mo(kho, ghi=False):
    p = Path(kho) / "bieu-cam.db"
    if not ghi:
        if not p.exists():
            sys.exit(f"Chưa có {p}")
        return sqlite3.connect(p.resolve().as_uri() + "?mode=ro", uri=True)
    p.parent.mkdir(parents=True, exist_ok=True)
    c = sqlite3.connect(p)
    c.execute("pragma foreign_keys=on")
    c.executescript(BANG)
    return c


def liet_ke(a):
    x = F.Fla(a.fla)

    def con(q):
        es = q.find(F.NS + "elements")
        return [e.get("libraryItemName") or e.tag[len(F.NS):] for e in (es if es is not None else [])]

    if a.symbol:
        for l, fr in x.lop(a.symbol):
            print("layer", l.get("name"))
            for q in fr[:60]:
                print("  ", q.get("index"), q.get("duration", 1), con(q)[:8])
        return
    ds = []
    for s in x.sym:
        l, fr = max(x.lop(s), key=lambda v: len(v[1]), default=(None, []))
        ds.append((len({tuple(con(q)) for q in fr}), len(fr), s))
    print("Symbol danh sách thường là dòng đầu (nhiều nội dung khác nhau nhất):")
    for k, n, s in sorted(ds, reverse=True)[:8]:
        print(f"  {k:4d} nội dung khác nhau / {n} keyframe  {s}")
    print("Nhóm symbol (dùng <nhóm>/* nếu không có symbol danh sách):")
    for g, n in collections.Counter(s.rpartition("/")[0] for s in x.sym).most_common(6):
        print(f"  {n:4d} symbol  {g or '(gốc)'}")


def chrome():
    for p in ("C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
              "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", *map(shutil.which, ("google-chrome", "chromium", "chrome"))):
        if p and Path(p).exists():
            return p


def nhom(tam):
    """{số: [đường dẫn khung 1, khung 2...]}"""
    g = collections.defaultdict(list)
    for p in Path(tam).glob("*-*.svg"):
        if m := re.fullmatch(r"(\d+)-(\d+)\.svg", p.name):
            g[int(m[1])].append((int(m[2]), p))
    return {n: [p for _, p in sorted(v)] for n, v in sorted(g.items())}


def xem(a):
    tam = Path(a.tam).resolve()
    g = nhom(tam)
    ds = [n for n in g if not a.so or n in a.so]
    if not ds:
        sys.exit("Không có số nào để xem")
    cot, moi, w, h = (3, 9, 495, 330) if a.so else (4, 24, 370, 190)
    for p in tam.glob("bang-*.*"):
        p.unlink()
    ch, chay = chrome(), []
    td = tempfile.mkdtemp()
    for t, i in enumerate(range(0, len(ds), moi), 1):
        o = "".join(f"<div><b>{n}</b>" + "".join(f'<img src="{p.name}">' for p in g[n][:4]) + "</div>" for n in ds[i:i + moi])
        f = tam / f"bang-{t}.html"
        f.write_text(f"<meta charset=utf8><style>body{{margin:0;background:#e9dcc8;display:flex;flex-wrap:wrap;gap:6px;padding:6px}}div{{width:{w}px;height:{h}px;background:#fff;display:flex;gap:4px;position:relative;box-sizing:border-box;padding:4px}}b{{position:absolute;left:3px;top:0;font:bold 20px Arial;color:#06c}}img{{flex:1;min-width:0;height:100%;object-fit:contain}}</style>{o}", encoding="utf8")
        if ch:
            hang = -(-len(ds[i:i + moi]) // cot)
            chay.append((f, subprocess.Popen([ch, "--headless=new", "--disable-gpu", "--no-first-run", "--hide-scrollbars", f"--user-data-dir={td}/{t}",
                         f"--window-size=1520,{hang * (h + 6) + 6}", f"--screenshot={f.with_suffix('.png')}", f.as_uri()],
                         stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)))
    for f, p in chay:
        try:
            p.wait(50)
        except subprocess.TimeoutExpired:
            p.kill()
            p.wait()
    shutil.rmtree(td, ignore_errors=True)  # Chrome có thể chưa nhả hết file ngay
    for f in sorted(tam.glob("bang-*.html")):
        q = f.with_suffix(".png")
        print(q if q.exists() else f"{f} (không chụp được, mở bằng trình duyệt)")


def tach(a):
    tam = Path(a.tam)
    tam.mkdir(parents=True, exist_ok=True)
    for v in nhom(tam).values():
        for p in v:
            p.unlink()
    F.tach(F.Fla(a.fla), a.symbol, str(tam), a.bo, a.lat)
    (tam / "tach.json").write_text(json.dumps(dict(fla=Path(a.fla).name, symbol=a.symbol, bo_symbol=a.bo, lat=a.lat), ensure_ascii=False), encoding="utf8")
    a.so = []
    xem(a)


def doc_nhan(tam, g, co_san):
    """nhan.txt -> (mặt, bỏ qua). Gom hết lỗi rồi mới báo."""
    mat, bo_qua, loi, ids = [], [], [], set()
    for i, d in enumerate(chuan((Path(tam) / "nhan.txt").read_text(encoding="utf-8-sig")).splitlines(), 1):
        if not d.strip() or d.startswith("#"):
            continue
        o = [v.strip() for v in d.split("|")]
        n = int(o[0]) if o[0].isdigit() else None
        e = []
        if n not in g:
            e.append(f"không có số {o[0]}")
        elif n in [m["goc"] for m in mat] + [b[0] for b in bo_qua]:
            e.append(f"số {n} ghi hai lần")
        elif len(o) == 3 and o[1] == "-" and o[2]:
            bo_qua.append((n, o[2]))
            continue
        elif len(o) not in (8, 9):
            e.append(f"có {len(o)} cột, cần 8 hoặc 9")
        else:
            ten, cx, muc, tags, mieng, mo_ta, dung = o[1:8]
            tags, mieng = [t.strip() for t in tags.split(",") if t.strip()], [m.strip() for m in mieng.split(",")]
            khung = o[8] if len(o) == 9 else ",".join(str(k) for k in range(1, len(g[n]) + 1))
            if not re.fullmatch(r"\d+(,\d+)*", khung) or not all(1 <= int(k) <= len(g[n]) for k in khung.split(",")):
                e.append(f"khung '{khung}' sai, có {len(g[n])} khung")
            elif len(khung.split(",")) != len(mieng):
                e.append(f"{len(mieng)} khẩu hình cho {len(khung.split(','))} khung")
            if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", ten):
                e.append(f"id '{ten}' phải là chữ thường không dấu, nối gạch ngang")
            if ten in ids or ten in co_san:
                e.append(f"id '{ten}' đã có")
            if cx not in CAM_XUC:
                e.append(f"cảm xúc '{cx}' ngoài danh sách")
            if cx in tags or len(set(tags)) < len(tags):
                e.append("tag lặp nhau hoặc lặp cảm xúc chính")
            if muc not in ("1", "2", "3"):
                e.append("mức phải là 1, 2, 3")
            if set(mieng) - set(MIENG):
                e.append(f"khẩu hình chỉ có {', '.join(MIENG)}")
            if not mo_ta or not dung:
                e.append("thiếu mô tả hoặc lúc dùng")
            ids.add(ten)
            if not e:
                mat.append(dict(goc=n, id=ten, cam_xuc=cx, muc=int(muc), tags=tags, mieng=mieng, mo_ta=mo_ta, dung_khi=dung,
                                file=[g[n][int(k) - 1] for k in khung.split(",")]))
        loi += [f"dòng {i}: {v}" for v in e]
    if not loi:
        thieu = set(g) - {m["goc"] for m in mat} - {b[0] for b in bo_qua}
        if thieu:
            loi.append(f"chưa có nhãn cho số {sorted(thieu)}; mặt không lấy thì ghi: số|-|lý do")
    if loi:
        sys.exit("Chưa ghi gì vào database:\n" + "\n".join(loi))
    return mat, bo_qua


def nap(a):
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", a.bo):
        sys.exit("Tên bộ phải là chữ thường không dấu, nối gạch ngang")
    kho, tam = Path(a.kho), Path(a.tam)
    t = json.loads((tam / "tach.json").read_text(encoding="utf8"))
    c = mo(kho, ghi=True)
    if c.execute("select 1 from bo where id=?", (a.bo,)).fetchone() and not a.ghi_de:
        sys.exit(f"Bộ '{a.bo}' đã có. Muốn thay cả bộ thì thêm --ghi-de")
    mat, bo_qua = doc_nhan(tam, nhom(tam), {r[0] for r in c.execute("select id from bieu_cam where bo<>?", (a.bo,))})
    moi = kho / f".{a.bo}.moi"
    shutil.rmtree(moi, ignore_errors=True)
    moi.mkdir()
    with c:  # lỗi giữa chừng thì database giữ nguyên
        c.execute("delete from bo where id=?", (a.bo,))
        c.execute("insert into bo values(?,?,?,?,?,?,?,?)", (a.bo, t["fla"], t["symbol"], json.dumps(t["bo_symbol"], ensure_ascii=False), json.dumps(t["lat"]), a.loai, a.nguon, a.giay_phep))
        c.executemany("insert into bo_qua values(?,?,?)", [(a.bo, *b) for b in bo_qua])
        for m in mat:
            c.execute("insert into bieu_cam values(?,?,?,?,?,?,?)", (m["id"], a.bo, m["goc"], m["cam_xuc"], m["muc"], m["mo_ta"], m["dung_khi"]))
            c.executemany("insert into tag values(?,?)", [(m["id"], v) for v in m["tags"]])
            s = [p.read_text(encoding="utf8") for p in m["file"]]
            vb = F.vien(F.gop([list(map(float, re.search(r'data-khung="([^"]*)"', v)[1].split())) for v in s]))
            for k, (v, mi) in enumerate(zip(s, m["mieng"]), 1):
                v = re.sub(r'viewBox="[^"]*" data-khung="[^"]*"', f'viewBox="{vb}"', v, count=1)
                (moi / f"{m['id']}-{k}.svg").write_bytes(v.encode("utf8"))
                c.execute("insert into khung values(?,?,?,?)", (m["id"], k, mi, f"{a.bo}/{m['id']}-{k}.svg"))
        shutil.rmtree(kho / a.bo, ignore_errors=True)
        moi.rename(kho / a.bo)
    c.close()
    print(f"Đã ghi {len(mat)} biểu cảm, bỏ {len(bo_qua)}, vào {kho / 'bieu-cam.db'}")
    bang(a)


def doc(c, dk="1", ts=()):
    c.row_factory = sqlite3.Row
    for r in c.execute(f"select * from bieu_cam where {dk} order by bo, goc", ts).fetchall():
        yield dict(r), [t[0] for t in c.execute("select tag from tag where bieu_cam=? order by rowid", (r["id"],))], \
            c.execute("select mieng, file from khung where bieu_cam=? order by so", (r["id"],)).fetchall()


def tim(a):
    c = mo(a.kho)
    c.create_function("co", 2, lambda s, t: t in s.casefold())
    biet = set(CAM_XUC) | {r[0] for r in c.execute("select distinct tag from tag")}
    dk, ts = ["1"], []
    for w in (chuan(w).casefold() for w in a.tu):
        if w in biet:  # tag đã biết thì khớp đúng, từ khác thì tìm trong câu tả
            dk.append("(cam_xuc=? or id in (select bieu_cam from tag where tag=?))")
        else:
            dk.append("co(id||' '||mo_ta||' '||dung_khi, ?) and ?<>''")
        ts += [w, w]
    for cot, v in (("bo=?", a.bo), ("muc=?", a.muc), ("id in (select bieu_cam from khung where mieng=?)", a.mieng and chuan(a.mieng))):
        if v:
            dk.append(cot)
            ts.append(v)
    n = 0
    for n, (r, tags, kh) in enumerate(doc(c, " and ".join(dk), ts), 1):
        print(f"{r['id']} [{r['bo']}] {r['cam_xuc']} {r['muc']} | {', '.join(tags)} | miệng {'/'.join(k['mieng'] for k in kh)} | {r['mo_ta']} | {r['dung_khi']}")
    print(f"{n} biểu cảm. File: {Path(a.kho).name}/<bộ>/<id>-<khung>.svg")


def nap_mon(a):
    """Mỗi dòng: id|loại|file từ gốc repo|cách gọi trong code|tag, tag|mô tả|dùng khi. Trùng id thì thay."""
    ds = [[chuan(x) for x in d.split("|")] for d in Path(a.tep).read_text(encoding="utf8").splitlines() if d.strip()]
    goc = Path(__file__).resolve().parents[4]
    loi = [f"{d[0]}: cần 7 cột, có {len(d)}" if len(d) != 7 else f"{d[0]}: không thấy file {d[2]}" for d in ds if len(d) != 7 or not (goc / d[2]).is_file()]
    if loi:
        sys.exit("\n".join(loi))
    with mo(a.kho, ghi=True) as c:
        c.executemany("insert or replace into mon values(?,?,?,?,?,?,?,?,?)", [d + [a.nguon, a.giay_phep] for d in ds])
    print(f"Đã nạp {len(ds)} món")


def tim_mon(a):
    n = 0
    for r in mo(a.kho).execute("select loai, id, goi, tag, mo_ta, dung_khi from mon order by loai, id"):
        if all(chuan(w).casefold() in " ".join(r).casefold() for w in a.tu):
            n += 1
            print(" | ".join(r))
    print(f"{n} món")


def sql(a):
    q = mo(a.kho).execute(a.lenh)
    print(" | ".join(d[0] for d in q.description or []))
    for r in q:
        print(" | ".join(map(str, r)))


def bang(a):
    e, o = html.escape, []
    c = mo(a.kho)
    for r, tags, kh in doc(c):
        t = e(" ".join([r["id"], r["bo"], r["cam_xuc"], *tags, r["mo_ta"], r["dung_khi"]]).lower())
        o.append(f'<article data-t="{t}"><div class=a>' + "".join(f'<img loading=lazy src="{k["file"]}" title="{k["mieng"]}">' for k in kh)
                 + f'</div><b>{r["id"]}</b><p><i>{r["cam_xuc"]} {r["muc"]}</i> {e(", ".join(tags))}</p><p>{e(r["mo_ta"])}</p><p class=d>{e(r["dung_khi"])}</p></article>')
    c.close()
    p = Path(a.kho) / "bang-mau.html"
    p.write_bytes(("""<!doctype html><html lang=vi><meta charset=utf8><meta name=viewport content="width=device-width"><title>Biểu cảm tham khảo</title><style>
body{font:14px/1.4 Roboto,Arial,sans-serif;margin:16px;background:#f3efe8;color:#222}input{font:inherit;padding:8px 12px;width:min(420px,90%);margin-bottom:12px}
main{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:12px}article{background:#fff;border-radius:8px;padding:10px}.a{display:flex;gap:8px;height:130px}.a img{flex:1;min-width:0;object-fit:contain}
p{margin:4px 0}i{font-style:normal;background:#ffe08a;border-radius:4px;padding:1px 6px}.d{color:#666}[hidden]{display:none}</style>
<label>Lọc (mọi từ đều phải có): <input id=q placeholder="ví dụ: tức giận lộ răng"></label> <span id=n></span><main>""" + "".join(o) + """</main><script>
const a=[...document.querySelectorAll('article')];q.oninput=()=>{const w=q.value.toLowerCase().split(/\\s+/);let k=0;a.forEach(e=>{const ok=w.every(x=>e.dataset.t.includes(x));e.hidden=!ok;k+=ok});n.textContent=k+'/'+a.length};q.oninput()</script>""").encode("utf8"))
    print(f"Trang xem: {p}")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf8")
    sys.stderr.reconfigure(encoding="utf8")
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--kho", default=str(KHO), help="thư mục chứa bieu-cam.db")
    s = p.add_subparsers(dest="lenh_con", required=True)
    q = s.add_parser("liet-ke"); q.set_defaults(f=liet_ke); q.add_argument("fla"); q.add_argument("symbol", nargs="?")
    q = s.add_parser("tach"); q.set_defaults(f=tach); q.add_argument("fla"); q.add_argument("symbol"); q.add_argument("tam")
    q.add_argument("--bo", nargs="+", default=[], help="symbol không vẽ, ví dụ cái đầu dưới mặt")
    q.add_argument("--lat", nargs="+", type=int, default=[], help="số bị lộn ngược trong file gốc")
    q = s.add_parser("xem"); q.set_defaults(f=xem); q.add_argument("tam"); q.add_argument("so", nargs="*", type=int)
    q = s.add_parser("nap"); q.set_defaults(f=nap); q.add_argument("tam"); q.add_argument("bo")
    for k in ("--loai", "--nguon", "--giay-phep"):
        q.add_argument(k, required=True)
    q.add_argument("--ghi-de", action="store_true")
    q = s.add_parser("tim"); q.set_defaults(f=tim); q.add_argument("tu", nargs="*"); q.add_argument("--bo"); q.add_argument("--muc", type=int); q.add_argument("--mieng")
    q = s.add_parser("nap-mon"); q.set_defaults(f=nap_mon); q.add_argument("tep"); q.add_argument("--nguon", required=True); q.add_argument("--giay-phep", required=True)
    q = s.add_parser("tim-mon"); q.set_defaults(f=tim_mon); q.add_argument("tu", nargs="*")
    q = s.add_parser("sql"); q.set_defaults(f=sql); q.add_argument("lenh")
    q = s.add_parser("bang"); q.set_defaults(f=bang)
    a = p.parse_args()
    a.f(a)
