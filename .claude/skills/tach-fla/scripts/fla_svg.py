"""Vẽ symbol trong file Adobe Animate (.fla) thành SVG, chỉ dùng thư viện chuẩn Python. Gọi qua kho.py.

ponytail: không nội suy tween, không làm layer mask (có thì in cảnh báo). Thêm khi gặp file cần tới.
"""
import base64, fnmatch, math, os, re, struct, zlib
import xml.etree.ElementTree as ET

NS = "{http://ns.adobe.com/xfl/2008/}"
TOK = re.compile(r"[!|/\[]|S\d+|#[0-9A-Fa-f]+(?:\.[0-9A-Fa-f]+)?|-?\d*\.?\d+(?:e-?\d+)?")
I = (1.0, 0.0, 0.0, 1.0, 0.0, 0.0)


def doc_zip(path):
    """Mục lục zip của Animate hay sai offset nên zipfile không mở được: tự duyệt từng bản ghi."""
    b, p, r = open(path, "rb").read(), 0, {}
    while (p := b.find(b"PK\1\2", p)) >= 0:
        h = struct.unpack("<4s6H3I5H2I", b[p : p + 46])
        name = b[p + 46 : p + 46 + h[10]].decode("utf8", "replace")
        p += 46 + h[10] + h[11] + h[12]
        off = h[16]
        assert b[off : off + 4] == b"PK\3\4", f"hỏng: {name}"
        s = off + 30 + sum(struct.unpack("<2H", b[off + 26 : off + 30]))
        d = b[s : s + h[8]]
        r[name] = zlib.decompressobj(-15).decompress(d) if h[4] == 8 else d
    return r


def so(t):
    if t[0] != "#":
        return float(t) / 20
    a, _, f = t[1:].partition(".")
    n = int(a.rjust(6, "0") + f.ljust(2, "0"), 16)  # số bù 2, 24 bit nguyên + 8 bit lẻ
    return (n - (1 << 32) if n >> 31 else n) / 256 / 20


def doan(edges):
    """Chuỗi edges -> [(điểm đầu, điểm điều khiển | None, điểm cuối)], đơn vị px."""
    t, i, cur, r = TOK.findall(edges), 0, None, []
    while i < len(t):
        c = t[i]
        i += 1
        if c[0] == "S":
            continue
        n = 4 if c == "[" else 2
        v = [so(x) for x in t[i : i + n]]
        i += n
        if c != "!":
            r.append((cur, (v[0], v[1]) if n == 4 else None, (v[-2], v[-1])))
        cur = (v[-2], v[-1])
    return [s for s in r if s[0] != s[2] or s[1]]


def noi(ds):
    """Nối các đoạn rời thành chuỗi liền, theo đúng chiều."""
    tu = {}
    for s in ds:
        tu.setdefault(s[0], []).append(s)
    r = []
    for s in ds:
        if s not in tu.get(s[0], []):
            continue
        tu[s[0]].remove(s)
        ch = [s]
        while ch[-1][2] != ch[0][0] and tu.get(ch[-1][2]):
            ch.append(tu[ch[-1][2]].pop())
        r.append(ch)
    return r


def f(x):
    return f"{x:.2f}".rstrip("0").rstrip(".").replace("-0", "0") if abs(x) < 0.005 else f"{x:.2f}".rstrip("0").rstrip(".")


def duong(ch, dong):
    d = "M" + " ".join(map(f, ch[0][0]))
    for _, c, e in ch:
        d += ("Q" + " ".join(map(f, c + e))) if c else "L" + " ".join(map(f, e))
    return d + ("Z" if dong else "")


def mau_diem(ch, n=8):
    r = [ch[0][0]]
    for a, c, e in ch:
        if not c:
            r.append(e)
        else:
            for k in range(1, n + 1):
                t = k / n
                r.append(tuple((1 - t) ** 2 * a[j] + 2 * t * (1 - t) * c[j] + t * t * e[j] for j in (0, 1)))
    return r


