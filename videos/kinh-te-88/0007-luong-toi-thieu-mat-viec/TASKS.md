# Việc cần làm

- [x] Thumbnail + title (làm trước kịch bản theo yêu cầu người dùng): thumbnail A, title 3, chốt 10/12
- [x] Nghiên cứu, mạch kể, kịch bản, phản biện (`research.md`, `story-map.md`, `script.md`, `ledger.json`, `review.md`)
- [x] Duyệt kịch bản (người dùng duyệt 10/12, bản gọt văn nói)
- [ ] Xử lý P1 trước khi thu giọng:
  - [x] Nghị định 2027 đã ban hành (Nghị định 399/2026/NĐ-CP, hiệu lực 1/1/2027, số trùng đề xuất); đã sửa B01, B02 (K02). Nếu đăng sau 1/1/2027: đổi "năm nay/năm sau" ở B01, B02
  - [ ] Đọc Bảng 3 và mục khảo sát trong bản gốc Card & Krueger 1994 (K05, K06, cụm B07, B08). 10/12: NBER vẫn bảo trì, chưa đọc được. Lời đã làm tròn (23 → 21, 20 → 21, +13%) nên sai lệch nhỏ ở số lẻ không đổi lời
- [ ] P2: nguồn cho độc quyền mua lao động (K08); năm cải cách trong bài của Nose (K16), không xác nhận được thì thay bằng ví dụ nước ngoài
- [ ] Tạo 12 ảnh cắt giấy mới bằng ChatGPT (`shared/assets/img/PROMPTS.md`, mục "Bộ video 0007"), lưu vào `shared/assets/img/`, agent thêm vào catalog: quan-com, dia-com, ket-tien, cua-hang-an-nhanh, song-hai-bo, xuong-may, thung-hang, hop-ca, dao-nhiet-doi, phong-bi-luong, cua-hang-dong-cua, can-thang-bang
- [x] Shot dựng sẵn cho video (10/12, `shared/shots`, Collage 2D, chưa có ảnh mới vẫn chạy):
  - `intro-paper-floor` thanh sàn + khung đỏ: B10 (cuối), B15
  - `intro-coin-stacks` hai chồng xu: B03
  - `intro-money-pipes` năm ống, `focus` làm sáng từng ống: B05, B06, B12–B15, B17
  - `intro-control-ghost` hai bờ sông, bản mờ làm mốc: B04, B07, B08 (số mặc định là Bảng 3 qua nguồn thứ cấp, chưa đối chiếu gốc)
  - `intro-floor-bunching` sàn dồn việc làm: B11
  - Có sẵn dùng lại: `intro-paper-scale` cái cân (B04, B09)
- [x] Audio F5 `ref-07.wav`, tốc độ 1,2 (10/12, đổi từ tự thu; sinh 189 câu không lỗi; bỏ B02 và sinh lại B03-05, B03-06: còn 16 cụm, 182 câu, tổng lời 12:09; chủ kênh nghe thấy hợp ở 1,3: ghép lại `tempo=1.3`, tổng lời 9:21, giọng −23 LUFS trước khi trộn): dự án MCP Studio `09f1bfc7b97e49ce94aa525c51cdc5c8`, 189 câu, chữ đọc ở `clips.tsv` (phiên âm: Đây vít Các, A lần Cru gơ, Niu Giơ di, Pen xin vây ni a, Đe la ue, Hung ga ri, Xa moa, Xi át tồ, Nô ben, Giô sua Ăng grít, Gui đô Im bần). Ghép: `node scripts/vo-mcp.mjs videos/kinh-te-88/0007-luong-toi-thieu-mat-viec 09f1bfc7b97e49ce94aa525c51cdc5c8 tempo=1.3`.
- [x] Đưa audio vào Remotion Studio (10/12): composition `luong-toi-thieu-mat-viec-youtube` 1920×1080, 17299 khung (9:37, gồm 1 giây lặng cuối mỗi cụm, sau khi bỏ B02 và tăng nhịp 1,3), khung tạm hiện cụm và câu đang đọc
- [x] Nghe duyệt audio (10/12: chủ kênh duyệt ở nhịp 1,3, cho làm hình)
- [x] Phân nhịp hình (10/12): 60 nhịp trong `beats.ts`, 17 nhịp dùng shot chung, còn lại khung tạm
- [x] Duyệt nhịp hình trong Studio (10/12)
- [x] Phân nhịp hình, dựng (10/12): 60/60 nhịp có cảnh (`scenes.tsx`, vật vẽ tạm ở `draw.tsx`, bộ dựng chung `shared/collageKit.tsx`), nhạc nền "Moving On" 0,11 + tiếng vút đầu mỗi cụm. Shot để trống tiêu đề thì hình dời lên giữa khung
  - Ảnh chưa có thì đang vẽ tạm bằng code: quan-com, dia-com, ket-tien (tạm dùng quay-ngan-hang), cua-hang-an-nhanh, cua-hang-dong-cua, xuong-may (tạm dùng nha-may), thung-hang, hop-ca, dao-nhiet-doi. Lưu ảnh vào `shared/assets/img/` là Studio tự thay. song-hai-bo, phong-bi-luong, can-thang-bang không cần nữa (sông, phong bì, cân phải chuyển động nên vẽ bằng code)
