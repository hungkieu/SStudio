# Việc cần làm

- [x] Chốt phạm vi kịch bản YouTube ngang, 20–22 phút.
- [x] Lập mạch kể và xác định nguồn cho hai giả thuyết về cây trồng và tín dụng.
- [x] Đã viết đủ 12 cảnh, đo bản đọc thử giọng Linh và cộng khoảng giữ hình.
- [ ] Chủ video duyệt lời và nhịp trên trang Kịch bản.

## Quy trình 7 bước (theo `videos/README.md`)

- [ ] 1. Kịch bản, ý tưởng: đã viết 12 cảnh, chờ tick duyệt.
- [x] 2. Thumbnail + Title: giữ title "Một cuốn sổ đỏ tạo ra giá trị như thế nào?". Thumbnail: cuốn sổ đỏ bên trái, hai thửa giấy sọc bên phải, mỗi thửa một ngôi nhà: có sổ (✓) và chưa có sổ (✗), không chữ (`gia-tri-so-do-thumb` trong `Video.tsx`, ảnh `out/gia-tri-so-do-thumb.jpg`).
- [x] 3. Lời: thay bằng kịch bản 8 cảnh của chủ kênh (B01–B08, ID cũ B01–B12 bỏ; `ledger.json` đã đổi `locations` theo ID mới). Số và năm viết bằng chữ, thêm lời chào cuối B08. Ước khoảng 23:46. Bản đọc để thu: `out/gia-tri-so-do-loi.txt` (239 câu, B01–B02 sửa lời 1/12, đánh số theo cụm = `i` trong `vo.json`), tách lại từ `script.md` nếu sửa lời.
- [x] 4. Audio: giọng clone F5-TTS từ mẫu 07 của chủ kênh, tốc độ 1,2 (chủ kênh chọn 1/12 sau khi nghe bản 1,0). Dự án MCP Studio (Windows) `45c0cc4884f54b3c877b38db7d321031`, 239 clip `Bxx-ii`. Ghép: `node scripts/vo-mcp.mjs videos/kinh-te-88/0001-gia-tri-so-do 45c0cc4884f54b3c877b38db7d321031` → `assets/vo/B01–B08.m4a`, `assets/vo.json`. Tổng lời 23:00, khoảng lặng 0,45 giây giữa câu. Câu đọc lỗi: sửa hoặc tạo lại đúng clip đó trên dashboard rồi chạy lại lệnh ghép. Hai dự án tốc độ 1,0 (`1b335041…`, `32de12e9…`) chỉ còn để tham khảo; bản ghép 1,0 sao lưu ở `out/vo-speed-1.0/`.
- [x] 5. Phân nhịp hình: 129 nhịp trong `beats.ts` (bảng ở mục Phân nhịp hình), khung `gia-tri-so-do-youtube` 1920×1080, 23:08. Chủ kênh duyệt, chuyển sang bước 6.
  - Hình xuyên suốt: hai thửa đất nhìn từ trên cao (B01, B02, B03, B06, B07, B08). Dựng một lần, thay vật đặt lên theo cụm: cuốn sổ, tờ trả giá, bầu cà phê, máy bơm, giếng, nét ranh.
  - Shot có sẵn có thể hợp: `intro-paper-scale` (800 / 980 triệu, B02), `intro-fine-print` (tin rao, B02), `intro-cabinet` (hồ sơ, B04), `intro-timeline-fold` (1993–1998), `chart-bar` (+5,02 / −0,58 điểm %, B03), `intro-paper-breakdown` (bốn ô đếm được, B07).
- [x] 6. Hoàn thiện hình + khớp âm thanh. Mọi nhịp có cảnh collage trong `scenes.tsx` (47 ảnh ChatGPT, nay dùng chung ở `shared/assets/img/`, nhân vật giấy `shared/shots/intro/paperPerson.tsx`), điểm nhấn theo thời điểm câu (`useCue`). Số trên hình đã đối chiếu `research.md` (R03 bảng 4A, R06) và `ledger.json` (K07, K09). Shot 1993 có bản đồ Việt Nam kèm Hoàng Sa, Trường Sa (`shared/shots/map/assets/viet-nam.json`). Nhạc nền "Moving On" lặp, âm lượng 0,11. Chủ kênh duyệt 1/12, không làm camera, không tiếng động.
- [ ] 7. Kiểm tra và xuất (render trên Windows rồi tăng tốc 1,15x bằng ffmpeg: `setpts=PTS/1.15`, `atempo=1.15`, chuẩn hoá −14 LUFS) `out/gia-tri-so-do-youtube.mp4`, `out/gia-tri-so-do-thumb.jpg`, `out/gia-tri-so-do.srt`.

