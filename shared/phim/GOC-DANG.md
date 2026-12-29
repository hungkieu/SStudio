# Góc mặt, dáng, đồ mặc theo hoàn cảnh

Học từ `videoexample_4` (quét 1029 khung, 10 giây một khung, soi nét 64 khung, 29/12/2026). Mốc giờ lệch tối đa khoảng 10 giây. Đọc khi viết `dung-canh.md` và khi xin hình mới. Xem hình của từng ý: `mau.py tim "<từ>"`. Chỉ học cách dùng, không chép thiết kế nhân vật.

**Rút ra lớn nhất:** mẫu vẽ rất ít dáng. Cảm giác phong phú đến từ góc đầu, vật che phía trước, xoay nằm, đồ khoác ngoài và cận tay chân. Vì vậy ưu tiên cột "Ghép được ngay" trước khi xin hình mới.

## Góc mặt

| Góc | Dùng khi | Ví dụ | Kho mình |
|---|---|---|---|
| Ba phần tư | Mặc định khi nói chuyện hai người | cả phim | Có |
| Chính diện | Uy nghi, đối diện người xem, ra mắt vai, mắt chữ A mồm chữ O | 1:26:30, 1:31:50 | Khung: `khung/goc/dau-chinh-dien.png` |
| Nghiêng hẳn | Dỗi, lạnh, ghé sát mặt, thì thầm | 2:05:00, 2:07:50 | Khung: `dau-nghieng.png` |
| Sau lưng thẳng | Bỏ đi, suy nghĩ, trước lúc quay lại | 2:06:40, 2:26:00 | Khung nhị sư tỷ: `dau-sau.png`. Hà Nhân, bốn vai: có |
| Qua vai | Thoại dài | 1:18:50 | Có (`qua-vai`) |
| Tiền cảnh nhòe | Người nghe là mảng nhòe ở mép, mắt dồn vào người nói | 10:50, 2:15:30 | Ghép được ngay: đầu sau lưng, `blur` |
| Nằm ngang mặt | Ngất, bị giẫm, ăn vạ | 1:36:50, 3:10 | Ghép được ngay: xoay cả người 90° |
| Bóng che mắt | Giận ngầm, đáng ngờ | 2:04:50 | Có (`bongMat`) |
| Cận miệng | Nói câu quan trọng, thở | 2:44:00 | Dùng góc `can-mieng` |

## Dáng

| Dáng | Dùng khi | Ví dụ | Kho mình |
|---|---|---|---|
| Ngồi xổm chụm đầu, nhìn từ sau | **Hành động thương hiệu** | 16:24 | Có hình: `gau/chum-dau/`, lắp bằng `lap-chum-dau.py`, dùng ở `ChumDau.tsx` |
| Bò bốn chân | Xin xỏ, chui trốn, bị bắt quả tang | 2:09:40 | Khung `bo.png` |
| Tì khuỷu lên tường, bàn, giường | Hóng chuyện, làm nũng | 1:12:00, 39:10 | Khung `ti-khuyu.png` |
| Ló đầu sau cây, bụi, mái | Rình | 10:30, 1:23:20, 2:19:40 | Ghép được ngay: đầu + vật che phía trước |
| Nằm ngửa, nằm đắp chăn | Ngất, ngủ, ốm | 13:10, 23:30 | Ghép được ngay: đầu + chăn, hoặc xoay người |
| Ngồi vắt chân trên ghế | Bề trên hỏi cung | 2:04:50 | Thiếu, xin khi tập cần |
| Giơ hai tay đầu hàng, mừng rỡ | Bị kề kiếm, khoe | 1:13:10, 1:33:00 | Có `giat-lui`, `nhun-vai` |
| Bế, cõng | Cứu người | 53:30, 58:10 | Thiếu, xin khi tập cần |
| Cưỡi thú | Đi đường, phô trương | 48:30 | Ghép được ngay: nửa trên + thú |

## Đồ mặc theo hoàn cảnh

Thân và đầu giữ nguyên, thêm hoặc đổi một lớp là đủ kể hoàn cảnh. Mỗi vai một màu chủ đạo, đổi đồ vẫn giữ màu hoặc món nhận dạng (mẫu giữ mũ và trâm).

| Hoàn cảnh | Lớp thêm | Ví dụ |
|---|---|---|
| Ra đường, giấu mặt | Mạng che nửa mặt, mắt vẫn lộ; lộ vải trong thì thấy cả miệng | 1:07:50 |
| Đột nhập ban đêm | Áo choàng đen có mũ trùm, viền sáng | 2:19:00 |
| Đi đánh nhau | Khăn quàng, giáp vai, băng cổ tay; Hà Nhân đeo kiếm chéo lưng | 1:33:00, 49:40 |
| Bị bắt | Dây trói quấn ngoài áo | 2:05:50 |
| Giấu thân phận | Mặt nạ trắng vẽ đỏ | 1:15:40 |
| Bị thương | Má in bàn tay, mắt quầng tím, băng dán chữ X | 1:44:50, 2:18:00 |
| Mùa lạnh, tiểu thư | Áo choàng đỏ viền lông trắng | 2:06:00 |
| Mất đồ, tắm, ngượng | Thân trắng trơn, mũ còn nguyên | 2:48:00 |

