# Việc cần làm

- [x] 1. Kịch bản B01 (người dùng gửi 29/12/2026)
- [x] 2. Title người dùng đặt: "Quá trình làm phim hoạt hình gấu". Thumbnail chưa làm
- [x] 3. Lời: giữ nguyên lời người dùng gửi, kể cả tên "Hạ Nhân" (kênh viết "Hà Nhân"). Câu 01, 04 có sẵn bản đọc "Hà Nhân" ở `out/giong/ha-B01-*.wav` nếu muốn đổi
- [x] 4. Audio: giọng HoatNgon, 9 câu, 56 giây. **Chờ người dùng nghe**
- [x] 5. Nhịp hình: 29 cảnh theo `dung-canh.md`, composition `qua-trinh-lam-phim-youtube`. **Chờ người dùng duyệt**
- [x] 6. Hình thật: 4 nền, phi chu, 6 món đồ mới. **Chờ người dùng duyệt**
- [ ] 6b. Nhạc nền
- [ ] 7. Xuất và kiểm

## Log

- 29/12/2026: đã chọn làm một mạch tới bản đủ hình rồi mới đưa duyệt, vì đây là phim thử và kịch bản do người dùng viết.
- Giọng: câu 02 ("ngươi" nghe thành "người") và 05 ("canh giờ" nghe thành "cảnh giờ") đọc lại 20 bản, bản mới máy nghe đúng cả câu.
- Cách dựng bốc bằng `chon-canh.py`. Bốc lại 8.3 vì cách cũ cần tay che miệng mà bà chủ quán không có. 1.2 giữ cách C, ánh vàng phát ra từ một bàn tay vàng thật cho khớp lời.
- Hộ đạo nhân: đã chọn `toc-bac` (người dùng vẽ, nét chuẩn). Công tử "ngồi" bằng cách đứng khuất sau lan can, trước ghế quý; chưa có dáng ngồi (gói 4 chờ người dùng vẽ).
- Hình: người dùng dặn cách nhờ ChatGPT vẽ (mẫu hình kèm 4 dòng). Phi chu và tờ đồ vật vẽ lại theo cách đó, viền mảnh và dịu màu hơn hẳn. Bốn nền vẽ trước lúc dặn, chưa vẽ lại vì đã trầm và viền mảnh.
- Vòng sửa 1 (soi 96 khung toàn phim): sửa 12 chỗ, gồm chữ tràn mép, tên tông môn rộng hơn biển, đá nằm trên vách, băng lơ lửng, bóng nghĩ đè mặt, người che kiếm đá, phi chu không người. Vòng 2 (20 khung): đạt.
- Token: máy không cho đọc trong phiên, chưa ghi. Ảnh ChatGPT: 8 lượt.

## Nhận xét của người dùng (29/12/2026) và tự đánh giá

Người dùng: "rất tốt rồi đó". Không sửa video này nữa, chỉ rút bài học cho phim sau. Quy tắc chung đã đưa vào `CHANNEL.md`.

| # | Người dùng nói | Cảnh | Tự soi thấy cùng lỗi ở |
|---|---|---|---|
| 1 | Show, don't tell: bỏ "Năm thứ 19" | 1.1 | 5.2 "TIÊU 1 HOÀN 10", 5.3 "+100 LINH THẠCH", 6.2 "VUI", "LINH THẠCH", và số "+n" ở 5.1 |
| 2 | Chữ bảng hệ thống dùng font như v006 | 1.3 | Mọi bảng hệ thống (`BangHT`). Hiểu v006 là Cherry Bomb One của `10-gio-di-ngu/0006-hai-con-meo`, chưa hỏi lại |
| 3 | Gửi ảnh, không kèm lời | 3.1, số 1 2 3 trên linh thạch | Tạm hiểu là lỗi 1 |
| 4 | "Cũng như lỗi 1" | 3.3, nhãn "NHẤT BẢO" | |
| 5 | Mặt ngược phía | 8.5 `m-nham-mat` | 9.1 dùng lại mặt này; 2.2 `m-gian-ngoac` cũng ngược rõ; `m-ngo-ngac`, `m-mo-gian` lệch nhẹ |
| 6 | Tên riêng, địa danh viết chữ Trung | 9.3 biển cổng | 12 canh giờ ở 5.1 cũng nên là chữ Trung (suy ra, chưa hỏi) |
| 7 | "Một lỗi bỏ sót, vi phạm show, don't tell" | 6.2, chữ "VUI", "LINH THẠCH" quay quanh đầu | Cùng cảnh: chữ đè cằm và mũ, có lúc sát mép phải; linh thạch rơi che mắt đúng lúc mặt đổi biểu cảm |

Gốc của điểm 7: lỗi có từ lúc viết cách dựng. Cách C trong `dung-canh.md` đã là "hai mũi tên có chữ", bốc trúng là sai. Cách A (cận mặt ngộ ra) và B (đá dâng tới cổ) đều kể được bằng hình.

Vì sao lọt: soi khung chỉ tìm chữ tràn, vật che, vật lơ lửng, không hỏi "bỏ chữ này đi có còn hiểu không", và không so hướng mũi với hướng đầu.

## So với videoexample_5 (29/12/2026)

Mẫu kể cùng chuyện trong 32 giây đầu; bài học chung ở `docs/PHIM-GAU-HINH.md`, mục "Đoạn mở màn 32 giây". Chỉ ghi lại, chưa sửa phim.

| Cảnh | Mẫu làm | Rút ra cho bản sau |
|---|---|---|
| 1.1 | Cảnh rộng biển mây, tên giới viết dọc | Vạch 19 năm của mình cụ thể hơn, giữ. Thêm cảnh rộng trước đó nếu cần cho thấy thế giới |
| 1.3 | Bảng nghiêng, rồi bảng kín khung | Bảng Roboto của mình vuông và phẳng |
| 2.2 | Phòng hóa trời sao, ôm đầu | Mặt cận của mình mạnh nhưng nền không đổi |
| 5.3 | Ghế bập bênh, nho, cột sáng | Thay bảng "TÂM TRẠNG VUI". Đáng học nhất |
| 5.2 | Ba tấm thẻ | Giữ cảnh mua kẹo hồ lô, bỏ chữ "TIÊU 1 HOÀN 10" |
| 7.x | Nền sáng, hai hộ đạo nhân đối xứng, kính đen | Nền 7.x của mình còn tối như lúc nghèo |
| 8.x | Lướt ba cảnh, mỗi tin đồn một cảnh | Bóng nghĩ của mình rõ ý hơn, nhưng dài gấp đôi |
| Cuối | Phi chu bay xa, màn đen, tên phim | 0002 chưa có tên phim sau câu 9 |

Dáng Hà Nhân còn thiếu để làm được như mẫu: nằm hoặc ngồi ghế, ôm đầu, chỉ tay, gãi đầu, ngồi thiền (người dùng tự vẽ).

## Tách cảnh dùng chung (29/12/2026)

Các cảnh 1.4, 2.2, 5.2, 7.1–7.5, 8.1, 8.2, 8.4, 8.5 chuyển sang `shared/phim/CanhSan.tsx`, `Video.tsx` chỉ còn gọi tên và mốc giây. Hình không đổi: so 191 khung (9 khung lấy một) trước và sau, mức lệch bằng đúng mức hai lần chụp cùng một bản cũ.
