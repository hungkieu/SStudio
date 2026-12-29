"""Chép nền ChatGPT vẽ vào canh/tu-tien/, nâng sáng cho áo đen của Hà Nhân nổi lên, in số đo trước và sau.
  E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8 shared/phim/khung/xuat-nen.py <ảnh vào> <tên> [độ sáng đích, mặc định 42]"""
import importlib.util, sys
from pathlib import Path

import numpy as np
from PIL import Image

s = importlib.util.spec_from_file_location("p2", Path(__file__).parent / "ve-phu-2.py")
p2 = importlib.util.module_from_spec(s); s.loader.exec_module(p2)
im = Image.open(sys.argv[1]).convert("RGB")
dich = float(sys.argv[3]) if len(sys.argv) > 3 else 42
a = np.asarray(im) / 255
g = min((abs(p2.do_mau(Image.fromarray((a**g * 255).astype("uint8")))[0] - dich), g) for g in np.arange(0.5, 1.51, 0.05))[1]
ra = Image.fromarray((a**g * 255).round().astype("uint8"))
print(sys.argv[2], "gamma %.2f" % g, *("sáng %.0f rực %.0f tối %.0f%%" % (x, y, z * 100) for x, y, z in map(p2.do_mau, (im, ra))), sep=" | ")
ra.save(Path(__file__).parent / f"../canh/tu-tien/{sys.argv[2]}.jpg", quality=92)