## Cận tay, chân và người đông

- Đưa đồ: một tay mỗi bên mép khung, đồ ở giữa (30:10). Xoa đầu, nắm tay, rút kiếm: chỉ tay áo và bàn tay (1:37:00, 49:10).
- Người lạ tới: chỉ thấy giày và gấu váy, chưa lộ mặt (16:29, 1:03:20).
- Người đông: hình nộm trắng xám tròn, không quần áo, cùng cầm một món (miếng dưa hấu 1:28:50). Vai có tên mới vẽ kỹ. Rẻ và buồn cười hơn vẽ dân làng.
- Phụ họa đi ba người: một người ở giữa to hơn, hai người giống nhau hai bên (1:05:10, 2:11:00).

## Đọc một dáng: đường viền trước, lớp sau

Làm đủ năm bước rồi mới vẽ khung. Người dùng chỉ ra 29/12/2026: dáng xổm bị vẽ lưng và mông thành một khối, mất dáng và mất luôn chỗ gây cười.

1. **Phóng to một nhân vật ở mẫu, kẻ lưới,** đi theo đường viền ngoài. Mỗi chỗ viền lõm, gãy góc hoặc có nét chạy vào trong là ranh giới giữa hai khối.
2. **Gọi tên từng khối,** xếp từ dưới lên. Nét của khối nào chạy liền thì khối đó nằm trên.
3. **Hỏi khối nào gây cười.** Khối đó vẽ to nhất, viền rõ nhất, và phải là lớp riêng để nhún riêng.
4. **Lấy màu từ hình đã duyệt,** đừng chọn màu gần giống; Gemini chép y màu và mọi dấu phác trong khung (đốm, nét thử), nên khung không để dấu thừa.
5. **Vẽ mỗi khối một lớp trên cùng một khung,** kéo dài phần bị che để lúc nhún không hở.

Dáng xổm nhìn từ sau, dưới lên: chân (hai giày xoè, đứng im), đầu, thân kèm tay (chỉ một dải vai và ống tay ló ra), **mông** (hai múi có khe, eo thót, gấu áo xoè; nằm trên cùng, chiếm nửa chiều cao người). Mông nhún chậm hơn thân một nấc và lắc ngang.

## Hành động thương hiệu: "chụm đầu"

`ChumDau.tsx`, xem ở Studio, mục `phim-chum-dau`, 8,2 giây.

1. **Chụm (3,5 giây):** cả bọn ngồi xổm quay lưng quanh đám khói, nhấp nhổm theo nấc 3 khung, mông lắc trễ hơn thân, mỗi người lệch nhịp. Hà Nhân nhún ba cái chuồn vào giữa. Không cho thấy bên trong có gì.
2. **Dưới vành mũ (2,2 giây):** máy là mắt Hà Nhân, vành mũ che nửa trên. Đôi giày bước ba bước rồi đứng lại.
3. **Ngẩng (2,5 giây):** ngẩng phắt lên, ba cọng cỏ trên mũ dựng đứng, mặt sốc 0,6 giây rồi cười gượng.

Nét riêng của kênh là ba cọng cỏ: cứ có nguy hiểm thì cỏ dựng trước, mặt mới đổi sau. Mỗi tập dùng một lần, đổi thứ mọi người chụm vào và đôi giày đi tới.

## Ra đòn không cần tay rời: cú tát ở mẫu 3, 2:58–3:01

Soi từng khung ngày 29/12/2026. Tay không vung: chỉ có **hai hình thân** (giơ tay, tay đã tát xong) đổi nhau trong 1 khung, hiệu ứng che chỗ đổi. Bốn cảnh, số là khung ở 30 khung/giây:

| Cảnh | Khung | Diễn |
|---|---|---|
| Toàn, Hà Nhân quay lưng ở tiền cảnh | 0–22 | Đứng im, rồi nhòe dọc và mờ dần trong khoảng 7 khung là biến mất. Giữ sân trống 8 khung |
| Trung, chen vào giữa hai người | 32 | Hiện ra: nhòe dọc, chớp tắt hai lần trong 5 khung, 6 khung sau thì nét. Đứng tư thế giơ tay, cả người trôi chậm về phía sau để lấy đà |
| Qua vai kẻ bị tát | 45 | Giữ giơ tay 8 khung; đổi sang thân tát kèm sao vàng ở điểm chạm, đứng hình 4 khung; sao vỡ thành mảnh, kẻ bị tát ngã xoay ra mép phải, xoay thêm một vòng qua khung. Hà Nhân đứng im 20 khung |
| Kẻ bị tát ngã | 13 | Hình nằm trượt xuống, khói bung hai bên rồi tan, dấu tay đỏ trên má. Sau đó cắt toàn cảnh, đám đông đổi mặt sốc |

- Đầu lúc ra đòn: mũ sụp che mắt, chỉ lộ mũi và miệng. Ghép được từ mũ nhìn sau và đầu trắng (`thu/ha-nhan-4/thu-mu-sup.py`), không cần vẽ thêm.
- Ngầu là nhờ đứng im sau cú đánh, không nhờ tay vung.
