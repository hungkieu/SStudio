# Việc cần làm

- [x] Nghiên cứu (12/12/2026): `research.md` R01–R23, nguồn S01–S22; luận điểm CORE `ledger.json` K01–K10
- [x] Kịch bản bản 1 (12/12): SPEC, script 19 cụm (B00 không lời + B01–B18)
- [x] Duyệt kịch bản (12/12)
- [x] Thumbnail + title (12/12): bìa C, title "Giá Vàng tuần này giảm, Fed bơm tiền 10 tỷ USD?"; `out/gia-vang-tuan-11-12-thumb.jpg` 1280×720
- [x] Lời (12/12): đổi số sang cách đọc, phiên âm Fed "Phét", SJC "Ét Gi Xi", New York "Niu Gioóc"; không đọc RMP, QE, CPI, AI, tên Kevin Warsh. 1.690 tiếng, ước lời 8:30 ở F5 1,2
- [ ] Audio F5 mẫu `banghi7.wav`, tốc độ 1,25 (dự án MCP Studio `2573d3a0c0424a3fba0e8fde9e20b218`, 105 câu `Bxx-ii`), nghe duyệt (người dùng duyệt 13/12). 13/12: đã sinh và ghép `assets/vo/B01–B18.m4a` + `vo.json` (tổng lời 7:33 ở 1,0; người dùng yêu cầu 13/12 đẩy nhịp 1,3 khi ghép, không sinh lại: `vo-mcp.mjs … tempo=1.3`, tổng lời 5:49), composition `gia-vang-tuan-11-12-youtube`; chưa nhận dạng kiểm, chưa đo loudness. Chờ nghe duyệt.
- [ ] Phân nhịp hình, duyệt trong Studio
- [ ] Hoàn thiện hình + nhạc
- [ ] Xuất và kiểm (ffprobe, loudness), mô tả YouTube có nguồn, phụ đề
- [ ] Người dùng đăng (không tự đăng)

## Còn mở trước khi thu giọng

- ~~P1 · K08~~ đã đối chiếu dữ liệu NY Fed 12/12 (S23): SOFR 4,03% so với IORB 3,90% ngày 30/11; repo thường trực 27/11 + 30/11 = 64,8 tỷ. Giữ hai câu cuối B10.
- **P1 · Giá vàng trên hình:** cần ảnh TradingView OANDA (4 giờ và 1 ngày) chụp sau đóng cửa 11/12 để chốt đỉnh sau Fed (tạm "gần 3.850"), đáy 3.641, giá đóng cửa và nến nhấn chìm thứ Năm. Nến nền sẽ ghép từ COMEX GC=F như `0006/nen.py`.
- **P2 · K02:** mức 4,1% (dự tính cuối 2027 hồi tháng 9) mới từ trang tổng hợp; đối chiếu bảng dự phóng của Fed.
- **P2 · Lịch tuần sau (B16):** ngày PPI, bán lẻ, ECB, BoE, BoJ chỉ từ RoboForex; đối chiếu lịch chính thức.
- **P2 · S20–S22:** thông cáo FOMC 2020, 2025 và chính sách nghiệp vụ NY Fed 12/2025 dùng theo kiến thức nền, chưa mở lại trang.

## Tư liệu cần có trước khi dựng

- Nến 4 giờ 1/12–11/12 và nến ngày từ tháng 8: tải lại Yahoo GC=F, nối với `0006/assets/xau-d1.json`, `xau-h4.json`.
- Sân khấu D (ống nước dự trữ): dựng từ shot `intro-money-pipes`, ảnh `may-bom`, `quay-ngan-hang`, `tui-tien`; thiếu bể chứa và nút chỉnh nhiệt độ thì viết prompt theo `shared/assets/img/PROMPTS.md`.

## Ghi chú duyệt

