# Hình cần vẽ: Vô Lượng Tông (ChatGPT)

Dùng cho `videos/phim-gau/0001-gioi-thieu`, bản dựng theo cách A. Tổng **23 ảnh**: 5 nền, 6 ảnh đồ vật, 12 ảnh nhân vật.

Hà Nhân không phải vẽ thêm: cả 9 dáng trong 33 cảnh đều có sẵn. Cảnh cận tay, chân phóng từ ảnh thân, đã xem ở cỡ thật, đủ nét.

## 1. Nền và đồ vật: đã vẽ 29/12/2026

Người dùng cho dùng dù hơi phẳng. Vẽ lại hay vẽ thêm thì **không dùng nguyên prompt dưới đây**: thay phần phong cách, màu bằng đoạn "Màu của hình mới" ở `README.md`.

Prompt trọn gói: `khung/vo-luong-tong/PROMPT-DO-NEN.txt`. Nhắn ChatGPT trong repo đúng một câu:

`Đọc và làm theo shared/phim/khung/vo-luong-tong/PROMPT-DO-NEN.txt`

Nó vẽ N1 trước rồi **DỪNG chờ người dùng ưng**, sau đó làm nốt 10 ảnh, tự lưu vào `thu/vo-luong-tong/` và tự chạy `kiem-do-nen.py`.

| Ảnh | Nền | Số cảnh |
|---|---|---|
| N1 | Cổng Vô Lượng Tông, biển để trống | 12 |
| N2 | Đỉnh núi, trời rộng | 7 |
| N3 | Rừng | 5 |
| N4 | Phố chợ | 1 |
| N5 | Trang truyện cũ, đại sảnh đá, màu giấy ố | 5 |

Ba cảnh còn lại là cận mặt trên nền màu trơn.

| Ảnh | Đồ vật | Dùng ở |
|---|---|---|
| D1 | Mai rùa | Năm cảnh, là đồ gây cười chính |
| D1 | Đoạn kiếm rời | Kiếm khổng lồ ở cảnh cuối |
| D1 | Cuốn truyện bìa trống | Ba bộ tiểu thuyết, đổi màu bìa bằng code |
| D2 | Bản đồ sao, la bàn không kim | "Thiên văn", "địa lý". Kim vẽ bằng code để quay được |
| D3 | Lò đan, đe búa, lá bùa, hồ lô thuốc | Bốn nghề của Hà Nhân |
| D4 | Bàn phủ khăn đỏ, cờ trống | Sạp xem bói |
| D5 | Yêu thú, vương miện rời | Năm cảnh. Bóng Thái tử lấy từ chính hình này |
| D6 | Cành lá, khóm lau, cành đào | Che mép khung ở các cảnh toàn |

**Giữ bằng code, không xin ảnh:** mọi chữ, bảng tên, hào quang, trái tim vỡ, vệt chém, vết nứt, bụi, cánh hoa, lá khô, vệt tốc độ, bong bóng nghĩ, khung viền trang truyện.

## 2. Sáu nhân vật phụ: prompt mảnh rời đã xong

Người dùng chốt 29/12/2026: **nhân vật phụ không có tai gấu, mỗi vai một kiểu tóc riêng.** Tai gấu chỉ còn ở Hà Nhân.

Chung cho cả sáu:

- Đầu người như nhân vật phụ trong phim mẫu, má đầy, có cằm, cùng cỡ với Hà Nhân, da trắng, mặt để trống. Một tai người nhỏ bên phải.
- Tóc mái dừng ở trên lông mày, vì mặt lắp vào giữa đầu.
- **Đầu, tai, tóc trước, tóc sau, thân là mảnh riêng** (người dùng chốt 29/12/2026: tóc chạm áo thì không điều khiển được). Tóc hai bên mặt dừng ở cằm. Đầu trọc và tai dùng chung một ảnh cho cả sáu.
- Nét, cỡ thân, lượng chi tiết ngang Hà Nhân. **Rực ở màu, không ở hoa văn** (người dùng thấy bản C1 chi tiết quá so với Hà Nhân): mảng màu lớn, một tông bóng, 4–6 nét nếp, viền trơn, không thêu, không ngọc bội. Tóc 8–10 lọn to, một tông tối, 2–3 vệt sáng. Mỗi vai một phụ kiện.

