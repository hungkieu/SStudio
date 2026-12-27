# Khớp lời trong script.md với lời máy nghe (out/asr.json + out/asr-khuc.json) → loi.ts. Chữ luôn lấy từ script.md, máy nghe chỉ cho mốc giây.
#   E:\Git\F5-TTS\.venv\Scripts\python.exe -X utf8 khop-loi.py
import json, re, unicodedata
from difflib import SequenceMatcher

KHUC = [("0-14", 0, 14), ("25.5-37", 25.5, 36.6), ("34-46", 36.6, 44.3), ("44-57.5", 44.3, 57), ("172-183", 175.7, 183)]  # khúc nghe lại thay cho bản cả bài
tron = lambda w: re.sub(r"\W", "", "".join(c for c in unicodedata.normalize("NFD", w.lower().replace("đ", "d")) if not unicodedata.combining(c)))
khuc = json.load(open("out/asr-khuc.json", encoding="utf-8"))
nghe = [(w["w"], w["s"]) for k, a, b in KHUC for w in khuc[k] if a <= w["s"] < b] + [(w["w"], w["s"]) for w in json.load(open("out/asr.json", encoding="utf-8")) if 57 <= w["s"] < 175.7]
nghe.sort(key=lambda x: x[1])  # sau giây 183 chỉ còn nhạc, máy nghe lặp lại câu cuối
nghe = [(tron(w), s) for w, s in nghe if tron(w)]

cau, giong = [], "nam"
for khoi in re.split(r"<!-- block:", open("script.md", encoding="utf-8").read())[1:]:
    b = khoi[:3]
    m = re.search(r"^- \*\*Lời:\*\* (.+)$", khoi, re.M)
    for c in m[1].split(" / ") if m else []:
        g = re.match(r"\((Nữ|Nam)\) ", c)
        ai = {"Nữ": "nu", "Nam": "nam"}[g[1]] if g else ("nu" if "B08" <= b <= "B11" else "nam")
        cau.append((b, ai, c[g.end():] if g else c))
tieng = [(i, w) for i, (_, _, c) in enumerate(cau) for w in c.split()]
D = {"tui": "toi", "hong": "khong", "chua": "chua"}
moi = [D.get(tron(w), tron(w)) for _, w in tieng]

# quy hoạch động: khớp giống 0, gần giống 0,6, bỏ hoặc thừa 1
n, m = len(moi), len(nghe)
gia = lambda a, b: 0 if a == b else (0.6 if SequenceMatcher(None, a, b).ratio() >= 0.5 else 1.3)
C = [[0] * (m + 1) for _ in range(n + 1)]
for i in range(n + 1):
    for j in range(m + 1):
        if i and j: C[i][j] = min(C[i-1][j-1] + gia(moi[i-1], nghe[j-1][0]), C[i-1][j] + 1, C[i][j-1] + 1)
        else: C[i][j] = i + j
moc, i, j, dung = [None] * n, n, m, 0
while i and j:
    g = gia(moi[i-1], nghe[j-1][0])
    if abs(C[i][j] - C[i-1][j-1] - g) < 1e-9:
        moc[i-1] = nghe[j-1][1]; dung += g == 0; i -= 1; j -= 1
    elif abs(C[i][j] - C[i-1][j] - 1) < 1e-9: i -= 1
    else: j -= 1
thieu = [k for k in range(n) if moc[k] is None]
# tiếng đầu câu hay bị gán sớm: cách tiếng kế hơn 0,55 giây thì kéo về trước tiếng kế 0,27 giây
dau = [k for k in range(n) if k == 0 or tieng[k][0] != tieng[k-1][0]]
for k in thieu:  # tiếng thiếu: chia đều giữa hai tiếng có mốc; ở đầu câu thì lùi từ tiếng sau
    sau = next((q for q in range(k + 1, n) if moc[q] is not None), None)
    truoc = next((q for q in range(k - 1, -1, -1) if moc[q] is not None), None)
    if truoc is not None and tieng[truoc][0] == tieng[k][0] and sau is not None and tieng[sau][0] == tieng[k][0]:
        moc[k] = moc[truoc] + (moc[sau] - moc[truoc]) / (sau - truoc)
    elif sau is not None and tieng[sau][0] == tieng[k][0]: moc[k] = moc[sau] - 0.27 * (sau - k)
    else: moc[k] = moc[k-1] + 0.27
for k in reversed(range(n - 1)):
    if tieng[k][0] == tieng[k+1][0] and moc[k+1] - moc[k] > (0.55 if k in dau else 1.2): moc[k] = moc[k+1] - 0.27
for k in range(1, n - 1):  # hai tiếng dính nhau: đặt tiếng sau vào giữa
    if tieng[k-1][0] == tieng[k][0] == tieng[k+1][0] and moc[k] - moc[k-1] < 0.1: moc[k] = (moc[k-1] + moc[k+1]) / 2
moc = [t + 0.09 for t in moc]  # máy nghe báo sớm: so với chỗ tiếng bật lên trong nhạc, đoạn nào cũng sớm 0,04–0,12 giây
print(f"{n} tiếng, khớp đúng {dung}, thiếu {len(thieu)}: {[tieng[k][1] + '@' + str(tieng[k][0]) for k in thieu]}")
sai = [k for k in range(1, n) if moc[k] < moc[k-1]]
print("mốc lùi:", [(tieng[k], round(moc[k-1], 2), round(moc[k], 2)) for k in sai])
with open("loi.ts", "w", encoding="utf-8", newline="\n") as f:
    f.write("// Lời hát, máy ghi từ khop-loi.py: [cụm trong script.md, ai hát, câu, giây từng tiếng]. Sai số khoảng 0,1 giây.\n")
    f.write('export const LOI: readonly (readonly [string, "nam" | "nu", string, readonly number[]])[] = [\n')
    for i, (b, ai, c) in enumerate(cau):
        t = [round(moc[k], 2) for k in range(n) if tieng[k][0] == i]
        f.write(f"  {json.dumps([b, ai, c, t], ensure_ascii=False)},\n"); print(b, ai, t[0], t[-1], c)
    f.write("];\n")
