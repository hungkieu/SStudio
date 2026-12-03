# Việc cần làm

- [x] 1. Duyệt kịch bản (`script.md`)
- [ ] Đối chiếu định nghĩa nguyên tố, nguyên tử khối và ví dụ clo 35,5 với trang SGK Hoá 10 thật (S01 ghi theo hiểu biết chung, chưa mở sách)
- [x] 2. Title + mô tả bài đăng (3 title, 1 mô tả trong `SPEC.md`; không làm thumbnail, giống tập 1)
- [x] 3. Sửa lời cho khớp title (B01 thêm câu "không có nguyên tử clo nào nặng ba mươi lăm phẩy năm")
- [x] 4. Giọng TTS CapCut "Confident Male": agent sinh `tts.txt` (đã sinh 03/12/2026, luật phiên âm như tập 1), người dùng tạo giọng, tải MP3 về `assets/vo/vo.mp3`
  - [x] Nghe kỹ chữ mới so với tập 1: cờ lo (người dùng chỉnh 03/12/2026), argon, lưu huỳnh, hydrogen, oxygen, chlorine, carbon, nitrogen, deuterium, tritium, "Cl gạch ba mươi lăm", amu
  - [x] Agent ghi `assets/SOURCES.md`, chạy `python3 scripts/vo-align.py` (khớp 125/126 khoảng lặng, 58 câu), ghi `assets/vo.json`, sửa mốc thời gian trong `script.md`
- [x] 5. Phân nhịp hình: `beats.ts` (49 nhịp) + khung tạm trong `Video.tsx`, composition `nguyen-to-hoa-hoc-facebook` (6840 khung, 3:48)
  - [x] Người dùng xem trong Studio, duyệt nhịp hình (03/12/2026)
- [ ] 6. Hoàn thiện hình + âm thanh
  - [x] Dùng lại trước: bộ dựng chung của tập 1 (màu hạt, khung nhịp, chữ, thẻ, công thức, mô hình nguyên tử 3D, cân) chuyển sang `shared/hoa.tsx`, tập 1 import lại (vẫn 6206 khung, khung mẫu render đúng). Thêm tuỳ chọn mặc định tắt: `Frame drift`, `Atom hiN`, `Atom tilt`, `cue(i, frac)`
  - [x] Cảnh thật cho cả 49 nhịp (`scenes.tsx`): ô nguyên tố lắc 3D, bảng tuần hoàn 118 ô đổ sóng, kí hiệu ᴬ_Z X có số bay vào bộ đếm, ba đồng vị hydrogen có neutron bay vào, lưới 100 nguyên tử clo, kim đo 35,5, thẻ tóm tắt lật, đồng hồ đếm ngược. Đã soát 49 khung giữa nhịp và 11 khung sau khi sửa
  - [x] Nhạc nền "Moving On" như tập 1 (đã có sẵn trong `shared/beatVideo.tsx`; giấy phép vẫn chờ người dùng xác nhận trong `shared/assets/SOURCES.md`)
  - [ ] Tiếng động: repo chưa có SFX có giấy phép (giống tập 1). Thêm sau hoặc bỏ
  - [x] **Kiểm mục tiêu chuyển động** (03/12/2026, cùng cách đếm tập 1):
    - Nhịp: 49 / 3:48 = 12,9 nhịp/phút (tập 1: 8,1; chỉ tiêu ≥ 10,6)
    - Lệnh chuyển động trong `scenes.tsx` (`k(` `show(` `slide(` `pop(` `flash(` `w(`): 202 = 53 lệnh/phút (tập 1: 75 trong `scenes.tsx`, khoảng 78 tính cả phần nay ở `shared/hoa.tsx`, tức 22,6/phút; chỉ tiêu ≥ 29,4)
    - Chuyển động nền: 48/49 nhịp có `Frame drift` (camera đẩy chậm 3%), nhịp còn lại (B01-5) có camera đẩy nhanh; thêm nguyên tử quay, ô nguyên tố lắc, nhãn dao động
  - [x] Người dùng xem trong Studio, duyệt hình (03/12/2026)