| Vai | Tóc | Quần áo | Nhận ra từ xa nhờ | Mặt |
|---|---|---|---|---|
| **Đại sư huynh Long Ngạo Thiên** (12 cảnh) | Đen, đuôi ngựa buộc cao dài tới lưng, hai lọn dài hai bên thái dương, kim quan vàng nhỏ | Áo dài trắng, viền trơn và lót xanh lam đậm, đai đen, bao cổ tay đen | Đuôi ngựa và kiếm gãy | `nam-phu` |
| **Nhị sư tỷ** (6 cảnh) | Tím than, dài tới eo, nửa búi, mái rẽ giữa, một trâm ngọc hồng | Váy dài hồng đậm, khoác lụa tím, tay áo rộng | Mảng tóc dài tối màu | `nu-mat-do` |
| **Tiểu sư muội** (7 cảnh) | Nâu hạt dẻ, mái bằng, hai đuôi tóc ngắn rủ hai bên, dây buộc đỏ | Áo ngắn xanh lá tươi viền cam, váy trắng ngang bắp chân, túi vải đeo chéo | Hai đuôi tóc hai bên | `nu-mat-do` |
| **Cường giả Nguyên Anh** (3 cảnh) | Bạc trắng, trán cao, búi tròn trên đỉnh, râu dài nhọn tới ngực | Đạo bào vàng nghệ viền nâu đỏ, tay áo rất rộng | Râu dài và búi tóc bạc | `nam-phu` |
| **Đại phản diện** (2 cảnh) | Đen ánh tím, xõa rối, vuốt ngược, một lọn bạc, hai sừng cong | Áo choàng tím đậm cổ dựng, lót đỏ tươi | Hai sừng và cổ áo dựng | `nam-phu` |
| **Thiên kiêu** (4 cảnh) | Nâu đen ngang vai, buộc nửa đầu, băng trán cùng màu áo | Áo công tử xanh lam tươi một màu, đai trắng | Băng trán; bốn người đổi màu bằng code | `nam-phu` |

### Ảnh của từng vai

Không còn ảnh chuẩn vẽ liền: agent lắp các mảnh lại cho người dùng xem.

| Ảnh | Mảnh, trái sang phải |
|---|---|
| `dau-chung` | Đầu trọc nhìn trước, đầu trọc nhìn sau, tai |
| `dai-su-huynh-1`, `-2` | Tóc trước, đuôi ngựa, thân cầm kiếm · Thân khoanh tay, thân chém |
| `nhi-su-ty-1` | Tóc trước, tóc sau, thân chắp tay trước |
| `tieu-su-muoi-1`, `-2` | Tóc trước, một đuôi tóc, thân buông tay, thân ôm yêu thú · Thân cúi nhặt, thân chìa tay |
| `nguyen-anh-1`, `-2` | Tóc trước, râu, tóc sau · Thân khoanh tay, thân quay lưng |
| `phan-dien-1`, `-2` | Tóc trước, một sừng, tóc sau · Thân giấu tay trong áo, thân quay lưng |
| `thien-kieu-1`, `-2` | Tóc trước, tóc sau · Thân giơ tay nhìn trước, nhìn sau |

- Thứ tự lớp, dưới lên trên: tóc sau, đuôi tóc, thân, đầu, sừng, tóc trước, râu, tai. Nhìn từ sau: thân, tai, đầu, sừng, tóc sau.
- Đuôi tóc và sừng chỉ vẽ một chiếc bên trái, code lật ra chiếc kia.
- Đại sư huynh vẽ nắm tay không. Đoạn kiếm lấy từ ảnh D1, lắp bằng code nằm sau bàn tay, nên xoay được và khỏi vẽ lại kiếm ở từng dáng.
- Thân ôm yêu thú vẽ kèm ảnh D5, đã có.
- Thiên kiêu bỏ dáng chìa tay: trong cảnh "phát điên", cả bốn cùng giơ tay. Khách qua đường ở sạp xem bói là bóng đen mờ, dùng thân `dung-do` của Hà Nhân.

### Các bước tiếp theo

1. Mô tả ở bảng trên: người dùng duyệt 29/12/2026.
2. Khung: `khung/ve-vo-luong-tong.py` vẽ ra khung các ảnh trên trong `khung/vo-luong-tong/`, xem gộp ở `bang-duyet.png`. Khung chỉ là nháp nhạt màu, người dùng chốt để ChatGPT vẽ phần đẹp.
3. Nhắn ChatGPT trong repo `Đọc và làm theo shared/phim/khung/vo-luong-tong/PROMPT-NHAN-VAT.txt`. Nó vẽ `dau-chung` và `dai-su-huynh-1`, tự kiểm bằng `kiem-do-nen.py`, rồi **DỪNG**. Agent lắp thử cho xem, người dùng ưng thì nó làm nốt 10 ảnh.
4. Agent lắp cả sáu vai, chụp bảng mẫu. **DỪNG: người dùng duyệt.**
