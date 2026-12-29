"""Tiêu chí 3.4: tắt máy trôi, hai khung lúc đang nói chỉ được khác ở vùng đầu người nói.
Chạy từ gốc repo: python shared/phim/kiem-dung-yen.py <thư mục bundle> (cần PIL, numpy; bundle bằng npx remotion bundle)."""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image

RA = Path("out/nghiem-thu/gd3")
# cảnh: hai khung (một lúc miệng mở, đầu gật; một lúc miệng khép), người nói: x, y bàn chân, cao, rồi co và dời ngang của máy
CANH = {
    "toan": ((17, 47), 560, 985, 800, 1, 40),
    "qua-vai": ((105, 135), 700, 1330, 1180, 1, -20),
    "can": ((217, 231), 1010, 1900, 1950, 1.06, 0),
}


def main(bundle):
    RA.mkdir(parents=True, exist_ok=True)
    props = RA / "props.json"
    props.write_text(json.dumps({"mayTroi": False}))
    npx = "npx.cmd" if sys.platform == "win32" else "npx"
    chay = [subprocess.Popen([npx, "remotion", "still", bundle, "phim-thu-thoai", str(RA / f"3.4-{f}.png"), f"--frame={f}", f"--props={props}", "--image-format=png"], stdout=subprocess.DEVNULL) for v in CANH.values() for f in v[0]]
    assert all(p.wait() == 0 for p in chay), "render hỏng"
    for ten, ((a, b), x, y, cao, co, doi) in CANH.items():
        anh = [np.asarray(Image.open(RA / f"3.4-{f}.png").convert("RGB")).astype(int) for f in (a, b)]
        khac = np.abs(anh[0] - anh[1]).max(2) > 0
        s = cao / 1536
        co_y = y - (0.96 * 1536 - 622) * s  # điểm cổ
        X = lambda v: round((v - 960) * co + 960 + doi)
        Y = lambda v: round((v - 540) * co + 540)
        dau = np.zeros_like(khac)
        dau[max(0, Y(co_y - 600 * s)) : Y(co_y + 20 * s), max(0, X(x - 310 * s)) : X(x + 310 * s)] = True
        trong, ngoai = int((khac & dau).sum()), int((khac & ~dau).sum())
        print(f"{ten}: khung {a} và {b}, vùng đầu khác {trong} px, ngoài vùng đầu khác {ngoai} px")
        assert trong > 0, "đầu người nói phải có chuyển động"
        assert ngoai == 0, "thân hoặc người nghe bị nhúc nhích"
    print("3.4 ĐẠT")


main(sys.argv[1])