def net_thon(ch, w, moc):
    """Nét có bề rộng thay đổi (VariablePointWidth) -> đa giác."""
    p = mau_diem(ch)
    s = [0.0]
    for a, b in zip(p, p[1:]):
        s.append(s[-1] + math.dist(a, b))
    L, R = [], []
    for i, (x, y) in enumerate(p):
        a, b = p[max(i - 1, 0)], p[min(i + 1, len(p) - 1)]
        d = math.dist(a, b) or 1
        nx, ny = (b[1] - a[1]) / d, -(b[0] - a[0]) / d
        t = s[i] / (s[-1] or 1)
        lo = max((m for m in moc if m[0] <= t + 1e-9), default=moc[0])
        hi = min((m for m in moc if m[0] >= t - 1e-9), default=moc[-1])
        k = (t - lo[0]) / (hi[0] - lo[0]) if hi[0] > lo[0] else 0
        k = k * k * (3 - 2 * k)
        l, r = (w * (lo[j] + (hi[j] - lo[j]) * k) for j in (1, 2))
        L.append((x + nx * l, y + ny * l))
        R.append((x - nx * r, y - ny * r))
    return "M" + "L".join(f(a) + " " + f(b) for a, b in L + R[::-1]) + "Z"


def nhan(m, n):
    a, b, c, d, x, y = m
    A, B, C, D, X, Y = n
    return (a * A + c * B, b * A + d * B, a * C + c * D, b * C + d * D, a * X + c * Y + x, b * X + d * Y + y)


def ma_tran(e, tag="matrix"):
    m = e.find(f"{NS}{tag}/{NS}Matrix")
    return I if m is None else tuple(float(m.get(k, d)) for k, d in zip(("a", "b", "c", "d", "tx", "ty"), (1, 0, 0, 1, 0, 0)))


def tf(m, ten="transform"):
    return "" if m == I else f' {ten}="matrix({" ".join(f"{v:.5g}" if i < 4 else f(v) for i, v in enumerate(m))})"'


