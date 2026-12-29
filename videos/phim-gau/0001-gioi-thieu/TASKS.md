# Việc cần làm

- [x] 1. Kịch bản B01 (người dùng gửi 29/12/2026)
- [ ] 2. Title, thumbnail (chưa làm, người dùng yêu cầu dựng phần mở đầu trước)
- [x] 3. Lời: giữ nguyên lời người dùng gửi
- [x] 4. Audio: giọng HoatNgon, 9 câu, `assets/vo/B01.m4a`. **Chờ người dùng nghe**
- [x] 5. Dựng nhịp hình bằng bản nháp, composition `gioi-thieu-youtube`. Người dùng chốt 29/12/2026
- [x] 6. Thay hình thật cho vai phụ, bối cảnh, đạo cụ
- [ ] 6b. Nhạc nền
- [ ] 7. Xuất và kiểm

## Phân nhịp hình

Mốc lấy từ `assets/vo.json`, bảng `CANH` trong `Video.tsx` là nguồn chính.

| Câu | Cảnh, theo thứ tự |
|---|---|
| 01 | Rơi ngang cổng Vô Lượng Tông → chèn bàn chân chạm đất → ba cuốn truyện → bốn đệ tử → cận Hà Nhân liếc → về góc bốn người, ba người có hào quang |
| 02 | Long Ngạo Thiên, mắt trong bóng rồi lộ → chèn tay cầm đoạn kiếm → qua vai Nguyên Anh khổng lồ → cận mặt lao tới → chém đôi |
| 03 | Nhị sư tỷ và trái tim vỡ → nhìn từ sau đám đông → thiên kiêu nhảy cẫng → cận một người mắt trái tim |
| 04 | Tiểu sư muội trong rừng → chèn tay với tới con thú → ôm về → cận mặt con thú → bóng Thái tử |
| 05 | Hà Nhân ra mắt, bản đồ sao và la bàn → ngồi giữa bốn đồ nghề |
| 06 | Sạp xem bói, khách lướt qua tiền cảnh không ai dừng |
| 07 | Đứng sau ba nhân vật chính → qua vai phản diện → lộ mặt phản diện → rón rén sau lưng đại sư huynh |
| 08 | Qua vai Hà Nhân thấy đại sư huynh → cận mặt lao tới → trang truyện rách đôi |
| im | Cận mặt Hà Nhân sốc |
| 09 | Tối nền, nghĩ tới Nguyên Anh bị chém → đưa mai rùa ra đỡ, mai nứt |

## Hình phải vẽ thật

Danh sách, mô tả, prompt: `shared/phim/PROMPTS-VO-LUONG-TONG.md`.

- [x] 5 nền, 6 ảnh đồ vật: ChatGPT đã vẽ 29/12/2026, người dùng cho dùng dù hơi phẳng. Đã lắp vào đủ 33 cảnh
- [x] 6 nhân vật phụ: ChatGPT vẽ đủ 12 ảnh mảnh rời, đã lắp vào đủ 33 cảnh 29/12/2026. Người dùng chốt 29/12/2026

## Ghi chú duyệt

- Mặt dòng im: kịch bản ghi "choáng 2", kho chỉ có `say-do-mat` đúng nhãn này nhưng mặt đỏ như say rượu. Đã chọn `tron-mat-ha-mieng-lech` (ngạc nhiên 3).
- 29/12/2026: người dùng bảo học thêm dựng cảnh, góc quay từ phim mẫu. Từ 18 lên 33 cảnh theo mục "Góc quay và cách dựng cảnh" ở `docs/PHIM-GAU-HINH.md`.
- 29/12/2026: người dùng bảo mỗi cảnh nghĩ 3 cách dựng bằng chữ rồi bốc ngẫu nhiên. 33 cảnh có đủ 3 cách ở `dung-canh.md`, cách A là bản đang dựng.
- 29/12/2026: người dùng chốt giữ cách A cho cả 33 cảnh. Nhân vật phụ không có tai gấu, có kiểu tóc riêng.
- 29/12/2026: người dùng chê khung tóc "flat quá", bảo theo mẫu, và để GPT vẽ cho đẹp, agent chỉ nháp. Nền, đồ vật đã vẽ dùng được, từ sau vẽ sặc sỡ như mẫu.
- 29/12/2026: đại sư huynh vẽ liền (`C1.png`) bị loại: chi tiết quá so với Hà Nhân, tóc dính áo. Đổi sang đầu, tai, tóc trước, tóc sau, thân là mảnh riêng; rực ở màu, không ở hoa văn.
- 29/12/2026: người dùng bảo so khắt khe với `videoexample_1.mp4`, `videoexample_2.mp4` và báo lỗi nói mà miệng không đổi. Đã sửa: Hà Nhân mấp máy theo từng chữ ở các cảnh tự kể về mình (đã chọn, vì cùng một giọng đọc), vai khác cười, la hoặc giữ yên; mặt đổi theo ý câu.
- 29/12/2026: người dùng chốt bản hiện tại, giữ 33 cảnh. Giọng kể chuyện thì Hà Nhân không cần mấp máy, nhưng video này chưa cần sửa. Tổng kết, token: `TONG-KET.md`.
