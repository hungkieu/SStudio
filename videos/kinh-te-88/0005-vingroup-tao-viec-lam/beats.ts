// Phân nhịp hình 0005 (bước 5). Nguồn duy nhất: Video.tsx dựng Sequence từ đây, bảng trong TASKS.md sinh từ đây
// (`node scripts/beats-table.mjs videos/kinh-te-88/0005-vingroup-tao-viec-lam`).
// Mỗi nhịp: [cụm, câu bắt đầu, loại, hình]. Nhịp kéo tới câu trước nhịp sau (hoặc hết cụm); thời điểm lấy từ vo.json.
// Loại (luật ở SPEC, mục "Phong cách hình"):
//   clip:Fxx = clip thật trong shared/footage, clip:Fxx+Fyy = chia đôi hai clip; anh:Pxx = ảnh thật, camera đẩy chậm
//   neon = cảnh Neon trắng riêng; shot:<id> = shot có sẵn trong shared/shots; giay = cảnh cắt giấy; vong = hình ba vòng việc làm (dựng một lần, đổi props)
export type Beat = readonly [block: string, from: number, kind: string, desc: string];

export const BEATS: readonly Beat[] = [
  // B01 · Nên đếm bao nhiêu người?
  ["B01", 1, "anh:P01", "Cẩu tháp. Chip “1.000 người = 1.000 việc làm?” hiện ngay giây đầu"],
  ["B01", 2, "clip:F03", "Công trường, xe bồn bê tông từ trên cao: nhà máy, khu đô thị"],
  ["B01", 3, "giay", "Tờ danh sách “1.000 nhân viên” giữa công trường; quanh đó bật lên công nhân, xe tải, người bán vật liệu"],
  ["B01", 4, "giay", "Mọi người đứng yên, dấu hỏi lớn: nên đếm bao nhiêu người?"],

  // B02 · Hai trăm năm mươi nghìn người
  ["B02", 1, "shot:neon-headlines", "Tin công bố 12/2026 (lãnh đạo Vinhomes): chip quét 250.000 · 160.000 · 200.000"],
  ["B02", 3, "neon", "Khối 250.000 người, tô phần 160.000 VinCons; mốc mục tiêu 200.000 cơ hữu Q1/2027"],
  ["B02", 4, "neon", "250.000 to giữa khung, rồi dấu ≠ “250.000 việc làm mới”"],
  ["B02", 7, "neon", "Khối người tách thành nhiều nhóm màu: nhiều nhóm nhân sự khác nhau"],
  ["B02", 8, "neon", "Ba thẻ câu hỏi bật lần lượt: doanh nghiệp? nhà thầu, nhà cung cấp? việc làm thêm?"],
  ["B02", 11, "clip:F02+F06", "Chia đôi: công nhân buộc thép | dây chuyền robot ô tô"],
  ["B02", 12, "clip:F02+F06", "Bên trái sáng (từng giai đoạn thi công), rồi bên phải sáng (mạng lưới cung ứng)"],
  ["B02", 14, "giay", "Tờ danh sách nhân viên, phía sau hiện đám đông lớn hơn nhiều"],

  // B03 · Ba loại việc làm
  ["B03", 1, "clip:F08", "Xin chào: công nhân trong xưởng"],
  ["B03", 3, "vong", "Ba vòng hiện khung; vòng trong sáng: Trực tiếp, người giấy cầm phiếu lương"],
  ["B03", 6, "vong", "Vòng giữa sáng: Gián tiếp, xưởng và xe tải"],
  ["B03", 8, "vong", "Vòng ngoài sáng: Phát sinh từ tiêu dùng, quán ăn, nhà trọ"],
  ["B03", 10, "vong", "Tiền xu chảy từ vòng trong ra quán; cửa hàng tuyển thêm người"],
  ["B03", 11, "vong", "Dấu + giữa các vòng bị gạch; người ở vòng giữa nối tới chủ đầu tư"],
  ["B03", 13, "giay", "Một người giấy bị đóng hai con dấu: đếm trùng"],

  // B04 · Một công trường kéo việc làm đi xa
  ["B04", 1, "shot:intro-city-pop-up", "Khu đô thị giấy bật lên: không xuất hiện sau một đêm"],
  ["B04", 3, "clip:F02", "Công nhân buộc thép: chuẩn bị mặt bằng, thi công, hoàn thiện"],
  ["B04", 4, "shot:neon-cam-track", "Camera lia dừng: Chủ đầu tư → Nhà thầu → Công nhân, kỹ sư → Vật liệu"],
  ["B04", 7, "neon", "Bốn thẻ vật liệu: thép, xi măng và bê tông, kính, dây điện"],
  ["B04", 8, "clip:F04", "Rót kim loại: vật liệu phải được sản xuất ở nơi khác"],
  ["B04", 10, "neon", "Đơn hàng thép đi từ nhà thầu tới nhà máy thép; nhà máy tăng ca, thêm người"],
  ["B04", 13, "neon", "Đường nối dài “hàng trăm km”; vòng Gián tiếp sáng"],
  ["B04", 15, "clip:F05", "Quán bún ven đường: công nhân chi tiêu, vòng tiêu dùng sáng"],
  ["B04", 17, "anh:P09", "Cửa hàng nhỏ gần công trường; tờ hợp đồng trống tên bị gạch"],

  // B05 · Ba công trường, ba con số
  ["B05", 1, "clip:F11", "Công nhân trong công trường: quy mô không hề nhỏ"],
  ["B05", 2, "neon", "Thẻ 1: Hùng Vương (Vinhomes Global Centre) ~20.000"],
  ["B05", 3, "neon", "Thẻ 2: Global Gate Hạ Long ~12.000 · thẻ 3: Green Paradise Cần Giờ >15.000"],
  ["B05", 5, "neon", "Ba thẻ số, dấu + bị gạch: không cộng dồn, lực lượng đổi theo thời gian"],
  ["B05", 7, "clip:F03", "Công trường từ trên cao: quy mô một dự án đô thị lớn"],

  // B06 · Ngoài VinCons còn bao nhiêu người?
  ["B06", 1, "neon", "Thanh 250.000 tách 160.000 VinCons + 90.000 đơn vị khác"],
  ["B06", 3, "neon", "Lưới 100 người VinCons cạnh 56 người nhạt; callout 100 : 56"],
  ["B06", 4, "neon", "Nhãn: ước tính quy mô, không phải hệ số việc làm mới"],
  ["B06", 5, "giay", "56 người tách thành nhà thầu, cung ứng, thi công; vài người sang dự án khác"],
  ["B06", 7, "neon", "Camera lùi ra: chỉ đếm một công ty thì bỏ sót phần lớn ngoài khung"],

  // B07 · Việc làm có thời hạn
  ["B07", 1, "clip:F11", "Công nhân đi trong công trường: việc làm xây dựng khác nhà máy"],
  ["B07", 3, "shot:neon-cam-zoom", "Đường nhân lực hình núi: khởi công → cao điểm → bàn giao (số minh họa)"],
  ["B07", 6, "giay", "Người giấy xách vali sang công trường khác"],
  ["B07", 7, "neon", "Hai cột: người từng tham gia ≠ việc làm được duy trì"],
  ["B07", 8, "giay", "Lịch lật hai năm cạnh một chiếc ghế: năm việc làm (job-years)"],
  ["B07", 9, "giay", "1 vị trí × 2 năm = 2 năm việc làm, không phải hai người"],
  ["B07", 11, "neon", "Đỉnh hàng chục nghìn người, rơi xuống sau bàn giao"],
  ["B07", 13, "neon", "Tô diện tích dưới đường: cả vòng đời dự án"],

  // B08 · VinFast: ba mươi nghìn người
  ["B08", 1, "clip:F06", "Dây chuyền robot: sang sản xuất công nghiệp"],
  ["B08", 4, "neon", "Báo cáo 20-F: 29.878 nhân viên, 25.389 sản xuất"],
  ["B08", 6, "neon", "Vòng 92,8% tại Việt Nam"],
  ["B08", 7, "neon", "“Khoảng 30.000 người” trong một khung hẹp"],
  ["B08", 8, "shot:neon-hub", "Ô tô ở tâm, chấm nhà cung cấp nổ ra tới ~1.900, >1.100 trực tiếp"],

  // B09 · Một chiếc xe đi qua nhiều tầng doanh nghiệp
  ["B09", 1, "giay", "Nhà máy giấy, quanh đó bật ra các thẻ bộ phận: ghế, kính, lốp, dây điện, điện tử"],
  ["B09", 4, "anh:P06", "Xưởng may: nhà cung cấp ghế, công nhân, kỹ sư, kho vận"],
  ["B09", 6, "shot:neon-cam-track", "Camera lia xuống tầng: nhà máy → cấp 1 ghế → cấp 2 vải, thép, nhựa → cấp 3"],
  ["B09", 8, "neon", "Camera lùi ra thấy cả cây tầng"],
  ["B09", 9, "neon", "Hai đường: công trường (núi ngắn, theo địa điểm) vs nhà máy"],
  ["B09", 11, "neon", "Đường nhà máy dài, đều qua nhiều năm"],
  ["B09", 12, "clip:F08", "Xưởng cơ khí: nhà cung cấp phục vụ nhiều nhà máy"],
  ["B09", 14, "neon", "Xưởng nối mũi tên sang hai khách hàng khác"],

  // B10 · Sản xuất tại Việt Nam, doanh nghiệp Việt Nam
  ["B10", 1, "neon", "Chip quét câu hỏi: việc làm ở Việt Nam hay giá trị ở nước ngoài? Nội địa hóa"],
  ["B10", 3, "neon", "Thanh 75% linh kiện xe điện (trừ pin) sản xuất hoặc đóng gói tại VN · 20-F"],
  ["B10", 5, "neon", "Thẻ linh kiện “sản xuất tại VN”, hai câu hỏi: ai sở hữu? ai làm chủ công nghệ?"],
  ["B10", 7, "giay", "Nhà máy giấy dán nhãn “công ty nước ngoài” ở Hải Phòng, công nhân Việt Nam vào làm"],
  ["B10", 8, "clip:F08", "Công nhân làm việc: vẫn tạo việc làm trong nước"],
  ["B10", 10, "neon", "Nguyên liệu, công nghệ chảy vào từ ngoài biên; nhánh lan tỏa nội địa mỏng"],
  ["B10", 11, "neon", "Ba thẻ lệch nhau: sản xuất tại VN · doanh nghiệp VN · giá trị giữ lại"],
  ["B10", 13, "neon", "Nhiều việc làm, ít doanh nghiệp nội địa đủ mạnh"],
  ["B10", 14, "giay", "Cái cân: bên trái hàng trăm nghìn lao động, nhiều đơn hàng"],
  ["B10", 16, "giay", "Bên phải: độ sâu lan tỏa, cân nghiêng"],

  // B11 · Những nhà cung cấp ít ai biết tên
  ["B11", 1, "anh:P07", "Xưởng truyền thống + số ILO: >2.200 DN vừa và nhỏ, >86.000 lao động"],
  ["B11", 2, "neon", ">90% việc làm ở nhà cung cấp cấp 2–3: đáy cây tầng phình to"],
  ["B11", 3, "clip:F08", "Xưởng nhỏ không tên"],
  ["B11", 4, "neon", "Chiếc xe ở trên, phía sau hàng trăm ô xưởng nhỏ"],
  ["B11", 5, "neon", "Khung chữ: ngành công nghiệp hỗ trợ ≠ chuỗi cung ứng VinFast"],
  ["B11", 7, "neon", "Thẻ “năng lực nhà cung cấp nội địa” sáng"],
  ["B11", 8, "anh:P02", "Dòng xe máy: nhìn lại ngành xe máy Việt Nam"],
  ["B11", 9, "shot:intro-timeline-fold", "Dòng thời gian xe máy giấy: linh kiện đơn giản"],
  ["B11", 10, "giay", "Từ linh kiện đơn giản tới công đoạn phức tạp: thẻ linh kiện đổi màu dần"],
  ["B11", 11, "neon", "Thanh 85–90% linh kiện xe máy do DN nội địa cung ứng · ILO"],
  ["B11", 12, "neon", "Xe máy cạnh ô tô: ô tô nhiều linh kiện, yêu cầu cao hơn hẳn"],
  ["B11", 14, "clip:F06", "Nhà máy lớn không tự động tạo hệ sinh thái"],
  ["B11", 15, "neon", "Bốn thẻ: năng lực, công nghệ, vốn, đơn hàng ổn định (thẻ cuối sáng)"],

  // B12 · Ba giới hạn
  ["B12", 1, "neon", "Ba thẻ 1-2-3 úp; mở thẻ 1: tự động hóa"],
  ["B12", 3, "clip:F07", "Tay robot lắp khung xe"],
  ["B12", 4, "neon", "Hai thanh: xưởng dập ~90%, xưởng sơn ~95%"],
  ["B12", 5, "clip:F06", "Robot làm phần lớn thao tác"],
  ["B12", 6, "neon", "Vẫn còn >25.000 nhân viên sản xuất"],
  ["B12", 8, "anh:P08", "Kỹ thuật viên kiểm tra máy: cơ cấu công việc đổi"],
  ["B12", 10, "giay", "Người giấy đổi áo từ thợ tay sang kỹ sư: loại việc, không chỉ số lượng"],
  ["B12", 11, "anh:P05", "Cảng container: thẻ 2, phụ thuộc nhập khẩu"],
  ["B12", 13, "neon", "Luồng đơn hàng ở lại trong nước, nhiều xưởng sáng lên"],
  ["B12", 14, "neon", "Thẻ 3, nhu cầu thị trường: kim công suất cao, kim sản lượng thấp"],
  ["B12", 16, "anh:P03", "Tòa nhà đang xây: xây vượt nhu cầu thành gánh nặng"],
  ["B12", 18, "giay", "Xây theo nhu cầu: nhân lực, vật liệu phân bổ vừa"],
  ["B12", 19, "giay", "Bảng “bán đến đâu xây đến đó” (Vinhomes, 12/2026), tòa nhà cao theo số căn đã bán"],
  ["B12", 20, "neon", "Hai thanh: quy mô công bố vs tốc độ triển khai thực tế"],

  // B13 · Cách thứ nhất: đếm người
  ["B13", 1, "neon", "Vậy là bao nhiêu? Hai thẻ: Cách 1 · Cách 2"],
  ["B13", 3, "neon", "Thẻ Cách 1 sáng: đếm người đang làm"],
  ["B13", 4, "neon", "Bảng tổng kết, cột Xây dựng, camera lia: 250.000 → VinCons 160.000"],
  ["B13", 6, "neon", "Dòng: ≈ 90.000 ngoài VinCons (ước tính)"],
  ["B13", 7, "neon", "Dòng: VinCons >158.000 nhân sự, ~141.000 công nhân cơ hữu (10/2026)"],
  ["B13", 8, "neon", "Dòng: mục tiêu 200.000 cơ hữu Q1/2027"],
  ["B13", 9, "neon", "Khoảng cách ~59.000"],
  ["B13", 10, "neon", "Nhãn: phép tính, không phải 59.000 việc làm mới"],
  ["B13", 11, "neon", "Cột Ô tô: ~30.000, >25.000 sản xuất, ~1.900 nhà cung cấp"],
  ["B13", 13, "neon", "Camera lùi ra thấy cả bảng"],
  ["B13", 14, "neon", "Dấu Σ định kéo xuống dưới bảng, bị gạch"],
  ["B13", 16, "neon", "Mỗi dòng gắn nhãn kỳ, phạm vi khác nhau"],

  // B14 · Cách thứ hai: việc làm thực sự tăng thêm
  ["B14", 1, "neon", "Thẻ Cách 2 sáng: việc làm thực sự tăng thêm"],
  ["B14", 3, "giay", "Người giấy bước từ “Công ty A” sang “VinCons”; bên A một ghế trống, bộ đếm nền kinh tế đứng yên"],
  ["B14", 6, "giay", "Xưởng nhà cung cấp 100 ghế, 80 ghế là người cũ chuyển sang"],
  ["B14", 8, "neon", "Bốn ô dữ liệu cần biết, ô cuối: nếu không có đơn hàng thì sao?"],
  ["B14", 9, "neon", "Mô hình tác động việc làm, hệ số lan tỏa"],
  ["B14", 10, "neon", "250.000 ≠ 250.000 việc làm mới"],
  ["B14", 11, "clip:F03", "Công trường: quy mô lực lượng được kết nối và huy động"],
  ["B14", 12, "clip:F06", "Nhà máy ô tô: ~30.000 nhân viên trực tiếp, hàng nghìn nhà cung cấp"],
  ["B14", 13, "vong", "Ba vòng của VinFast, vòng ngoài mờ: chưa đủ dữ liệu công khai"],

  // B15 · Câu hỏi đáng hỏi hơn
  ["B15", 1, "giay", "Tờ danh sách “1.000 nhân viên” của B01 quay lại"],
  ["B15", 2, "clip:F06", "Nhà máy: không chỉ bao nhiêu công nhân bước vào mỗi ngày"],
  ["B15", 3, "anh:P01", "Khu đô thị: không chỉ đếm người quản lý dự án"],
  ["B15", 4, "vong", "Ba vòng bao quanh: nhà thầu, nhà cung cấp, vận tải, vật liệu, dịch vụ"],
  ["B15", 5, "neon", "Một con số lớn, dấu hỏi lớn đè lên"],
  ["B15", 6, "neon", "Ba cột: đang tham gia · được duy trì · thực sự tăng thêm"],
  ["B15", 7, "clip:F11", "Công nhân trong công trường"],
  ["B15", 8, "neon", "Ba câu hỏi bằng chip lần lượt: bao nhiêu DN Việt lớn lên? việc làm ổn định hơn? còn lại sau dự án?"],
  ["B15", 11, "clip:F02", "Công nhân buộc thép: một công trình rất lớn"],
  ["B15", 12, "giay", "Xưởng nhỏ tự nối mũi tên sang khách hàng mới, tách khỏi tập đoàn"],
  ["B15", 13, "neon", "Huy động cho một dự án → hệ sinh thái tạo việc làm lâu dài"],
  ["B15", 14, "anh:P04", "Hà Nội về đêm, giữ hình sau lời cuối"],
];
