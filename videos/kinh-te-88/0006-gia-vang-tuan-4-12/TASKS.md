# Việc cần làm

- [x] Kịch bản bản 1 (5/12/2026): SPEC, script 15 cụm (B00 không lời + B01–B14)
- [x] Duyệt kịch bản (5/12)
- [x] Thumbnail + title (bìa A, title 1, 5/12; `out/gia-vang-tuan-4-12-thumb.jpg` 1280×720)
- [x] Lời: đổi số sang cách đọc (5/12)
- [x] Audio F5 `ref-07.wav`, tốc độ 1,2 (5/12; 6/12 sinh lại B01-02 "sáng thứ Tư" và B08-01 "ngày mười tháng mười một", tổng 5:22; 6/12 phiên âm tiếng Anh, sinh lại 13 clip: SJC "Ét Gi Xi", Bitcoin "Bít Coi", Fed "Phét", ounce "ao xơ"; `clips.tsv` là chữ đọc hiện tại): dự án MCP Studio `50e2efc53d024808a2ad9a3d802db856`, 69 clip, `assets/vo/B01–B14.m4a` + `assets/vo.json`, tổng lời 5:21
  - Ghép lại: `node scripts/vo-mcp.mjs videos/kinh-te-88/0006-gia-vang-tuan-4-12 50e2efc53d024808a2ad9a3d802db856` (cần tunnel 8765). **Clip B01 trên Studio mang tên `B00-01…09`** (Studio không đổi được tên): ghép xong đổi `assets/vo/B00.m4a` → `B01.m4a` và `"B00"` → `"B01"` trong `vo.json`.
- [x] Nghe duyệt audio (5/12)
- [x] Phân nhịp hình (5/12): `beats.ts` 35 nhịp + B00, composition `gia-vang-tuan-4-12-youtube`, mọi nhịp còn khung tạm
- [x] Duyệt nhịp hình trong Studio (5/12)
- [x] Hoàn thiện hình + nhạc (6/12): `scenes.tsx` đủ 36 khoá nhịp (B00 + 35), nhạc nền 0,25 intro / 0,11 dưới giọng / 0,22 lúc nghỉ sau câu hỏi B01 / lên lại 4 s cuối, whoosh đầu B02, B07, B11, impact ở B00 (xuyên 3.690) và B04 (cột −6.000)
- [x] Người dùng xem bản hoàn thiện trong Studio (6/12), chọn xuất nhanh 1,2x cả video
- [x] Xuất và kiểm (6/12): `out/gia-vang-tuan-4-12-youtube.mp4` 1920×1080, H.264 High yuv420p, 30 fps, 8.858 khung, 4:55, AAC 48 kHz stereo, −14,1 LUFS, đỉnh −1,25 dBTP. Mô tả `out/gia-vang-tuan-4-12-youtube.txt` (mốc chương theo bản 1,2x), phụ đề `out/gia-vang-tuan-4-12.srt`
  - Cách xuất 1,2x: composition chạy 25 fps (`FPS` trong `scenes.tsx`), render `out/raw-25fps.mp4` (`npx remotion render src/index.ts gia-vang-tuan-4-12-youtube … --crf 16`), hình co dấu thời gian không mã hoá lại `-c:v copy -bsf:v "setts=pts=PTS*5/6:dts=DTS*5/6"` (25 × 1,2 = 30 fps, đủ khung, giữ thứ tự B-frame), âm thanh `atempo=1.2` + `loudnorm` hai lượt (đo lượt 1: −23,22 LUFS, −6,20 dBTP)
- [ ] Kiểm giấy phép nhạc "Moving On" trong YouTube Audio Library, xoá dòng nhắc trong mô tả
- [ ] Người dùng đăng (không tự đăng)

## Phân nhịp hình

Sinh bằng `node scripts/beats-table.mjs videos/kinh-te-88/0006-gia-vang-tuan-4-12`. B00 cold open không lời, cố định 11 s (Sân khấu A: nến mọc từ 3.427, xuyên 3.690, tới 3.795). Cột Dài chưa tính khoảng lặng cuối cụm (1 s; B01 3,5 s cho câu hỏi).

