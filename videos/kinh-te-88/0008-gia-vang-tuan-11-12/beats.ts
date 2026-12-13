// Phân nhịp hình 0008 (bước 5). Nguồn duy nhất: Video.tsx dựng Sequence từ đây, bảng in bằng
// `node scripts/beats-table.mjs videos/kinh-te-88/0008-gia-vang-tuan-11-12`.
// Mỗi nhịp: [cụm, câu bắt đầu, loại, hình]. Nhịp kéo tới câu trước nhịp sau (hoặc hết cụm); thời điểm lấy từ vo.json.
// Cảnh tra theo khoá "Bxx-câu" trong scenes.tsx; nhiều nhịp liền nhau dùng chung một cảnh thì hình nối liền.
// B00 (cold open, không lời) không nằm ở đây: Video.tsx giữ cố định COLD giây.
// Loại (script.md): A = nến 4 giờ 1/12–11/12 · B = nến ngày từ tháng 8 · C = thẻ tin · D = ống nước dự trữ · chu = chữ lớn giữa khung · ket = khung kết
export type Beat = readonly [block: string, from: number, kind: string, desc: string];

export const BEATS: readonly Beat[] = [
  // B01 · Mở đầu (cuối cụm nghỉ 3,5 s)
  ["B01", 1, "A", "Cả tuần: chip −1,7%, hai vạch tập trước 3.880 / 3.630; khoanh đỉnh ~3.850 sát vạch trên, đáy 3.641 sát vạch dưới, nhãn đóng cửa 3.730"],
  ["B01", 5, "C", "Hai thẻ: +0,25 Fed tăng lãi suất · 10 tỷ USD Fed mua trong 1 tháng, dấu hỏi giữa"],
  ["B01", 6, "chu", "Tăng lãi suất mà lại bơm tiền? Nghỉ 3 s, nhạc lên"],

  // B02 · Đầu tuần: chờ Fed
  ["B02", 1, "A", "Camera vào 7–9/12, khoanh đỉnh 3.823, cao nhất từ 18/11"],

  // B03 · Fed tăng lãi suất
  ["B03", 1, "C", "+0,25 → 4,00–4,25%, bậc thang 2026 (tháng 9 lên · tháng 10 đứng · tháng 12 lên), phiếu 12–0"],
  ["B03", 3, "C", "Dự tính cuối năm sau 4,1% → 4,6%; 18 chấm: 9 người hai lần · 8 người ba lần · 1 khác"],

  // B04 · Vọt lên rồi quay đầu
  ["B04", 1, "A", "Camera vào nến Fed 10/12: chip đô la lên rồi bị bán, cột vọt +100 USD trong ~3 giờ lên ~3.850"],
  ["B04", 5, "B", "Nến ngày: nến thứ Năm nhấn chìm nến thứ Tư (khoanh cả hai), đường xu hướng từ 25/11 bị cắt, chỗ cắt chớp"],

  // B05 · Lạm phát
  ["B05", 1, "C", "Ba thẻ: −0,1% so với tháng 10 · 3,7% so với cùng kỳ · lõi 2,9% (tháng 9: 2,6%)"],
  ["B05", 5, "C", "Xăng −8,6% che Thực phẩm +0,5%: tấm giấy xăng phủ rồi lật ra"],
  ["B05", 7, "C", "Đồng hồ đo ~80%: khả năng Fed tăng tiếp cuối tháng 1"],

  // B06 · Thứ Sáu: rơi rồi hồi
  ["B06", 1, "A", "Camera vào thứ Sáu: khoanh đáy 3.641, vạch 3.630 sáng ngay dưới; chip lợi suất, đô la hạ nhiệt · cổ phiếu công nghệ bị bán"],
  ["B06", 4, "A", "Nến hồi về 3.730, vạch đo từ đóng tuần trước 3.795: −65 USD"],

  // B07 · Trong nước
  ["B07", 1, "C", "Thẻ SJC mua 131,3 / bán 135,3; hai cột SJC và thế giới quy đổi ~118, khoảng chênh ~17 triệu tô vàng"],

  // B08 · Câu hỏi tiêu đề, RMP là gì
  ["B08", 1, "chu", "Fed có đang bơm tiền?"],
  ["B08", 2, "C", "Dải lịch 14/12 → 14/1, thẻ ≈10 tỷ USD tín phiếu kho bạc · kỳ hạn dưới 1 năm"],
  ["B08", 4, "C", "RMP = Reserve Management Purchases → Mua để quản lý dự trữ"],
  ["B08", 5, "C", "Hai bàn đạp: Phanh · tăng lãi suất (thứ Tư) / Ga · mua trái phiếu (thứ Sáu)"],

  // B09 · Dự trữ: nước trong ống
  ["B09", 1, "D", "Bốn quầy ngân hàng, ống xuống bể Fed; nhãn Dự trữ = tiền ngân hàng gửi ở Fed"],
  ["B09", 5, "D", "Ống ngang nối các ngân hàng, túi tiền chảy; nước cạn: túi kẹt, nhãn lãi vay qua đêm vọt lên"],

  // B10 · Vì sao nước cạn lúc này
  ["B10", 1, "D", "Chip Cuối năm rồi Tháng 4 · thuế; nhánh ống dẫn nước sang bể Bộ Tài chính Mỹ, mực nước ống chính hạ"],
  ["B10", 5, "C", "Dấu hiệu cuối tháng 11: +0,13 điểm % lãi qua đêm trên lãi dự trữ · 65 tỷ USD vay cửa thường trực trong 2 ngày"],

  // B11 · Fed thêm nước
  ["B11", 1, "D", "Máy bơm bên bể Fed chạy, nước dâng lại, túi tiền chảy tiếp"],
  ["B11", 3, "C", "Cột chồng 10 + 12,4 = 22,4 tỷ USD mỗi tháng"],
  ["B11", 5, "C", "Khối 6.700 tỷ USD tài sản Fed, lát mỏng 22,4 tỷ: chưa tới 2 phần ngàn"],

  // B12 · Có phải QE?
  ["B12", 1, "C", "Bảng hai cột QE 2020 / Đợt mua 2026, ba hàng hiện theo lời"],
  ["B12", 3, "C", "Hàng 1 · Mục đích: kéo lãi dài hạn xuống / giữ dòng tiền khỏi tắc"],
  ["B12", 6, "C", "Hàng 2 · Mua gì: trái phiếu dài hạn, chứng khoán thế chấp nhà / giấy nợ dưới 1 năm"],
  ["B12", 9, "C", "Hàng 3 · Mỗi tháng: 120 tỷ / 10 tỷ USD, hai cột cùng thang"],
  ["B12", 12, "C", "Việc kỹ thuật, không đổi lập trường; bằng chứng: 2 ngày trước vừa tăng lãi suất"],
  ["B12", 14, "D", "Nút nhiệt độ ngôi nhà = lãi suất; người thợ giấy cầm cờ lê giữ ống"],
  ["B12", 15, "chu", "Châm nước cho ống, không phải bơm tiền kích thích"],

  // B13 · Đã có từ năm ngoái
  ["B13", 1, "C", "Dòng thời gian 12/2025 → 12/2026: cột 40 → 10 → trống → 10 tỷ mỗi tháng"],

  // B14 · Có giúp vàng không
  ["B14", 1, "C", "Cán cân: RMP 10 tỷ nhẹ / Fed thêm 2–3 lần tăng nặng, nghiêng phải"],
  ["B14", 5, "C", "Tiêu đề báo Fed bơm tiền trở lại bị gạch, thay bằng Fed châm nước cho ống"],

  // B15 · Kỹ thuật
  ["B15", 1, "B", "Nến ngày từ tháng 8: đỉnh 4.690 · 4.500 · 4.400 · 4.150 · ~3.850 nối đường giảm, dải cản 3.870–3.880"],
  ["B15", 4, "A", "Nến 4 giờ: đáy 3.570 · 3.629 · 3.637 nối đường tăng, vạch 3.630"],
  ["B15", 5, "A", "Hai dải 3.850–3.880 trên, 3.630–3.640 dưới, giá cuối kẹp giữa"],

  // B16 · Lịch tuần sau
  ["B16", 1, "C", "Lịch 14–18/12 năm cột: T3 PPI Mỹ · T4 Bán lẻ Mỹ · T5 ECB, BoE · T6 BoJ"],

  // B17 · Kịch bản
  ["B17", 1, "A", "Nhánh lên tới dải 3.850–3.880, thẻ Số liệu Mỹ yếu; điều kiện đóng ngày > 3.880"],
  ["B17", 3, "A", "Nhánh xuống thủng 3.630 → 3.600 → 3.500, thẻ đỏ"],
  ["B17", 4, "A", "Hộp nét đứt 3.640–3.850 ôm giá cuối: Mình nghiêng đi ngang"],

  // B18 · Kết
  ["B18", 1, "ket", "Logo kênh, dòng không phải lời khuyên, câu hỏi bình luận, Thích · Đăng ký"],
];
