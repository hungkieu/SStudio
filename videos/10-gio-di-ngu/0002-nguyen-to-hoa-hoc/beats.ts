// Phân nhịp hình 0002 nguyên tố hoá học (bước 5). Nguồn duy nhất: Video.tsx dựng Sequence từ đây, bảng trong TASKS.md sinh từ đây
// (`node scripts/beats-table.mjs videos/10-gio-di-ngu/0002-nguyen-to-hoa-hoc`).
// Mỗi nhịp: [cụm, câu bắt đầu, loại, hình]. Nhịp kéo tới câu trước nhịp sau (hoặc hết cụm); thời điểm lấy từ assets/vo.json.
// Loại (hình dựng một lần, đổi props theo nhịp):
//   nguyen-tu = mô hình nguyên tử 3D dùng chung với tập 1 (đổi số p/n/e)
//   o-nguyen-to = ô nguyên tố tự vẽ quay 3D (Cl 35,5 ở hook, quay lại ở B06)
//   bang = lưới bảng tuần hoàn 118 ô (B02, B04, B05)
//   ki-hieu = kí hiệu nguyên tử ᴬ_Z X có số tách ra bay vào bộ đếm hạt (B03, B05)
//   can = cân đĩa (B06), canh = cảnh riêng của nhịp
// Mục tiêu chuyển động (SPEC): ≥ 41 nhịp; mỗi nhịp có chuyển động nền liên tục.
import type { Beat } from "../../../shared/beatVideo";

