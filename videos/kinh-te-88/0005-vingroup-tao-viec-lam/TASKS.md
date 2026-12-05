# Việc cần làm

- [x] 1. Kịch bản: chủ kênh viết xong lời. Chia 15 cụm, 192 câu, số và năm viết bằng chữ để đọc giọng; ước khoảng 23 phút ở tốc độ đọc của video 0001.
- [x] 2. Thumbnail: chủ kênh chọn phương án C (nhà máy + kính lúp), chữ "VIỆC LÀM" viết hoa. Still `vingroup-tao-viec-lam-thumb`, xem nhanh `out/thumb-chot.png`.
- [x] 3. Lời: đã có trong `script.md`.
- [x] 4. Audio (chủ kênh duyệt 04/12): dự án MCP Studio `fe9b9e175f064fe3bc2a5eb0ab51dbac` (giọng mẫu 07, tốc độ 1,2), 192 clip `Bxx-ii` từ `clips.tsv`. Ghép: `node scripts/vo-mcp.mjs videos/kinh-te-88/0005-vingroup-tao-viec-lam fe9b9e175f064fe3bc2a5eb0ab51dbac` → `assets/vo/B01–B15.m4a`, `assets/vo.json`. Tổng lời 22:56, khoảng lặng 0,45 giây giữa câu. Nghe trong Studio: composition `vingroup-tao-viec-lam-youtube` (thư mục kinh-te-88 › 0005-vingroup-tao-viec-lam), mỗi câu một Sequence tên `Bxx-ii` trùng tên clip. Sửa câu: sửa clip trên dashboard rồi chạy lại lệnh ghép. **DỪNG: nghe duyệt audio.**
- [x] 5. Phân nhịp hình (chủ kênh duyệt 04/12): 129 nhịp trong `beats.ts`, bảng ở mục "Phân nhịp hình". `Video.tsx` dựng `vingroup-tao-viec-lam-youtube` (23:11): nhịp footage đã gắn clip và ảnh thật (ảnh có camera đẩy chậm, góc dưới "Ảnh minh họa"), nhịp neon, giấy, shot là khung tạm ghi mô tả; chuyển cảnh mờ giữa các cụm. **DỪNG: duyệt trong Studio.**
- [ ] 6. Hoàn thiện hình (đang chờ duyệt): cảnh ở `scenes.tsx`, Video.tsx tra theo key `<cụm>-<câu bắt đầu>`.
  - Neon trắng 16:9: chữ chip quét (NText), số lớn (NNums), thanh (NBars), thẻ icon (NCards), lưới người (NGrid), đường số minh họa (NCurve), bảng tổng kết B13 lộ dần (NTable). Cắt giấy: GScene (ảnh `shared/assets/img`, người giấy, thẻ chữ, gạch chéo), ba vòng việc làm (Vong). Mỗi phần hiện đúng câu đang đọc (theo `vo.json`).
  - 7 shot có sẵn (headlines, city-pop-up, 2× cam-track, cam-zoom, hub, timeline-fold): kéo chậm cho chiếm ~75% nhịp (tối đa 2 lần) rồi giữ khung cuối.
  - Chip chữ trên footage (bảng OVER): hook B01 "1.000 người = 1.000 việc làm?" hiện từ giây 0,1; thêm 9 nhịp footage khác.
  - Góp ý 05/12: footage có lớp tối trên và dưới, logo kênh góc trên phải (`shared/brand/LogoKinhTe88.tsx`, logo chữ tự dựng: ô "88" màu nhấn và chữ KINH TẾ). Chuyển cảnh giữa các nhịp: đổi lớp thì quét có vạch neon (0,5 s); neon nối neon, giấy nối giấy thì cảnh mới đẩy vào từ phải; footage nối footage thì hoà mờ. 17 cảnh trước chỉ có chữ đổi sang cảnh có hình: lan ra (NSpread, B04-13), so sánh hai bên (NCompare), vòng phần trăm (NDonut), tảng băng (NIceberg, B08-7), camera lùi (NZoomOut, B06-7), hai vòng giao nhau (NVenn, B11-5), khoảng cách trên thước (NGap, B13-10).
  - Nhạc nền "Moving On" lặp như 0001, âm lượng 0,11. Mức nhạc so với giọng chưa đo (đo ở bước 7).
  - Đã kiểm: tsc, eslint sạch; render 101 khung (mọi nhịp không phải footage + 4 nhịp có chip), sửa thẻ nhỏ, chữ tràn ở B10-14, B11-10, cảnh trống ở B10-7. Chưa xem chuyển động liên tục trong Studio.
  - Số trên hình lấy theo dòng Chữ của `script.md`. Đường cong ở B07, B09, B12-14, B12-20 là số minh họa, có ghi trên hình.
  **DỪNG: duyệt trong Studio.**
