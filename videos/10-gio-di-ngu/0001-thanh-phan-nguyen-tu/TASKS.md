# Việc cần làm

- [x] 1. Duyệt kịch bản (`script.md`)
- [ ] Đối chiếu tên mục, cách gọi và bậc độ lớn với trang SGK Hoá 10 thật (S01 ghi theo hiểu biết chung, chưa mở sách để kiểm số trang)
- [x] Chốt giọng đọc: TTS CapCut (02/12/2026)
- [x] 2. Title + mô tả bài đăng (3 title, 1 mô tả trong `SPEC.md`; không làm thumbnail)
- [x] 3. Sửa lời cho khớp title (B01 đã trả đúng hình ảnh sân bóng và viên bi, không cần sửa)
- [x] 4. Giọng TTS CapCut: người dùng dán `tts.txt` vào CapCut Desktop, chọn giọng, tải MP3 về `assets/vo/vo.mp3`, báo tên giọng
  - [ ] Nghe kỹ các chữ đã đổi cách đọc: Tôm xơn, Rơ dơ pho, Chát uých, pê, en, dét, a, a mu, ăng xtơ rông, an pha, pờ rô tôn, e léc trôn, nơ tron. Đọc sai thì sửa luật trong `tts.txt` rồi tạo lại
  - [x] Agent ghi `assets/SOURCES.md` (giọng AI, tên giọng CapCut, bật nhãn AI khi đăng)
  - [x] Agent đo độ dài, tìm điểm cắt từng cụm (`python3 scripts/vo-align.py`, khớp 105/105 khoảng lặng với dấu câu), ghi `assets/vo.json`, sửa mốc thời gian trong `script.md`
- [x] 5. Phân nhịp hình: `beats.ts` + khung tạm trong `Video.tsx` (người dùng duyệt 02/12/2026)
- [x] 6. Hoàn thiện hình + âm thanh
  - [x] Cảnh thật cho cả 28 nhịp (`scenes.tsx`): mô hình nguyên tử 3D (three.js, `@remotion/three`), sân bóng, ống tia âm cực, lá vàng, bảng hạt, cân, ký hiệu Na, câu đố, đồng hồ đếm. Đã soát 29 khung giữa nhịp
  - [x] Nhạc nền "Moving On" lặp, 0,11 dưới giọng (trong composition `thanh-phan-nguyen-tu-facebook`)
  - [x] Người dùng duyệt hình trong Studio (02/12/2026)
  - [ ] Tiếng động (ting, tách, lật thẻ, tích tắc): repo chưa có SFX có giấy phép. Thêm trên CapCut (thư viện âm thanh của CapCut) hoặc bỏ
  - [ ] Giấy phép nhạc "Moving On" trong `shared/assets/SOURCES.md` còn ghi "chờ người dùng xem loại" (không ghi công hay CC BY): xem lại trước khi đăng
- [x] 6b. Bỏ bước ghép CapCut: người dùng chọn render thẳng bằng Remotion (02/12/2026)
- [x] 7. Xuất và kiểm (02/12/2026, render trên Mac khoảng 10 phút)
  - `out/thanh-phan-nguyen-tu-facebook.mp4`: 1920×1080, H.264 High, yuv420p (tv), 30 fps, 6206 khung, 3:26,9, AAC 48 kHz stereo, faststart
  - Loudness (đo lại trên file cuối): −14,06 LUFS, true peak −1,11 dBTP, LRA 1,8. Bản thô −18,2 LUFS; loudnorm hai lượt tự chuyển dynamic vì tăng thẳng sẽ vượt đỉnh
  - `out/thanh-phan-nguyen-tu.srt` (72 dòng, số viết bằng ký hiệu), `out/thanh-phan-nguyen-tu-facebook.txt` (title, mô tả, ghi công nhạc, ghi chú AI, bình luận ghim)
- [ ] Người dùng đăng Facebook: bật nhãn AI, ghim bình luận đáp án

## Phân nhịp hình

Sinh bằng `node scripts/beats-table.mjs videos/10-gio-di-ngu/0001-thanh-phan-nguyen-tu`. Loại `nguyen-tu` = mô hình 3D dùng chung, `canh` = cảnh riêng của nhịp.