- [x] 7. Xuất và kiểm (03/12/2026, render trên Mac khoảng 4 phút)
  - `out/nguyen-to-hoa-hoc-facebook.mp4`: 1920×1080, H.264 High, yuv420p (tv), 30 fps, 6840 khung, 3:48,1, AAC 48 kHz stereo, faststart (moov đầu file)
  - Loudness (đo lại trên file cuối bằng `loudnorm` print; `ffmpeg` của Remotion không có `ebur128`): −14,07 LUFS, true peak −1,14 dBTP, LRA 1,8. Bản thô −18,05 LUFS; lượt 2 tự chuyển dynamic như tập 1. Hình chép nguyên từ bản thô (đã đúng yuv420p dải tv)
  - `out/nguyen-to-hoa-hoc.srt` (81 dòng, số viết bằng ký hiệu), `out/nguyen-to-hoa-hoc-facebook.txt` (title, mô tả, ghi công nhạc, ghi chú AI, bình luận ghim)
- [ ] Người dùng đăng Facebook: bật nhãn AI, ghim bình luận đáp án (8 p, 10 n, 8 e)

## Phân nhịp hình

Sinh bằng `node scripts/beats-table.mjs videos/10-gio-di-ngu/0002-nguyen-to-hoa-hoc`. Loại xem chú thích đầu `beats.ts`.

Mật độ nhịp: 49 nhịp / 3:48 = 12,9 nhịp/phút, tập 1 là 8,1 (nhiều hơn 59%, chỉ tiêu ≥ 10,6). Lệnh chuyển động đo ở bước 6.

