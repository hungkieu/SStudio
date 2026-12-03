// Phân nhịp hình 0001 thành phần nguyên tử (bước 5). Nguồn duy nhất: Video.tsx dựng Sequence từ đây, bảng trong TASKS.md sinh từ đây
// (`node scripts/beats-table.mjs videos/10-gio-di-ngu/0001-thanh-phan-nguyen-tu`).
// Mỗi nhịp: [cụm, câu bắt đầu, loại, hình]. Nhịp kéo tới câu trước nhịp sau (hoặc hết cụm); thời điểm lấy từ assets/vo.json.
// Loại: nguyen-tu = mô hình nguyên tử 3D dùng chung (three.js, đổi số p/n/e theo nhịp), canh = cảnh riêng của nhịp.
import type { Beat } from "../../../shared/beatVideo";

export const BEATS: readonly Beat[] = [
  // B01 · Hook
  ["B01", 1, "nguyen-tu", "Chữ HOÁ HỌC LỚP 10 · Thành phần của nguyên tử, nguyên tử 3D xoay chậm phía sau"],
  ["B01", 2, "canh", "Camera lùi: sân bóng từ trên cao, viên bi ở tâm, vòng nguyên tử bao cả sân; câu 3 viên bi sáng, cân nghiêng về viên bi"],

  // B03 · Phần 1: Nguyên tử gồm những gì
  ["B03", 1, "nguyen-tu", "Nhãn Phần 1. Hạt nhân (+) ở giữa, quầng electron (−) bao quanh, nhãn chỉ từng phần"],
  ["B03", 4, "canh", "Dải thời gian, mốc 1897 Thomson: ống tia âm cực, chùm tia lệch về bản dương (S03)"],
  ["B03", 5, "canh", "Camera trượt tới mốc 1911 Rutherford: lá vàng, hạt alpha phần lớn bay thẳng, vài hạt bật ngược (S04)"],
  ["B03", 6, "nguyen-tu", "Hạt nhân phóng to, tách thành proton đỏ và neutron xám; mốc 1932 Chadwick: neutron (S05)"],

  // B04 · Ba loại hạt
  ["B04", 1, "canh", "Bảng ba cột p, n, e: hạt 3D, ký hiệu, điện tích +1, 0, −1 hiện theo lời; dòng 1 đơn vị = 1,602 × 10⁻¹⁹ C (S02)"],
  ["B04", 6, "nguyen-tu", "Nguyên tử 3 p, 3 e: dấu + và − ghép cặp, triệt tiêu, hiện = 0 và Số p = Số e"],

  // B05 · Phần 2: Nguyên tử nhỏ cỡ nào
  ["B05", 1, "canh", "Nhãn Phần 2. Thước phóng to theo bậc tới nguyên tử, số mũ chạy theo: d ≈ 10⁻¹⁰ m"],
  ["B05", 3, "canh", "Hai dòng đổi đơn vị: 1 nm = 10⁻⁹ m, 1 Å = 10⁻¹⁰ m; nguyên tử ≈ 1 Å"],
  ["B05", 5, "nguyen-tu", "Zoom vào tâm: hạt nhân d ≈ 10⁻¹⁴ m, nhỏ hơn ≈ 10.000 lần (S01)"],
  ["B05", 6, "canh", "Trở lại sân bóng có thước: bi 1 cm, sân 100 m, × 10.000; phần còn lại trống"],
  ["B05", 8, "canh", "Lá vàng lần hai: hạt alpha đi qua khoảng trống giữa các nguyên tử"],

  // B06 · Khối lượng
  ["B06", 1, "canh", "Bảng ba hạt thêm hàng khối lượng (kg): m p ≈ 1,67 × 10⁻²⁷ kg (S02)"],
  ["B06", 3, "canh", "Thẻ đơn vị amu: 1 amu = 1,66 × 10⁻²⁷ kg; hàng khối lượng đổi sang amu: p ≈ 1, n ≈ 1"],
  ["B06", 6, "canh", "Cân hai đĩa: 1 proton với electron rơi liên tục, bộ đếm tới ≈ 1836; e ≈ 0,00055 amu"],
  ["B06", 7, "nguyen-tu", "Hạt nhân sáng, nhãn ≈ toàn bộ khối lượng; m nguyên tử ≈ m hạt nhân"],

  // B07 · Phần 3: Điện tích hạt nhân
  ["B07", 1, "nguyen-tu", "Nhãn Phần 3. Hạt nhân +, Z proton → điện tích hạt nhân Z+"],
  ["B07", 3, "canh", "Công thức đóng khung: Z = số p = số e"],
  ["B07", 4, "nguyen-tu", "Natri: proton sáng lần lượt tới 11, rồi 11 electron ở vỏ; hiện 11+ · 11 p · 11 e"],
  ["B07", 6, "canh", "Thẻ Bẫy hay gặp: Điện tích hạt nhân 11+ | Số đơn vị điện tích hạt nhân 11, tô đỏ dấu +"],

  // B08 · Số khối
  ["B08", 1, "canh", "Công thức đóng khung: A = Z + N"],
  ["B08", 2, "nguyen-tu", "Hạt nhân natri tách hai nhóm: 11 proton + 12 neutron = 23"],
  ["B08", 3, "canh", "Ký hiệu ²³₁₁Na lớn, mũi tên: số trên là A, số dưới là Z"],
  ["B08", 4, "canh", "Hai thẻ: A = 23 (không đơn vị) | khối lượng ≈ 23 amu, dấu khác nhau giữa hai thẻ"],

  // B09 · Tóm tắt và thử ngay
  ["B09", 1, "canh", "Khung tóm tắt 4 ô hiện theo lời: thành phần, kích thước, khối lượng, Z và A"],
  ["B09", 5, "canh", "Câu đố: 17 p, 18 n → A = ? · Điện tích hạt nhân = ? · Số e = ?"],
  ["B09", 7, "canh", "Viết đáp án vào bình luận · Theo dõi để học tiếp Hoá 10; đồng hồ đếm ngược 5 giây"],
];
