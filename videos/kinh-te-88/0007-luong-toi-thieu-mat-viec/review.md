# Báo cáo phản biện — script.md bản đầu (10/12/2026)

- **Chế độ:** Full Pipeline, lượt Review không kèm patch (các sửa nhỏ đã làm thẳng khi biên tập, xem cuối báo cáo).
- **Phạm vi:** B01–B15, đủ lời, hình, chữ, âm thanh. Đối chiếu `research.md` (S01–S19) và `ledger.json` (K01–K20).
- **Đo lời:** 3.864 đơn vị, 248 câu, trung bình 15,6 đơn vị/câu, 12,9% câu trên 25 đơn vị (phần lớn do số và năm đọc thành chữ). Ước tính khoảng 19 phút ở 200 đơn vị/phút, nằm trong mức 15–20 phút của SPEC nhưng sát trần.
- **Kiểm máy:** `validate_revision.py` đạt, mọi mốc CORE có mặt đúng cụm.

## Macro

- **Câu hỏi và lời hứa:** B01 hỏi đúng câu của title, và B15 trả lời bằng chính khoản tiền của quán cơm. Lời hứa "biết tiền chảy về đâu, khi nào người được tăng lương lại trả giá" được giữ.
- **Mạch:** Nửa đầu (B03–B08) đi đúng đường bằng chứng: dự đoán → cách đo → kết quả → phản biện → cơ chế → dữ liệu lớn. B09 đổi câu hỏi thành "tiền đi đâu", nhờ đó nửa sau không thành danh sách nghiên cứu.
- **Điểm khám phá:** gồm việc làm "dồn lên" ngay trên mức mới (B08), chuyện ai bán cho ai quyết định ai mất việc (B10), và người thiệt ở Việt Nam không hiện trong số liệu thất nghiệp (B13).
- **Phần yếu:** lối "lãi ít đi" chỉ có một câu (B11). Chấp nhận được vì đã có số 25% của Hungary, nhưng B09 hứa năm lối ngang nhau.

## Rubric (chẩn đoán)

| Tiêu chí | Điểm | Căn cứ |
|---|---:|---|
| Độ chính xác, nguồn | 15/20 | Số liệu có nguồn, nhưng nhiều nguồn mới đọc tóm tắt; Bảng 3 qua nguồn tái lập; đề xuất 2027 chưa rõ đã ban hành |
| Chiều sâu | 13/15 | Có phương pháp (chênh lệch kép, đếm việc làm quanh mức mới), có điều kiện áp dụng |
| Cơ chế | 13/15 | Cung cầu, độc quyền mua lao động, năm lối chi phí đều có trạng thái trước–sau |
| Kiến trúc | 13/15 | Trục rõ, kết hoàn tất; lối 2 mỏng |
| Logic kết nối | 9/10 | Mỗi cụm kết bằng câu hỏi dẫn sang cụm sau |
| Tiếp nhận | 7/10 | B10 dồn hai trường hợp và nhiều số liên tiếp |
| Lời thoại | 8/10 | Giọng "ta/bạn" nhất quán; câu dài do số đọc thành chữ |
| Phản biện | 5/5 | Có Neumark–Wascher, phản biện Seattle, giới hạn của tỉ lệ trung vị |
| **Tổng** | **83/100** | Còn 2 P1 về nguồn, chưa có P0 |

- **Visual Discovery: đạt.** Có thí nghiệm tự nhiên NJ–PA (V03, V04), dữ liệu 138 lần tăng (V05), các trường hợp trước–sau Hungary, Samoa, Đức, Việt Nam. Chỉ quán cơm là giả định, có ghi lý do.
- **Visual Explanation: đạt.** Cột ma ở B05 cho thấy chênh lệch kép mà lời khó truyền. Khối việc làm bay qua vạch ở B08 cho thấy cách đếm. Tờ lương nhích theo người mới ở B07 cho thấy chi phí thật khi thuê thêm một người.
- **Visual Direction: một phần.** Hai vật xuyên suốt (cửa hàng bên sông, quán cơm với năm ống) dùng lại tốt. Cần làm mới: bản đồ giấy Đông Bắc Mỹ, Đức, Thái Bình Dương; quán cơm giấy; biểu đồ cung cầu. Chưa có ảnh cắt giấy cho quán cơm, cửa hàng đồ ăn nhanh.