def anh(d):
    """bin/*.dat -> (mime, dữ liệu, rộng, cao)"""
    if d[:2] == b"\xff\xd8":
        i = 2
        while True:
            m, n = d[i + 1], struct.unpack(">H", d[i + 2 : i + 4])[0]
            if 0xC0 <= m <= 0xCF and m not in (0xC4, 0xC8, 0xCC):
                h, w = struct.unpack(">2H", d[i + 5 : i + 9])
                return "jpeg", d, w, h
            i += 2 + n
    assert d[:2] == b"\3\5", "định dạng ảnh lạ"
    dong, w, h = struct.unpack("<3H", d[2:8])
    alpha, nen = d[24], d[25]
    p, z = 26, b""
    if nen:
        while n := struct.unpack("<H", d[p : p + 2])[0]:
            z += d[p + 2 : p + 2 + n]
            p += 2 + n
        z = zlib.decompressobj().decompress(z)
    else:
        z = d[p:]
    assert dong == w * 4 and len(z) >= dong * h, "chỉ đọc ảnh 32 bit"
    o = bytearray()
    for y in range(h):
        o.append(0)
        for x in range(w):
            a, r, g, b = z[(q := y * dong + x * 4) : q + 4]
            if not alpha:
                a = 255
            elif 0 < a < 255:  # màu đã nhân sẵn alpha
                r, g, b = (min(255, v * 255 // a) for v in (r, g, b))
            o += bytes((r, g, b, a))
    k = lambda t, v: struct.pack(">I", len(v)) + t + v + struct.pack(">I", zlib.crc32(t + v))
    ihdr = struct.pack(">2I5B", w, h, 8, 6, 0, 0, 0)
    return "png", b"\x89PNG\r\n\x1a\n" + k(b"IHDR", ihdr) + k(b"IDAT", zlib.compress(bytes(o), 9)) + k(b"IEND", b""), w, h


class Fla:
    def __init__(self, path):
        self.z = doc_zip(path)
        self.sym, self.bmp, self._anh = {}, {}, {}
        for n, d in self.z.items():
            if n.startswith("LIBRARY/") and n.endswith(".xml"):
                r = ET.fromstring(d)
                self.sym[r.get("name")] = r
        for b in ET.fromstring(self.z["DOMDocument.xml"]).iter(NS + "DOMBitmapItem"):
            self.bmp[b.get("name")] = "bin/" + b.get("bitmapDataHRef")

    def anh(self, ten):
        if ten not in self._anh:
            m, d, w, h = anh(self.z[self.bmp[ten]])
            self._anh[ten] = f"data:image/{m};base64," + base64.b64encode(d).decode(), w, h
        return self._anh[ten]

    def lop(self, ten):
        return [(l, l.findall(f"{NS}frames/{NS}DOMFrame")) for l in self.sym[ten].iter(NS + "DOMLayer")]

    def dai(self, ten):
        return max([int(q.get("index")) + int(q.get("duration", 1)) for _, fr in self.lop(ten) for q in fr] or [1])


class Ve:
    """Vẽ một khung của symbol: gom thân SVG, defs và khung bao."""

    def __init__(self, fla, bo=()):
        self.fla, self.bo, self.defs, self.box = fla, set(bo), [], [1e9, 1e9, -1e9, -1e9]

    def them(self, m, pts, r=0):
        r *= max(math.hypot(m[0], m[1]), math.hypot(m[2], m[3]))
        for x, y in pts:
            X, Y = m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]
            b = self.box
            self.box = [min(b[0], X - r), min(b[1], Y - r), max(b[2], X + r), max(b[3], Y + r)]

    def id(self, s):
        self.defs.append(s.replace("@", f"d{len(self.defs)}"))
        return f"url(#d{len(self.defs) - 1})"

    def to(self, e):
        """FillStyle hoặc fill của nét -> thuộc tính fill."""
        c = e[0]
        t = c.tag[len(NS) :]
        if t == "SolidColor":
            return c.get("color", "#000000"), c.get("alpha")
        if t in ("LinearGradient", "RadialGradient"):
            st = "".join(
                f'<stop offset="{f(float(g.get("ratio", 0)))}" stop-color="{g.get("color", "#000000")}"'
                + (f' stop-opacity="{f(float(g.get("alpha")))}"' if g.get("alpha") else "") + "/>"
                for g in c.findall(NS + "GradientEntry"))
            sp = {"reflect": "reflect", "repeat": "repeat"}.get(c.get("spreadMethod"), "pad")
            hinh = 'x1="-819.2" x2="819.2"' if t[0] == "L" else f'cx="0" cy="0" r="819.2" fx="{819.2 * float(c.get("focalPointRatio", 0)):.1f}"'
            tag = t[0].lower() + t[1:]
            return self.id(f'<{tag} id="@" gradientUnits="userSpaceOnUse" {hinh} spreadMethod="{sp}"{tf(ma_tran(c), "gradientTransform")}>{st}</{tag}>'), None
        if t == "BitmapFill":
            u, w, h = self.fla.anh(c.get("bitmapPath"))
            a = ma_tran(c)
            a = tuple(v / 20 for v in a[:4]) + a[4:]
            return self.id(f'<pattern id="@" patternUnits="userSpaceOnUse" width="{w}" height="{h}"{tf(a, "patternTransform")}><image href="{u}" width="{w}" height="{h}"/></pattern>'), None
        raise ValueError(t)

    def hinh(self, e, M):
        m = ma_tran(e)
        M = nhan(M, m)
        kieu = {s.get("index"): s for s in e.iter(NS + "FillStyle")}
        net = {s.get("index"): s for s in e.iter(NS + "StrokeStyle")}
        F, S = {}, {}
        for g in e.iter(NS + "Edge"):
            if not g.get("edges"):
                continue
            d = doan(g.get("edges"))
            a, b = g.get("fillStyle0"), g.get("fillStyle1")
            if a != b:  # hai bên cùng màu thì không phải biên
                if b in kieu:
                    F.setdefault(b, []).extend(d)
                if a in kieu:
                    F.setdefault(a, []).extend((q, c, p) for p, c, q in d)
            if g.get("strokeStyle") in net:
                S.setdefault(g.get("strokeStyle"), []).extend(d)
        o = ""
        for k in sorted(F, key=int):
            ch = noi(F[k])
            mau, al = self.to(kieu[k])
            for c in ch:
                self.them(M, mau_diem(c, 4))
            o += f'<path fill-rule="evenodd" fill="{mau}"' + (f' fill-opacity="{al}"' if al else "") + f' d="{"".join(duong(c, 1) for c in ch)}"/>'
        for k in sorted(S, key=int):
            s = net[k][0]
            mau, al = self.to(s.find(NS + "fill"))
            w = float(s.get("weight", 1))
            moc = [(float(q.get("position", 0)), float(q.get("left", 0)), float(q.get("right", 0))) for q in s.iter(NS + "WidthMarker")]
            for c in noi(S[k]):
                self.them(M, mau_diem(c, 4), w / 2)
                if moc:
                    o += f'<path fill="{mau}"' + (f' fill-opacity="{al}"' if al else "") + f' d="{net_thon(c, w, sorted(moc))}"/>'
                else:
                    cap = {"none": "butt", "square": "square"}.get(s.get("caps"), "round")
                    join = {"miter": "miter", "bevel": "bevel"}.get(s.get("joints"), "round")
                    o += f'<path fill="none" stroke="{mau}"' + (f' stroke-opacity="{al}"' if al else "") + f' stroke-width="{f(w)}" stroke-linecap="{cap}" stroke-linejoin="{join}" d="{duong(c, c[0][0] == c[-1][2])}"/>'
        return f"<g{tf(m)}>{o}</g>" if m != I else o

    def loc(self, e, s):
        for b in e.findall(f"{NS}filters/{NS}BlurFilter") + e.findall(f"{NS}frameFilters/{NS}BlurFilter"):
            x, y = (float(b.get(k, 5)) / 2 for k in ("blurX", "blurY"))
            s = f'<g filter="{self.id(f"""<filter id="@" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="{f(x)} {f(y)}"/></filter>""")}">{s}</g>'
        return s

    def phan_tu(self, e, M, t):
        k = e.tag[len(NS) :]
        if k == "DOMShape":
            return self.hinh(e, M)
        if k == "DOMGroup":  # ma trận của nhóm đã nhân sẵn vào phần tử con
            return "".join(self.phan_tu(c, M, t) for c in e.find(NS + "members"))
        m = ma_tran(e)
        if k == "DOMBitmapInstance":
            u, w, h = self.fla.anh(e.get("libraryItemName"))
            self.them(nhan(M, m), [(0, 0), (w, 0), (0, h), (w, h)])
            return f'<image{tf(m)} href="{u}" width="{w}" height="{h}"/>'
        if k == "DOMSymbolInstance":
            ten = e.get("libraryItemName")
            c = e.find(f"{NS}color/{NS}Color")
            al = float(c.get("alphaMultiplier", 1)) if c is not None else 1
            if ten in self.bo or al == 0:
                return ""
            if c is not None and set(c.attrib) - {"alphaMultiplier"}:
                print("cảnh báo: bỏ qua hiệu ứng màu", c.attrib)
            n, dau = self.fla.dai(ten), int(e.get("firstFrame", 0))
            lap = e.get("loop", "loop")
            t = dau if lap == "single frame" else min(dau + t, n - 1) if lap == "play once" else (dau + t) % n
            s = self.symbol(ten, nhan(M, m), t)
            return self.loc(e, f"<g{tf(m)}" + (f' opacity="{f(al)}"' if al < 1 else "") + f">{s}</g>") if s else ""
        print("cảnh báo: bỏ qua", k)
        return ""

    def symbol(self, ten, M=I, t=0):
        o = ""
        for l, fr in reversed(self.fla.lop(ten)):  # layer đầu nằm trên cùng
            if l.get("layerType") in ("guide", "folder") or l.get("visible") == "false":
                continue
            if l.get("layerType") == "mask":
                print("cảnh báo: bỏ qua mask", ten)
                continue
            for q in fr:
                i = int(q.get("index"))
                if i <= t < i + int(q.get("duration", 1)):
                    es = q.find(NS + "elements")
                    s = "".join(self.phan_tu(e, M, t - i) for e in (es if es is not None else []))
                    o += self.loc(q, s) if s else ""
        return o


def tach(fla, ten, out, bo=(), lat=()):
    """ten là symbol danh sách: mỗi keyframe một mặt. ten có dấu * thì mỗi symbol khớp là một mặt.
    Ghi <số>-<khung>.svg; data-khung giữ khung bao riêng của từng khung."""
    if "*" in ten:
        so_ = lambda s: [int(x) if x.isdigit() else x for x in re.split(r"(\d+)", s)]
        viec = [(s, 0, fla.dai(s)) for s in sorted(fnmatch.filter(fla.sym, ten), key=so_)]
    else:
        _, fr = max(fla.lop(ten), key=lambda x: len(x[1]))
        viec = [(ten, int(q.get("index")), int(q.get("duration", 1))) for q in fr]
    os.makedirs(out, exist_ok=True)
    for n, (s, i, d) in enumerate(viec, 1):
        khung = []
        for t in range(min(d, 30)):
            v = Ve(fla, bo)
            k = v.symbol(s, t=i + t)
            if v.defs:
                k = f'<defs>{"".join(v.defs)}</defs>{k}'
            if k and v.box[0] < 1e9 and k not in [a for a, _ in khung]:
                khung.append((k, v.box))
        if not khung:
            print(f"{n:02d} trống")
            continue
        b = gop([x[1] for x in khung])
        for j, (k, c) in enumerate(khung, 1):
            if n in lat:
                y = b[1] + b[3]
                k, c = f'<g transform="matrix(1 0 0 -1 0 {f(y)})">{k}</g>', [c[0], y - c[3], c[2], y - c[1]]
            with open(os.path.join(out, f"{n:02d}-{j}.svg"), "w", encoding="utf8", newline="\n") as h:
                h.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vien(b)}" data-khung="{" ".join(map(f, c))}">{k}</svg>\n')
        print(f"{n:02d} {len(khung)} khung", s.split("/")[-1] if "*" in ten else "")


def gop(bs):
    return [min(b[j] for b in bs) for j in (0, 1)] + [max(b[j] for b in bs) for j in (2, 3)]


def vien(b):
    return " ".join(f(v) for v in (b[0] - 2, b[1] - 2, b[2] - b[0] + 4, b[3] - b[1] + 4))


def tu_kiem():
    assert so("#498.E3") == (0x498 + 0xE3 / 256) / 20 and so("#FFFFFF.00") == -1 / 20 and so("-40") == -2
    vuong = doan("!0 0|20 0!20 20|0 20!20 0|20 20!0 20[0 10 0 0")
    assert len(vuong) == 4 and [len(c) for c in noi(vuong)] == [4]
    assert duong(noi(vuong)[0], 1) == "M0 0L1 0L1 1L0 1Q0 0.5 0 0Z"
    assert nhan((2, 0, 0, 2, 5, 5), (1, 0, 0, 1, 1, 1)) == (2, 0, 0, 2, 7, 7)


if __name__ == "__main__":
    tu_kiem()
    print("ok")
