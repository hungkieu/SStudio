"""Cắt ảnh ChatGPT của Vô Lượng Tông trong thu/vo-luong-tong/: nhân vật phụ ra gau/vo-luong-tong/ (VaiPhu.tsx), nền và đồ vật ra canh/vo-luong-tong/ (VoLuongTong.tsx).
Chạy: E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8 shared/phim/lap-vo-luong-tong.py   (ảnh nào chưa có thì bỏ qua, có thêm thì chạy lại)
Điểm neo của mọi mảnh là điểm cổ, theo khung/vo-luong-tong/khung.json."""
import importlib.util
import json
from pathlib import Path

import numpy as np
from PIL import Image

GOC = Path(__file__).parent
ANH, RA = GOC / "thu/vo-luong-tong", GOC / "gau/vo-luong-tong"
s = importlib.util.spec_from_file_location("hn", GOC / "lap-ha-nhan.py")
hn = importlib.util.module_from_spec(s)
s.loader.exec_module(hn)

# ChatGPT vẽ lệch khung một chút: dời điểm cổ, px trên ảnh gốc. Dương = mảnh sang trái, lên trên
CHINH = {"dai-su-huynh-truoc": (30, 0), "nhi-su-ty-truoc": (21, 0), "phan-dien-truoc": (56, 0)}
# Giữa nắm tay, px trên ảnh gốc, để đặt đồ cầm
TAY = {"dai-su-huynh-cam-kiem": (967, 428), "dai-su-huynh-chem": (541, 355)}

khung = json.loads((GOC / "khung/vo-luong-tong/khung.json").read_text(encoding="utf-8"))
RA.mkdir(parents=True, exist_ok=True)
neo = {}
for ten, d in khung.items():
    f = ANH / f"{ten}.png"
    if not f.exists():
        print("chưa có", f.name)
        continue
    manh = [k for k in d if k != "tile"]
    hinh = hn.cat(f)
    assert len(hinh) == len(manh), f"{f.name}: {len(hinh)} mảnh, cần {len(manh)}"
    for m, ((x0, y0), anh) in zip(manh, hinh):
        t = f"{ten.rsplit('-', 1)[0]}-{m}" if ten != "dau-chung" else m
        x, y = (a + b for a, b in zip(d[m]["co"], CHINH.get(t, (0, 0))))
        n = {"neo": [x - x0, y - y0], "co": round(1 / d["tile"], 4), "khung": anh.size}
        if "vai_xa" in d[m]:  # thân: đỉnh cổ đo trên ảnh thật, cằm đè lên 16px
            cot = np.asarray(anh)[:, max(x - x0 - 45, 0) : x - x0 + 45, 3] > 128
            dinh = int(np.argmax(cot.any(1)))
            n["neo"] = [round(float(np.flatnonzero(cot[dinh + 12]).mean())) + max(x - x0 - 45, 0), dinh + 16]
        if t in TAY:
            n["tay"] = [TAY[t][0] - x0, TAY[t][1] - y0]
        anh.save(RA / f"{t}.png")
        neo[t] = n
        print(t, n)

# Đồ vật, trái sang phải trên từng ảnh, và nền
DO = {"D1": ["mai-rua", "kiem", "sach"], "D2": ["sao-do", "la-ban"], "D3": ["lo-dan", "de-bua", "bua", "ho-lo"], "D4": ["ban", "co"], "D5": ["yeu-thu", "vuong-mien"], "D6": ["la", "lau", "dao"]}
RC = GOC / "canh/vo-luong-tong"
RC.mkdir(parents=True, exist_ok=True)
co = {}
for ten, manh in DO.items():
    hinh = hn.cat(ANH / f"{ten}.png")
    assert len(hinh) == len(manh), f"{ten}: {len(hinh)} mảnh, cần {len(manh)}"
    for m, (_, anh) in zip(manh, hinh):
        anh.save(RC / f"{m}.png")
        co[m] = anh.size
for ten in ("N1", "N2", "N3", "N4", "N5"):
    Image.open(ANH / f"{ten}.png").convert("RGB").save(RC / f"{ten}.jpg", quality=93)
(RC / "co.json").write_bytes((json.dumps(co, indent=1) + "\n").encode())
neo["kiem"] = {"neo": [134, 74], "co": 1.15, "khung": co["kiem"]}  # neo ở giữa chuôi
hn.cat(ANH / "D1.png")[1][1].save(RA / "kiem.png")
(RA / "neo.json").write_bytes((json.dumps(neo, indent=1) + "\n").encode())
