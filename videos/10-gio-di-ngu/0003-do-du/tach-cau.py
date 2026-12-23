# Cắt assets/tts-loi-doc.wav thành từng câu ở mốc đầu câu (nằm trong khoảng lặng): assets/cau/cau-NN.wav, NN = chỉ số câu trong cues, từ 0.
#   python3 tach-cau.py
# Phải là file riêng: dùng một file với trimBefore/trimAfter thì Remotion Studio không dừng clip cũ, các câu phát chồng lên nhau.
import json, wave
from pathlib import Path

LIEN = {11, 13, 15, 17}  # audio gốc không nghỉ trước các câu này: để chung file với câu trước
FPS = 30
a = Path(__file__).parent / "assets"
dau = [c["start"] for c in json.load(open(a / "loi-doc.cues.json"))["cues"]]
(a / "cau").mkdir(exist_ok=True)
for f in (a / "cau").glob("cau-*.wav"):
    f.unlink()
with wave.open(str(a / "tts-loi-doc.wav")) as w:
    p, sr, x = w.getparams(), w.getframerate(), w.readframes(-1)
b = p.sampwidth * p.nchannels
i_s = [i for i in range(len(dau)) if i not in LIEN]
moc = [0] + [round(dau[i] * FPS) * sr // FPS for i in i_s[1:]] + [len(x) // b]
for i, s, e in zip(i_s, moc, moc[1:]):
    with wave.open(str(a / f"cau/cau-{i:02d}.wav"), "wb") as o:
        o.setparams(p)
        o.writeframes(x[s * b:e * b])
print(len(i_s), "file, tổng", round(moc[-1] / sr, 2), "giây")
