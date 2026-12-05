# Vingroup tạo ra bao nhiêu việc làm cho người Việt?

- Tóm tắt: 250.000 người trong hệ sinh thái xây dựng có phải 250.000 việc làm mới?
- Nền tảng: YouTube
- Thời lượng: Khoảng 23 phút (lời 22:56 ở tốc độ 1,2, chưa gồm khoảng giữ hình)
- Ngôn ngữ: Tiếng Việt
- Giọng đọc: Giọng clone F5-TTS từ bản thu mẫu 07 của chủ kênh (`ref-07.wav`), MCP Studio trên máy Windows, tốc độ 1,2 (như video 0001)
- Hook: Thẻ "1.000 nhân viên = 1.000 việc làm?" hiện ngay giây đầu, rồi lùi máy thấy cả công trường, xe tải, nhà cung cấp quanh tấm thẻ.
- CTA: Câu hỏi kết: bao nhiêu doanh nghiệp Việt lớn lên nhờ đơn hàng, bao nhiêu việc làm còn lại sau khi dự án xong.
- Theme: Phối ba lớp hình: footage thật, Neon trắng (`shared/shots/neon`), cắt giấy Kinh tế 88. Camera chuyển động trong từng cảnh. Luật ở mục "Phong cách hình". Không dùng logo Vingroup, Vinhomes, VinFast, VinCons: chỉ ghi tên bằng chữ.
- Thumbnail: Nhãn "VINGROUP", chữ "tạo ra / bao nhiêu", nhãn đỏ "VIỆC LÀM" bên trái; bên phải nhà máy giấy và kính lúp soi thấy đám đông người giấy (Still `vingroup-tao-viec-lam-thumb`)

## Mục tiêu

Người xem phân biệt được ba con số hay bị trộn: số người đang tham gia hệ sinh thái, số việc làm được duy trì, và số việc làm thực sự tăng thêm cho nền kinh tế. Hiểu vì sao không cộng dồn các con số công bố, và vì sao năng lực nhà cung cấp nội địa quyết định độ sâu của hiệu ứng lan tỏa.

## Phong cách hình

Mỗi nhịp một lớp chính, đổi lớp ở ranh giới nhịp. Không trộn giấy và neon trong cùng một khung.

| Lớp | Dùng cho | Camera |
|---|---|---|
| Footage thật | Nơi chốn và con người: công trường, công nhân, nhà máy, xưởng nhỏ, quán ăn, dòng xe máy. Mở cụm và các câu nói về người thật | Ảnh tĩnh: đẩy hoặc lia chậm (thu phóng ≤ 10% mỗi nhịp). Clip: giữ nguyên chuyển động của clip, không thêm camera |
| Neon trắng | Mọi con số, nguồn công bố, sơ đồ quan hệ, chuỗi cung ứng, biểu đồ | Lia dừng qua chuỗi thẻ (`neon-cam-track`), đổi lớp nét (`neon-cam-focus`), phóng vào đoạn biểu đồ (`neon-cam-zoom`) |
| Cắt giấy | Khái niệm và ví dụ giả định: ba vòng việc làm, đếm trùng, công nhân đổi công ty, 100 ghế và 80 người cũ, năm việc làm | Đẩy nhẹ trong cảnh như video 0001 |

- Camera chỉ bay trong một cảnh, không bay giữa các cảnh (`shared/motion.ts`). Mỗi cảnh phải có lúc đứng yên.
- Chữ đè lên footage dùng `Chip` của neon (nền hồng đỏ, chữ trắng) cho đọc được trên mọi nền.
- Footage là ảnh minh họa chung, không giới thiệu là công trường hay nhà máy của Vingroup. Góc dưới ghi chữ nhỏ "Ảnh minh họa". Footage có logo hoặc biển hiệu thương hiệu thì không dùng.
- Footage chỉ lấy từ nguồn có giấy phép dùng thương mại, ghi vào `assets/SOURCES.md`. Footage dùng lại được thì để ở `shared/footage/`, file không vào git.

## Phạm vi

- Hai hoạt động: xây dựng (Vinhomes, VinCons) và sản xuất ô tô (VinFast).
- Số liệu lấy theo lời chủ kênh đã viết; mỗi số mang kỳ và phạm vi công bố. Phép tính 250.000 − 160.000 ≈ 90.000, tỉ lệ 100:56, khoảng cách 141.000 → 200.000 ≈ 59.000 là ước tính từ số công bố, ghi rõ trên hình.
- Mốc thời gian: số liệu công bố đến đầu tháng 12/2026.

Định dạng mặc định của Kinh tế 88: 1920×1080, 16:9, mốc chương và phụ đề khi xuất.