| Cụm | Câu | Dài | Loại | Hình |
|---|---|---|---|---|
| B01 | 1–2 | 13s | A | Lùi ra cả tuần: khoanh đáy sáng thứ Tư 3.570, nến đóng cửa 3.795 |
| B01 | 3–4 | 10s | C | Thẻ SJC trượt vào góc trái: bán ra 135,5 triệu/lượng, gần bằng tuần trước |
| B01 | 5–8 | 12s | C | Hai sơ đồ nhỏ của tập trước cạnh nhau: ① Đáy sau cao hơn ✓ · ② Vượt 3.690 ✓, tick đúng lúc lời đọc |
| B01 | 9 | 2s | chu | Vàng đã quay đầu tăng? Chữ chuyển động giữa khung, nghỉ 3 s, nhạc lên |
| B02 | 1–3 | 11s | C | Thẻ +2,4% Đô la tháng 11, rồi thẻ 55,4 ISM sản xuất · việc làm cao nhất 4 năm |
| B02 | 4 | 6s | A | Camera vào nến 30/11–2/12, khoanh đáy 3.570 sáng thứ Tư |
| B03 | 1–4 | 16s | C | Đường bitcoin rơi (không số), chữ Bitcoin thấp nhất 2 năm; mũi tên cong crypto → vàng |
| B03 | 5 | 7s | A | Nến thứ Năm mọc dài, xuyên vạch 3.690; chữ +3% Thứ Năm 3/12 |
| B04 | 1–2 | 13s | A | Camera vào nến thứ Sáu: thân rơi về 3.630, khoanh đáy |
| B04 | 3–5 | 12s | C | Hai cột việc làm: Dự báo +90.000 / Thực tế −6.000 (impact nhỏ); dòng phụ tháng 10 sửa giảm |
| B04 | 6 | 5s | A | Nến bật thành cây rút chân dài, vạch đo 3.630 → 3.795: +164 USD |
| B05 | 1–3 | 11s | C | Câu hỏi tin xấu → tốt cho vàng; ba bậc thang lần tăng lãi suất năm sau |
| B05 | 4–5 | 7s | C | Bậc thứ ba mờ và rơi: 3 → 2; cán cân lãi suất nhẹ đi, vàng nhích lên |
| B06 | 1–4 | 14s | C | Ba thẻ hàng ngang hiện lần lượt: +0,25 Fed 9/12 · ~5% Lợi suất 10 năm · Đô la chuỗi tăng dài nhất ~2 năm |
| B06 | 5 | 4s | chu | Nhịp hồi, chưa phải xu hướng tăng |
| B07 | 1–2 | 10s | A | Cả đoạn 25/11–4/12: ba đáy khoanh xanh 3.427 · 3.570 · 3.630, nối đường chấm đi lên |
| B07 | 3–5 | 13s | A | Ba đỉnh khoanh vàng 3.690 · 3.780 · 3.797, nối đường chấm; EMA20 sáng; nhãn Đáy cao dần · Đỉnh cao dần |
| B08 | 1 | 7s | B | Chuyển sang sân khấu B, camera vào cụm nến cuối; EMA20 ngày 3.747 sáng |
| B08 | 2–4 | 10s | B | Nến thứ Sáu khoanh cả râu dưới: Râu dưới > 160 USD, đáy 3.630 |
| B09 | 1 | 11s | B | Camera lùi ra từ tháng 8: bốn đỉnh 4.690 · 4.500 · 4.400 · 4.150 khoanh, nối đường xu hướng giảm |
| B09 | 2 | 7s | B | Thang Fibonacci 4.150 → 3.427, mức 50% = 3.789 ngay nến cuối |
| B09 | 3–4 | 8s | B | Dải mờ 3.870–3.880 hiện, nhãn Fibo 61,8% |
| B09 | 5 | 7s | B | Thêm hai nhãn vào dải: vùng giao dịch dày tuần trước · nơi giá gãy 18/11 |
| B10 | 1–3 | 12s | A | Camera vào vùng giá, vạch 3.750 rồi dải 3.690–3.700 hiện từ trên xuống |
| B10 | 4–5 | 7s | A | Vạch 3.630 đỏ; chữ Thủng = hết đáy cao dần |
| B11 | 1–2 | 6s | C | Lịch 7–11/12 năm cột bằng nhau, ô thứ Năm 10/12 sáng; dòng 2:00 Fed |
| B11 | 3–4 | 7s | C | Chip +0,25 đã vào giá; nổi bật câu hỏi số lần tăng năm sau |
| B11 | 5 | 7s | C | Dòng 20:30 CPI tháng 11 · dự báo đi ngang |
| B12 | 1–2 | 12s | A | Sân khấu A thu nhỏ bên trái, nhánh lên nét đứt vượt 3.880 tới dải 3.910–3.930; thẻ xanh Fed ít tăng + CPI mềm |
| B12 | 3–4 | 12s | A | Nhánh xuống nét đứt về dải 3.690–3.750, mốc 3.630 giữ; thẻ đỏ Fed cứng + CPI nóng |
| B13 | 1 | 8s | B | Sân khấu B, dải 3.830–3.880 sáng: đi ngang hoặc nhích lên thử vùng này trước khi Fed họp |
| B13 | 2–3 | 11s | B | Nến ngày minh họa nét đứt đóng trên 3.880 kèm dấu hỏi: Đóng cửa ngày > 3.880 = đổi xu hướng |
| B14 | 1 | 4s | ket | Logo kênh, dòng Phân tích cá nhân · không phải lời khuyên đầu tư |
| B14 | 2–3 | 6s | ket | Câu hỏi giữa khung: Vàng vượt 3.880? |
| B14 | 4 | 4s | ket | Thích · Đăng ký, nhạc hạ dần 4 s cuối |

## Tư liệu cần có trước khi dựng