## Phát hiện

| Mức | Cụm và trích | Vấn đề, căn cứ | Mục giữ | Đề xuất |
|---|---|---|---|---|
| P1 | B01 "đã chốt đề xuất cho năm sau"; B02 "đề xuất tăng tiếp bảy phẩy tám phần trăm" | Hội đồng họp 16/7/2026 (S03). Đến 10/12/2026 Chính phủ có thể đã ban hành nghị định, và mức chính thức có thể khác 7,8%. Nếu đã ban hành mà vẫn gọi là "đề xuất" thì lời bị lỗi thời ngay khi đăng | K02, K20 | Kiểm nghị định lương tối thiểu vùng 2027 trước khi thu giọng. Nếu đã ban hành, đổi thành "theo Nghị định …" và cập nhật số |
| P1 | B05 các số 23,33/21,17/20,44/21,03; B04 "Lần hai, khoảng tám tháng sau" | Bảng 3 lấy qua hai nguồn tái lập (S07), chưa đọc bảng gốc vì NBER tạm ngừng và bản PDF không có lớp chữ. Mốc "tám tháng" suy từ bài của Neumark–Wascher (S08) | K05, K06 | Đọc bảng 3 và mục khảo sát trong bản AER gốc (JSTOR hoặc NBER khi hoạt động lại) |
| P2 | B07 "Joan Robinson … những năm ba mươi" | Cơ chế là kiến thức giáo khoa, nhưng ledger K08 chưa có nguồn đã đọc | K08 | Thêm một nguồn tổng quan (ví dụ bài giới thiệu khoa học của Ủy ban Nobel 2021) vào `research.md` |
| P2 | B13 "một đợt tăng lương tối thiểu bất ngờ" | Chưa rõ năm cải cách trong bài của Nose (chỉ đọc abstract). Người xem có thể hỏi "đợt nào" | K16 | Đọc bản đầy đủ, thêm năm vào lời và chữ |
| P2 | B10 toàn cụm | Hai trường hợp, khoảng tám con số trong khoảng 1,5 phút | K11, K12 | Khi dựng, cho mỗi số một nhịp hình riêng; có thể dời câu "luật Mỹ tăng … năm mươi xu mỗi năm" ra chữ trên màn hình |
| P3 | B09 "Có năm lối chính" và B11 câu đầu | Lối 2 chỉ có một câu | | Giữ; hoặc thêm một câu nhắc 25% của Hungary ở B11 |

## Sửa đã làm khi biên tập (trước báo cáo)

- B06: thay lý do phản biện bằng điều nguồn S08 nói (số liệu điện thoại dao động bất thường).
- B10: bỏ "nhiều lần" ở câu giãn lộ trình Samoa (S15 chỉ cho thấy một lần đổi lịch).
- B13: lý do doanh nghiệp FDI không bị ảnh hưởng hạ thành suy luận ("Có thể vì").
- B14: sửa "hai nước đo lương khác nhau" thành "hai con số đến từ hai nguồn đo khác nhau".
- B15: bỏ "Mình đọc hết" (lời hứa thay chủ kênh).
- Tách 7 câu trên 35 đơn vị.

## Sửa cấu trúc theo góp ý người dùng (10/12)

- Góp ý: dồn phần giải thích dễ hiểu kèm ví dụ vào 5 phút đầu, phần sau là bổ sung; thêm lời mời đăng ký, bình luận, bấm thích.
- Làm: viết mới B01–B06 (bản ngắn, kết ở khoảng 5:00, lời mời ở 5:10–5:26), đánh số lại phần sau: B04→B07, B05→B08, B06→B09, B07→B10, B08→B11, B10→B12, B11→B13, B12→B14, B13→B15, B14→B16; B09 cũ gộp vào B05; B15 cũ viết lại thành B17 có lời mời cuối. Ledger đổi vị trí theo, thêm mốc K19 ở B06, K20 phép tính 500 đồng/đĩa.
- Cắt lặp ở phần sau: câu Ủy ban Nobel ở B11 (đã nói ở B04), đoạn "cắt giờ khác mất việc" ở B13, câu lương hiệu quả ở B10.
- Đo lại: 4.019 đơn vị, 265 câu, trung bình 15,2 đơn vị/câu, 9,4% câu trên 25 đơn vị. Ước tính khoảng 20 phút ở 200 đơn vị/phút, sát trần 15–20 phút; con số thật chốt khi có audio. `validate_revision.py` đạt, mọi mốc CORE có mặt.
- Lặp có chủ ý: B04–B06 nói trước kết luận mà B07–B16 chứng minh (NJ–PA, 3/4 Hungary, cắt giờ, phi chính thức). Phần sau thêm phương pháp, số chi tiết và giới hạn, không nhắc lại nguyên câu.
- P1 cũ vẫn mở (K02 trạng thái đề xuất 2027 ở B01, B02; K05, K06 bảng gốc Card & Krueger, nay ở B07, B08).

