# Việc cần làm

- [x] Chốt phong cách: thủy mặc, tranh ChatGPT
- [x] Dựng đoạn mở đầu B01 (nền là tranh `nuoc.png`)
- [ ] Người dùng duyệt B01 trong Studio
- [x] Người dùng tạo 3 ảnh thử (prompt bên dưới), chốt nét vẽ
- [x] Dựng thử B02 kiểu lướt vào đúng nhịp (`CanhChieu.tsx`, lớp tách bằng `tach-lop.py`)
- [x] Người dùng duyệt nhịp B02 trong Studio
- [ ] Codex tạo 23 ảnh theo `PROMPTS.md`, người dùng duyệt
- [ ] Duyệt kịch bản B02–B10
- [x] Thay nền nước tạm bằng ảnh `nuoc.png`
- [ ] Prompt và tranh cho các cảnh còn lại
- [x] Phân cảnh theo phách cả bài (`canh.ts`), lời đề ở góc theo khổ (`loi.ts`), trăng vỡ (`TranhNuoc.tsx`), mưa (`Mua.tsx`)
- [ ] Khi đủ tranh: soát từng cảnh, chỉnh vị trí lời và vật cho khớp tranh thật
- [x] Vẽ lại 3 ảnh có cô gái theo `PROMPTS-co-gai.md`, đã thay vào `canh.ts` (ảnh cũ `nu`, `nu-cuoi`, `mua` không còn dùng)
- [x] Tên Hán ở cuối bài, đề dọc bên trái thuyền trống (`TenHan.tsx`)
- [x] Xuất và kiểm (ffprobe, loudness)
- [ ] Kiểm gói Suno có quyền đăng thương mại trước khi đăng

## Prompt ảnh thử

Một cuộc chat ChatGPT, tạo `chieu.png` trước. Ưng rồi mới tạo hai ảnh sau. Lưu vào `assets/`.

**`chieu.png`**

```text
Traditional East Asian ink wash painting (shui-mo) on aged ivory xuan paper with visible paper fibre. Soft wet-on-wet ink gradients, a few confident dry brush strokes, large areas of empty paper, mist dissolving the edges of everything. Restrained palette: black ink, diluted grey, warm ivory, and one single warm accent, a small vermilion lantern. Quiet, nostalgic, intimate mood. Wide 16:9 landscape composition.
Scene: late afternoon on a very wide misty river, faint diluted ochre light low in the sky. One small simple wooden sampan, placed slightly right of centre and small in the frame. A young man and a young woman, both adults in their twenties, sit facing each other in the boat, seen from far away, relaxed and close, faces not detailed. The man on the left wears a plain dark grey robe, his hair in a simple topknot. The woman on the right wears a plain pale flowing robe with wide sleeves, her long black hair falling down her back, half tied with a simple hairpin, slender silhouette clearly feminine. A small unlit lantern hangs at the bow. Distant hills are barely visible. The river banks are hidden in mist. A few reeds in the lower left corner. The lower third is calm empty water.
No text, no calligraphy, no seal stamp, no signature, no border, no cherry blossoms, no birds.
```

**`trang.png`**

```text
Same painting style, same paper, same boat, same young man and same young woman as the previous image. Wide 16:9.
Scene: night, washes of deep indigo ink mixed with black, still soft and misty. A large pale moon made of unpainted paper hangs low above faint hills. Its full round reflection lies whole on still dark water in the lower centre. The small sampan rests near the reflection, the vermilion lantern at the bow now glowing softly, the only warm colour in the picture. The man and the woman are small dark silhouettes, still clearly recognisable: his topknot, her long loose hair. One wooden oar is just touching the water.
No text, no calligraphy, no seal stamp, no signature, no border, no stars.
```

**`nuoc.png`** (nền của tên bài)

```text
Same painting style and same paper as the previous images. Wide 16:9.
Scene: only calm river water seen from a low angle, filling the whole frame, pale ivory and very light grey ink washes, thin drifting mist, a few soft horizontal ripples. A faint shadow of reeds at the far left and right edges only. The centre is completely empty, bright and low in contrast, because a title will be placed there.
No boat, no people, no moon, no hills, no text, no calligraphy, no seal stamp, no signature, no border.
```

## Prompt bộ hình lớn

Xem `PROMPTS.md` (23 ảnh, giao cho Codex, lưu vào `assets/vat/` và `assets/canh/`).

## Khi có tranh mới

- Tranh trong `assets/canh/` tự vào cảnh. Tranh trong `assets/vat/` phải tách nền trước: `E:\Git\F5-TTS\.venv\Scripts\python.exe tach-vat.py`.
- Tranh thiếu thì cảnh hiện chữ "chờ tranh: <tên>.png".

## Ghi chú duyệt

- 26/12/2026: duyệt kiểu lướt vào đúng nhịp ở B02, yêu cầu prompt bộ hình lớn.
- 26/12/2026: ảnh thử 1 chưa đạt vì vẽ hai người nam lớn tuổi (prompt cũ ghi "two old friends"). Đổi thành một nam một nữ, còn trẻ.
- 26/12/2026: chọn thủy mặc; tên bài nằm sẵn giữa màn hình, lay động nhẹ theo nước, Chữ 1 (Charm).

## Bản xuất 27/12/2026

- `out/chua-ai-muon-ve-facebook.mp4`: 1920×1080, 30 fps, H.264 High yuv420p, 190,4 s, 130 MB, AAC 48 kHz stereo, faststart. Đo trên file: −14,1 LUFS, đỉnh −3,4 dBTP (nhạc giữ nguyên, không loudnorm). Không có khung đen hay đoạn đứng hình.
- Lệnh: `npx remotion render <bundle> chua-ai-muon-ve-facebook … --codec=h264 --pixel-format=yuv420p --color-space=bt709 --crf=18 --jpeg-quality=95 --audio-codec=aac --audio-bitrate=320k --concurrency=6`
- Chờ người dùng xem và duyệt. Trước khi đăng: kiểm quyền thương mại của bài Suno, bật nhãn AI.
- Tiêu đề, mô tả, bình luận ghim (nháp, chờ duyệt): `out/chua-ai-muon-ve-facebook.txt`.

## Bản dọc TikTok/Shorts 27/12/2026

- `out/chua-ai-muon-ve-tiktok.mp4`: đoạn 43,43–74,53 giây của bài, 1080×1920, 30 fps, H.264 High yuv420p, 31,1 s, 19,6 Mbps, 78 MB, AAC 48 kHz stereo. Đo trên file: −13,7 LUFS, đỉnh −1,9 dBTP (tăng thẳng 2,1 dB trong composition). Không có khung đen hay đoạn đứng hình.
- Code riêng ở `VideoDoc.tsx`. Đã so 12 mốc của bản ngang trước và sau khi thêm: giống từng điểm ảnh.
- Lệnh xuất: như bản ngang nhưng `--video-bitrate=20M --jpeg-quality=100` thay cho `--crf`, composition `chua-ai-muon-ve-tiktok`. Chờ người dùng duyệt.
- `out/chua-ai-muon-ve-tiktok-2.mp4` (27/12, 10:31): như bản trên nhưng chữ hạ từ 170 xuống 194px, trăng dưới nước hạ theo 24px (`y` 485 → 509) để chữ không chạm ánh trăng. Xuất thêm `--gl=angle`.
- Ý cho bản dọc thứ hai: 2:34–3:04 ("Sau này mới biết, sông nào có rộng đâu").
