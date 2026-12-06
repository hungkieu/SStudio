// Phân nhịp hình 0006 (bước 5). Nguồn duy nhất: Video.tsx dựng Sequence từ đây, bảng trong TASKS.md sinh từ đây
// (`node scripts/beats-table.mjs videos/kinh-te-88/0006-gia-vang-tuan-4-12`).
// Mỗi nhịp: [cụm, câu bắt đầu, loại, hình]. Nhịp kéo tới câu trước nhịp sau (hoặc hết cụm); thời điểm lấy từ vo.json.
// B00 (cold open, không lời) không nằm ở đây vì không có câu: Video.tsx giữ cố định 11 s.
// Loại (ba sân khấu ở script.md, quay lại giữ nguyên trục):
//   A = nến 4 giờ 25/11–4/12 · B = nến ngày từ tháng 8 · C = thẻ tin nền trắng · chu = chữ chuyển động giữa khung · ket = khung kết, logo kênh
export type Beat = readonly [block: string, from: number, kind: string, desc: string];

export const BEATS: readonly Beat[] = [
  // B01 · Mở đầu (cuối cụm nghỉ 3 s)
  ["B01", 1, "A", "Lùi ra cả tuần: khoanh đáy sáng thứ Tư 3.570, nến đóng cửa 3.795"],
  ["B01", 3, "C", "Thẻ SJC trượt vào góc trái: bán ra 135,5 triệu/lượng, gần bằng tuần trước"],
  ["B01", 5, "C", "Hai sơ đồ nhỏ của tập trước cạnh nhau: ① Đáy sau cao hơn ✓ · ② Vượt 3.690 ✓, tick đúng lúc lời đọc"],
  ["B01", 9, "chu", "Vàng đã quay đầu tăng? Chữ chuyển động giữa khung, nghỉ 3 s, nhạc lên"],

  // B02 · Đầu tuần: đô la và cược tăng lãi suất
  ["B02", 1, "C", "Thẻ +2,4% Đô la tháng 11, rồi thẻ 55,4 ISM sản xuất · việc làm cao nhất 4 năm"],
  ["B02", 4, "A", "Camera vào nến 30/11–2/12, khoanh đáy 3.570 sáng thứ Tư"],

  // B03 · Thứ Năm: tiền rời crypto
  ["B03", 1, "C", "Đường bitcoin rơi (không số), chữ Bitcoin thấp nhất 2 năm; mũi tên cong crypto → vàng"],
  ["B03", 5, "A", "Nến thứ Năm mọc dài, xuyên vạch 3.690; chữ +3% Thứ Năm 3/12"],

  // B04 · Thứ Sáu: rơi rồi bật
  ["B04", 1, "A", "Camera vào nến thứ Sáu: thân rơi về 3.630, khoanh đáy"],
  ["B04", 3, "C", "Hai cột việc làm: Dự báo +90.000 / Thực tế −6.000 (impact nhỏ); dòng phụ tháng 10 sửa giảm"],
  ["B04", 6, "A", "Nến bật thành cây rút chân dài, vạch đo 3.630 → 3.795: +164 USD"],

  // B05 · Vì sao việc làm yếu đẩy vàng lên
  ["B05", 1, "C", "Câu hỏi tin xấu → tốt cho vàng; ba bậc thang lần tăng lãi suất năm sau"],
  ["B05", 4, "C", "Bậc thứ ba mờ và rơi: 3 → 2; cán cân lãi suất nhẹ đi, vàng nhích lên"],

  // B06 · Vì sao mới là hồi nhẹ
  ["B06", 1, "C", "Ba thẻ hàng ngang hiện lần lượt: +0,25 Fed 9/12 · ~5% Lợi suất 10 năm · Đô la chuỗi tăng dài nhất ~2 năm"],
  ["B06", 5, "chu", "Nhịp hồi, chưa phải xu hướng tăng"],

  // B07 · Kỹ thuật khung 4 giờ
  ["B07", 1, "A", "Cả đoạn 25/11–4/12: ba đáy khoanh xanh 3.427 · 3.570 · 3.630, nối đường chấm đi lên"],
  ["B07", 3, "A", "Ba đỉnh khoanh vàng 3.690 · 3.780 · 3.797, nối đường chấm; EMA20 sáng; nhãn Đáy cao dần · Đỉnh cao dần"],

  // B08 · Khung ngày: lần đầu trên EMA20
  ["B08", 1, "B", "Chuyển sang sân khấu B, camera vào cụm nến cuối; EMA20 ngày 3.747 sáng"],
  ["B08", 2, "B", "Nến thứ Sáu khoanh cả râu dưới: Râu dưới > 160 USD, đáy 3.630"],

  // B09 · Bức tranh lớn vẫn là đỉnh thấp dần
  ["B09", 1, "B", "Camera lùi ra từ tháng 8: bốn đỉnh 4.690 · 4.500 · 4.400 · 4.150 khoanh, nối đường xu hướng giảm"],
  ["B09", 2, "B", "Thang Fibonacci 4.150 → 3.427, mức 50% = 3.789 ngay nến cuối"],
  ["B09", 3, "B", "Dải mờ 3.870–3.880 hiện, nhãn Fibo 61,8%"],
  ["B09", 5, "B", "Thêm hai nhãn vào dải: vùng giao dịch dày tuần trước · nơi giá gãy 18/11"],

  // B10 · Hỗ trợ
  ["B10", 1, "A", "Camera vào vùng giá, vạch 3.750 rồi dải 3.690–3.700 hiện từ trên xuống"],
  ["B10", 4, "A", "Vạch 3.630 đỏ; chữ Thủng = hết đáy cao dần"],

  // B11 · Lịch tuần sau
  ["B11", 1, "C", "Lịch 7–11/12 năm cột bằng nhau, ô thứ Năm 10/12 sáng; dòng 2:00 Fed"],
  ["B11", 3, "C", "Chip +0,25 đã vào giá; nổi bật câu hỏi số lần tăng năm sau"],
  ["B11", 5, "C", "Dòng 20:30 CPI tháng 11 · dự báo đi ngang"],

  // B12 · Hai kịch bản
  ["B12", 1, "A", "Sân khấu A thu nhỏ bên trái, nhánh lên nét đứt vượt 3.880 tới dải 3.910–3.930; thẻ xanh Fed ít tăng + CPI mềm"],
  ["B12", 3, "A", "Nhánh xuống nét đứt về dải 3.690–3.750, mốc 3.630 giữ; thẻ đỏ Fed cứng + CPI nóng"],

  // B13 · Quan điểm của mình
  ["B13", 1, "B", "Sân khấu B, dải 3.830–3.880 sáng: đi ngang hoặc nhích lên thử vùng này trước khi Fed họp"],
  ["B13", 2, "B", "Nến ngày minh họa nét đứt đóng trên 3.880 kèm dấu hỏi: Đóng cửa ngày > 3.880 = đổi xu hướng"],

  // B14 · Kết
  ["B14", 1, "ket", "Logo kênh, dòng Phân tích cá nhân · không phải lời khuyên đầu tư"],
  ["B14", 2, "ket", "Câu hỏi giữa khung: Vàng vượt 3.880?"],
  ["B14", 4, "ket", "Thích · Đăng ký, nhạc hạ dần 4 s cuối"],
];