## Gọt lời cho chủ kênh tự đọc, đổi hướng hình (10/12)

- Góp ý: hình ít chữ, nhiều chuyển động, có thể tạo ảnh bằng ChatGPT; chủ kênh tự thu, lời còn dài, cần gọt theo văn nói và tập trung ý chính.
- Lời: 4.019 → 2.329 đơn vị, 188 câu, trung bình 12,4 đơn vị/câu, 4,8% câu trên 25 đơn vị (đạt mốc dưới 5%). Ước tính khoảng 13 phút ở 180 đơn vị/phút; bản ngắn kết ở khoảng 4:10. Thời lượng thật phụ thuộc tốc độ đọc và các nhịp hình; ngắn hơn mức 15 phút tối thiểu của kênh, đã ghi vào SPEC.
- Bỏ khỏi lời (vẫn giữ trong ledger và research): số lẻ Bảng 3 (làm tròn 23 → 21, 20 → 21), hệ số 0,83% của ILO, 15% và 17% của Đức, vùng IV và mức bình quân 7,2%, tên Neumark–Wascher, tên bốn tác giả nghiên cứu 138 lần tăng, tên Joan Robinson, tên Manabu Nose. Lý do FDI không bị ảnh hưởng (suy luận) đã bỏ hẳn.
- Làm tròn khi nói: 1.950.000 → "gần hai triệu", 3.900 đĩa → "gần bốn nghìn", 18,8% → "gần một phần năm", −4,6% → "gần năm phần trăm", 2,76 → "gần ba người", −58% → "hơn một nửa", 1979–2016 → "gần bốn mươi năm", 60,6% → "hơn sáu mươi phần trăm".
- Hình: mỗi cụm tả chuyển động mang bước lập luận (chồng xu vượt nhau ở B03, hàng mờ làm mốc ở B07–B08, tờ lương phồng dây chuyền ở B10, khối việc làm bay qua thanh sàn ở B11, năm ống chảy dày mỏng ở B05–B17). Chữ chỉ còn con số chính; B10, B14, B17 không chữ.
- Ảnh mới: 12 ảnh cắt giấy, prompt ở `shared/assets/img/PROMPTS.md` mục "Bộ video 0007".
- `validate_revision.py` đạt với ledger viết lại mốc theo lời mới (mọi mốc CORE có mặt). Đã đối chiếu nghĩa từng mục CORE khi gọt: không đổi chiều tác động hay mức chắc chắn; chỗ làm tròn ghi ở trên.
- P1 cũ vẫn mở: K02 (đề xuất 2027, B01, B02), K05–K06 (bảng gốc Card & Krueger, B07, B08).

## Bỏ B02 theo góp ý chủ kênh (10/12)

- Góp ý: B02 không cần, làm mất nhịp kể; B01 sang thẳng B03 hay hơn.
- Ý mất theo B02 và cách xử lý: mức 5,31 → 5,70 triệu (K01, K02) chuyển vào hai câu so sánh của B03 ("đúng lương tối thiểu năm nay", "mức của năm sau"); "chỉ áp dụng cho người có hợp đồng" (K03) vẫn có ở B15, khung đỏ giới thiệu ở B15. Bỏ hẳn khỏi lời: số Nghị định 399, bình quân 7,8%, định nghĩa "công việc giản đơn, đủ giờ", chuyện công đoàn và doanh nghiệp thương lượng.
- Giữ mã cụm cũ, không đánh lại số, để audio, ledger và shot không phải đổi tên.
