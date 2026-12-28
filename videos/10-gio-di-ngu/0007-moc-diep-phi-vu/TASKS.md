# Việc cần làm

- [x] Đo nhạc, nhận dạng lời, viết kịch bản nháp
- [x] Người dùng gửi lời chính thức, đã thay trong `script.md`
- [x] **Short:** clip nền (người dùng chọn 1 clip, bỏ danh sách 10 clip)
- [x] **Short:** đo phách, khớp lời đoạn rap theo từng tiếng (`khop-loi.py` → `loi.ts`)
- [x] **Short:** dựng, kiểm vài khung
- [x] **Short:** người dùng xem trong Studio, yêu cầu xuất
- [x] **Short:** xuất (Remotion, không dùng seek2mp4 vì có `<OffthreadVideo>`) và kiểm

Video dài, làm sau:

- [ ] Duyệt kịch bản, khổ hình, mức chuyển động, phong cách tranh
- [ ] Chọn thumbnail và font tên bài (kiểm đủ dấu tiếng Việt và 木葉飛舞)
- [ ] Viết `PROMPTS.md`, tạo 2–3 ảnh thử, chốt nét vẽ và mặt nhân vật
- [ ] Đo `nhip.json`, khớp lời với từng tiếng hát (`loi.ts`)
- [ ] Dựng nhịp hình trong Studio, duyệt
- [ ] Hoàn thiện hình
- [ ] Xuất và kiểm (`node scripts/kiem-xuat.mjs`)
- [ ] Kiểm gói Suno có quyền đăng thương mại, ghi `assets/SOURCES.md` và bật nhãn AI khi đăng

## Ghi chú duyệt

- 28/12/2026: người dùng gửi lời chính thức, 88 BPM; làm bản short lyrics video đoạn rap trước.
- 28/12/2026: chỉ dùng 1 clip nền, nền tối, chữ chạy, hiệu ứng theo beat.

## Bản xuất short 28/12/2026

- `out/moc-diep-phi-vu-tiktok.mp4`: 1080×1920, 30 fps, 31,6 giây, 29 MB. `kiem-xuat.mjs` đạt: −14,2 LUFS, đỉnh −2,3 dBTP.
- Lệnh: `npx remotion render moc-diep-phi-vu-tiktok … --codec=h264 --pixel-format=yuv420p --color-space=bt709 --crf=18 --jpeg-quality=95 --audio-codec=aac --audio-bitrate=320k --concurrency=6 --gl=angle`
- Chưa đăng. Trước khi đăng: kiểm quyền thương mại của bài Suno, nguồn clip nền, bật nhãn AI.