## Phân nhịp hình

129 nhịp, sinh từ `beats.ts` bằng `node scripts/beats-table.mjs videos/kinh-te-88/0001-gia-tri-so-do` (sửa nhịp thì sửa `beats.ts` rồi in lại bảng). Mỗi nhịp kéo tới câu trước nhịp sau; thời điểm lấy từ `assets/vo.json` (tốc độ 1,2). Loại: `thua` = hình xuyên suốt hai thửa (`Lots` trong `scenes.tsx`), `shot` = shot có sẵn, `canh` = cảnh collage riêng của nhịp (`SCENES` trong `scenes.tsx`). Nhịp dài hơn 15 giây: B04 câu 18–19, 29–31, B05 câu 9–10 (16 giây) và B05 câu 25 (một câu 22 giây, giữ thẻ khảo sát).

Bước 6 đã thay: B03 câu 27–29 dùng biểu đồ hai đường bốn giá trị (theo V02 trong `research.md`) thay cột âm; bốn ô B07 câu 32–36 là cảnh `Tiles` riêng.

| Cụm | Câu | Dài | Loại | Hình |
|---|---|---|---|---|
| B01 | 1–2 | 6s | thua | Hai thửa từ trên cao, cùng con đường, cùng diện tích |
| B01 | 3 | 8s | thua | Hai tờ trả giá để trống số. Thửa phải: chưa có sổ |
| B01 | 4–5 | 6s | thua | Cuốn sổ đặt lên bàn phía thửa trái. Hai ô giá vẫn trống |
| B01 | 6–7 | 10s | thua | Qua đêm: thửa phải cũng có sổ. Đất và đường giữ nguyên |
| B01 | 8 | 6s | canh | Chữ: Cùng một khoảnh đất. Bạn trả thêm cho điều gì? |
| B02 | 1–2 | 10s | canh | Thẻ giấy: Sở hữu toàn dân → Quyền sử dụng đất |
| B02 | 3 | 12s | canh | Lớp giấy “quyền sử dụng được công nhận” phủ lên khu đất |
| B02 | 4 | 12s | shot `intro-timeline-fold` | Mốc 1993: Luật Đất đai |
| B02 | 5 | 9s | canh | Bốn thẻ quyền: chuyển nhượng, cho thuê, thừa kế, thế chấp (S03) |
| B02 | 6 | 5s | canh | Thẻ North và Fogel · Nobel Kinh tế 1993 (S01–S02) |
| B02 | 7 | 6s | canh | Quy tắc, thể chế: cách con người làm ăn với nhau |
| B02 | 8 | 11s | canh | Quyền tài sản rõ → người khác tin để giao dịch |
| B02 | 9–10 | 7s | thua | Trở lại hai thửa, người bán mở sổ |
| B02 | 11–12 | 14s | canh | Sổ mở: tên người, đường ranh, diện tích, vật thể tự vẽ (S03 điều 1–3) |
| B02 | 13–14 | 13s | thua | Sổ cạnh thửa: không làm đất tốt hơn, chỉ chắc hơn về quyền |
| B02 | 15 | 10s | shot `intro-fine-print` | Tin rao minh họa · TP.HCM 1998–2001 · 2.954 tin (S07) |
| B02 | 16 | 14s | canh | Hai cột tin rao: có / không nhắc giấy tờ. Hiện “giá chào” rồi +7,2% (S07 bảng 5) |
| B02 | 17–18 | 11s | canh | Nhãn: giá chào ≠ giá giao dịch, không phải +7,2% khi có sổ |
| B02 | 19 | 8s | canh | Manh mối: thị trường trả thêm cho giấy tờ pháp lý |
| B02 | 20–21 | 7s | canh | Ví dụ giả định: một thửa, lợi ích 1 tỷ |
| B02 | 22–23 | 15s | shot `intro-paper-scale` | Bàn cân: rủi ro 20% → 800 triệu, rủi ro 2% → 980 triệu |
| B02 | 24 | 6s | canh | Chênh 180 triệu, cùng một mét vuông |
| B02 | 25 | 7s | canh | Nhãn “giả định”, không phải công thức định giá |
| B02 | 26 | 12s | canh | Giá trị = thứ nhìn thấy + độ chắc chắn được dùng và hưởng lợi |
| B02 | 27 | 6s | thua | Hai thửa, sổ bên cạnh: không cần bán đất vẫn hưởng lợi |
| B03 | 1–3 | 7s | thua | Cất tờ trả giá. Thửa trái thành khu vườn của bạn |
| B03 | 4–5 | 9s | thua | Bầu cà phê trước cửa, dải đất trống sát ranh |
| B03 | 6–7 | 10s | canh | Lịch: vài năm mới có thu. Cây chưa có quả |
| B03 | 8–10 | 10s | thua | Nhà bên chỉ vào cùng dải đất, nét ranh đứt |
| B03 | 11–13 | 12s | canh | Kẹp hai tờ lịch (1 năm, 2 năm) cùng vị trí, cây bén rễ |
| B03 | 14 | 8s | canh | Chi phí tranh chấp: thời gian, tiền bạc |
| B03 | 15–16 | 9s | thua | Đổi sang cây ngắn ngày |
| B03 | 17–18 | 10s | thua | Ranh được kiểm tra, hai hộ cùng ký |
| B03 | 19–21 | 10s | thua | Đổi lại cà phê. Tiền tiết kiệm, giá cà phê giữ nguyên |
| B03 | 22–23 | 15s | canh | Chốt: quyền sử dụng → quyết định đầu tư |
| B03 | 24 | 6s | canh | Thẻ Đỗ Quy Toàn và Lakshmi Iyer (S04) |
| B03 | 25 | 12s | shot `intro-timeline-fold` | 1993–1998: so sánh các tỉnh theo mức cấp giấy |
| B03 | 26 | 7s | canh | Không hỏi cảm nhận, xem diện tích cây lâu năm và cây ăn quả |
| B03 | 27 | 8s | canh | Điểm xuất phát: 8,70% và 10,17% (S04 bảng 4A) |
| B03 | 28–29 | 8s | canh | Hai đường: tỉnh cấp rộng 8,70% → 13,72%, cấp hẹp 10,17% → 9,59%, chênh 5,6 điểm % (S04 bảng 4A) |
| B03 | 30 | 8s | canh | Nhãn thận trọng: các tỉnh khác nhau ở nhiều yếu tố |
| B03 | 31–33 | 15s | canh | Hai chỉ số chưa tăng rõ: vay vốn, thu nhập nông nghiệp (S04 bảng 9, 11) |
| B03 | 34–35 | 12s | canh | Lời giải thích: an tâm đầu tư dài hạn |
| B03 | 36 | 4s | thua | Ngày nhận giấy, rổ thu hoạch còn trống |
| B03 | 37 | 10s | thua | Cây lớn, có quả: của cải mới |
| B03 | 38–39 | 11s | canh | Quyền tài sản → cách dùng tài nguyên. Mới là một phần câu chuyện |
| B04 | 1–2 | 11s | canh | Ngõ làng, người chủ chỉ mảnh đất trồng rau |
| B04 | 3–5 | 9s | canh | Nhà bác đầu ngõ |
| B04 | 6 | 7s | canh | Bác ở nhà: hai bên cùng gật đầu |
| B04 | 7–10 | 14s | canh | Nhà bác khóa cửa. Người lạ cầm vé về thành phố. Đặt cọc? |
| B04 | 11 | 7s | canh | Danh sách việc ngoài trao tiền |
| B04 | 12 | 9s | canh | Tìm, kiểm tra, xác minh, thương lượng, xử lý khi bất đồng |
| B04 | 13–14 | 12s | canh | Bốn khoản gom lại: Chi phí giao dịch |
| B04 | 15 | 5s | canh | Thẻ North |
| B04 | 16–17 | 12s | canh | Người mua – người bán và khoảng cách “công sức để tin nhau” |
| B04 | 18–19 | 16s | canh | Xấp giấy chuyển nhượng nối nhau, lần về giấy gốc (S07) |
| B04 | 20–22 | 9s | canh | Lần ngược từng cái tên |
| B04 | 23–24 | 12s | canh | Mắt xích giữa không khớp. Căn nhà vẫn đẹp |
| B04 | 25 | 11s | shot `intro-cabinet` | Hồ sơ đáng tin, cập nhật, tra cứu được |
| B04 | 26–27 | 14s | canh | Danh sách việc: gạch bớt một cuộc hẹn |
| B04 | 28 | 7s | canh | Thời gian chuyển sang việc khác |
| B04 | 29–31 | 16s | canh | Vòng người quen mở ra người từ xa: thị trường rộng hơn |
| B04 | 32–34 | 13s | canh | Người cho vay bước vào khung |
| B05 | 1–3 | 14s | thua | Vườn thiếu nước những tuần khô. Ý nghĩ: một chiếc máy bơm |
| B05 | 4–6 | 13s | thua | Không đủ tiền. Bán đất thì mất vườn (gạch) |
| B05 | 7–8 | 15s | canh | Thế chấp: đất vẫn dùng, quyền làm tài sản bảo đảm |
| B05 | 9–10 | 16s | canh | Ngân hàng xét: thu hồi, thu nhập, khả năng trả nợ, xử lý tài sản |
| B05 | 11–12 | 8s | canh | Nhãn: có sổ ≠ chắc vay được. Khoản vay được duyệt |
| B05 | 13–15 | 12s | canh | Số dư +100 triệu (ví dụ giả định). Ảnh chụp màn hình trông rất giàu |
| B05 | 16–17 | 13s | canh | Trang bên: nợ gốc +100 triệu. Tài sản ròng không đổi |
| B05 | 18–20 | 12s | thua | Máy bơm chạy qua mùa khô, giữ được sản lượng |
| B05 | 21–22 | 12s | canh | Phép trừ: sản lượng giữ được − đầu tư, vận hành, lãi, công |
| B05 | 23–24 | 12s | thua | Sổ không sinh tiền, mở đường tới vốn |
| B05 | 25 | 22s | canh | Thẻ khảo sát 2004, hai quầy minh họa. +8,8 điểm % “đã vay” (S05 bảng 9) |
| B05 | 26 | 7s | canh | Ngân hàng Chính sách xã hội, vay theo nhóm: không thấy liên hệ rõ (S05 bảng 10, 12) |
| B05 | 27–29 | 15s | canh | Hai nhóm hộ: làm giấy để vay / có giấy không vay |
| B05 | 30 | 8s | canh | Cùng tờ giấy, ý nghĩa khác theo bên cho vay |
| B05 | 31 | 10s | canh | Quyền trên giấy và quyền thực thi được |
| B05 | 32–33 | 9s | thua | Bên kia bờ có sẵn một chiếc máy bơm |
| B06 | 1–3 | 15s | thua | Gia đình thứ nhất có vườn, đi làm ở thị trấn |
| B06 | 4–5 | 8s | thua | Gia đình thứ hai có máy bơm, người, thiếu đất |
| B06 | 6–7 | 10s | thua | Mỗi bên thiếu một thứ, nhìn chung thì đủ |
| B06 | 8–10 | 8s | thua | Đất bên này, người và máy bên kia, khoảng trống ở giữa |
| B06 | 11 | 9s | canh | Hợp đồng thuê đất ký giữa hai bên |
| B06 | 12–13 | 8s | thua | Đổi người canh tác, đường ranh giữ nguyên |
| B06 | 14–15 | 9s | canh | Tiền thuê: + ở một bên, − ở bên kia |
| B06 | 16 | 10s | canh | Chữ: Tiền thuê là chuyển, không phải tạo thêm |
| B06 | 17–18 | 15s | thua | Giá trị mới: sản phẩm trên đất trước chưa dùng hết, việc ở thị trấn |
| B06 | 19–21 | 9s | canh | Ba dòng: không thêm đất · không thêm máy · kết hợp tốt hơn |
| B06 | 22–23 | 14s | canh | Thẻ Deininger và Jin: hộ nhiều lao động thuê thêm đất (S08 bảng 2–3) |
| B06 | 24 | 8s | canh | Nhãn giới hạn: chưa đo được sản lượng tăng bao nhiêu |
| B06 | 25 | 9s | canh | Tài nguyên tìm đến người dùng hiệu quả hơn |
| B06 | 26–27 | 12s | canh | Chữ: Phân bổ nguồn lực. Nhân lên nhiều gia đình |
| B06 | 28 | 6s | canh | Đất, lao động, vốn ghép lại theo cách mới |
| B06 | 29–31 | 15s | canh | Sổ đỏ ↔ cả nền kinh tế. Câu hỏi: giá tăng = giàu hơn? |
| B07 | 1–2 | 9s | thua | Trở lại làng: giếng dùng chung nằm trên ranh |
| B07 | 3 | 9s | thua | Nét ranh ghi lệch, giếng lọt vào một bên (S02, S04 mục 2) |
| B07 | 4–5 | 10s | thua | Thửa có giếng được định giá cao hơn |
| B07 | 6 | 7s | canh | Câu hỏi: một nét mực tạo ra của cải? |
| B07 | 7–10 | 12s | thua | Nhà bên mất nguồn nước. Giếng và lượng nước không đổi |
| B07 | 11–12 | 14s | canh | Quyền kiểm soát chia lại, cộng ngày công tranh chấp |
| B07 | 13–14 | 15s | canh | Hồ sơ rõ mà sai. Nét cũ, nét mới, chỗ chưa cập nhật |
| B07 | 15 | 8s | canh | Người mua sau lại phải lần từng tờ giấy (gọi lại B04) |
| B07 | 16–18 | 13s | canh | Thẻ North: quy tắc trên giấy và cách thực hiện |
| B07 | 19–20 | 10s | thua | Cả làng đổi giá rao +20% (ví dụ giả định) |
| B07 | 21–24 | 9s | thua | Chưa ai mua, chưa thuê, chưa thu hoạch. Giàu thêm 20%? |
| B07 | 25–26 | 15s | canh | Giá phản ánh lợi ích tương lai kỳ vọng: ba ví dụ |
| B07 | 27 | 7s | canh | Người mua trả trước lợi ích tương lai qua giá hôm nay |
| B07 | 28–29 | 13s | canh | Không đếm hai lần: giá tăng và lợi ích |
| B07 | 30 | 13s | canh | Giá rao tăng chỉ vì kỳ vọng người sau mua cao hơn |
| B07 | 31 | 9s | canh | Nhìn xa hơn bảng giá bất động sản |
| B07 | 32–33 | 8s | canh | Bốn ô đếm được, ô 1–2: cây mới trồng, đất đưa vào sản xuất |
| B07 | 34–35 | 15s | canh | Ô 3–4: khoản đầu tư mới, công xác minh bớt được |
| B07 | 36 | 5s | canh | Bốn ô sáng: nơi tìm giá trị được tạo ra |
| B08 | 1–4 | 9s | thua | Trở về góc mở đầu: hai thửa, hai tờ trả giá |
| B08 | 5–7 | 14s | thua | Cạnh sổ hiện quyền: chuyển nhượng, thỏa thuận |
| B08 | 8 | 8s | thua | Thêm quyền: đầu tư, vốn, cho thuê |
| B08 | 9 | 11s | thua | Quyền được ghi nhận và thực thi đáng tin |
| B08 | 10 | 7s | thua | Vì vậy người mua trả thêm, đất không đổi |
| B08 | 11–13 | 9s | canh | Ba thẻ gạch: không tự tạo vụ mùa, căn nhà, máy bơm |
| B08 | 14 | 7s | thua | Cơ hội mở ra quanh hai thửa |
| B08 | 15 | 9s | canh | Thẻ North · Nobel Kinh tế 1993 |
| B08 | 16–17 | 12s | canh | Kho của cải: đất, tài nguyên, nhà máy, lao động |
| B08 | 18–19 | 8s | canh | Chữ: Con người có thể làm được gì với những thứ họ đang có? |
| B08 | 20 | 10s | canh | Hai nền kinh tế cùng nguồn lực, khác quy tắc |
| B08 | 21 | 6s | canh | Khác quyết định đầu tư, sản xuất, hợp tác |
| B08 | 22–25 | 15s | thua | Cuốn sổ đỏ. Hai thửa đứng yên, một lượt xe chở nông sản |
| B08 | 26–28 | 13s | thua | Lời chào: hỏi khán giả về lòng tin khi mua bán đất |
| B08 | 29–31 | 12s | thua | Lời chào: tập Nobel 1993, đăng ký kênh |

## Ghi chú duyệt

Đối chiếu riêng đơn vị điểm phần trăm, mốc 1993–1998 và khảo sát tín dụng năm 2004.

## Lần viết lại theo góp ý về sự tò mò

- [x] Chuyển trọng tâm từ công trình nghiên cứu sang câu hỏi giá trị của cuốn sổ.
- [x] Đặt hai lời trả giá ở đầu và quay lại giải nghĩa ở cuối. Thêm chi phí xác minh, khả năng cho thuê và phép phân biệt tiền vay với của cải.
- [ ] Duyệt bản viết lại trên trang Kịch bản, đặc biệt đoạn mở và bước chuyển từ giá riêng của hộ sang lợi ích cho cả làng.
- [x] Đo lại bản lời đã viết lại và kiểm nội dung theo từng cảnh. Thời lượng thử 21:38.