export const BEATS: readonly Beat[] = [
  // B01 · Hook
  ["B01", 1, "o-nguyen-to", "Chữ HOÁ HỌC LỚP 10 · Nguyên tố hoá học hiện ngay khung đầu; ô Cl quay 3D bên phải"],
  ["B01", 2, "canh", "Câu đố tập 1 (17 p, 18 n) trượt vào, số 35 bay lên góc ô Cl"],
  ["B01", 3, "o-nguyen-to", "Số 35 lăn thành 35,5, phần ,5 nảy sáng"],
  ["B01", 4, "canh", "Proton đỏ bị cắt đôi, nửa hạt rung rồi bị gạch chéo; chữ: không nguyên tử Cl nào nặng 35,5"],
  ["B01", 5, "o-nguyen-to", "Dấu hỏi lớn đập vào giữa, camera đẩy nhanh về ô Cl"],

  // B02 · Phần 1: Nguyên tố hoá học
  ["B02", 1, "canh", "Nhãn Phần 1 · Nguyên tố hoá học; thẻ định nghĩa: tập hợp nguyên tử cùng Z, chữ Z nảy sáng"],
  ["B02", 3, "nguyen-tu", "Ba nguyên tử Cl 3D cạnh nhau, cùng 17 p, neutron thêm bớt liên tục; cùng một nhãn Cl"],
  ["B02", 4, "nguyen-tu", "Nguyên tử giữa phóng to, một proton bay vào, nhãn lật Cl → Ar (18 p)"],
  ["B02", 5, "nguyen-tu", "Quay về Cl, một proton bay ra, nhãn lật Cl → S (16 p)"],
  ["B02", 6, "canh", "Ba ô S · Cl · Ar trượt thành hàng, số p 16 · 17 · 18 đếm lên; chữ: số p quyết định nguyên tố"],
  ["B02", 7, "bang", "Lưới 118 ô đổ xuống thành sóng trái sang phải, bộ đếm chạy tới 118"],
  ["B02", 8, "bang", "Ô H, O, Cl bật lên khỏi lưới, chữ cái gõ vào, chữ đầu viết hoa sáng"],

  // B03 · Phần 2: Kí hiệu nguyên tử
  ["B03", 1, "ki-hieu", "Nhãn Phần 2 · Kí hiệu nguyên tử; chữ X lớn rơi vào giữa"],
  ["B03", 3, "ki-hieu", "A bay vào góc trên trái, Z vào góc dưới trái, nhãn chú thích trượt ra"],
  ["B03", 4, "ki-hieu", "Ba thẻ bước ① ② ③ trượt ra bên phải; thẻ ① sáng, mũi tên vẽ từ chữ X"],
  ["B03", 6, "ki-hieu", "Thẻ ② sáng: mũi tên từ Z, p = e = Z"],
  ["B03", 7, "ki-hieu", "Thẻ ③ sáng: mũi tên từ A và Z, n = A − Z"],
  ["B03", 8, "ki-hieu", "Kí hiệu biến thành ¹⁶₈O, mô hình oxygen 3D rỗng hiện bên phải"],
  ["B03", 9, "nguyen-tu", "Số 8 tách khỏi kí hiệu, nhân đôi, bay vào bộ đếm p và e; 16 − 8 bay vào bộ đếm n; hạt mọc trong mô hình theo bộ đếm"],
  ["B03", 10, "nguyen-tu", "Ba bộ đếm và mô hình gom quanh kí hiệu, xoay một vòng"],

  // B04 · Phần 3: Đồng vị
  ["B04", 1, "nguyen-tu", "Nhãn Phần 3 · Đồng vị; ba nguyên tử hydrogen 3D xếp hàng, quay đồng bộ"],
  ["B04", 3, "nguyen-tu", "Proton và electron của cả ba sáng cùng lúc: 1 p, 1 e"],
  ["B04", 4, "nguyen-tu", "Nguyên tử 1 sáng, kí hiệu ¹H gõ ra: 0 n, A = 1"],
  ["B04", 5, "nguyen-tu", "Một neutron bay vào nguyên tử 2, ²H deuterium gõ ra"],
  ["B04", 6, "nguyen-tu", "Hai neutron bay vào nguyên tử 3, ³H tritium gõ ra"],
  ["B04", 7, "canh", "Ba dòng so sánh p 1 1 1 · n 0 1 2 · A 1 2 3: dòng p sáng xanh (giống), n và A sáng cam (khác)"],
  ["B04", 8, "bang", "Ba nguyên tử thu nhỏ thành thẻ, bay vào chồng lên nhau trong ô H của lưới: đồng vị = cùng một ô"],
  ["B04", 9, "nguyen-tu", "Ba nguyên tử hydrogen cùng ghép với oxygen theo một kiểu: tính chất hoá học gần như giống nhau"],
  ["B04", 10, "nguyen-tu", "Hàng ¹²C, ¹³C, ¹⁴C trượt vào; ¹⁴C nhấp nháy phát tia nhẹ, cạnh mảnh gỗ cổ nhãn đo tuổi"],

  // B05 · Cách đọc đồng vị
  ["B05", 1, "canh", "Câu hỏi hiện rồi trả lời: khung Tên nguyên tố + số khối, viền khung chạy"],
  ["B05", 3, "ki-hieu", "³⁵₁₇Cl, chữ phụ clo ba mươi lăm gõ ra; kí hiệu biến hình thành Cl-35 rồi ³⁵Cl"],
  ["B05", 4, "ki-hieu", "Số 17 rơi xuống mờ dần, mũi tên chỉ chữ Cl kèm Z = 17"],
  ["B05", 5, "bang", "Chữ carbon 14 bay vào, tách đôi: carbon vào ô C (Z = 6 sáng), 14 lên số khối; ba bộ đếm lăn tới 6 p · 6 e · 8 n"],
  ["B05", 7, "nguyen-tu", "Hai hạt nhân ¹²C và ¹⁴C cạnh nhau, hai neutron thừa của ¹⁴C sáng cam và nảy"],
  ["B05", 9, "canh", "Thẻ Bẫy hay gặp: ¹⁴₆C và ¹⁴₇N, hai số 14 nối dấu =, số 6 và 7 tô đỏ, chữ đồng vị bị gạch đỏ"],
  ["B05", 10, "canh", "Dấu đóng: Đồng vị phải cùng nguyên tố, đập vào giữa"],

  // B06 · Phần 4: Nguyên tử khối
  ["B06", 1, "can", "Nhãn Phần 4 · Nguyên tử khối; cân đĩa: nguyên tử bên trái, quả cân 1 amu rơi vào đĩa phải, bộ đếm chạy tới khi thăng bằng"],
  ["B06", 2, "nguyen-tu", "Hạt nhân tách: proton, neutron dán nhãn ≈ 1, electron ≈ 0 bay nhẹ đi; tổng chạy thành số khối"],
  ["B06", 3, "can", "Hai cân: Cl-35 và Cl-37, số 35 và 37 lăn lên"],
  ["B06", 4, "canh", "Lưới 100 nguyên tử đổ vào theo hàng: 75 xanh (Cl-35), 25 cam (Cl-37), hai bộ đếm phần trăm chạy"],
  ["B06", 5, "canh", "Phép tính hiện từng phần theo lời, tích gom vào tổng; lưới hút về một điểm, kim đo dừng ở 35,5 giữa 35 và 37"],
  ["B06", 6, "o-nguyen-to", "Ô Cl của hook bay trở lại, số 35,5 khớp vào ô, dấu hỏi tan"],
  ["B06", 7, "canh", "Đám đông nguyên tử nhãn 35 và 37 trôi, không hạt nào ghi 35,5; nhãn trung bình nổi phía trên"],

  // B07 · Tóm tắt và thử ngay
  ["B07", 1, "canh", "Thẻ tóm tắt 1 lật ra: Nguyên tố = cùng số p (hình thu nhỏ đang chạy)"],
  ["B07", 3, "canh", "Thẻ 2 lật: kí hiệu ᴬ_Z X"],
  ["B07", 4, "canh", "Thẻ 3 lật: đồng vị = cùng p, khác n; đọc tên + số khối"],
  ["B07", 5, "canh", "Thẻ 4 lật: nguyên tử khối trung bình"],
  ["B07", 6, "nguyen-tu", "Câu đố: oxygen-18 → ? p · ? n · ? e, dấu hỏi đập theo nhịp, mô hình oxygen quay phía sau, hạt nhân bị che"],
  ["B07", 7, "canh", "Viết đáp án vào bình luận · Theo dõi để học tiếp Hoá 10; đồng hồ đếm ngược 5 giây"],
];
