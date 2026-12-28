# Khớp lời đoạn rap (B07 trong script.md) với lời máy nghe (out/asr.json) → loi.ts. Chữ luôn lấy từ script.md, máy nghe chỉ cho mốc giây.
#   E:\Git\F5-TTS\.venv\Scripts\python.exe -X utf8 khop-loi.py
import json, re, unicodedata
from difflib import SequenceMatcher

TU, DEN = 87.0, 116.0  # giây trong bài
tron = lambda w: re.sub(r"\W", "", "".join(c for c in unicodedata.normalize("NFD", w.lower().replace("đ", "d")) if not unicodedata.combining(c)))
nghe = [(tron(x["w"]), x["s"]) for x in json.load(open("out/asr.json", encoding="utf-8")) if TU <= x["s"] < DEN]
loi = re.search(r"<!-- block:B07 -->.*?\*\*Lời:\*\* (.+?)\n", open("script.md", encoding="utf-8").read(), re.S)[1]
cau = [re.sub(r"\s*\(\d+:\d+\)$", "", c.strip()) for c in loi.split(" / ")]
tieng = [(i, w) for i, c in enumerate(cau) for w in c.split()]
moc = [None] * len(tieng)
for op, a, b, c, d in SequenceMatcher(None, [tron(w) for _, w in tieng], [w for w, _ in nghe], autojunk=False).get_opcodes():
    if op == "equal" or (op == "replace" and b - a == d - c):
        for k in range(b - a): moc[a + k] = nghe[c + k][1]
thieu = [k for k, m in enumerate(moc) if m is None]
co = [k for k, m in enumerate(moc) if m is not None]
for k in thieu:  # chia đều giữa hai tiếng có mốc
    t, s = max((q for q in co if q < k), default=None), min((q for q in co if q > k), default=None)
    moc[k] = moc[s] - 0.17 * (s - k) if t is None else moc[t] + 0.17 * (k - t) if s is None else moc[t] + (moc[s] - moc[t]) * (k - t) / (s - t)
moc = [round(m + 0.09, 2) for m in moc]  # máy nghe báo sớm khoảng 0,09 giây (đo ở video 0006)
assert all(x <= y for x, y in zip(moc, moc[1:])), "mốc lùi"
print(len(tieng), "tiếng, đoán", [(tieng[k][1], moc[k]) for k in thieu])
with open("loi.ts", "w", encoding="utf-8", newline="\n") as f:
    f.write("// Lời đoạn rap, máy ghi từ khop-loi.py: [câu, giây từng tiếng trong bài]. Sai số khoảng 0,1 giây.\n")
    f.write("export const LOI: readonly (readonly [string, readonly number[]])[] = [\n")
    for i, c in enumerate(cau):
        t = [moc[k] for k in range(len(tieng)) if tieng[k][0] == i]
        f.write(f"  {json.dumps([c, t], ensure_ascii=False)},\n"); print(t[0], t[-1], c)
    f.write("];\n")
