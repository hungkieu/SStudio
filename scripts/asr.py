# Nhận dạng giọng tiếng Việt cho trang thu âm (scripts/docs-server.mjs): đọc wav 16 kHz mono từ stdin, in JSON [{"w","s","e"}] (chữ, giây bắt đầu, kết thúc).
# Máy Windows: PhoWhisper-medium ở E:\Git\PhoWhisper, chạy bằng venv của F5-TTS (có torch CUDA + transformers):
#   type cau.wav | E:\Git\F5-TTS\.venv\Scripts\python.exe scripts\asr.py
# Đổi model bằng biến ASR_MODEL (thư mục hoặc tên HuggingFace). Không gửi âm thanh đi đâu.
import io, json, os, re, sys, wave
from collections import Counter
import numpy as np
import torch
from transformers import pipeline
import transformers.pipelines.automatic_speech_recognition as _asr_mod
# torchcodec trong venv F5-TTS cài rồi nhưng nạp lỗi (WinError 127); pipeline import nó cả khi nhận mảng numpy, nên báo là không có.
_asr_mod.is_torchcodec_available = lambda: False

w = wave.open(io.BytesIO(sys.stdin.buffer.read()))
audio = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
sr = w.getframerate()
gpu = torch.cuda.is_available()
asr = pipeline("automatic-speech-recognition", model=os.environ.get("ASR_MODEL", r"E:\Git\PhoWhisper\PhoWhisper-medium"),
               device=0 if gpu else -1, dtype=torch.float16 if gpu else torch.float32)

# Khúc ngắn chồng nhau, mỗi khúc giới hạn số token: khúc 30 giây không giới hạn thì gặp đoạn nhạc máy lặp chữ mãi (bài 3:09 mất 7 phút 52, đo 27/12/2026).
DAI, CHONG = 14, 4  # giây

def nghe(a, b):
    # Giữ 5 beam mặc định của pipeline: 1 beam nhanh hơn 20% nhưng bỏ mất câu đầu sau đoạn nhạc. Đỉnh 5,3 GB GPU nên chạy từng khúc.
    r = asr({"raw": audio[int(a * sr):int(b * sr)].copy(), "sampling_rate": sr}, return_timestamps="word",
            generate_kwargs={"max_new_tokens": int(10 * (b - a)) + 10})
    return loc(r["chunks"], a)

def loc(chunks, a):
    ra = []
    for c in chunks:
        s, e = c["timestamp"]
        w = re.sub(r"([.,!?…])\1+$", r"\1", c["text"].strip())  # "lắm......" là máy lặp dấu câu lúc hết lời
        if re.search(r"\w", w): ra.append({"w": w, "s": round(a + s, 2), "e": round(a + (s if e is None else e), 2)})
    dem = Counter(x["s"] for x in ra)  # từ 3 chữ trở lên dồn vào một mốc: máy bịa ở đoạn không có lời ("đăng ký kênh để ủng hộ...")
    return [x for x in ra if dem[x["s"]] < 3]

tron = lambda w: re.sub(r"\W", "", w.lower())

def ghep(truoc, sau, a, b):
    """Nối hai khúc chồng nhau ở [a, b]: cắt tại chữ hai khúc cùng nghe thấy gần giữa chỗ chồng nhất, không có thì cắt ngay giữa."""
    giua = (a + b) / 2
    cap = [(abs(x["s"] - giua), i, j) for i, x in enumerate(truoc) for j, y in enumerate(sau)
           if a <= x["s"] <= b and abs(x["s"] - y["s"]) < 0.4 and tron(x["w"]) == tron(y["w"])]
    if cap:
        _, i, j = min(cap)
        return truoc[:i] + sau[j:]
    return [x for x in truoc if x["s"] < giua] + [y for y in sau if y["s"] >= giua]

def ca_bai(dai):
    a, words = 0, nghe(0, min(DAI, dai))
    while a + DAI < dai:
        a += DAI - CHONG
        words = ghep(words, nghe(a, min(a + DAI, dai)), a, a + CHONG)
    return words

print(json.dumps(ca_bai(len(audio) / sr)))  # ensure_ascii mặc định: an toàn với mã trang của console Windows