- [ ] 7. Xuất và kiểm (ffprobe, loudness), thumbnail, `.srt`, mô tả có mốc chương.

## Cần chốt trước khi tạo audio

1. **Đọc thử tên riêng** (tạo 5–6 clip thử trước khi chạy cả 192): VinCons, VinFast, Vinhomes, Global Centre, Global Gate, Green Paradise, "Form hai mươi ép", ILO, job-years, robot, héc ta. Đọc sai thì chỉ sửa chữ phiên âm trong `clips.tsv`, giữ nguyên `script.md`.
2. **Kỳ báo cáo 20-F:** lời ghi "Form 20-F năm 2025" (29.878 nhân viên) và "năm 2024" (75% linh kiện). Báo cáo 20-F nộp năm 2025 thường là năm tài chính 2024. Cần ghi rõ là năm nộp hay năm tài chính, sửa cả B08, B10, B12.
3. **B14 câu 6–7:** "tuyển thêm một trăm công nhân" rồi "chỉ chuyển tám mươi người cũ" tự mâu thuẫn (đã tuyển thêm 100 thì đã có 100 việc làm mới). Đề xuất: "Hoặc một nhà cung cấp nhận đơn hàng lớn cần một trăm công nhân. Nếu tám mươi người trong số đó là công nhân cũ được chuyển sang, số việc làm tăng thêm chỉ khoảng hai mươi." Chờ chủ kênh chọn.

## Footage (đã tải 04/12/2026, ở `shared/footage/`, nguồn và giấy phép ở `shared/footage/SOURCES.md`)

Clip `.mp4` không vào git: máy khác thiếu thì chép từ Mac (`bash scripts/win.sh push` chép media sang Windows).

| Mã | Loại | Cảnh | Cụm |
|---|---|---|---|
| P01 | Ảnh | Cẩu tháp, công trường cao tầng | B01 |
| F02 | Clip 18s | Hai công nhân buộc thép | B02, B04 |
| F03 | Clip 22s | Công trường có xe bồn bê tông, từ trên cao | B04 |
| F04 | Clip 9s | Xưởng công nghiệp nặng, rót kim loại | B04 |
| F05 | Clip 17s | Múc bún ở quán ven đường | B04 |
| P09 | Ảnh | Cửa hàng nhỏ ở phố Hà Nội | B04 |
| F06 | Clip 9s | Dây chuyền robot nhà máy ô tô | B02, B08 |
| F07 | Clip 8s | Tay robot lắp khung xe | B08, B12 |
| F08 | Clip 7s | Công nhân xưởng cơ khí nhỏ | B09, B11 |
| P06 | Ảnh | Công nhân xưởng may | B09 |
| P07 | Ảnh | Nữ công nhân trong xưởng truyền thống | B11 |
| P02 | Ảnh | Dòng xe máy đông nghịt | B11 |
| P08 | Ảnh | Kỹ thuật viên kiểm tra máy | B12 |
| P05 | Ảnh | Cảng container | B12 |
| P03 | Ảnh | Tòa nhà bê tông đang xây | B12 |
| F11 | Clip 24s | Công nhân đi trong công trường | B07, B15 |
| P04 | Ảnh | Hà Nội về đêm | B15 |

