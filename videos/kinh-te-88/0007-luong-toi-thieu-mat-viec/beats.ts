// Phân nhịp hình 0007 (bước 5). Nguồn duy nhất: Video.tsx dựng Sequence từ đây, bảng trong TASKS.md sinh từ đây
// (`node scripts/beats-table.mjs videos/kinh-te-88/0007-luong-toi-thieu-mat-viec`).
// Mỗi nhịp: [cụm, câu bắt đầu, loại, hình]. Nhịp kéo tới câu trước nhịp sau (hoặc hết cụm); thời điểm lấy từ vo.json.
// Loại: "shot:<id>" = shot dùng chung trong shared/shots (props ở scenes.tsx, khoá "<cụm>-<câu>"), "hinh" = cảnh riêng của video (bước 6, đang là khung tạm), "ket" = màn kết.
// B02 đã bỏ (10/12), mã cụm giữ nguyên.
export type Beat = readonly [block: string, from: number, kind: string, desc: string];

export const BEATS: readonly Beat[] = [
  // B01 · Quán cơm năm người
  ["B01", 1, "hinh", "Ảnh quán cơm (cắt ghép) phóng vào, năm người giấy rơi xuống đứng thành hàng; câu 2 thanh sàn đỏ quét vào dưới chân, chữ “Lương tối thiểu” trồi lên"],
  ["B01", 3, "hinh", "Đồng xu rơi trúng từng người (tia bật khi chạm), số +390.000 lăn; xu bay về túi, túi nảy, 1.950.000 lăn"],
  ["B01", 5, "shot:intro-money-pipes", "Túi tiền mọc ba ống theo ba câu hỏi: Giá, Lãi, Cho nghỉ"],
  ["B01", 9, "hinh", "Đường cắt nét đứt bao người thứ năm, người đó rơi khỏi khung, chữ “Chính họ mất việc?”; câu 10 hai tấm giấy trượt vào chia đôi màn: trả lời ngắn | bằng chứng"],

  // B03 · Nỗi lo của sách giáo khoa
  ["B03", 1, "hinh", "Ảnh múc canh (cắt ghép) cạnh chủ quán tư thế nghĩ và người phục vụ thứ năm"],
  ["B03", 3, "shot:intro-coin-stacks", "Hai chồng xu: mang về ~5,5 triệu, lương 5,3 → 5,7 triệu vượt qua, người mờ đi"],
  ["B03", 8, "hinh", "Máy quay lùi từ quán cơm (mái đỏ) ra cả khu phố giấy; cửa cuốn kéo xuống dần, hàng người tìm việc dài thêm"],
  ["B03", 10, "hinh", "Cuốn sách kinh tế năm nhất; dấu sao ghim lên chủ quán (giữ góc màn hình tới B10)"],

  // B04 · Câu trả lời ngắn
  ["B04", 1, "hinh", "Hai mảng đất giấy tách đôi lộ dòng sông chéo khung (Pennsylvania trái, New Jersey phải); bờ New Jersey ngả đỏ, sàn lương dâng, thẻ “Tăng lương +19%”; Pennsylvania “Giữ nguyên”"],
  ["B04", 4, "hinh", "Cùng hai bờ sông: cửa hàng lần lượt mọc hai bên, số 400+ lăn trên cùng"],
  ["B04", 5, "shot:intro-control-ghost", "Bản mờ dự đoán của sách (tụt) cạnh cột thật New Jersey (nhỉnh hơn)"],
  ["B04", 8, "hinh", "Cái cân lắc qua lại nhiều lần (tranh cãi), rồi đứng yên"],
  ["B04", 10, "hinh", "Huy chương Nobel rơi xuống; kim cân lệch rất nhẹ: giảm một chút, khi tăng vừa phải"],

  // B05 · Tiền đi đâu
  ["B05", 1, "shot:intro-money-pipes", "Túi tiền mọc năm ống, chưa chảy dày mỏng"],
  ["B05", 4, "hinh", "Ống giá: đĩa cơm nhân thành chồng ~3.900 đĩa, mỗi đĩa nhận đồng xu +500 đ, cả chồng hút lại bằng túi tiền"],
  ["B05", 7, "hinh", "Ống 2–5 sáng lần lượt theo lời: két tiền, đồng hồ lùi một giờ, cửa cuốn, khung đỏ có người bước ra"],
  ["B05", 12, "shot:intro-money-pipes", "Tiền chảy: ba ống đầu dày, hai ống sau mảnh"],

  // B06 · Ai chịu thiệt — câu trả lời ngắn
  ["B06", 1, "hinh", "Ống 4 và 5 phình ra"],
  ["B06", 3, "hinh", "Ba trường hợp: thanh sàn vọt quá đầu đám người; thùng hàng xuất khẩu bị đẩy ngược; mười người, sáu người ra ngoài khung đỏ"],
  ["B06", 7, "shot:intro-money-pipes", "Tóm tắt: năm ống thu về, ba ống đầu sáng, hai ống sau mờ nhưng không tắt"],
  ["B06", 9, "hinh", "Nút thích và đăng ký giấy bật lên (bỏ đoạn lướt sang sông trống, góp ý 10/12)"],

  // B07 · Thí nghiệm hai bờ sông
  ["B07", 1, "hinh", "Một cửa hàng đứng một mình, thanh thời gian chạy, mây xám bay qua làm hàng người co lại"],
  ["B07", 5, "hinh", "Đất tách lộ sông; mây trôi qua cả hai bờ; thẻ giá New Jersey lật $4,25 → $5,05, Pennsylvania $4,25"],
  ["B07", 9, "hinh", "Điện thoại rung hai lần, giữa hai lần lịch lật nhanh (410 cửa hàng)"],
  ["B07", 10, "shot:intro-control-ghost", "Hàng người Pennsylvania sao thành bản mờ đặt sang New Jersey làm mốc"],

  // B08 · Kết quả bất ngờ
  ["B08", 1, "shot:intro-control-ghost", "Pennsylvania 23 → 21, bản mờ tụt theo, New Jersey 20 → 21: chênh gần 3 người, +13%"],
  ["B08", 9, "hinh", "Cửa hàng New Jersey tách hai nhóm theo màu, nhóm phải tăng lương nhô cao hơn"],

  // B09 · Cãi nhau nhiều năm
  ["B09", 1, "hinh", "Cái cân quay lại: tập sổ lương 230 cửa hàng rơi đĩa trái, chồng hồ sơ bảo hiểm thất nghiệp rơi đĩa phải, cân về giữa"],
  ["B09", 6, "hinh", "Cân thu nhỏ, dấu sao ở góc nhấp nháy"],

  // B10 · Khi chủ tự đặt lương
  ["B10", 1, "hinh", "Shot ghép mảnh ảnh xưởng dệt “Thị trấn một xưởng may” (ảnh minh hoạ), rồi thị trấn giấy với một xưởng, hàng người ngoài cổng"],
  ["B10", 5, "hinh", "Người mới cầm tờ lương to hơn bước vào, tờ lương người cũ phồng lên dây chuyền; xưởng khép bớt cổng"],
  ["B10", 9, "hinh", "Thanh sàn đỏ trượt vào: tờ lương bằng nhau, người mới vào không kéo ai; cổng mở, thêm hai người"],
  ["B10", 12, "hinh", "Nhiều xưởng xa nhau, đường đổi việc dài: chủ vẫn có chút quyền đặt lương"],
  ["B10", 15, "hinh", "Thanh sàn nâng vượt ngưỡng, cổng đóng lại, người lùi ra"],

  // B11 · Một trăm ba mươi tám lần tăng lương
  ["B11", 1, "hinh", "Bản đồ Mỹ giấy, các bang nháy sáng lần lượt (138 lần tăng, 1979–2016)"],
  ["B11", 3, "shot:intro-floor-bunching", "Thanh sàn quét ngang, việc dưới sàn bay lên ngay trên sàn, Mất ≈ Thêm"],
  ["B11", 8, "hinh", "Huy chương Nobel, ba người giấy đứng cạnh (Card, Angrist, Imbens)"],

  // B12 · Đường một: giá
  ["B12", 1, "shot:intro-money-pipes", "Năm ống quay lại, ống Giá sáng"],
  ["B12", 3, "hinh", "Hungary +60%: túi tiền tách theo đường cắt, ¾ về hàng khách, ¼ về két tiền"],
  ["B12", 7, "hinh", "Quán ăn (ảnh múc canh) bên trái, xưởng xuất khẩu bên phải; câu 10 chèn báo rách ảnh cảng container “Mất việc dồn vào hàng xuất khẩu”"],
  ["B12", 12, "hinh", "Đảo nhiệt đới, hộp cá ngừ xếp thành hai dãy nhà máy; một dãy tắt đèn, cột công nhân còn chưa tới nửa (−58%)"],
  ["B12", 16, "hinh", "Câu hỏi: chủ bán cho ai? (người giấy nhún vai)"],

  // B13 · Đường hai và ba: lãi và giờ làm
  ["B13", 1, "shot:intro-money-pipes", "Ống Lãi nháy qua, ống Giờ làm sáng"],
  ["B13", 3, "hinh", "Seattle $13: dải giờ làm ngắn lại (−6 đến −9%), phong bì lương vẫn dày thêm (+$10/tuần)"],
  ["B13", 9, "hinh", "Shot ghép mảnh ảnh xưởng Việt Nam “Việt Nam 2012–2020” (ảnh minh hoạ), rồi dải giờ ngắn đi, số người giữ nguyên"],

  // B14 · Đường bốn: mất chỗ này, có chỗ tốt hơn
  ["B14", 1, "shot:intro-money-pipes", "Ống Cho nghỉ sáng"],
  ["B14", 3, "hinh", "Báo rách ảnh cảng Hamburg “Đức 2015 · Lần đầu có lương tối thiểu toàn quốc”, rồi phố giấy: tiệm nhỏ kéo cửa cuốn, người đi đường nét đứt tới nhà máy lớn"],
  ["B14", 7, "hinh", "Cùng cảnh nhưng không có nhà máy lớn: người đứng lại giữa đường"],

  // B15 · Đường năm: Việt Nam
  ["B15", 1, "shot:intro-money-pipes", "Ống Phi chính thức sáng"],
  ["B15", 2, "hinh", "Nhà máy vốn nước ngoài đứng yên; xưởng nhỏ trong nước co lại (−14%), vài người rơi ra"],
  ["B15", 6, "shot:intro-paper-floor", "Khung đỏ quanh nhóm có hợp đồng; mười người, sáu người đứng ngoài khung (60,6% phi chính thức)"],
  ["B15", 9, "hinh", "Phiếu thống kê quét đèn qua đám đông, chỉ đếm người trong khung"],

  // B16 · Bao nhiêu là quá tay
  ["B16", 1, "hinh", "Hàng người giấy xếp theo chiều cao (lương), người đứng giữa được đánh dấu"],
  ["B16", 3, "hinh", "Thanh sàn nâng dọc hàng: kim Hungary 35% → 55%, kim Việt Nam ~60%"],
  ["B16", 7, "hinh", "Phía trên là vùng sương mờ, không có vạch rõ"],

  // B17 · Vậy có hại chính họ không?
  ["B17", 1, "shot:intro-paper-cast", "Quay lại năm người của quán cơm, gật đầu"],
  ["B17", 2, "shot:intro-money-pipes", "Năm ống chảy: ba ống đầu dày, hai ống sau mảnh"],
  ["B17", 7, "hinh", "Ba tờ giấy ghim lật lên: thước đo, thùng hàng, khung đỏ"],
  ["B17", 11, "hinh", "Người giấy cầm điện thoại, khung bình luận bật lên"],
  ["B17", 13, "ket", "Logo kênh, nút thích và chuông đăng ký giấy, 5 giây"],
];