- [x] Chủ kênh xem hình lượt 1 (10/12): bỏ chấm thừa đầu shot ống tiền, chữ nhãn ống to hơn, hai bờ sông thêm mẩu "Giữ nguyên" / "Tăng lương", mây B07 bay hẳn ngoài khung, bỏ cảnh sông trống cuối B06; thêm ảnh chụp cắt ghép (`Photo` trong collageKit, shot xé báo, ghép mảnh) ở B03-1, B10-1, B12-7, B13-9, B14-3 cho bớt đơn điệu
- [x] 5 phút đầu nổi hơn (10/12, góp ý chủ kênh): B01–B10 có máy quay trôi (`Cam`), nội dung nhảy 15 hình/giây kiểu stop-motion (`OnTwos`), xé giấy (`Rip`, ba kiểu) chỉ khi nền đổi màu giữa hai nhịp hoặc khi shot chèn vào/rời đi (góp ý 10/12: không dày đặc; nền đầu/cuối nhịp khai ở `bgEdges` trong `scenes.tsx`); số lăn kiểu đồng hồ cơ (`Count`), chữ trồi theo từ (`Words`), tia bật (`Burst`), bàn cảnh lật 2.5D ở B04-1. Làm lại B01-1 (hook), B01-3, B01-9, B03-8. Tất cả ở `shared/collageKit.tsx`, bật trong `Video.tsx` (`EARLY`)
- [x] Cảnh hai bên sông (B04-1, B04-4, B07-5) đổi sang bản đồ giấy Pennsylvania – New Jersey (lượt đầu, đã bỏ) có sông Delaware vẽ dần, New Jersey nhấc lên ngả đỏ, chấm cửa hàng, bóng mây, thẻ giá lật (10/12). Shot `intro-control-ghost` vẫn giữ dải sông trừu tượng giữa hai cột
- [x] Bản đồ Pennsylvania – New Jersey bị chê xấu (2 lượt), quay lại cảnh tượng trưng hai bờ: dòng sông vẽ theo nét phác của chủ kênh (chéo khung, phình giữa), gợn nước trôi, hai mảng đất giấy tách đôi lúc vào cảnh (`river.tsx`, 10/12)
- [ ] Chủ kênh xem hình lượt 2
- [ ] Xuất và kiểm (ffprobe, loudness)

## Ghi chú duyệt

