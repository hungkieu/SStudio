"""Ghi mat-ti-le.json (kiểu và tỉ lệ rộng/cao của từng mặt, để Vai.tsx đặt vừa ô mặt chung ở khung/loai.py) và mieng.json: tên các mặt có khung 2 há miệng hơn khung 1 (bộ nam-phu, nu-mat-do đánh số ngược mat-nguoi). mat.ts đọc để lấy đúng khung mở, khép.
Chạy lại khi bieu-cam.db có thêm mặt: E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8 shared/phim/mieng.py"""
import json
import re
import sqlite3
from pathlib import Path

from PIL import Image

G = Path(__file__).parent
HA = {"ngậm": 0, "hé": 1, "mở": 2}
d = sqlite3.connect(G / "tham-khao/bieu-cam.db")
m = {}
for ten, so, mieng in d.execute("select bieu_cam, so, mieng from khung where so <= 2"):
    m.setdefault(ten, {})[so] = HA[mieng]
nguoc = sorted(t for t, k in m.items() if k.get(2, 0) > k.get(1, 0))
nguoc = sorted({*nguoc, *(p.stem[:-2] for p in G.glob("mat-ve/*/*-1.png"))})  # mặt tự vẽ: khung 1 luôn ngậm, khung 2 luôn há
assert "nam-mat-ac-quy-do" in nguoc and "hiep-thuong" in nguoc and "nhuong-may-hoi-lai" not in nguoc
(G / "mieng.json").write_bytes((json.dumps(nguoc, indent=1) + "\n").encode())
ti_le = {}
for p in sorted(G.glob("tham-khao/*/*-1.svg")):
    if p.parent.name in ("mat-nguoi", "nam-phu", "nu-mat-do"):
        w, h = map(float, re.search(r'viewBox="\S+ \S+ (\S+) (\S+)"', p.read_text(encoding="utf8")).groups())
        ti_le[p.stem[:-2]] = ["meme" if p.parent.name == "mat-nguoi" else "ve", round(w / h, 3)]
for p in sorted(G.glob("mat-ve/*/*-1.png")):
    w, h = Image.open(p).size
    ti_le[p.stem[:-2]] = ["meme" if p.parent.name == "mau" else "chuan", round(w / h, 3)]
(G / "mat-ti-le.json").write_bytes((json.dumps(ti_le, indent=0) + "\n").encode())
print(len(ti_le), "mặt có tỉ lệ;", len(nguoc), "mặt có khung 2 há hơn, trên", len(m))
