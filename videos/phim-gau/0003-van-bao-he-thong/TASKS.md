# Việc cần làm

- [x] 1. Kịch bản B01 tới B08 (người dùng gửi 29/12/2026)
- [x] 2. Cách dựng: B01 theo phim 0002, B02 tới B08 theo `dung-canh.md`
- [x] 3. Giọng: 107 câu, 538,5 giây. **Chờ người dùng nghe**
- [x] 4. Dựng hình 8 cụm. Đã soi 2 khung mỗi cảnh. **Chờ người dùng xem**
- [ ] 5. Nhạc nền: tập này không làm, người dùng bảo ghép từ tập sau (29/12/2026)
- [x] 6. Thumbnail: `Thumb.tsx`, chữ "Cứ vui là có linh thạch" (người dùng sửa 29/12/2026), `out/van-bao-he-thong-thumb.jpg`. Bản 2 để YouTube thử nghiệm so sánh: "3 viên / Giàu to" kèm biển "Tác Giả cảnh", `out/van-bao-he-thong-thumb-2.jpg`
- [x] 7. Xuất và kiểm: `out/van-bao-he-thong-youtube.mp4`, 1440p, chưa có nhạc nền
- [x] 8. Mô tả YouTube, mốc chương lấy từ `out/van-bao-he-thong.srt`: `mo-ta.txt`

## Log 29/12/2026

- Đã chọn dựng tập mới đủ 8 cụm, giữ nguyên phim 0002 vì người dùng dặn không sửa video đó nữa.
- Lời đọc khác kịch bản: B03-08 bỏ "Khụ khụ." ở đầu, B02-04 "Haizz" đọc là "Hầy" (phụ đề vẫn "Haizz").
- Giọng: B08-12 bản đầu đọc thiếu câu "Chuyện này, ta hoàn toàn có lòng tin!", đã tạo lại hai nửa rồi nối. Chưa đạt −14 LUFS: B02-09 (−15,0), B03-02, B03-10, B08-12a (−14,5), B05-01 (−14,6). Cả block đo được −14,4 tới −14,5.
- Soi vòng 1: 146 cảnh B02 tới B08 cộng B01, sửa khoảng 30 chỗ (chữ sát viền bảng, vật che mặt, tay rời thân, phụ đề đè linh thạch, nền tối ở cảnh giàu). Vòng 2: sửa 3 điểm. Vòng 3: đạt. Chỉ soi khung tĩnh, chưa xem chuyển động và chưa nghe tiếng.
- Phim 0002 so khung giữa gói cũ và mới: 115 khung, 10 khung lệch, nhiều nhất 0,12% điểm ảnh.
- Dáng chạy, ngồi, chỉ tay, đọc sách, nằm, rón rén mượn từ bộ cũ rồi đổi áo, đầu: tạm dùng, chờ người dùng vẽ bản chuẩn.
- Đối chiếu hai lượt máy nghe (lúc tạo từng câu, lúc ghép cả block): 19 câu lệch cùng một chữ ở cả hai lượt, nghe bằng tai trước: B02-04 chi, B02-06 bổn, B03-04 kiếm/hỏa/xuất, B03-05 canh, B03-12 đan, B05-12 thưởng, B05-13 ồ, B06-03 ngươi, B06-05 hạch, B06-08 hạch, B06-10 ngươi, B06-11 hừ, B06-12 hạ, B07-05 mị, B07-07 trữ, B07-08 thưởng, B07-10 vốn, B07-15 ngộ, B08-08 hạ. Các câu chỉ lệch ở một lượt: khả năng cao là máy nghe nhầm.
- Bố cục tính trước bằng số (`kiem-bo-cuc.mjs`): 182 cảnh đạt. Chạy trên bản trước khi sửa tay thì bắt được 2.10b, 3.02, 3.12b, 3.13, 6.12b. Bản đang có còn lòi 4 chỗ mắt đã bỏ sót: 1.06b, 3.10 (linh thạch bay qua mặt), 3.13 (sao che mặt), 4.03c (đống linh thạch lòi mép). Đã sửa cả bốn.
- Mốc chữ dò lại theo lời có sẵn: so với bản cũ lệch trung vị 0,02 giây, 11 trên 2.250 chữ lệch quá 0,3 giây. Miệng nay ngậm ở chỗ ngắt hơi.
- Máy nghi đọc thiếu, nghe trước: B01-02, B02-09 (4 chữ), B01-01, B05-05, B06-01 (3 chữ). Phép này báo nhầm khoảng 5 trên 107 câu đủ, nên có thể cả năm đều ổn.
- Chụp lại 364 khung (2 khung mỗi cảnh), xem 24 khung đổi nhiều nhất: đạt. Phim 0002 không đổi: 9 trên 115 khung lệch, nhiều nhất 0,1% điểm ảnh.
- Watermark "@ngo.512": độ đậm 15%, cỡ chữ 54, viền nhạt một nửa (người dùng bảo bé và mờ hơn bản đầu 22%, cỡ 81), bay chậm quanh giữa màn hình, có ở cả tập và từng block. Đã soi 9 khung, nền sáng, nền tối đều đọc được; chưa xem chuyển động.
- Thêm B00 lời chào và B09 lời kết: 6 câu, máy nghe lại đều dưới ngưỡng sai 3 chữ; âm lượng −14,7 và −14,6 LUFS. 9 cảnh, soi 27 khung: đạt. 191 cảnh cả tập đạt phép kiểm bố cục.
- Sửa lỗi `.srt`: bản cũ không tính đoạn giữ cuối block và 2 giây tên phim, nên lệch hơn 3 giây từ sau B01 và lệch dần tới cuối. Phụ đề đốt trong hình không bị lỗi này. Nay `kiem-bo-cuc.mjs` ghi `.srt` theo giờ của video.
- Lời kết nói "Tập này", lời chào chỉ xưng Ngơ, nên B00 và B09 dùng lại được cho tập sau.
- Lời chào, lời kết tách sang `shared/phim/mo-ket/` (trước là B00, B09). So 12 khung trước và sau khi tách: 11 khung trùng từng điểm ảnh, 1 khung chênh tối đa 18/255.
- Xuất 1440p: `node tools/seek2mp4/render.mjs van-bao-he-thong-1440 videos/phim-gau/0003-van-bao-he-thong/out/van-bao-he-thong-youtube.mp4 14`, 2 phút 37 giây (hình 56 giây, tiếng 90 giây). 16.970 khung, 565,7 giây, 19 Mbps, 1,36 GB, −14,4 LUFS, đỉnh −1,9 dBTP. `kiem-xuat.mjs --size=2560x1440`: ĐẠT. So 60 khung rải đều với Remotion: khớp, lệch nhiều nhất 1,7% điểm ảnh ở viền nét. Chưa nghe, chưa xem chuyển động.

## Bài học từ log

- Hai bài học đầu dưới đây nay đã có `shared/phim/tao-giong.py` lo.

- `tao.py` ghi wav sau khi tạo hết mọi câu, nên một câu hụt âm lượng làm dừng cả lượt là mất hết các câu sau (mất khoảng 4,5 phút). Chạy theo lô, và câu hụt âm lượng thì ghi lại rồi đi tiếp.
- `tao.py` luôn nhận bản khá nhất dù còn sai nhiều. Đọc dòng `CAN NGHE LAI` ngay sau khi tạo: sai từ 3 chữ trở lên thì tạo lại trước khi ghép. B08-12 đã báo "sai 8 chu" từ 14:57 mà tới lúc ghép mới xử lý.
