# Bảo toàn kiến thức

## Lập ledger trước khi biên tập

Dùng [Knowledge Ledger](../templates/knowledge-ledger.json) cho các mệnh đề mà câu chuyện dựa vào. Mỗi mục có ID, `claim`, `mechanism`, `evidence`, `figures`, `assumptions_and_limits`, `sources`, `priority` và `locations`. Khi ghi vị trí `B01`, đối chiếu rằng kịch bản có marker `<!-- block:B01 -->` trên dòng riêng. Điền cơ chế và giới hạn khi chúng có ý nghĩa, giữ ID nguồn đã dùng ở research brief. Ghi con số cùng đơn vị, mẫu số, mốc thời gian và quần thể. Phân nhóm theo chức năng trong bài.

- `CORE` bắt buộc truyền đạt đủ, trừ điều chỉnh có nguồn và lý do. Một câu quan trọng vì nó giới hạn mệnh đề khác cũng có thể là CORE.
- `SUPPORTING` giữ khi giúp hiểu hoặc kiểm chứng. Ghi lý do nếu cắt làm thay đổi độ dễ hiểu ở đoạn sau.
- `OPTIONAL` có thể rút ngắn hoặc bỏ. Kiểm những phần có tham chiếu ngược khi cắt.

Mỗi mục CORE có ít nhất một `check` văn bản. Chọn cụm đủ đặc trưng, thường gồm số và đơn vị, đối tượng được áp dụng, cụm giới hạn hoặc kết luận. `before` là mốc phải thấy trong bản cũ. Bỏ trường `after` khi dùng lại cùng mốc. Nếu duyệt cách đọc tương đương, vị trí mới hoặc sửa dữ kiện, đặt `after` và ghi `reason` kèm căn cứ kiểm. Dùng `block_id` để giới hạn khớp trong cụm đã định. `DOCUMENT` biểu thị toàn văn. Các mệnh đề ngoài CORE có thể có check để thấy phần hỗ trợ bị cắt. Phần kiểm máy dùng cụm ký tự chính xác và có xét ranh giới chữ, số. Câu chữ có thể còn nguyên trong một mệnh đề sai, vì vậy luôn đối chiếu nghĩa hai chiều.

Với kịch bản nhiều kênh, ghi rõ mỗi điều kiện CORE được khán giả tiếp nhận ở lời thoại, hình hoặc âm thanh nào. Dùng bản kịch bản đủ kênh để kiểm hồi quy khi một ý chuyển kênh. Chọn mốc là lời thực sự nói, chữ thực sự hiện hoặc mô tả chính xác điều hình phải cho thấy. Xác nhận thủ công rằng khán giả hiểu ý từ nội dung dự kiến phát, với đúng ngữ cảnh và thời gian đọc. Máy chỉ kiểm mốc văn bản trong kịch bản.

## Kiểm trước/sau

1. Đọc bản trước đối với ledger và nguồn. Khi thấy ledger hoặc bản cũ sai, ghi sửa ở mục liên quan, trích điểm căn cứ và đánh dấu trong review report. Với sai sót cần bỏ hẳn câu, ghi mệnh đề thay thế có bằng chứng và chọn một mốc văn bản xác nhận cách xử lý.
2. Đọc bản sau, xác nhận từng mục CORE còn đúng chủ thể, nghĩa, chiều tác động, độ chắc chắn, điều kiện, hạn chế, số và đơn vị. Đối chiếu các khẳng định mới với nguồn và xác minh phép tính. Khi thêm một mệnh đề CORE hợp lệ trong lúc sửa, ghi bản ghi mới trong ledger của phiên bản sau. Với kiểm hồi quy của patch, tập trung ledger đầu vào vào những mệnh đề đã có và ghi mục mới trong báo cáo để xác minh trực tiếp.
3. Chạy `validate_revision.py` với ledger và hai bản. Khi có patch plan, truyền `--patch-plan` để so lại byte của đầu ra dự kiến. Nếu `before_block_found` hoặc `after_block_found` là `false`, kiểm ID và marker trước khi kết luận mệnh đề bị mất. Xét chênh lệch các số trước/sau và kiểm giải thích của từng chênh lệch. Báo `pending_semantic_review` khi chưa đối chiếu nghĩa. Một lượt kiểm hợp lệ cần ghi ai đã xác nhận các mục CORE và điều gì còn mở.

Giữ ledger ngắn. Truy nguồn theo ID khi có tranh cãi hoặc khi patch làm đổi một giá trị. Điểm số văn phong không thay thế việc xác nhận nguồn và kiến thức CORE.