## Nguồn cần ghi vào `assets/SOURCES.md` (chưa có link)

- Lãnh đạo Vinhomes, đầu 12/2026: ~250.000 công nhân hệ sinh thái xây dựng; VinCons ~160.000, mục tiêu 200.000 cơ hữu Q1/2027; Hùng Vương ~20.000, Global Gate Hạ Long ~12.000, Green Paradise Cần Giờ >15.000; "bán đến đâu xây đến đó".
- VinCons, công bố 12/2026: >158.000 nhân sự đến 10/2026, ~141.000 công nhân cơ hữu.
- VinFast Form 20-F: 29.878 nhân viên, 25.389 sản xuất, 92,8% tại Việt Nam; 75% linh kiện (trừ pin) sản xuất hoặc đóng gói tại VN.
- VinFast: ~1.900 nhà cung cấp, >1.100 trực tiếp; tự động hóa xưởng dập ~90%, xưởng sơn ~95% (Hải Phòng).
- ILO, công nghiệp hỗ trợ Việt Nam: >2.200 DN vừa và nhỏ, >86.000 lao động, >90% việc làm ở cấp 2–3; xe máy 85–90% linh kiện do DN nội địa.
- Phép tính trong video (90.000, 100:56, 59.000) là tự tính từ các số trên, ghi "ước tính" trên hình.

## Ghi chú duyệt

- 04/12/2026: tạo thư mục từ lời chủ kênh gửi. Lời giữ nguyên câu chữ, chỉ đổi số sang chữ và tách mỗi câu một đoạn. Hình và Chữ trong `script.md` là bản phác để phân nhịp ở bước 5.

## Phân nhịp hình

Sinh từ `beats.ts`: `node scripts/beats-table.mjs videos/kinh-te-88/0005-vingroup-tao-viec-lam`. Loại: `clip:Fxx` clip thật, `anh:Pxx` ảnh thật, `neon` cảnh Neon trắng riêng, `shot:<id>` shot có sẵn, `giay` cảnh cắt giấy, `vong` hình ba vòng việc làm. Sáu nhịp dài 17–20 giây (B05·2, B06·1, B09·1, B14·6, B14·8, B15·8) là một câu dài hoặc một chuỗi chuyển động liền, bước 6 chia thành nhiều chuyển động bên trong.

