# Cherry Bomb One 6.0.0 vẽ sai 15 chữ tiếng Việt: ậ ộ ỵ Ạ Ẹ Ị Ọ Ợ Ụ có dấu nặng nằm trên, ừ ứ ử ữ ự mất móc, Đ mất gạch.
# Ghép lại từ nét có sẵn, lưu assets/font/cherry-bomb-one-vn.woff2 (OFL-1.1 cho sửa; đổi tên để khỏi lẫn bản gốc).
#   E:\Git\F5-TTS\.venv\Scripts\python.exe va-font.py
from pathlib import Path
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont

day = Path(__file__).parent
f = TTFont(day / "../../../node_modules/@fontsource/cherry-bomb-one/files/cherry-bomb-one-vietnamese-400-normal.woff2")
g, m = f["glyf"], f.getBestCmap()
nang = g[m[ord("ạ")]].components[1].glyphName
for c, y in {"ậ": -897, "ộ": -910, "ỵ": -1053, "Ạ": -875, "Ẹ": -908, "Ị": -908, "Ọ": -911, "Ợ": -911, "Ụ": -914}.items():
    cham = [q for q in g[m[ord(c)]].components if q.glyphName == nang]
    assert len(cham) == 1 and cham[0].y > -300, c  # bản font mới đã sửa thì dừng ở đây
    cham[0].y = y
for c in "ừứửữự":
    goc = g[m[ord(c)]].components[0]
    assert goc.glyphName == g[m[ord("ụ")]].components[0].glyphName, c
    goc.glyphName = m[ord("ư")]
p = TTGlyphPen(None)  # gạch ngang của Đ: thanh bo tròn, đi cùng chiều kim đồng hồ như nét chữ
x0, x1, y0, y1, r = 20, 450, 290, 410, 60
p.moveTo((x0 + r, y1)); p.lineTo((x1 - r, y1)); p.qCurveTo((x1, y1), (x1, y0 + r)); p.qCurveTo((x1, y0), (x1 - r, y0))
p.lineTo((x0 + r, y0)); p.qCurveTo((x0, y0), (x0, y0 + r)); p.qCurveTo((x0, y1), (x0 + r, y1)); p.closePath()
d = g[m[ord("Đ")]].components[0]
q = TTGlyphPen({d.glyphName: g[d.glyphName]})
f.setGlyphOrder(f.getGlyphOrder() + ["gachD"]); g["gachD"] = p.glyph(); f["hmtx"]["gachD"] = (500, x0)
q = TTGlyphPen(dict.fromkeys(f.getGlyphOrder()))
q.addComponent(d.glyphName, (1, 0, 0, 1, d.x, d.y)); q.addComponent("gachD", (1, 0, 0, 1, 0, 0))
g[m[ord("Đ")]] = q.glyph()
del f["vhea"], f["vmtx"]  # chỉ dùng cho chữ viết dọc; thiếu số đo của gachD thì Chrome từ chối cả font
for n in f.getGlyphOrder():
    g[n].recalcBounds(g)
    if g[n].numberOfContours: f["hmtx"][n] = (f["hmtx"][n][0], g[n].xMin)
for r in f["name"].names:
    if r.nameID in (1, 3, 4, 6, 16): r.string = "CherryBombOneVN" if r.nameID == 6 else "Cherry Bomb One VN"
(day / "assets/font").mkdir(exist_ok=True)
f.flavor = "woff2"; f.save(day / "assets/font/cherry-bomb-one-vn.woff2")