| Ngày | Hạng mục | Ghi chú |
|---|---|---|
| 12/12/2026 | Kịch bản bản 1 | 1.427 tiếng lời (0006: 1.060); đổi số sang chữ ước khoảng 8:40 ở F5 1,2, xuất 1,2x như 0006 còn khoảng 7:15. Chờ người dùng duyệt trên trang `/scripts/`. |
| 12/12/2026 | Duyệt kịch bản | Người dùng duyệt bản 1. Sang bước 2: title + thumbnail. |
| 12/12/2026 | Bìa + title | Dựng 3 bìa nền trắng (Still `gia-vang-tuan-11-12-thumb-a|b|c`, ảnh xem `out/thumb-*.jpg`), 3 title. Nến 4 giờ 1/12–11/12 từ COMEX GC=F trừ 25 (`nen.py` → `assets/xau-h4.json`): đỉnh 3.856 (1h–5h sáng 10/12), đáy 3.637 (sáng 11/12), đóng 3.728, khớp Kitco (3.730, đáy 3.640,9). Chờ chọn. |
| 12/12/2026 | Font | Người dùng báo font lỗi, yêu cầu Roboto cố định cho mọi video. Thêm `shared/font.ts` (Roboto, OFL-1.1), gỡ Inter, đổi font ở theme chung, chart, cắt giấy, neon, 0006; ghi quy tắc vào `AGENTS.md`. Render lại 3 bìa, soát dấu (Ỷ, Ả, Ề, Ở) ở bản đầy đủ. |
| 12/12/2026 | Chốt bìa, title | Người dùng chọn bìa C, title "Giá Vàng tuần này giảm, Fed bơm tiền 10 tỷ USD?". Bỏ code bìa A, B; Still đổi id `gia-vang-tuan-11-12-thumb`; xuất JPG 1280×720, xem bản 320px. |
| 12/12/2026 | Lời | Viết lại lời 17 cụm theo cách đọc. Khớp title: câu đầu B01 "Giá vàng tuần này giảm gần hai phần trăm", B08 mở bằng câu hỏi tiêu đề, cuối B12 trả lời (châm nước cho ống, không phải bơm tiền kích thích). Ledger cập nhật mốc kiểm theo lời mới, `validate_revision.py` đạt. Đối chiếu xong K08. |
| 12/12/2026 | Phiên âm | Người dùng chê phiên âm. Đối chiếu studio cũ (`docs/GIA-VANG*.md`, lời 0031 F5 MCP Studio đã đăng: giữ Fed, SJC, ounce tiếng Anh; bảng `scripts/phien-am.json` chỉ chữ đã nghe duyệt). Chép bảng sang `scripts/phien-am.json` (thêm SJC "Ét Gi Xi", Bitcoin "Bít Coi" của 0006). Lời 0008: "Phét" → "Fed" (31 chỗ, lần đầu "Cục Dự trữ Liên bang Mỹ, tức Fed"), bỏ "Niu Gioóc", khoảng giá đọc "tới", bớt một câu tự hỏi ở B14. Ghi luật vào `videos/README.md` bước 3 và hai trang docs. |
| 12/12/2026 | Thử cách đọc | Dự án MCP Studio `58652cb7b4c6408c8af7368c57b6da7a` (ref-07, 1,2), 7 câu ở `out/vo-thu/` (bản `FED` viết hoa không sinh ra). PhoWhisper nghe lại: "Fed" giữa câu ra "fed" (T2), sau dấu phẩy ra "phép" (T1), đầu câu ra "fest" (T4); "SJC" ra "chelsea" (T3), "Ét Gi Xi" ra "s sd" (nhận dạng kém với chữ đánh vần, không kết luận được). Chờ người dùng nghe chọn. |
| 12/12/2026 | Chốt cách đọc | Người dùng chọn Fed đọc tiếng Anh. Ghi vào `scripts/phien-am.json`. Sửa 12 câu để Fed không đứng đầu câu hay ngay sau dấu phẩy (dùng "chính Fed", "phía Fed", "họ"…); SJC giữ "Ét Gi Xi". |
| 12/12/2026 | Tự thu | Bắt đầu tự thu ở `/thu-am/` trên Windows, thu B01 (7 câu, `out/vo-rec/` và `assets/vo/B01.m4a` chỉ có trên máy Windows). Nhận dạng tự chạy sau mỗi lượt thu làm máy đơ (~9 GB RAM mỗi lượt, chạy chồng): sửa trang chỉ nhận dạng khi bấm "Ghép lại + nhận dạng", lần lượt từng lượt. |
| 13/12/2026 | Đổi giọng | Người dùng thôi tự thu, chọn F5 giọng mình mẫu studio cũ: `banghi7.wav` (lời mẫu "Xin chào mọi người. Chào mừng mọi người đến với kênh Kinh Tế Tám Tám…"), cài đặt v0030 (1,25). |
| 13/12/2026 | Duyệt audio, dựng hình | Người dùng duyệt audio và giao luôn bước 5–6, không dừng duyệt nhịp. 44 nhịp (`beats.ts`), 38 cảnh (`scenes.tsx`), nến ngày tới 11/12 (`nen.py ngay`), nhạc Moving On, whoosh sang chương B02/B08/B15. Bản video 6:20. Đã chụp 1 khung mỗi nhịp (scale 0,25) và sửa: cán cân B14, nét gạch B14, nhãn cản B15, lát mỏng B11. |
| 13/12/2026 | Lệch số liệu | Nến 1 giờ COMEX cho thấy đỉnh 3.823 rơi vào sáng thứ Hai 7/12 giờ VN; research R08 (S14) và lời B02 nói "thứ Ba". Trên hình chỉ ghi "3.823 · cao nhất từ 18/11", không ghi thứ. Cần đối chiếu ảnh OANDA (P1 cũ). |