| Cụm | Câu | Dài | Loại | Hình |
|---|---|---|---|---|
| B01 | 1 | 3s | nguyen-tu | Chữ HOÁ HỌC LỚP 10 · Thành phần của nguyên tử, nguyên tử 3D xoay chậm phía sau |
| B01 | 2–3 | 8s | canh | Camera lùi: sân bóng từ trên cao, viên bi ở tâm, vòng nguyên tử bao cả sân; câu 3 viên bi sáng, cân nghiêng về viên bi |
| B03 | 1–3 | 8s | nguyen-tu | Nhãn Phần 1. Hạt nhân (+) ở giữa, quầng electron (−) bao quanh, nhãn chỉ từng phần |
| B03 | 4 | 4s | canh | Dải thời gian, mốc 1897 Thomson: ống tia âm cực, chùm tia lệch về bản dương (S03) |
| B03 | 5 | 7s | canh | Camera trượt tới mốc 1911 Rutherford: lá vàng, hạt alpha phần lớn bay thẳng, vài hạt bật ngược (S04) |
| B03 | 6–7 | 6s | nguyen-tu | Hạt nhân phóng to, tách thành proton đỏ và neutron xám; mốc 1932 Chadwick: neutron (S05) |
| B04 | 1–5 | 14s | canh | Bảng ba cột p, n, e: hạt 3D, ký hiệu, điện tích +1, 0, −1 hiện theo lời; dòng 1 đơn vị = 1,602 × 10⁻¹⁹ C (S02) |
| B04 | 6 | 5s | nguyen-tu | Nguyên tử 3 p, 3 e: dấu + và − ghép cặp, triệt tiêu, hiện = 0 và Số p = Số e |
| B05 | 1–2 | 5s | canh | Nhãn Phần 2. Thước phóng to theo bậc tới nguyên tử, số mũ chạy theo: d ≈ 10⁻¹⁰ m |
| B05 | 3–4 | 9s | canh | Hai dòng đổi đơn vị: 1 nm = 10⁻⁹ m, 1 Å = 10⁻¹⁰ m; nguyên tử ≈ 1 Å |
| B05 | 5 | 5s | nguyen-tu | Zoom vào tâm: hạt nhân d ≈ 10⁻¹⁴ m, nhỏ hơn ≈ 10.000 lần (S01) |
| B05 | 6–7 | 8s | canh | Trở lại sân bóng có thước: bi 1 cm, sân 100 m, × 10.000; phần còn lại trống |
| B05 | 8 | 4s | canh | Lá vàng lần hai: hạt alpha đi qua khoảng trống giữa các nguyên tử |
| B06 | 1–2 | 6s | canh | Bảng ba hạt thêm hàng khối lượng (kg): m p ≈ 1,67 × 10⁻²⁷ kg (S02) |
| B06 | 3–5 | 13s | canh | Thẻ đơn vị amu: 1 amu = 1,66 × 10⁻²⁷ kg; hàng khối lượng đổi sang amu: p ≈ 1, n ≈ 1 |
| B06 | 6 | 6s | canh | Cân hai đĩa: 1 proton với electron rơi liên tục, bộ đếm tới ≈ 1836; e ≈ 0,00055 amu |
| B06 | 7 | 6s | nguyen-tu | Hạt nhân sáng, nhãn ≈ toàn bộ khối lượng; m nguyên tử ≈ m hạt nhân |
| B07 | 1–2 | 6s | nguyen-tu | Nhãn Phần 3. Hạt nhân +, Z proton → điện tích hạt nhân Z+ |
| B07 | 3 | 6s | canh | Công thức đóng khung: Z = số p = số e |
| B07 | 4–5 | 8s | nguyen-tu | Natri: proton sáng lần lượt tới 11, rồi 11 electron ở vỏ; hiện 11+ · 11 p · 11 e |
| B07 | 6–7 | 5s | canh | Thẻ Bẫy hay gặp: Điện tích hạt nhân 11+ | Số đơn vị điện tích hạt nhân 11, tô đỏ dấu + |
| B08 | 1 | 6s | canh | Công thức đóng khung: A = Z + N |
| B08 | 2 | 5s | nguyen-tu | Hạt nhân natri tách hai nhóm: 11 proton + 12 neutron = 23 |
| B08 | 3 | 6s | canh | Ký hiệu ²³₁₁Na lớn, mũi tên: số trên là A, số dưới là Z |
| B08 | 4–5 | 10s | canh | Hai thẻ: A = 23 (không đơn vị) | khối lượng ≈ 23 amu, dấu khác nhau giữa hai thẻ |
| B09 | 1–4 | 14s | canh | Khung tóm tắt 4 ô hiện theo lời: thành phần, kích thước, khối lượng, Z và A |
| B09 | 5–6 | 8s | canh | Câu đố: 17 p, 18 n → A = ? · Điện tích hạt nhân = ? · Số e = ? |
| B09 | 7 | 4s | canh | Viết đáp án vào bình luận · Theo dõi để học tiếp Hoá 10; đồng hồ đếm ngược 5 giây |

## Hình cần làm (bước 6)

- Mô hình nguyên tử 3D bằng three.js: hạt nhân proton đỏ, neutron xám; quầng electron xanh. Dùng lại cho B01, B03, B04, B06, B07, B08 (đổi props: số p, n, e). Repo chưa có `three` hay `@remotion/three` trong `package.json`, phải cài khi dựng.
- Sân bóng nhìn từ trên với viên bi ở tâm (B01, B05).
- Sơ đồ tự vẽ: ống tia âm cực, lá vàng và hạt alpha (B03, B05).
- Cân hai đĩa proton và electron (B06).
- Ký hiệu ²³₁₁Na, thẻ "Bẫy hay gặp" (B07, B08).
- Không có shot, asset nào sẵn trong `shared/` về nguyên tử (đã dò ba catalog).

## Ghi chú duyệt

- 02/12/2026: Người dùng chuyển sang bước 2. Bỏ thumbnail vì đăng Facebook, chỉ cần title và mô tả.
- 02/12/2026: Chốt title 2. Lời B01 đã khớp, giữ nguyên.
- 02/12/2026: Người dùng sửa `tts.txt`: bỏ cụm B02 (lộ trình ba phần), bỏ câu "Các hạt này không được tìm ra cùng lúc" (B03) và "Phần ba" (B07); đọc proton, neutron, electron thành pờ rô tôn, nơ tron, e léc trôn; bỏ dấu gạch nối. `script.md` đã sửa theo. Giọng "Confident Male", 3:22.