- [x] Nến 4 giờ 25/11–4/12 (6/12): ảnh người dùng gửi không có trên đĩa và là nến màu (`nen-tu-anh.py` chỉ đọc nến trắng nền tối). Ghép 25–27/11 từ `xau-h4.json` của 0031 (OANDA) với nến 1 giờ COMEX GC=F (Yahoo, miễn phí, không key) gộp 4 giờ, trừ 25 USD, chốt OHLC thứ Sáu OANDA: `nen.py` → `assets/xau-h4.json`. EMA20 cuối 3.690,93 (OANDA 3.691,18). Đáy tuần 3.570 lúc **10h sáng thứ Tư 2/12** giờ VN (bản 1 ghi nhầm thứ Ba).
- [x] Nến ngày từ 3/8 (6/12): COMEX trừ chênh kỳ hạn nội suy theo các mốc OANDA (+65 cuối tháng 8 → −2 ngày 25/11, +25 từ 30/11) → `assets/xau-d1.json`. Bốn đỉnh khớp 4.690 / 4.500 / 4.400 / 4.150. EMA20 cuối 3.761 (OANDA 3.747, nhãn trên hình dùng số OANDA). Lần cuối đóng trên EMA20 là 9/11 → B08-01 sửa "giữa tháng mười một" thành "ngày mười tháng mười một".
- [x] Giờ CPI tháng 11: thứ Năm 10/12, 8h30 miền Đông = 20h30 giờ VN, đúng lịch BLS (6/12).
- [x] Chart có trục + camera: `shared/chart.tsx` (ViewChart từ chartkit cũ + bảng màu nền trắng), nhạc nền `shared/music.tsx`, tiếng động `sfx-whoosh`/`sfx-impact` vào `shared/assets/audio` và catalog.

## Ghi chú duyệt

| Ngày | Hạng mục | Ghi chú |
|---|---|---|
| 5/12/2026 | Kịch bản | Người dùng duyệt bản 1. Sang bước 2: title + thumbnail. |
| 5/12/2026 | Bìa + title | Dựng 3 bìa nền trắng (Still `gia-vang-tuan-4-12-thumb-a|b|c`, ảnh xem `out/thumb-*.jpg`), 3 title. Sửa SPEC: đỉnh ~4.400 là giữa tháng 9, không phải tháng 10. Chờ chọn. |
| 5/12/2026 | Chốt bìa, title | Người dùng chọn bìa A, title 1. Bỏ code bìa B, C; Still đổi id `gia-vang-tuan-4-12-thumb`; xuất JPG 1280×720, xem bản 320px. B01 thêm "tăng gần bốn phần trăm" cho khớp title. |
| 5/12/2026 | Lời | Viết lại lời 14 cụm theo cách đọc. |
| 5/12/2026 | Audio | Sinh 69 clip F5 (ref-07, 1,2), không clip lỗi. Lời 5:21, cả video ước khoảng 5:35 với cold open 11s và nghỉ 3s. Chờ người dùng nghe duyệt. |
| 5/12/2026 | Duyệt audio | Người dùng duyệt audio. Bước 5 (phân nhịp hình) chờ người dùng yêu cầu dựng. |
| 5/12/2026 | Phân nhịp | 35 nhịp theo vo.json + B00 11 s, chuyển cảnh mờ giữa cụm, nhịp trong cụm cắt thẳng. Khung tạm nền trắng ghi sân khấu, mô tả hình, câu đang đọc. Chờ duyệt trong Studio. |
| 5/12/2026 | Duyệt nhịp | Người dùng duyệt 35 nhịp + B00. Bước 6 (hoàn thiện hình + nhạc) chờ người dùng yêu cầu dựng. |
| 6/12/2026 | Hoàn thiện | Dựng 3 sân khấu + thẻ + kết, nhạc, tiếng động. Sửa 2 câu sai số liệu (đáy tuần là sáng thứ Tư giờ VN; lần đầu trên EMA20 kể từ 10/11), sinh lại 2 clip. Kiểm 24 khung ở 0,3, sửa chữ đè nến (thẻ SJC, +164 USD, râu nến, nhãn 3.630, dải 3.830–3.880). Chưa render cả video. |
| 6/12/2026 | Phiên âm | Người dùng yêu cầu đọc SJC "Ét Gi Xi", Bitcoin "Bít Coi". Dò thêm: Fed (9 câu) → "Phét", ounce → "ao xơ" (Ô-pần Ai đã phiên âm từ trước). Sinh lại 13 clip, ghép lại giọng. Chữ trên hình giữ SJC, Fed, Bitcoin. |
| 6/12/2026 | Xuất | Người dùng duyệt bản hoàn thiện, yêu cầu tốc độ 1,2x cả video (giọng vốn F5 1,2). Render 25 fps trên Mac, tăng tốc ra 30 fps, 4:55. Đã kiểm ffprobe, loudness, xem 2 khung. SPEC: ghi lại dòng CPI đã đối chiếu lịch BLS (phiên trước đối chiếu nhưng quên sửa SPEC). |
