# Nhận dạng giọng tiếng Việt cho trang thu âm (scripts/docs-server.mjs): đọc wav 16 kHz mono từ stdin, in JSON [{"w","s","e"}] (chữ, giây bắt đầu, kết thúc).
# Máy Windows: PhoWhisper-medium ở E:\Git\PhoWhisper, chạy bằng venv của F5-TTS (có torch CUDA + transformers):
#   type cau.wav | E:\Git\F5-TTS\.venv\Scripts\python.exe scripts\asr.py
# Đổi model bằng biến ASR_MODEL (thư mục hoặc tên HuggingFace). Không gửi âm thanh đi đâu.
import io, json, os, sys, wave
import numpy as np
import torch
from transformers import pipeline
import transformers.pipelines.automatic_speech_recognition as _asr_mod
# torchcodec trong venv F5-TTS cài rồi nhưng nạp lỗi (WinError 127); pipeline import nó cả khi nhận mảng numpy, nên báo là không có.
_asr_mod.is_torchcodec_available = lambda: False

w = wave.open(io.BytesIO(sys.stdin.buffer.read()))
audio = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
gpu = torch.cuda.is_available()
# batch 1 + fp16: mốc chữ cần attention của cả khúc 30 s, batch lớn tràn GPU 8 GB (kinh nghiệm E:\tts-studio\_mau\asr-word.py)
asr = pipeline("automatic-speech-recognition", model=os.environ.get("ASR_MODEL", r"E:\Git\PhoWhisper\PhoWhisper-medium"),
               device=0 if gpu else -1, dtype=torch.float16 if gpu else torch.float32)
r = asr({"raw": audio, "sampling_rate": w.getframerate()}, chunk_length_s=30, batch_size=1, return_timestamps="word")
words = [{"w": c["text"].strip(), "s": c["timestamp"][0], "e": c["timestamp"][1] or c["timestamp"][0]} for c in r["chunks"]]
print(json.dumps([x for x in words if x["w"]]))  # ensure_ascii mặc định: an toàn với mã trang của console Windows
