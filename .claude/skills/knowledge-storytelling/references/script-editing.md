# Script Editor

## Biên tập cho một lượt xem

Lượt đầu đọc để đánh dấu nơi người xem có thể mất mạch. Phân biệt độ khó của câu (từ trừu tượng, đại từ không rõ, mệnh đề chồng) và độ khó của kiến thức (thiếu tiền đề, số thiếu mốc, kết luận nhảy bước). Ở lỗi kiến thức, thêm hoặc đưa tiền đề về trước khi sửa nhịp.

- Ưu tiên một ý chính mỗi câu, chủ thể và động từ dễ nghe. Giải thích thuật ngữ khi nó lần đầu làm việc. Giữ thuật ngữ có vai trò, tránh thay tên một khái niệm liên tục vì muốn đa dạng từ.
- Đọc thành tiếng hoặc mô phỏng một lượt nghe. Kiểm xem có thể nhớ ngay ai làm gì, con số tính trên cái gì, vì sao câu tiếp theo xuất hiện và điều gì đã được chứng minh. Đặt câu dài ở chỗ cần nối quan hệ. Giữ câu chốt ngắn khi nó đổi cách hiểu hoặc mở câu hỏi kế tiếp.
- Với số liệu khó hình dung, giữ số và bối cảnh gốc, rồi chọn cùng đơn vị để đưa về mốc quen. Tự tính lại tử số, mẫu số, đơn vị, cách làm tròn và kiểm xem mốc so sánh có cùng phạm vi. Gắn nhãn cho ví dụ mô phỏng. Giữ điều kiện nghiên cứu sát kết quả mà nó hạn chế.
- Giữ cách xưng hô và nhịp đã chốt. Câu hỏi tu từ cần mở một việc đáng khám phá. Giữ nhịp dựa trên bố cục ý, xử lý transcript bị xuống dòng theo độ rộng và bỏ nhãn âm thanh khi đo.

## Phối hợp lời, hình và âm thanh

Biên tập đồng thời phần khán giả nghe và phần họ thấy. Quyết định kênh cho mỗi ý quan trọng ở thời điểm khán giả cần nó:

| Kênh | Nội dung phù hợp |
|---|---|
| Lời thoại | Câu hỏi, động cơ, quan hệ trừu tượng, giả định, giới hạn hoặc điều cần hiểu khi chỉ nghe. |
| Hình ảnh | Vị trí, đường đi, trạng thái, mốc so sánh, lượng thay đổi và chữ ngắn cần giữ trên màn hình. |
| Lời và hình | Hình cho thấy cái gì đang đổi. Lời nói vì sao thay đổi, cần nhìn vào đâu hoặc bằng chứng cho phép rút ra điều gì. |

Cho lời nói và hiện tượng trên hình gặp nhau đúng nhịp. Lặp nhãn hoặc con số trong lời khi cần làm rõ, nhấn một mốc hoặc phục vụ cách xem đã giao. Cho người xem đọc một bảng dày trong khoảng lời nghỉ, hoặc đưa từng nhãn lên theo nhịp giải thích. Kiểm xem một điều kiện CORE còn truyền tới khán giả khi chuyển nó sang kênh khác.

Ví dụ, hình giữ hai bình trong cùng khung, cho thấy một viên bi chuyển bình rồi mới cập nhật số đếm. Nhãn tổng `5` giữ nguyên. Lời giải thích rằng tổng giữ nguyên vì viên bi đổi chỗ trong hai bình, với điều kiện không thêm bi vào hoặc lấy bi ra khỏi hai bình.

Dùng [mẫu kịch bản](../templates/av-script.md) khi cần ghép theo cụm. Chỉ dẫn ngắn về cái cần thấy, nghe và lúc xuất hiện thường đã đủ. Chi tiết khung hình, shot list và storyboard đi theo phạm vi người dùng giao. Khi một tiếng động dễ bị hiểu là bản ghi sự kiện, ghi rõ đó là bản ghi hay âm thanh minh họa.

## Đo trước khi bàn giao

Trích riêng lời thoại từ kịch bản nhiều kênh. Chạy `python3 scripts/analyze_script.py loi-thoai.md --language vi` từ thư mục skill, hoặc dùng đường dẫn đến script. Thêm `--min-units` và `--max-units` khi có khoảng độ dài. Với mục tiêu thời lượng, có thể thêm `--units-per-minute` theo tốc độ đọc mẫu của người dẫn. Ước lượng này áp dụng cho lời đọc. Tính thêm thời gian xem hình, nghe trích âm hoặc khoảng lặng khi ước lượng thời lượng kịch bản.

Với lời kể phổ thông tiếng Việt, mốc dò mặc định là trung bình 12–16 đơn vị phân tách bằng khoảng trắng mỗi câu, dưới 5% câu trên 25 đơn vị và thường 2–5 câu mỗi đoạn. Các chỉ số cảnh báo chỗ cần nghe lại. Giữ câu hoặc đoạn lệch mốc khi nó giúp hiểu và ghi ngắn lý do nếu cần. Script tách câu theo dấu câu và một số viết tắt quen thuộc, nên đặc biệt kiểm lại văn bản ít dấu câu hoặc ngắt kiểu phụ đề. Sau biên tập, kiểm ledger và bàn giao kịch bản, chỉ số lời thoại và chỗ chưa xác nhận được.
