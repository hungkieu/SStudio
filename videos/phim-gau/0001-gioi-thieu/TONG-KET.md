# Tổng kết sản xuất: Giới thiệu Vô Lượng Tông

Làm ngày 29/12/2026, 03:11–08:39, bảy phiên, có lúc chạy song song. Người dùng chốt bản dựng B01 dài 47 giây, 33 cảnh. Chưa có nhạc nền, title, thumbnail, bản xuất.

## Token

Đếm từ log phiên, gồm cả việc dùng chung cho các tập sau. Không gồm token ChatGPT vẽ ảnh và phần tự nén ngữ cảnh nếu log không ghi.

| Phiên | Lượt gọi máy | Viết ra | Ghi đệm | Đọc lại từ đệm |
|---|---|---|---|---|
| Kế hoạch, nhân vật áo công sở, học phim mẫu, khuôn cảnh | 128 | 244 nghìn | 607 nghìn | 30,6 triệu |
| Tách mặt từ FLA, hai phiên | 51 | 96 nghìn | 306 nghìn | 7,8 triệu |
| Giọng đọc | 112 | 131 nghìn | 442 nghìn | 25,2 triệu |
| Prompt kịch bản, khởi đầu Hà Nhân | 31 | 68 nghìn | 203 nghìn | 5,5 triệu |
| Thiết kế Hà Nhân | 88 | 135 nghìn | 458 nghìn | 21,4 triệu |
| Dựng video này | 135 | 331 nghìn | 1.252 nghìn | 32,7 triệu |
| **Tổng** | **545** | **1,0 triệu** | **3,3 triệu** | **123 triệu** |

Riêng phiên dựng:

| Chặng | Lượt gọi máy | Viết ra | Đọc lại |
|---|---|---|---|
| Phụ đề, giọng | 7 | 7 nghìn | 0,7 triệu |
| Nháp 18 cảnh | 22 | 60 nghìn | 5,1 triệu |
| Học góc quay, lên 33 cảnh, viết 3 cách dựng | 16 | 46 nghìn | 4,4 triệu |
| Danh sách hình, khung xương vai phụ | 19 | 59 nghìn | 4,8 triệu |
| Vẽ lại khung tóc, đổi cách vẽ, tách mảnh | 24 | 70 nghìn | 5,2 triệu |
| Lắp nền, đồ vật, 6 vai phụ | 29 | 58 nghìn | 6,9 triệu |
| So với mẫu, sửa miệng và mặt | 18 | 31 nghìn | 5,4 triệu |

**Vì sao tốn:**

- Gần 97% là đọc lại ngữ cảnh. Mỗi lượt gọi máy đọc lại trung bình khoảng 230 nghìn token.
- Phiên nào cũng mở đầu ở khoảng 80 nghìn token trước khi làm gì, tức chừng 35% tổng lượng đọc lại.
- Phiên dựng dài nên tự nén 4 lần (tính cả lúc tổng kết), nén xong vẫn còn khoảng 130 nghìn.
- Viết ra 1 triệu, gấp 5–8 lần ước lượng 120–200 nghìn ở `docs/PHIM-GAU.md` mục 8.

## Quyết định đã chốt

| Việc | Chốt | Vì sao |
|---|---|---|
| Ai vẽ | ChatGPT vẽ hình thật; agent làm khung, prompt, cắt, lắp, kiểm | Hình agent vẽ bằng code bị phẳng |
| Nhân vật | Đầu rời thân, tay rời khi cần cử động; động tác mức vừa | Ít động tác, đúng kiểu phim mẫu |
| Hà Nhân | Theo ảnh mẫu, mũ rơm có dải vải và ba sợi tóc, béo mức 3, cao 2,4 đầu | Người dùng chọn |
| Vai phụ | Không tai gấu, có kiểu tóc riêng; đầu, tóc trước, tóc sau, thân là mảnh rời | Tóc dính áo thì không điều khiển được |
| Mức chi tiết | Ngang Hà Nhân, rực ở màu chứ không ở hoa văn | Ảnh đại sư huynh đầu tiên quá chi tiết, bị loại |
| Màu | Nền, đồ vật lần này hơi phẳng vẫn dùng; từ sau sặc sỡ như mẫu | Người dùng chọn |
| Giọng | HoatNgon tông gốc, một giọng cho cả lời kể và nội tâm. **Quyền đăng chưa rõ** | Giọng nhái từ phim mẫu nghe vẫn khác |
| Dựng cảnh | Mỗi cảnh 3 cách bằng chữ; video này lấy cách A cho cả 33 cảnh | Người dùng chọn |
| Nhịp cắt | Giữ 33 cảnh | Người dùng chốt bản hiện tại |
| Lời kể | Giọng kể chuyện thì Hà Nhân không mấp máy, chỉ câu tự nói mới mấp máy. Áp dụng từ video sau, video này không sửa | Đúng như phim mẫu |