| Cụm | Câu | Dài | Loại | Hình |
|---|---|---|---|---|
| B01 | 1 | 2s | o-nguyen-to | Chữ HOÁ HỌC LỚP 10 · Nguyên tố hoá học hiện ngay khung đầu; ô Cl quay 3D bên phải |
| B01 | 2 | 3s | canh | Câu đố tập 1 (17 p, 18 n) trượt vào, số 35 bay lên góc ô Cl |
| B01 | 3 | 4s | o-nguyen-to | Số 35 lăn thành 35,5, phần ,5 nảy sáng |
| B01 | 4 | 7s | canh | Proton đỏ bị cắt đôi, nửa hạt rung rồi bị gạch chéo; chữ: không nguyên tử Cl nào nặng 35,5 |
| B01 | 5 | 2s | o-nguyen-to | Dấu hỏi lớn đập vào giữa, camera đẩy nhanh về ô Cl |
| B02 | 1–2 | 7s | canh | Nhãn Phần 1 · Nguyên tố hoá học; thẻ định nghĩa: tập hợp nguyên tử cùng Z, chữ Z nảy sáng |
| B02 | 3 | 5s | nguyen-tu | Ba nguyên tử Cl 3D cạnh nhau, cùng 17 p, neutron thêm bớt liên tục; cùng một nhãn Cl |
| B02 | 4 | 2s | nguyen-tu | Nguyên tử giữa phóng to, một proton bay vào, nhãn lật Cl → Ar (18 p) |
| B02 | 5 | 2s | nguyen-tu | Hai proton bay ra, nhãn lật Ar → S (16 p) |
| B02 | 6 | 3s | canh | Ba ô S · Cl · Ar trượt thành hàng, số p 16 · 17 · 18 đếm lên; chữ: số p quyết định nguyên tố |
| B02 | 7 | 2s | bang | Lưới 118 ô đổ xuống thành sóng trái sang phải, bộ đếm chạy tới 118 |
| B02 | 8 | 8s | bang | Ô H, O, Cl bật lên khỏi lưới, chữ cái gõ vào, chữ đầu viết hoa sáng |
| B03 | 1–2 | 5s | ki-hieu | Nhãn Phần 2 · Kí hiệu nguyên tử; chữ X lớn rơi vào giữa |
| B03 | 3 | 3s | ki-hieu | A bay vào góc trên trái, Z vào góc dưới trái, nhãn chú thích trượt ra |
| B03 | 4–5 | 3s | ki-hieu | Ba thẻ bước ① ② ③ trượt ra bên phải; thẻ ① sáng, mũi tên vẽ từ chữ X |
| B03 | 6 | 4s | ki-hieu | Thẻ ② sáng: mũi tên từ Z, p = e = Z |
| B03 | 7 | 3s | ki-hieu | Thẻ ③ sáng: mũi tên từ A và Z, n = A − Z |
| B03 | 8 | 3s | ki-hieu | Kí hiệu biến thành ¹⁶₈O, mô hình oxygen 3D rỗng hiện bên phải |
| B03 | 9 | 5s | nguyen-tu | Số 8 tách khỏi kí hiệu, nhân đôi, bay vào bộ đếm p và e; 16 − 8 bay vào bộ đếm n; hạt mọc trong mô hình theo bộ đếm |
| B03 | 10 | 2s | nguyen-tu | Ba bộ đếm và mô hình gom quanh kí hiệu, xoay một vòng |
| B04 | 1–2 | 3s | nguyen-tu | Nhãn Phần 3 · Đồng vị; ba nguyên tử hydrogen 3D xếp hàng, quay đồng bộ |
| B04 | 3 | 2s | nguyen-tu | Proton và electron của cả ba sáng cùng lúc: 1 p, 1 e |
| B04 | 4 | 2s | nguyen-tu | Nguyên tử 1 sáng, kí hiệu ¹H gõ ra: 0 n, A = 1 |
| B04 | 5 | 3s | nguyen-tu | Một neutron bay vào nguyên tử 2, ²H deuterium gõ ra |
| B04 | 6 | 3s | nguyen-tu | Hai neutron bay vào nguyên tử 3, ³H tritium gõ ra |
| B04 | 7 | 5s | canh | Ba dòng so sánh p 1 1 1 · n 0 1 2 · A 1 2 3: dòng p sáng xanh (giống), n và A sáng cam (khác) |
| B04 | 8 | 3s | bang | Ba nguyên tử thu nhỏ thành thẻ, bay vào chồng lên nhau trong ô H của lưới: đồng vị = cùng một ô |
| B04 | 9 | 5s | nguyen-tu | Ba nguyên tử hydrogen cùng ghép với oxygen theo một kiểu: tính chất hoá học gần như giống nhau |
| B04 | 10–11 | 9s | nguyen-tu | Hàng ¹²C, ¹³C, ¹⁴C trượt vào; ¹⁴C nhấp nháy phát tia nhẹ, cạnh mảnh gỗ cổ nhãn đo tuổi |
| B05 | 1–2 | 4s | canh | Câu hỏi hiện rồi trả lời: khung Tên nguyên tố + số khối, viền khung chạy |
| B05 | 3 | 6s | ki-hieu | ³⁵₁₇Cl, chữ phụ clo ba mươi lăm gõ ra; kí hiệu biến hình thành Cl-35 rồi ³⁵Cl |
| B05 | 4 | 3s | ki-hieu | Số 17 rơi xuống mờ dần, mũi tên chỉ chữ Cl kèm Z = 17 |
| B05 | 5–6 | 11s | bang | Chữ carbon 14 bay vào, tách đôi: carbon vào ô C (Z = 6 sáng), 14 lên số khối; ba bộ đếm lăn tới 6 p · 6 e · 8 n |
| B05 | 7–8 | 4s | nguyen-tu | Hai hạt nhân ¹²C và ¹⁴C cạnh nhau, hai neutron thừa của ¹⁴C sáng cam và nảy |
| B05 | 9 | 6s | canh | Thẻ Bẫy hay gặp: ¹⁴₆C và ¹⁴₇N, hai số 14 nối dấu =, số 6 và 7 tô đỏ, chữ đồng vị bị gạch đỏ |
| B05 | 10 | 1s | canh | Dấu đóng: Đồng vị phải cùng nguyên tố, đập vào giữa |
| B06 | 1 | 6s | can | Nhãn Phần 4 · Nguyên tử khối; cân đĩa: nguyên tử bên trái, quả cân 1 amu rơi vào đĩa phải, bộ đếm chạy tới khi thăng bằng |
| B06 | 2 | 7s | nguyen-tu | Hạt nhân tách: proton, neutron dán nhãn ≈ 1, electron ≈ 0 bay nhẹ đi; tổng chạy thành số khối |
| B06 | 3 | 5s | can | Hai cân: Cl-35 và Cl-37, số 35 và 37 lăn lên |
| B06 | 4 | 8s | canh | Lưới 100 nguyên tử đổ vào theo hàng: 75 xanh (Cl-35), 25 cam (Cl-37), hai bộ đếm phần trăm chạy |
| B06 | 5 | 7s | canh | Phép tính hiện từng phần theo lời, tích gom vào tổng; lưới hút về một điểm, kim đo dừng ở 35,5 giữa 35 và 37 |
| B06 | 6 | 3s | o-nguyen-to | Ô Cl của hook bay trở lại, số 35,5 khớp vào ô, dấu hỏi tan |
| B06 | 7 | 4s | canh | Đám đông nguyên tử nhãn 35 và 37 trôi, không hạt nào ghi 35,5; nhãn trung bình nổi phía trên |
| B07 | 1–2 | 3s | canh | Thẻ tóm tắt 1 lật ra: Nguyên tố = cùng số p (hình thu nhỏ đang chạy) |
| B07 | 3 | 3s | canh | Thẻ 2 lật: kí hiệu ᴬ_Z X |
| B07 | 4 | 5s | canh | Thẻ 3 lật: đồng vị = cùng p, khác n; đọc tên + số khối |
| B07 | 5 | 3s | canh | Thẻ 4 lật: nguyên tử khối trung bình |
| B07 | 6 | 6s | nguyen-tu | Câu đố: oxygen-18 → ? p · ? n · ? e, dấu hỏi đập theo nhịp, mô hình oxygen quay phía sau, hạt nhân bị che |
| B07 | 7 | 4s | canh | Viết đáp án vào bình luận · Theo dõi để học tiếp Hoá 10; đồng hồ đếm ngược 5 giây |

