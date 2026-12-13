# Nguồn tư liệu

- Font Roboto (Google), gói npm `@fontsource-variable/roboto` 5.3.1, giấy phép SIL OFL-1.1.
- Nến 4 giờ `xau-h4.json`: gộp từ nến 1 giờ COMEX GC=F (Yahoo Finance, dữ liệu công khai), trừ 25 USD quy về giao ngay (`nen.py`). Chỉ dùng làm hình minh họa giá.
- Nguồn số liệu, tin tức: `research.md` (S01–S22), ghi vào mô tả YouTube khi xuất.
- Giọng đọc: giọng clone F5-TTS (model 6000h) từ bản thu mẫu `banghi7.wav` của chủ kênh, MCP Studio trên máy Windows, dự án `2573d3a0c0424a3fba0e8fde9e20b218`, tốc độ 1,25. **Nội dung do AI tạo**: bật nhãn "AI-generated" khi đăng.
- Nhạc nền: Moving On · Wayne Jones (`shared/assets/audio/nhac-nen-moving-on-wayne-jones.mp3`, YouTube Audio Library). Kiểm loại giấy phép trước khi đăng; CC BY thì ghi công trong mô tả.
- Tiếng động: `sfx-whoosh.wav`, `sfx-impact.wav` tự sinh bằng toán (studio cũ `scripts/sfx.mjs`).
- Ảnh cắt giấy `quay-ngan-hang.png`, `tui-tien.png`, `may-bom.png` (`shared/assets/img/`): ChatGPT (OpenAI), chủ kênh tạo 01/12/2026. **Hình do AI tạo.** Nhân vật giấy (`paperPerson.tsx`), logo kênh: tự vẽ bằng code.
- Nến ngày `xau-d1.json`: 3/8–4/12 lấy từ 0006 (đã quy về OANDA), 7–11/12 từ COMEX GC=F ngày trừ 25 USD (`nen.py ngay`).