- 10/12: Người dùng cho phép dùng ví dụ nước ngoài khi số liệu Việt Nam không đủ hoặc khó tìm. Bản hiện tại giữ 4 số Việt Nam đã có nguồn (ILO 2012–2020, Nose/IMF, Cục Thống kê quý III/2026, tỉ lệ ~60% trung vị); phần còn lại dùng Mỹ, Hungary, Samoa, Đức.
- 10/12: Người dùng yêu cầu dồn giải thích dễ hiểu kèm ví dụ vào 5 phút đầu, phần sau là bổ sung, thêm lời mời đăng ký, bình luận, bấm thích. Đã làm: bản ngắn B01–B06 kết kèm lời mời ở B06, phần đào sâu B07–B16, kết và lời mời cuối ở B17.
- 10/12: Hình hạn chế chữ, dùng chuyển động để giải thích, có thể tạo ảnh bằng ChatGPT. Chủ kênh tự thu, thấy lời quá dài: đã gọt theo văn nói (4.019 → 2.329 đơn vị, khoảng 13 phút ở 180 đơn vị/phút), bỏ bớt số lẻ và tên nhà nghiên cứu phụ.
- 10/12: Bỏ B02 (định nghĩa lương tối thiểu vùng) vì làm mất nhịp kể, B01 nối thẳng B03. Giữ mã cụm cũ (không đánh lại số). B03 nói thêm "đúng lương tối thiểu năm nay", "mức của năm sau"; khung đỏ hợp đồng giới thiệu ở B15.

## Phân nhịp hình

Nguồn: `beats.ts` (in lại bằng `node scripts/beats-table.mjs videos/kinh-te-88/0007-luong-toi-thieu-mat-viec`). Nhịp shot có cảnh ở `scenes.tsx`, nhịp `hinh` đang là khung tạm.