## Ghi chú duyệt

- 03/12/2026: Viết kịch bản bản đầu. Đã chọn: giọng và nhạc như tập 1, Facebook ngang 16:9, câu đố cuối về đọc đồng vị (oxygen-18) để bám mục tiêu "đọc được đồng vị".
- 03/12/2026: Người dùng duyệt kịch bản, chuyển bước 2. Ghi 3 title và mô tả nháp vào `SPEC.md`, chờ chọn title.
- 03/12/2026: Chốt title 1. Bước 3: thêm vào hook câu nói đúng title. Sinh `tts.txt`: tên nguyên tố đọc kiểu quen (hi đờ rô, ô xi, các bon, ni tơ, a gon, cờ lo, đơ tê ri, tri ti), chữ cái đọc hát, ô, xê lờ, ích, dét, a.
- 03/12/2026: Người dùng tải giọng (file lưu nhầm vào thư mục tập 1, đã chuyển sang `assets/vo/vo.mp3`). Giọng 3:43, dài hơn ước tính 30 giây; chỉ tiêu chuyển động tính lại theo 3:48: ít nhất 41 nhịp, 112 lệnh chuyển động. Chờ người dùng nghe duyệt.
- 03/12/2026: Người dùng duyệt audio. Bước 5: 49 nhịp. Khung dựng theo nhịp của tập 1 chuyển sang `shared/beatVideo.tsx` để hai tập dùng chung; tập 1 vẫn 6206 khung, khung mẫu render đúng.
- 03/12/2026: Người dùng duyệt nhịp, làm bước 6. B02-5 đổi thành "quay về Cl, một proton bay ra → S" cho khớp lời "bớt một proton" (kịch bản cũ ghi Ar → S, hai proton). Chưa có tiếng động.
- 03/12/2026: Người dùng duyệt hình, làm bước 7. Mô tả bài đăng đổi "khoảng 3 phút" thành "chưa đầy 4 phút" cho khớp 3:48.