## Chỗ phải làm lại

| Chuyện gì | Tốn | Lần sau |
|---|---|---|
| Thử nhái giọng nữ trong phim mẫu, rồi bỏ | 86 lượt gọi, 94 nghìn viết ra, 19,8 triệu đọc lại | Nghe các giọng có sẵn và chốt trước, rồi mới nghĩ tới nhái giọng |
| Hà Nhân: bỏ bước khung xương, viết lại theo ảnh mẫu, mũ sai | Cả chặng 48 lượt gọi, 68 nghìn viết ra (gồm cả phần làm đúng) | Xin ảnh mẫu trước. Món khó tả thì vẽ vào khung, không chỉ tả bằng chữ |
| Khung tóc vai phụ phẳng, rồi ảnh vẽ liền bị loại | Cả chặng 24 lượt gọi, 70 nghìn viết ra | Quyết mảnh nào rời trước khi viết prompt; thử một vai rồi mới làm các vai còn lại |
| Nháp 18 cảnh xong mới học góc quay, dựng lại thành 33 | Chưa tách riêng được | Đã có mục góc quay trong `docs/PHIM-GAU-HINH.md`, đọc trước khi nháp |
| Miệng đứng yên, hai bộ mặt đánh số mở/khép ngược | Trong 18 lượt gọi của chặng cuối | Chỉ soi khung rời nên không thấy. Xuất cả phim cỡ nhỏ (30 giây) rồi xem dải khung liền nhau |

Ảnh ChatGPT: nhật ký có 41 dòng, 38 đạt ngay ở lượt giữ lại, 1 đạt sau khi sửa bằng code, 2 bị loại. Nhật ký thiếu ảnh đại sư huynh vẽ liền bị loại, và nhiều dòng không ghi số lượt, nên chưa tính được trung bình số lượt mỗi ảnh.

## Quy trình đã chốt mà không làm

- **Log:** quyết định chỉ ghi rải rác trong `TASKS.md`; token không ghi lần nào, tới lúc tổng kết mới đếm lại từ log phiên.
- **Nghiệm thu:** `shared/phim/nghiem-thu.md` chỉ có giai đoạn 2 của nhân vật áo công sở. Hà Nhân, vai phụ và video này không có biên bản, không có vòng tự sửa theo tiêu chí, không có báo cáo kèm bằng chứng. Coi là **chưa nghiệm thu**.
- **Hậu quả thấy được:** tiêu chí 5.3 (đúng người nói thì miệng chạy) không được chấm, nên người dùng là người phát hiện miệng đứng yên.

## Làm gì để tập sau rẻ hơn

1. Mỗi chặng một phiên: nháp, hình, lắp. `TASKS.md` đủ để phiên sau làm tiếp. Phiên dưới 150 nghìn token thì mỗi lượt gọi đọc lại ít hơn hẳn mức 250 nghìn của phiên dựng này.
2. Tắt các kết nối không dùng khi làm video để hạ mức mở đầu 80 nghìn. Chưa đo từng kết nối chiếm bao nhiêu.
3. Gộp lệnh, giảm số lượt gọi. Đọc đúng đoạn cần, không in cả `Video.tsx`.
4. Kho mặt, cách lắp, khuôn cảnh, giọng đã có, tập sau không phải làm lại.