| Cụm | Câu | Dài | Loại | Hình |
|---|---|---|---|---|
| B01 | 1–2 | 3s | hinh | Ảnh quán cơm (cắt ghép) phóng vào, năm người giấy rơi xuống đứng thành hàng; câu 2 thanh sàn đỏ quét vào dưới chân, chữ “Lương tối thiểu” trồi lên |
| B01 | 3–4 | 8s | hinh | Đồng xu rơi trúng từng người (tia bật khi chạm), số +390.000 lăn; xu bay về túi, túi nảy, 1.950.000 lăn |
| B01 | 5–8 | 4s | shot `intro-money-pipes` | Túi tiền mọc ba ống theo ba câu hỏi: Giá, Lãi, Cho nghỉ |
| B01 | 9–11 | 9s | hinh | Đường cắt nét đứt bao người thứ năm, người đó rơi khỏi khung, chữ “Chính họ mất việc?”; câu 10 hai tấm giấy trượt vào chia đôi màn: trả lời ngắn | bằng chứng |
| B03 | 1–2 | 2s | hinh | Ảnh múc canh (cắt ghép) cạnh chủ quán tư thế nghĩ và người phục vụ thứ năm |
| B03 | 3–7 | 18s | shot `intro-coin-stacks` | Hai chồng xu: mang về ~5,5 triệu, lương 5,3 → 5,7 triệu vượt qua, người mờ đi |
| B03 | 8–9 | 6s | hinh | Máy quay lùi từ quán cơm (mái đỏ) ra cả khu phố giấy; cửa cuốn kéo xuống dần, hàng người tìm việc dài thêm |
| B03 | 10–12 | 7s | hinh | Cuốn sách kinh tế năm nhất; dấu sao ghim lên chủ quán (giữ góc màn hình tới B10) |
| B04 | 1–3 | 9s | hinh | Bản đồ cắt sát vùng biên phủ kín khung (đất láng giềng nhạt, biển xanh), hai bang giấy hạ xuống, sông Delaware vẽ dần; New Jersey nhấc lên, ngả đỏ, thẻ “Tăng lương +19%”; Pennsylvania “Giữ nguyên” |
| B04 | 4 | 6s | hinh | Cùng bản đồ: cửa hàng cắm chấm khắp New Jersey và đông Pennsylvania, số 400+ lăn phía trên |
| B04 | 5–7 | 6s | shot `intro-control-ghost` | Bản mờ dự đoán của sách (tụt) cạnh cột thật New Jersey (nhỉnh hơn) |
| B04 | 8–9 | 5s | hinh | Cái cân lắc qua lại nhiều lần (tranh cãi), rồi đứng yên |
| B04 | 10–13 | 11s | hinh | Huy chương Nobel rơi xuống; kim cân lệch rất nhẹ: giảm một chút, khi tăng vừa phải |
| B05 | 1–3 | 4s | shot `intro-money-pipes` | Túi tiền mọc năm ống, chưa chảy dày mỏng |
| B05 | 4–6 | 8s | hinh | Ống giá: đĩa cơm nhân thành chồng ~3.900 đĩa, mỗi đĩa nhận đồng xu +500 đ, cả chồng hút lại bằng túi tiền |
| B05 | 7–11 | 10s | hinh | Ống 2–5 sáng lần lượt theo lời: két tiền, đồng hồ lùi một giờ, cửa cuốn, khung đỏ có người bước ra |
| B05 | 12–14 | 9s | shot `intro-money-pipes` | Tiền chảy: ba ống đầu dày, hai ống sau mảnh |
| B06 | 1–2 | 4s | hinh | Ống 4 và 5 phình ra |
| B06 | 3–6 | 17s | hinh | Ba trường hợp: thanh sàn vọt quá đầu đám người; thùng hàng xuất khẩu bị đẩy ngược; mười người, sáu người ra ngoài khung đỏ |
| B06 | 7–8 | 9s | shot `intro-money-pipes` | Tóm tắt: năm ống thu về, ba ống đầu sáng, hai ống sau mờ nhưng không tắt |
| B06 | 9–10 | 6s | hinh | Nút thích và đăng ký giấy bật lên (bỏ đoạn lướt sang sông trống, góp ý 10/12) |
| B07 | 1–4 | 12s | hinh | Một cửa hàng đứng một mình, thanh thời gian chạy, mây xám bay qua làm hàng người co lại |
| B07 | 5–8 | 12s | hinh | Máy quay sát sông Delaware rồi lùi ra cả hai bang; bóng mây trôi qua, cửa hàng cắm hai bên; thẻ giá New Jersey lật $4,25 → $5,05, Pennsylvania $4,25 |
| B07 | 9 | 6s | hinh | Điện thoại rung hai lần, giữa hai lần lịch lật nhanh (410 cửa hàng) |
| B07 | 10–11 | 6s | shot `intro-control-ghost` | Hàng người Pennsylvania sao thành bản mờ đặt sang New Jersey làm mốc |
| B08 | 1–8 | 21s | shot `intro-control-ghost` | Pennsylvania 23 → 21, bản mờ tụt theo, New Jersey 20 → 21: chênh gần 3 người, +13% |
| B08 | 9 | 4s | hinh | Cửa hàng New Jersey tách hai nhóm theo màu, nhóm phải tăng lương nhô cao hơn |
| B09 | 1–5 | 16s | hinh | Cái cân quay lại: tập sổ lương 230 cửa hàng rơi đĩa trái, chồng hồ sơ bảo hiểm thất nghiệp rơi đĩa phải, cân về giữa |
| B09 | 6–7 | 7s | hinh | Cân thu nhỏ, dấu sao ở góc nhấp nháy |
| B10 | 1–4 | 10s | hinh | Shot ghép mảnh ảnh xưởng dệt “Thị trấn một xưởng may” (ảnh minh hoạ), rồi thị trấn giấy với một xưởng, hàng người ngoài cổng |
| B10 | 5–8 | 12s | hinh | Người mới cầm tờ lương to hơn bước vào, tờ lương người cũ phồng lên dây chuyền; xưởng khép bớt cổng |
| B10 | 9–11 | 8s | hinh | Thanh sàn đỏ trượt vào: tờ lương bằng nhau, người mới vào không kéo ai; cổng mở, thêm hai người |
| B10 | 12–14 | 9s | hinh | Nhiều xưởng xa nhau, đường đổi việc dài: chủ vẫn có chút quyền đặt lương |
| B10 | 15–16 | 4s | hinh | Thanh sàn nâng vượt ngưỡng, cổng đóng lại, người lùi ra |
| B11 | 1–2 | 10s | hinh | Bản đồ Mỹ giấy, các bang nháy sáng lần lượt (138 lần tăng, 1979–2016) |
| B11 | 3–7 | 15s | shot `intro-floor-bunching` | Thanh sàn quét ngang, việc dưới sàn bay lên ngay trên sàn, Mất ≈ Thêm |
| B11 | 8–10 | 10s | hinh | Huy chương Nobel, ba người giấy đứng cạnh (Card, Angrist, Imbens) |
| B12 | 1–2 | 3s | shot `intro-money-pipes` | Năm ống quay lại, ống Giá sáng |
| B12 | 3–6 | 12s | hinh | Hungary +60%: túi tiền tách theo đường cắt, ¾ về hàng khách, ¼ về két tiền |
| B12 | 7–11 | 15s | hinh | Quán ăn (ảnh múc canh) bên trái, xưởng xuất khẩu bên phải; câu 10 chèn báo rách ảnh cảng container “Mất việc dồn vào hàng xuất khẩu” |
| B12 | 12–15 | 15s | hinh | Đảo nhiệt đới, hộp cá ngừ xếp thành hai dãy nhà máy; một dãy tắt đèn, cột công nhân còn chưa tới nửa (−58%) |
| B12 | 16 | 2s | hinh | Câu hỏi: chủ bán cho ai? (người giấy nhún vai) |
| B13 | 1–2 | 4s | shot `intro-money-pipes` | Ống Lãi nháy qua, ống Giờ làm sáng |
| B13 | 3–8 | 18s | hinh | Seattle $13: dải giờ làm ngắn lại (−6 đến −9%), phong bì lương vẫn dày thêm (+$10/tuần) |
| B13 | 9–12 | 12s | hinh | Shot ghép mảnh ảnh xưởng Việt Nam “Việt Nam 2012–2020” (ảnh minh hoạ), rồi dải giờ ngắn đi, số người giữ nguyên |
| B14 | 1–2 | 5s | shot `intro-money-pipes` | Ống Cho nghỉ sáng |
| B14 | 3–6 | 18s | hinh | Báo rách ảnh cảng Hamburg “Đức 2015 · Lần đầu có lương tối thiểu toàn quốc”, rồi phố giấy: tiệm nhỏ kéo cửa cuốn, người đi đường nét đứt tới nhà máy lớn |
| B14 | 7–9 | 7s | hinh | Cùng cảnh nhưng không có nhà máy lớn: người đứng lại giữa đường |
| B15 | 1 | 2s | shot `intro-money-pipes` | Ống Phi chính thức sáng |
| B15 | 2–5 | 20s | hinh | Nhà máy vốn nước ngoài đứng yên; xưởng nhỏ trong nước co lại (−14%), vài người rơi ra |
| B15 | 6–8 | 11s | shot `intro-paper-floor` | Khung đỏ quanh nhóm có hợp đồng; mười người, sáu người đứng ngoài khung (60,6% phi chính thức) |
| B15 | 9–11 | 10s | hinh | Phiếu thống kê quét đèn qua đám đông, chỉ đếm người trong khung |
| B16 | 1–2 | 8s | hinh | Hàng người giấy xếp theo chiều cao (lương), người đứng giữa được đánh dấu |
| B16 | 3–6 | 17s | hinh | Thanh sàn nâng dọc hàng: kim Hungary 35% → 55%, kim Việt Nam ~60% |
| B16 | 7–8 | 5s | hinh | Phía trên là vùng sương mờ, không có vạch rõ |
| B17 | 1 | 1s | shot `intro-paper-cast` | Quay lại năm người của quán cơm, gật đầu |
| B17 | 2–6 | 17s | shot `intro-money-pipes` | Năm ống chảy: ba ống đầu dày, hai ống sau mảnh |
| B17 | 7–10 | 9s | hinh | Ba tờ giấy ghim lật lên: thước đo, thùng hàng, khung đỏ |
| B17 | 11–12 | 5s | hinh | Người giấy cầm điện thoại, khung bình luận bật lên |
| B17 | 13 | 5s | ket | Logo kênh, nút thích và chuông đăng ký giấy, 5 giây |