## Phân nhịp hình

| Cụm | Câu | Dài | Loại | Hình |
|---|---|---|---|---|
| B01 | 1–4 | 17s | A | Cả tuần: chip −1,7%, hai vạch tập trước 3.880 / 3.630; khoanh đỉnh ~3.850 sát vạch trên, đáy 3.641 sát vạch dưới, nhãn đóng cửa 3.730 |
| B01 | 5 | 4s | C | Hai thẻ: +0,25 Fed tăng lãi suất · 10 tỷ USD Fed mua trong 1 tháng, dấu hỏi giữa |
| B01 | 6–7 | 3s | chu | Tăng lãi suất mà lại bơm tiền? Nghỉ 3 s, nhạc lên |
| B02 | 1–3 | 8s | A | Camera vào 7–9/12, khoanh đỉnh 3.823, cao nhất từ 18/11 |
| B03 | 1–2 | 12s | C | +0,25 → 4,00–4,25%, bậc thang 2026 (tháng 9 lên · tháng 10 đứng · tháng 12 lên), phiếu 12–0 |
| B03 | 3–6 | 13s | C | Dự tính cuối năm sau 4,1% → 4,6%; 18 chấm: 9 người hai lần · 8 người ba lần · 1 khác |
| B04 | 1–4 | 9s | A | Camera vào nến Fed 10/12: chip đô la lên rồi bị bán, cột vọt +100 USD trong ~3 giờ lên ~3.850 |
| B04 | 5–6 | 6s | B | Nến ngày: nến thứ Năm nhấn chìm nến thứ Tư (khoanh cả hai), đường xu hướng từ 25/11 bị cắt, chỗ cắt chớp |
| B05 | 1–4 | 16s | C | Ba thẻ: −0,1% so với tháng 10 · 3,7% so với cùng kỳ · lõi 2,9% (tháng 9: 2,6%) |
| B05 | 5–6 | 5s | C | Xăng −8,6% che Thực phẩm +0,5%: tấm giấy xăng phủ rồi lật ra |
| B05 | 7 | 4s | C | Đồng hồ đo ~80%: khả năng Fed tăng tiếp cuối tháng 1 |
| B06 | 1–3 | 12s | A | Camera vào thứ Sáu: khoanh đáy 3.641, vạch 3.630 sáng ngay dưới; chip lợi suất, đô la hạ nhiệt · cổ phiếu công nghệ bị bán |
| B06 | 4–5 | 5s | A | Nến hồi về 3.730, vạch đo từ đóng tuần trước 3.795: −65 USD |
| B07 | 1–3 | 14s | C | Thẻ SJC mua 131,3 / bán 135,3; hai cột SJC và thế giới quy đổi ~118, khoảng chênh ~17 triệu tô vàng |
| B08 | 1 | 3s | chu | Fed có đang bơm tiền? |
| B08 | 2–3 | 8s | C | Dải lịch 14/12 → 14/1, thẻ ≈10 tỷ USD tín phiếu kho bạc · kỳ hạn dưới 1 năm |
| B08 | 4 | 2s | C | RMP = Reserve Management Purchases → Mua để quản lý dự trữ |
| B08 | 5–6 | 4s | C | Hai bàn đạp: Phanh · tăng lãi suất (thứ Tư) / Ga · mua trái phiếu (thứ Sáu) |
| B09 | 1–4 | 9s | D | Bốn quầy ngân hàng, ống xuống bể Fed; nhãn Dự trữ = tiền ngân hàng gửi ở Fed |
| B09 | 5–7 | 8s | D | Ống ngang nối các ngân hàng, túi tiền chảy; nước cạn: túi kẹt, nhãn lãi vay qua đêm vọt lên |
| B10 | 1–4 | 12s | D | Chip Cuối năm rồi Tháng 4 · thuế; nhánh ống dẫn nước sang bể Bộ Tài chính Mỹ, mực nước ống chính hạ |
| B10 | 5–7 | 11s | C | Dấu hiệu cuối tháng 11: +0,13 điểm % lãi qua đêm trên lãi dự trữ · 65 tỷ USD vay cửa thường trực trong 2 ngày |
| B11 | 1–2 | 4s | D | Máy bơm bên bể Fed chạy, nước dâng lại, túi tiền chảy tiếp |
| B11 | 3–4 | 7s | C | Cột chồng 10 + 12,4 = 22,4 tỷ USD mỗi tháng |
| B11 | 5–6 | 5s | C | Khối 6.700 tỷ USD tài sản Fed, lát mỏng 22,4 tỷ: chưa tới 2 phần ngàn |
| B12 | 1–2 | 5s | C | Bảng hai cột QE 2020 / Đợt mua 2026, ba hàng hiện theo lời |
| B12 | 3–5 | 8s | C | Hàng 1 · Mục đích: kéo lãi dài hạn xuống / giữ dòng tiền khỏi tắc |
| B12 | 6–8 | 7s | C | Hàng 2 · Mua gì: trái phiếu dài hạn, chứng khoán thế chấp nhà / giấy nợ dưới 1 năm |
| B12 | 9–11 | 5s | C | Hàng 3 · Mỗi tháng: 120 tỷ / 10 tỷ USD, hai cột cùng thang |
| B12 | 12–13 | 6s | C | Việc kỹ thuật, không đổi lập trường; bằng chứng: 2 ngày trước vừa tăng lãi suất |
| B12 | 14 | 5s | D | Nút nhiệt độ ngôi nhà = lãi suất; người thợ giấy cầm cờ lê giữ ống |
| B12 | 15 | 5s | chu | Châm nước cho ống, không phải bơm tiền kích thích |
| B13 | 1–4 | 14s | C | Dòng thời gian 12/2025 → 12/2026: cột 40 → 10 → trống → 10 tỷ mỗi tháng |
| B14 | 1–4 | 12s | C | Cán cân: RMP 10 tỷ nhẹ / Fed thêm 2–3 lần tăng nặng, nghiêng phải |
| B14 | 5 | 4s | C | Tiêu đề báo Fed bơm tiền trở lại bị gạch, thay bằng Fed châm nước cho ống |
| B15 | 1–3 | 13s | B | Nến ngày từ tháng 8: đỉnh 4.690 · 4.500 · 4.400 · 4.150 · ~3.850 nối đường giảm, dải cản 3.870–3.880 |
| B15 | 4 | 6s | A | Nến 4 giờ: đáy 3.570 · 3.629 · 3.637 nối đường tăng, vạch 3.630 |
| B15 | 5 | 6s | A | Hai dải 3.850–3.880 trên, 3.630–3.640 dưới, giá cuối kẹp giữa |
| B16 | 1–5 | 9s | C | Lịch 14–18/12 năm cột: T3 PPI Mỹ · T4 Bán lẻ Mỹ · T5 ECB, BoE · T6 BoJ |
| B17 | 1–2 | 10s | A | Nhánh lên tới dải 3.850–3.880, thẻ Số liệu Mỹ yếu; điều kiện đóng ngày > 3.880 |
| B17 | 3 | 5s | A | Nhánh xuống thủng 3.630 → 3.600 → 3.500, thẻ đỏ |
| B17 | 4 | 5s | A | Hộp nét đứt 3.640–3.850 ôm giá cuối: Mình nghiêng đi ngang |
| B18 | 1–4 | 10s | ket | Logo kênh, dòng không phải lời khuyên, câu hỏi bình luận, Thích · Đăng ký |
43 nhịp
(node:84556) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///Users/hungkieu/Desktop/pr/studio-v2/videos/kinh-te-88/0008-gia-vang-tuan-11-12/beats.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /Users/hungkieu/Desktop/pr/studio-v2/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