| Cụm | Câu | Dài | Loại | Hình |
|---|---|---|---|---|
| B01 | 1 | 7s | anh:P01 | Cẩu tháp. Chip “1.000 người = 1.000 việc làm?” hiện ngay giây đầu |
| B01 | 2 | 8s | clip:F03 | Công trường, xe bồn bê tông từ trên cao: nhà máy, khu đô thị |
| B01 | 3 | 14s | giay | Tờ danh sách “1.000 nhân viên” giữa công trường; quanh đó bật lên công nhân, xe tải, người bán vật liệu |
| B01 | 4 | 4s | giay | Mọi người đứng yên, dấu hỏi lớn: nên đếm bao nhiêu người? |
| B02 | 1–2 | 15s | shot `neon-headlines` | Tin công bố 12/2026 (lãnh đạo Vinhomes): chip quét 250.000 · 160.000 · 200.000 |
| B02 | 3 | 14s | neon | Khối 250.000 người, tô phần 160.000 VinCons; mốc mục tiêu 200.000 cơ hữu Q1/2027 |
| B02 | 4–6 | 13s | neon | 250.000 to giữa khung, rồi dấu ≠ “250.000 việc làm mới” |
| B02 | 7 | 7s | neon | Khối người tách thành nhiều nhóm màu: nhiều nhóm nhân sự khác nhau |
| B02 | 8–10 | 10s | neon | Ba thẻ câu hỏi bật lần lượt: doanh nghiệp? nhà thầu, nhà cung cấp? việc làm thêm? |
| B02 | 11 | 10s | clip:F02+F06 | Chia đôi: công nhân buộc thép | dây chuyền robot ô tô |
| B02 | 12–13 | 10s | clip:F02+F06 | Bên trái sáng (từng giai đoạn thi công), rồi bên phải sáng (mạng lưới cung ứng) |
| B02 | 14 | 10s | giay | Tờ danh sách nhân viên, phía sau hiện đám đông lớn hơn nhiều |
| B03 | 1–2 | 12s | clip:F08 | Xin chào: công nhân trong xưởng |
| B03 | 3–5 | 15s | vong | Ba vòng hiện khung; vòng trong sáng: Trực tiếp, người giấy cầm phiếu lương |
| B03 | 6–7 | 8s | vong | Vòng giữa sáng: Gián tiếp, xưởng và xe tải |
| B03 | 8–9 | 11s | vong | Vòng ngoài sáng: Phát sinh từ tiêu dùng, quán ăn, nhà trọ |
| B03 | 10 | 8s | vong | Tiền xu chảy từ vòng trong ra quán; cửa hàng tuyển thêm người |
| B03 | 11–12 | 16s | vong | Dấu + giữa các vòng bị gạch; người ở vòng giữa nối tới chủ đầu tư |
| B03 | 13 | 5s | giay | Một người giấy bị đóng hai con dấu: đếm trùng |
| B04 | 1–2 | 6s | shot `intro-city-pop-up` | Khu đô thị giấy bật lên: không xuất hiện sau một đêm |
| B04 | 3 | 10s | clip:F02 | Công nhân buộc thép: chuẩn bị mặt bằng, thi công, hoàn thiện |
| B04 | 4–6 | 15s | shot `neon-cam-track` | Camera lia dừng: Chủ đầu tư → Nhà thầu → Công nhân, kỹ sư → Vật liệu |
| B04 | 7 | 11s | neon | Bốn thẻ vật liệu: thép, xi măng và bê tông, kính, dây điện |
| B04 | 8–9 | 9s | clip:F04 | Rót kim loại: vật liệu phải được sản xuất ở nơi khác |
| B04 | 10–12 | 15s | neon | Đơn hàng thép đi từ nhà thầu tới nhà máy thép; nhà máy tăng ca, thêm người |
| B04 | 13–14 | 10s | neon | Đường nối dài “hàng trăm km”; vòng Gián tiếp sáng |
| B04 | 15–16 | 14s | clip:F05 | Quán bún ven đường: công nhân chi tiêu, vòng tiêu dùng sáng |
| B04 | 17 | 11s | anh:P09 | Cửa hàng nhỏ gần công trường; tờ hợp đồng trống tên bị gạch |
| B05 | 1 | 5s | clip:F11 | Công nhân trong công trường: quy mô không hề nhỏ |
| B05 | 2 | 18s | neon | Bản đồ Việt Nam, ghim 1: Hùng Vương (Vinhomes Global Centre) ~20.000 |
| B05 | 3–4 | 12s | neon | Ghim 2: Global Gate Hạ Long ~12.000 · ghim 3: Green Paradise Cần Giờ >15.000 |
| B05 | 5–6 | 16s | neon | Ba thẻ số, dấu + bị gạch: không cộng dồn, lực lượng đổi theo thời gian |
| B05 | 7 | 6s | clip:F03 | Công trường từ trên cao: quy mô một dự án đô thị lớn |
| B06 | 1–2 | 20s | neon | Thanh 250.000 tách 160.000 VinCons + 90.000 đơn vị khác |
| B06 | 3 | 9s | neon | Lưới 100 người VinCons cạnh 56 người nhạt; callout 100 : 56 |
| B06 | 4 | 8s | neon | Nhãn: ước tính quy mô, không phải hệ số việc làm mới |
| B06 | 5–6 | 11s | giay | 56 người tách thành nhà thầu, cung ứng, thi công; vài người sang dự án khác |
| B06 | 7 | 12s | neon | Camera lùi ra: chỉ đếm một công ty thì bỏ sót phần lớn ngoài khung |
| B07 | 1–2 | 7s | clip:F11 | Công nhân đi trong công trường: việc làm xây dựng khác nhà máy |
| B07 | 3–5 | 14s | shot `neon-cam-zoom` | Đường nhân lực hình núi: khởi công → cao điểm → bàn giao (số minh họa) |
| B07 | 6 | 6s | giay | Người giấy xách vali sang công trường khác |
| B07 | 7 | 6s | neon | Hai cột: người từng tham gia ≠ việc làm được duy trì |
| B07 | 8 | 7s | giay | Lịch lật hai năm cạnh một chiếc ghế: năm việc làm (job-years) |
| B07 | 9–10 | 10s | giay | 1 vị trí × 2 năm = 2 năm việc làm, không phải hai người |
| B07 | 11–12 | 13s | neon | Đỉnh hàng chục nghìn người, rơi xuống sau bàn giao |
| B07 | 13 | 8s | neon | Tô diện tích dưới đường: cả vòng đời dự án |
| B08 | 1–3 | 14s | clip:F06 | Dây chuyền robot: sang sản xuất công nghiệp |
| B08 | 4–5 | 16s | neon | Báo cáo 20-F: 29.878 nhân viên, 25.389 sản xuất |
| B08 | 6 | 5s | neon | Vòng 92,8% tại Việt Nam |
| B08 | 7 | 8s | neon | “Khoảng 30.000 người” trong một khung hẹp |
| B08 | 8–9 | 12s | shot `neon-hub` | Ô tô ở tâm, chấm nhà cung cấp nổ ra tới ~1.900, >1.100 trực tiếp |
| B09 | 1–3 | 17s | shot `intro-paper-breakdown` | Ô tô giấy tách lớp: ghế, kính, lốp, dây điện |
| B09 | 4–5 | 8s | anh:P06 | Xưởng may: nhà cung cấp ghế, công nhân, kỹ sư, kho vận |
| B09 | 6–7 | 12s | shot `neon-cam-track` | Camera lia xuống tầng: nhà máy → cấp 1 ghế → cấp 2 vải, thép, nhựa → cấp 3 |
| B09 | 8 | 8s | neon | Camera lùi ra thấy cả cây tầng |
| B09 | 9–10 | 11s | neon | Hai đường: công trường (núi ngắn, theo địa điểm) vs nhà máy |
| B09 | 11 | 10s | neon | Đường nhà máy dài, đều qua nhiều năm |
| B09 | 12–13 | 13s | clip:F08 | Xưởng cơ khí: nhà cung cấp phục vụ nhiều nhà máy |
| B09 | 14 | 6s | neon | Xưởng nối mũi tên sang hai khách hàng khác |
| B10 | 1–2 | 13s | neon | Chip quét câu hỏi: việc làm ở Việt Nam hay giá trị ở nước ngoài? Nội địa hóa |
| B10 | 3–4 | 15s | neon | Thanh 75% linh kiện xe điện (trừ pin) sản xuất hoặc đóng gói tại VN · 20-F |
| B10 | 5–6 | 10s | shot `neon-cam-focus` | Thanh 75% lùi nhoè, thẻ “ai sở hữu? ai làm chủ công nghệ?” vào nét |
| B10 | 7 | 8s | giay | Nhà máy giấy dán nhãn “công ty nước ngoài” ở Hải Phòng, công nhân Việt Nam vào làm |
| B10 | 8–9 | 9s | clip:F08 | Công nhân làm việc: vẫn tạo việc làm trong nước |
| B10 | 10 | 15s | neon | Nguyên liệu, công nghệ chảy vào từ ngoài biên; nhánh lan tỏa nội địa mỏng |
| B10 | 11–12 | 11s | neon | Ba thẻ lệch nhau: sản xuất tại VN · doanh nghiệp VN · giá trị giữ lại |
| B10 | 13 | 9s | neon | Nhiều việc làm, ít doanh nghiệp nội địa đủ mạnh |
| B10 | 14–15 | 12s | giay | Cái cân: bên trái hàng trăm nghìn lao động, nhiều đơn hàng |
| B10 | 16 | 12s | giay | Bên phải: độ sâu lan tỏa, cân nghiêng |
| B11 | 1 | 13s | anh:P07 | Xưởng truyền thống + số ILO: >2.200 DN vừa và nhỏ, >86.000 lao động |
| B11 | 2 | 8s | neon | >90% việc làm ở nhà cung cấp cấp 2–3: đáy cây tầng phình to |
| B11 | 3 | 9s | clip:F08 | Xưởng nhỏ không tên |
| B11 | 4 | 7s | neon | Chiếc xe ở trên, phía sau hàng trăm ô xưởng nhỏ |
| B11 | 5–6 | 14s | neon | Khung chữ: ngành công nghiệp hỗ trợ ≠ chuỗi cung ứng VinFast |
| B11 | 7 | 6s | neon | Thẻ “năng lực nhà cung cấp nội địa” sáng |
| B11 | 8 | 9s | anh:P02 | Dòng xe máy: nhìn lại ngành xe máy Việt Nam |
| B11 | 9 | 7s | shot `intro-timeline-fold` | Dòng thời gian xe máy giấy: linh kiện đơn giản |
| B11 | 10 | 11s | shot `intro-timeline-fold` | Linh kiện nội địa đổi màu dần: công đoạn phức tạp hơn |
| B11 | 11 | 10s | neon | Thanh 85–90% linh kiện xe máy do DN nội địa cung ứng · ILO |
| B11 | 12–13 | 13s | neon | Xe máy cạnh ô tô: ô tô nhiều linh kiện, yêu cầu cao hơn hẳn |
| B11 | 14 | 7s | clip:F06 | Nhà máy lớn không tự động tạo hệ sinh thái |
| B11 | 15 | 10s | neon | Bốn thẻ: năng lực, công nghệ, vốn, đơn hàng ổn định (thẻ cuối sáng) |
| B12 | 1–2 | 8s | neon | Ba thẻ 1-2-3 úp; mở thẻ 1: tự động hóa |
| B12 | 3 | 6s | clip:F07 | Tay robot lắp khung xe |
| B12 | 4 | 10s | neon | Hai thanh: xưởng dập ~90%, xưởng sơn ~95% |
| B12 | 5 | 7s | clip:F06 | Robot làm phần lớn thao tác |
| B12 | 6–7 | 12s | neon | Vẫn còn >25.000 nhân viên sản xuất |
| B12 | 8–9 | 11s | anh:P08 | Kỹ thuật viên kiểm tra máy: cơ cấu công việc đổi |
| B12 | 10 | 10s | giay | Người giấy đổi áo từ thợ tay sang kỹ sư: loại việc, không chỉ số lượng |
| B12 | 11–12 | 12s | anh:P05 | Cảng container: thẻ 2, phụ thuộc nhập khẩu |
| B12 | 13 | 9s | neon | Luồng đơn hàng ở lại trong nước, nhiều xưởng sáng lên |
| B12 | 14–15 | 12s | neon | Thẻ 3, nhu cầu thị trường: kim công suất cao, kim sản lượng thấp |
| B12 | 16–17 | 12s | anh:P03 | Tòa nhà đang xây: xây vượt nhu cầu thành gánh nặng |
| B12 | 18 | 7s | giay | Xây theo nhu cầu: nhân lực, vật liệu phân bổ vừa |
| B12 | 19 | 14s | giay | Bảng “bán đến đâu xây đến đó” (Vinhomes, 12/2026), tòa nhà cao theo số căn đã bán |
| B12 | 20 | 9s | neon | Hai thanh: quy mô công bố vs tốc độ triển khai thực tế |
| B13 | 1–2 | 8s | neon | Vậy là bao nhiêu? Hai thẻ: Cách 1 · Cách 2 |
| B13 | 3 | 6s | neon | Thẻ Cách 1 sáng: đếm người đang làm |
| B13 | 4–5 | 14s | neon | Bảng tổng kết, cột Xây dựng, camera lia: 250.000 → VinCons 160.000 |
| B13 | 6 | 9s | neon | Dòng: ≈ 90.000 ngoài VinCons (ước tính) |
| B13 | 7 | 16s | neon | Dòng: VinCons >158.000 nhân sự, ~141.000 công nhân cơ hữu (10/2026) |
| B13 | 8 | 7s | neon | Dòng: mục tiêu 200.000 cơ hữu Q1/2027 |
| B13 | 9 | 10s | neon | Khoảng cách ~59.000 |
| B13 | 10 | 8s | neon | Nhãn: phép tính, không phải 59.000 việc làm mới |
| B13 | 11–12 | 13s | neon | Cột Ô tô: ~30.000, >25.000 sản xuất, ~1.900 nhà cung cấp |
| B13 | 13 | 6s | neon | Camera lùi ra thấy cả bảng |
| B13 | 14–15 | 11s | neon | Dấu Σ định kéo xuống dưới bảng, bị gạch |
| B13 | 16 | 8s | neon | Mỗi dòng gắn nhãn kỳ, phạm vi khác nhau |
| B14 | 1–2 | 9s | neon | Thẻ Cách 2 sáng: việc làm thực sự tăng thêm |
| B14 | 3–5 | 13s | giay | Người giấy bước từ “Công ty A” sang “VinCons”; bên A một ghế trống, bộ đếm nền kinh tế đứng yên |
| B14 | 6–7 | 17s | giay | Xưởng nhà cung cấp 100 ghế, 80 ghế là người cũ chuyển sang |
| B14 | 8 | 19s | neon | Bốn ô dữ liệu cần biết, ô cuối: nếu không có đơn hàng thì sao? |
| B14 | 9 | 5s | neon | Mô hình tác động việc làm, hệ số lan tỏa |
| B14 | 10 | 10s | neon | 250.000 ≠ 250.000 việc làm mới |
| B14 | 11 | 8s | clip:F03 | Công trường: quy mô lực lượng được kết nối và huy động |
| B14 | 12 | 8s | clip:F06 | Nhà máy ô tô: ~30.000 nhân viên trực tiếp, hàng nghìn nhà cung cấp |
| B14 | 13 | 10s | vong | Ba vòng của VinFast, vòng ngoài mờ: chưa đủ dữ liệu công khai |
| B15 | 1 | 6s | giay | Tờ danh sách “1.000 nhân viên” của B01 quay lại |
| B15 | 2 | 7s | clip:F06 | Nhà máy: không chỉ bao nhiêu công nhân bước vào mỗi ngày |
| B15 | 3 | 6s | anh:P01 | Khu đô thị: không chỉ đếm người quản lý dự án |
| B15 | 4 | 10s | vong | Ba vòng bao quanh: nhà thầu, nhà cung cấp, vận tải, vật liệu, dịch vụ |
| B15 | 5 | 8s | neon | Một con số lớn, dấu hỏi lớn đè lên |
| B15 | 6 | 10s | neon | Ba cột: đang tham gia · được duy trì · thực sự tăng thêm |
| B15 | 7 | 8s | clip:F11 | Công nhân trong công trường |
| B15 | 8–10 | 17s | neon | Ba câu hỏi bằng chip lần lượt: bao nhiêu DN Việt lớn lên? việc làm ổn định hơn? còn lại sau dự án? |
| B15 | 11 | 6s | clip:F02 | Công nhân buộc thép: một công trình rất lớn |
| B15 | 12 | 13s | giay | Xưởng nhỏ tự nối mũi tên sang khách hàng mới, tách khỏi tập đoàn |
| B15 | 13 | 11s | neon | Huy động cho một dự án → hệ sinh thái tạo việc làm lâu dài |
| B15 | 14 | 8s | anh:P04 | Hà Nội về đêm, giữ hình sau lời cuối |
