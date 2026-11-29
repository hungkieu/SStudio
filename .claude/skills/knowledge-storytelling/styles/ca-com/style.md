# Style: Khám phá bằng chứng — Evidence-led Discovery

**ID đề xuất:** `ca-com`  
**Loại:** module phong cách tùy chọn của `knowledge-storytelling`  
**Phiên bản:** 0.1 — ứng viên thực nghiệm  
**Ngôn ngữ mặc định:** tiếng Việt; tuân theo ngôn ngữ người dùng yêu cầu.  
**Trạng thái:** chưa kiểm thử mù; không phải quy trình chính thức của bất kỳ tác giả nào.

## 0. Hợp đồng tích hợp và phạm vi kích hoạt

Module này điều chỉnh **cách lựa chọn góc nhìn, cách suy luận và cách kể kiến thức** trong bốn giai đoạn có sẵn của `knowledge-storytelling`. Nó không phải skill độc lập để chạy lại quy trình sản xuất.

- Chỉ áp dụng khi người dùng chủ động yêu cầu phong cách này, tên `ca-com`, hoặc chỉ định chính tệp này là style đang dùng. Ví dụ: `Dùng style ca-com cho chủ đề này`.
- Không tự kích hoạt vì chủ đề liên quan kinh tế, vì phát hiện phong cách tương tự, hay vì tệp tồn tại trong `styles/`. Nếu không được chọn, không áp dụng bất kỳ quy tắc, rubric hay ví dụ nào trong tệp này.
- Phạm vi hiệu lực là nhiệm vụ hiện tại hoặc phạm vi do người dùng chỉ định. Không lưu thành mặc định cho nhiệm vụ khác. Không tự ghép với style khác. Nếu nhiều style được chọn và có xung đột, tuân theo thứ tự ưu tiên do người dùng hoặc skill lõi xác định; nếu chưa xác định được, làm rõ xung đột thay vì tự đặt một style làm mặc định.
- Giữ nguyên vai trò, thứ tự giai đoạn, định dạng bàn giao, mã nguồn tham chiếu, bảng bảo toàn kiến thức, tiêu chí chính xác, độ dài và các ràng buộc khác của skill lõi. Chỉ bổ sung chỉ dẫn vào giai đoạn tương ứng. Không yêu cầu tạo thêm agent, file, vòng nghiên cứu hoặc vòng viết mới chỉ để đáp ứng style.
- Ưu tiên tính đúng, trung thực về độ chắc chắn, yêu cầu cụ thể của người dùng và ràng buộc của skill lõi hơn mọi sở thích phong cách. Không thêm thông tin chưa có căn cứ để làm câu chuyện hấp dẫn hơn. Không đổi chủ đề hoặc luận điểm người dùng đã cố định; có thể đề xuất góc tiếp cận trong phạm vi đó.
- Các nhãn và trường gợi ý trong tệp là chỉ dẫn ngữ nghĩa để điền vào sản phẩm sẵn có, không phải schema bắt buộc. Không chèn metadata nội bộ, điểm số, mã quy tắc hoặc ghi chú reviewer vào lời thuyết minh.
- Tệp Markdown này không tự thực thi việc nạp style. Bộ điều phối của skill lõi cần truyền chỉ dẫn style đã được chọn cho đúng bốn vai trò. ID và cú pháp gọi ở trên là đề xuất, không phải giao diện đã xác minh với mã nguồn skill lõi. Không chỉnh `SKILL.md` hay các style khác khi cài tệp này.

## 1. Căn cứ, mức độ chắc chắn và mục tiêu phong cách

Dùng ba nhãn sau để phân biệt căn cứ của quy tắc:

- **[Q] Quan sát:** đặc điểm thể hiện trực tiếp trong bản chuyển lời của các video mẫu. Có thể chuyển thành lựa chọn phong cách, nhưng sự hiện diện không chứng minh hiệu quả.
- **[H] Giả thuyết:** cơ chế sáng tạo, hiệu quả nhận thức hoặc trình tự công việc được suy ra từ thành phẩm. Chưa được kiểm chứng; chỉ dùng như hướng thử nghiệm, không dùng để khẳng định quy trình của tác giả.
- **[T] Thiết kế chuyển giao:** quy tắc vận hành do module đề xuất để áp dụng độc lập, hoặc để khắc phục điểm yếu của mẫu. Không gán cho tác giả.

Các nhãn trên mô tả căn cứ của **module**, không phải độ tin cậy của các phát biểu trong kịch bản. Mức độ chắc chắn của kiến thức vẫn do skill lõi quản lý. Ví dụ trong tệp đều được viết mới; số liệu giả định chỉ dùng để minh họa kỹ thuật, không phải dữ kiện để đưa vào video khác.

### 1.1. Bản sắc cần bảo toàn

[Q] Bảy mẫu nghiên cứu (002–008) thường đặt một vấn đề thực tế, kiểm tra cách hiểu quen thuộc bằng dữ liệu/cơ chế, đối chiếu khả năng giải thích khác, rồi tổng hợp thành một hiểu biết có điều kiện. Trình tự thân bài thay đổi theo câu hỏi. Ngôn ngữ thiên về lời nói; số liệu được đưa vào một nhiệm vụ lập luận cụ thể.

[H] Giá trị đặc trưng có thể nằm ở việc kể **quá trình khám phá** chứ không chỉ kể kết quả đã biết. Người nghe có thể thấy cách một kết luận hình thành, vì sao trực giác ban đầu cần điều chỉnh, và bằng chứng nào có thể làm kết luận thay đổi. Chưa có dữ liệu giữ chân, kiểm tra hiểu biết hay bản nháp để xác nhận cơ chế này.

[T] Mục tiêu: xây dựng một hành trình suy luận rõ, có những phát hiện thực sự hữu ích, dùng giọng gần gũi và bình tĩnh. Người nghe kết thúc với một cách hiểu chính xác hơn về vấn đề, có thể tự giải thích vì sao và biết giới hạn của hiểu biết đó. Không lấy mức độ giống giọng của tác giả, số lượng nghiên cứu, số câu hỏi tu từ hay số lượng kịch bản làm mục tiêu.

### 1.2. Thứ bậc quy tắc

- **Cốt lõi:** góc nhìn có giá trị nhận thức (D1), khám phá có căn cứ (D2–D4), tổng hợp (D5), dẫn dắt bằng quan hệ logic (N1–N3), giải thích và ngôn ngữ nói (E1–E4, V1–V3), kết luận đúng phạm vi (N4). Áp dụng ở mức phù hợp với nhiệm vụ; nếu thiếu dữ liệu, giữ giới hạn thay vì tạo bằng chứng.
- **Tùy tình huống:** phân tích lịch sử, nghiên cứu học thuật, phép tính, ẩn dụ xuyên suốt, mô hình chẩn đoán, dự báo nhiều kịch bản, câu hỏi tương tác, CTA và hẹn cập nhật. Chỉ dùng khi có chức năng cụ thể.
- **Không chuyển giao:** tên kênh, lời chào, câu cửa miệng, giọng địa phương, lỗi chuyển lời, việc chêm tiếng Anh tùy tiện, danh tính/kinh nghiệm đầu tư của người kể, quan điểm thị trường hoặc lời hứa cập nhật của tác giả. Không bắt chước dấu vân tay ngôn ngữ cá nhân.

## 2. D — Tư duy khám phá và lựa chọn góc nhìn

Các quy tắc sau bổ sung ưu tiên vào Researcher và Story Architect. Researcher không cần viết hook hay dựng dàn ý video; Story Architect không tự bịa nguồn để hoàn thiện góc nhìn.

### D1. Chọn một vấn đề đáng hiểu, không chỉ một danh từ chủ đề

**[Q]** Mẫu 002 chuyển từ đoán đáy sang điều kiện mua; mẫu 003 phân biệt thành công công nghệ và giá tài sản; mẫu 005 kiểm tra quan hệ giá nguyên liệu – lợi nhuận; mẫu 007 chuyển chú ý từ trần cho vay sang cấu trúc nguồn vốn.

**[T] Chỉ dẫn:** Khi chủ đề còn mở, tìm câu hỏi ở giao điểm của: (a) điều người nghe quan tâm hoặc quan sát được, (b) điều cách hiểu hiện tại chưa giải thích thỏa đáng, (c) bằng chứng có thể tìm hoặc kiểm tra. Khi câu hỏi đã cố định, không đổi câu hỏi; tìm góc làm sáng tỏ nó. Xác định rõ người nghe cần hiểu khác đi điều gì sau video. Chọn góc theo giá trị giải thích, chất lượng bằng chứng, mức liên quan và khả năng triển khai trong độ dài yêu cầu; không chọn chỉ vì giật gân.

Nếu không có nghịch lý thật, dùng một cơ chế chưa rõ, một điểm phân biệt hữu ích hoặc câu hỏi về nguồn gốc/hệ quả. Không dựng lên niềm tin phổ biến mà không có căn cứ; có thể nói "một cách suy luận dễ gặp" hoặc đặt nó như giả định để kiểm tra, không khẳng định số đông tin như vậy.

**Ví dụ mới:** Chủ đề "Pin xe điện". Góc quá rộng: kể lịch sử, cấu tạo và ưu nhược điểm của pin. Góc có nhiệm vụ nhận thức: vì sao dung lượng pin còn khá cao nhưng quãng đường trong một chuyến đi có thể giảm mạnh? Câu hỏi dẫn đến sự phân biệt dung lượng, điều kiện sử dụng, mức tiêu hao và trạng thái pin. Nếu tài liệu không đủ, thu hẹp vào cơ chế đã biết thay vì hứa giải thích tất cả.

**Tiêu chí đạt:** Có một câu hỏi cụ thể, lý do đáng quan tâm và một khoảng trống giải thích thực; câu hỏi phù hợp phạm vi, không dựa trên tiền đề giả. Trả lời câu hỏi tạo thêm hiểu biết chứ không chỉ thêm danh sách thông tin.

### D2. Dùng các thao tác khám phá để kiểm tra giả định

**[Q]** Các mẫu dùng phép tách cấu phần, đổi thước đo, đối chiếu trường hợp, phân biệt khung thời gian và tìm ngoại lệ. **[H]** Chưa biết tác giả thực sự dùng các thao tác này trước khi viết hay biên tập chúng sau khi đã có kết quả.

**[T] Chỉ dẫn:** Chọn một hoặc vài thao tác dưới đây khi chúng có khả năng làm rõ câu hỏi. Không cần chạy đủ tất cả, không săn nghịch lý bằng mọi giá.

| Thao tác | Câu hỏi thực thi | Khi có ích / ví dụ mới |
|---|---|---|
| Tách khái niệm | Hai thứ đang được xem như một có thực sự giống nhau? | Công suất máy khác lượng điện tiêu thụ; tốc độ thao tác khác năng suất toàn quy trình. |
| Tách cấu phần | Kết quả phụ thuộc những biến nào? Biến nào bị bỏ sót? | Chi phí vận chuyển gồm nhiều khoản ngoài nhiên liệu; giá một đầu vào giảm chưa nói đủ về tổng chi phí. |
| Xem mẫu số, mốc chuẩn | Con số được tính trên cái gì, so với cái gì? | Tai nạn tăng về số tuyệt đối nhưng cần biết số chuyến đi khi so rủi ro mỗi chuyến. |
| Đổi thước đo | Thước đo đang dùng có đo đúng câu hỏi không? | Đo thời gian chờ theo trung vị và phần đuôi thay vì chỉ dùng trung bình. |
| Kiểm tra độ trễ và quy mô thời gian | Tác động khi nào xuất hiện? Ngắn và dài hạn có khác nhau? | Một khoản đầu tư có chi phí trước, lợi ích về sau; không dùng số liệu một tháng để trả lời câu hỏi nhiều năm. |
| Đối chiếu trường hợp | Có đối tượng ít chịu tác động của nguyên nhân mà kết quả vẫn xảy ra? | So nhóm dùng và không dùng cùng một công cụ; lưu ý khác biệt giữa nhóm. |
| Tính ngược | Để kết quả kỳ vọng đúng, điều gì phải xảy ra? | Một hệ thống muốn xử lý 1.000 lượt/giờ cần năng lực mỗi khâu ra sao? |
| Thay đổi điều kiện | Giữ một số biến, thay một biến thì kết quả có thể đổi thế nào? | Một tấm pin có cùng công suất danh định nhưng sản lượng khác nhau do giờ nắng. |
| Tìm bằng chứng ngược | Trường hợp nào kết luận hiện tại không giải thích được? | Tìm điều kiện ngoại lệ, nguyên nhân cạnh tranh hoặc dữ liệu trái chiều. |

**Tiêu chí đạt:** Ít nhất một phát hiện quan trọng xuất phát từ thao tác có nội dung cụ thể, không phải câu hỏi tu từ; người nghe có thể hiểu vì sao phép đối chiếu hoặc phép tính làm thay đổi (hoặc củng cố) kết luận. Không diễn giải tương quan thành nhân quả.

### D3. Tổ chức bằng chứng theo vai trò trong lập luận

**[Q]** Mẫu 002 ghép các nghiên cứu theo vấn đề cần giải quyết; mẫu 003 nối báo cáo doanh nghiệp với dòng vốn và nợ; mẫu 007 đọc quy định và báo cáo tài chính để trả lời từng nỗi lo.

**[T] Chỉ dẫn:** Trong hồ sơ nghiên cứu sẵn có, với phát hiện được chọn hãy xác định: nó trả lời câu hỏi nào, căn cứ đến từ đâu, phương pháp và đối tượng của nguồn có liên quan thế nào, nó ủng hộ hay giới hạn kết luận nào, điều kiện áp dụng và phần chưa biết. Có thể ghi trực tiếp vào trường tương ứng trong skill lõi. Tài liệu không liên quan trực tiếp chỉ giữ khi cung cấp nền cần thiết; không chọn nguồn chỉ vì có con số ấn tượng hoặc tổ chức nổi tiếng.

Khi có nguồn trái chiều, thử kiểm tra sự khác nhau về định nghĩa, thời gian, phạm vi, đối tượng, phương pháp và biến số kiểm soát. Nếu hai kết quả thực sự xung đột và chưa thể hòa giải, giữ nguyên sự xung đột. Không buộc các nguồn đồng thuận.

**Ví dụ mới:** Hai khảo sát làm việc từ xa cho kết quả năng suất khác nhau. Trước khi kết luận, phân biệt chúng đo số việc hoàn thành, chất lượng đầu ra hay kết quả của cả nhóm; đối tượng là nhân viên mới hay có kinh nghiệm; thời gian quan sát dài hay ngắn. Nếu không đủ thông tin để lý giải, nói rõ chưa thể so trực tiếp.

**Tiêu chí đạt:** Mỗi nguồn chủ chốt có nhiệm vụ nhận thức cụ thể. Phần tổng hợp không chỉ lặp lại các bản tóm tắt riêng lẻ. Các nguồn khác phạm vi không bị ghép như một mẫu duy nhất.

### D4. Giải thích cơ chế và sức mạnh thực sự của bằng chứng

**[Q]** Mẫu 004 nhận diện nhiều chỉ báo cùng phụ thuộc lãi suất; mẫu 005 xem cả giá đầu vào, đầu ra và tồn kho; mẫu 006 phân biệt lãi ghi nhận và dòng tiền; mẫu 008 tìm khác biệt với trường hợp lịch sử.

**[T] Chỉ dẫn:** Với luận điểm quan trọng, phân biệt: điều quan sát được → cơ chế có căn cứ hoặc cách giải thích khả dĩ → điều kiện để cơ chế hoạt động → hệ quả. Chỉ rõ mắt xích nào còn là suy luận. Nếu nhiều tín hiệu cùng bắt nguồn từ một nguyên nhân, không cộng chúng như các bằng chứng độc lập. Với mẫu nhỏ, ngưỡng tự đặt, kết quả mô phỏng hoặc dữ liệu thay thế, giải thích chúng có thể và không thể cho biết điều gì. Nếu dùng lịch sử, kiểm tra điểm xuất phát và khác biệt có ý nghĩa; không xem tiền lệ là quy luật tất yếu.

**Ví dụ mới:** Nhiều cửa hàng báo doanh số tăng trong một tuần nắng nóng. Nếu doanh số, lượt khách và số hóa đơn cùng tăng vì một đợt khuyến mãi, ba con số không tự chứng minh có ba nguyên nhân độc lập. Có thể kết luận hoạt động bán hàng tăng, nhưng chưa tách được tác động thời tiết và khuyến mãi.

**Tiêu chí đạt:** Mỗi mũi tên nhân quả quan trọng có căn cứ hoặc được trình bày đúng mức bất định. Phản biện thực sự có thể thay đổi kết luận hoặc phạm vi của nó, không chỉ là câu miễn trừ ở cuối.

### D5. Tổng hợp thành một mô hình hiểu biết, không mặc định thêm giai đoạn

**[Q]** Các mẫu tổng hợp tri thức thành quy trình, bảng chỉ báo, mô hình dòng tiền, cấu trúc chi phí, các kịch bản hoặc khung tự đánh giá. **[H]** Việc tác giả có một sản phẩm trung gian độc lập trước khi viết chưa được xác minh.

**[T] Chỉ dẫn:** Trong hoạt động tổng hợp sẵn có của Researcher hoặc Story Architect, xác định một quan hệ trung tâm kết nối các phát hiện: chuỗi nguyên nhân, cấu trúc hệ thống, tập điều kiện, so sánh hoặc mô hình diễn biến. Có thể diễn đạt bằng sơ đồ nháp, vài câu hoặc bảng trong sản phẩm lõi đang dùng; không bắt buộc file riêng. Nếu chủ đề chỉ cần một phân biệt chính xác, không ép tạo mô hình nhiều bước. Không đặt tên hoặc phát minh chỉ số chỉ để tỏ ra mới lạ. Nếu mô hình là của người viết, gọi rõ là khung đơn giản hóa/tổng hợp, không gán nó cho nguồn hoặc trình bày như mô hình đã kiểm định.

**Ví dụ mới:** Giải thích vì sao đèn đường có thể tốn ít điện hơn nhưng tổng điện năng chiếu sáng không giảm tương ứng: kết nối hiệu suất mỗi bóng, số bóng và số giờ bật. Mô hình đơn giản này giải thích điều kiện nào giúp tổng tiêu thụ giảm; không cần thêm danh sách lời khuyên.

**Tiêu chí đạt:** Người nghe có thể dùng quan hệ đã tổng hợp để giải thích một tình huống khác hoặc hiểu vì sao câu trả lời có điều kiện. Mô hình không mâu thuẫn với dữ liệu gốc.

## 3. N — Kiến trúc kể chuyện và lập luận

### N1. Chọn kiến trúc theo bản chất câu hỏi

**[Q]** 002 dùng chuỗi vấn đề và bằng chứng; 003 đi theo hệ thống và sự lan truyền; 004 theo chẩn đoán; 005 theo chi phí đến kết quả; 006 theo lịch sử rồi điều tra hiện tại; 007 giải mã quy định; 008 đối chiếu giai đoạn lịch sử.

**[T] Chỉ dẫn:** Story Architect chọn một logic chủ đạo, có thể kết hợp nhiều kiểu nếu cần. Các kiểu sau là thư viện lựa chọn, **không phải dàn ý hay thứ tự bắt buộc**.

| Kiểu | Phù hợp khi | Logic dẫn dắt có thể dùng |
|---|---|---|
| Giải quyết vấn đề | Có quyết định/câu hỏi khó | Điều đã biết → điều còn thiếu → bằng chứng cần thiết |
| Hệ thống | Nhiều thành phần phụ thuộc | Theo luồng tiền, vật chất, năng lượng, thông tin; chỉ ra nút thắt/vòng phản hồi |
| Chẩn đoán | Cần phân biệt trạng thái chưa rõ | Triệu chứng → dấu hiệu phân biệt → kiểm tra điều kiện |
| Kiểm tra nhân quả | Một quan hệ bị xem là hiển nhiên | Lần theo từng mắt xích, đối chiếu biến khác và độ trễ |
| Điều tra/lịch sử | Quá khứ cần để hiểu hiện tại | Chọn biến cố thay đổi cơ chế; kiểm tra câu chuyện bằng bằng chứng |
| Giải mã nguyên lý/quy định | Một cơ chế trừu tượng gây hiểu sai | Thay đổi nhỏ trong định nghĩa/công thức → tác động lên tình huống cụ thể |
| Đối chiếu trường hợp | Cần đánh giá tính tương đồng | Điểm giống, điểm khác, điều kiện khiến kết quả khác |

Dùng phép kiểm tra phụ thuộc: nếu đổi chỗ hai phần, người nghe có mất một tiền đề quan trọng không? Nếu không, có thể chúng chỉ là các mục song song; giữ nếu hữu ích, nhưng không giả vờ có quan hệ nhân quả. Các nhánh độc lập có thể trình bày song song. Không buộc bài phải tuyến tính khi bản chất kiến thức không tuyến tính.

### N2. Kể quá trình khám phá, không chỉ công bố đáp án

**[Q]** Các đoạn ở 002, 005, 007 nhiều lần đưa ra một trực giác, kiểm tra bằng phép tính/nguồn, phát hiện điều kiện khác và điều chỉnh cách hiểu. **[H]** Những vòng này có thể tạo cảm giác tiến triển và duy trì chú ý; chưa đo hiệu quả.

**[T] Chỉ dẫn:** Tại những điểm thực sự cần làm thay đổi nhận thức, dùng một vòng khám phá linh hoạt:

`Quan sát hoặc câu hỏi → giả định cần kiểm tra → bằng chứng/phép thử → ý nghĩa → điều còn bỏ ngỏ hoặc kết luận cục bộ.`

Đây là đơn vị lập luận, không phải template cho từng đoạn. Có thể bỏ phần người nghe đã biết, mở bằng kết quả rồi giải thích, hoặc dành nhiều đoạn cho một phép thử. Không tạo bất ngờ giả khi kết quả chỉ củng cố hiểu biết hiện có. Không giả vờ người kể vừa phát hiện ra điều mà quá trình nghiên cứu đã biết; kể lại logic kiểm tra, không hư cấu nhật ký nghiên cứu.

**Ví dụ mới:** "Máy mới xử lý một hồ sơ nhanh gấp đôi. Nghe như cả bộ phận sẽ xử lý được gấp đôi số hồ sơ. Nhưng thử tách một hồ sơ thành hai việc: nhập dữ liệu mất bốn phút, duyệt mất sáu phút. Nếu chỉ rút bốn phút xuống hai, tổng thời gian từ mười còn tám phút. Lợi ích là có thật, nhưng khâu duyệt vẫn quyết định phần lớn thời gian. Muốn cải thiện thêm, phải nhìn vào khâu đó." (Tình huống giả định; chưa tính hiệu ứng hàng đợi hoặc xử lý song song.)

**Tiêu chí đạt:** Người nghe thấy được căn cứ và bước suy luận dẫn đến phát hiện. Những điểm bất ngờ phát sinh từ kiến thức, không từ cách trì hoãn đáp án.

### N3. Mở đầu, chuyển tiếp và duy trì chú ý bằng vấn đề thật

**[Q]** Bảy mẫu mở bằng số liệu, hiện tượng hoặc tình thế thực tế rồi đặt câu hỏi. Thứ tự chào, bối cảnh và lộ trình khác nhau. Nhiều đoạn chuyển bằng điều kiện chưa giải quyết. Các mẫu thường mời người nghe tự đoán trước phần kết luận/ứng dụng, nhưng đây là quy ước video của kênh, không phải bằng chứng về hiệu quả retention.

**[T] Mở đầu:** Chọn một hiện tượng cụ thể hoặc tình huống có hệ quả rõ; đưa vào điểm chưa hiểu, rồi xác lập nhiệm vụ của bài. Có thể nêu ngắn đường đi nếu nội dung dài hoặc phức tạp. Ưu tiên một chi tiết đủ làm phát sinh câu hỏi, không đổ nhiều dữ liệu chỉ để gây ấn tượng. Tôn trọng yêu cầu không hook/không CTA nếu có. Không bắt buộc lời chào hay vị trí chào, không hứa điều không cung cấp.

- Yếu: "Bạn sẽ bất ngờ khi biết bí mật của hệ thống giao thông này. Hãy xem hết."
- Phù hợp: "Một chuyến tàu chạy nhanh hơn chưa chắc làm hành khách đến nơi sớm hơn. Thời gian chờ và chuyển tuyến có thể lấy hết phần thời gian tiết kiệm trên tàu. Vậy muốn rút ngắn cả chuyến đi, cần xem điều gì?" (Đặt vấn đề cơ chế; không khẳng định một hệ thống cụ thể.)

**[T] Chuyển tiếp:** Chốt ý vừa giải thích, chỉ ra biến số, điều kiện, phạm vi hoặc câu hỏi còn thiếu có liên hệ thật, rồi chuyển đến phần xử lý nó. Có thể chuyển bằng câu trần thuật; không dùng liên tục một mẫu hỏi–đáp hoặc từ nối. Nếu phần kế tiếp là một nhánh song song, nói rõ đang đổi góc so sánh.

- Yếu: "Tiếp theo là một vấn đề khác rất quan trọng."
- Phù hợp: "Tốc độ chạy chỉ là một phần của chuyến đi. Phần còn lại nằm ở thời gian hành khách đứng chờ, nên bây giờ cần xem tần suất của các chuyến."

**[T] Chú ý:** Trả giá trị ngay ở từng khối, giữ một câu hỏi trung tâm và chỉ mở câu hỏi phụ khi phần tiếp theo có thể giải quyết hoặc nói rõ chưa có đáp án. Tạo biến thiên bằng đổi quy mô (một người → cả hệ thống), đổi loại bằng chứng, ví dụ tính toán hoặc so sánh có chức năng; không giấu thông tin cốt yếu vô lý để kéo thời lượng. Có thể mời người nghe tự dự đoán một kết quả ngay trước khi giải thích, nếu phù hợp với chủ đề và yêu cầu. CTA là tùy chọn của người dùng, không sao chép lời chào, lời chúc, tỉ lệ vị trí hoặc lời xin đăng ký của mẫu. Không chèn CTA nếu không được yêu cầu.

**Tiêu chí đạt:** Mở bài có câu hỏi thật và phần sau hoàn thành nhiệm vụ đã đặt. Chuyển tiếp giải thích được vì sao phần sau cần xuất hiện. Các câu hỏi phụ được trả lời hoặc để mở có lý do. Bỏ các từ gây tò mò mà nội dung vẫn có lý do để theo dõi.

### N4. Đưa người nghe đến kết luận bằng điều kiện, không ép đồng thuận

**[Q]** 002 và 003, 005, 006, 008 thường đưa ra nhiều kịch bản và điều kiện đổi quan điểm; 004 và 007 trả lời theo nhóm vấn đề mà không ép thành ba kịch bản. Các mẫu thường quay về câu hỏi mở đầu và chỉ ra dữ liệu cần theo dõi.

**[T] Chỉ dẫn:** Trước kết luận, cho người nghe thấy những bằng chứng mạnh nhất và phản biện có khả năng ảnh hưởng đến nó; phân biệt kết quả nguồn với kết luận tổng hợp của người kể. Nếu có nhiều khả năng thực sự cạnh tranh, trình bày dựa trên cùng các biến có ý nghĩa; làm rõ điều kiện, cơ chế, dấu hiệu phân biệt. Số khả năng phụ thuộc vấn đề, không mặc định ba. Không tạo cân bằng giả giữa các khả năng có sức mạnh bằng chứng rất khác nhau. Không bịa xác suất, ngưỡng hay dự báo để hoàn thiện form.

Kết thúc bằng lời đáp câu hỏi trung tâm ở mức chắc chắn mà bằng chứng cho phép. Cô đọng quan hệ cốt lõi, chuyển giao sang cách hiểu/vận dụng nếu có ích. Với dự báo, nêu dữ liệu và mốc quan sát khiến quan điểm cần đổi; với khoa học, nêu giới hạn kiểm chứng hoặc điều kiện thí nghiệm; với lịch sử, nêu phần nguyên nhân còn tranh luận; với giải thích thuần túy, có thể kết bằng một mô hình hiểu biết mà không khuyên hành động. Không hứa người kể sẽ cập nhật nếu người dùng không có kế hoạch đó.

**Ví dụ mới:** "Vậy một bóng đèn hiệu suất cao có làm thành phố dùng ít điện hơn không? Có thể, nếu số đèn và thời gian bật không tăng đến mức bù hết phần tiết kiệm. Muốn biết hiệu quả thật, phải xem tổng điện năng chứ không chỉ công suất của một bóng." Đây là kết luận có điều kiện, không phải dự báo kết quả của một thành phố cụ thể.

**Tiêu chí đạt:** Kết luận có thể truy ngược về bằng chứng đã trình bày; không đưa ra luận điểm mới chưa được xây dựng; các điều kiện quan trọng không bị xóa để tạo câu chốt mạnh. Nếu đưa ra điều kiện bác bỏ, điều kiện phải liên quan đến chính luận điểm, không chỉ một chỉ số thay thế lỏng lẻo.

## 4. E — Cách giải thích, ví dụ, số liệu và phép so sánh

### E1. Giới thiệu kiến thức đúng lúc, bằng chức năng trước

**[Q]** Các mẫu giải thích thuật ngữ tại thời điểm nó cần thiết: chỉ số định giá, dòng tiền, kỳ hạn nguồn vốn, đòn bẩy. Nhiều định nghĩa được chuyển thành câu hỏi mà thước đo trả lời.

**[T] Chỉ dẫn:** Khi một khái niệm lần đầu trở nên cần thiết, cho biết nó đo cái gì hoặc làm nhiệm vụ gì trong cơ chế, sau đó mới nói công thức/tên chuyên môn nếu hữu ích. Giữ đủ điều kiện cần thiết để định nghĩa không sai. Dùng thuật ngữ nhất quán về sau, không đổi cách gọi tùy hứng. Không dành một chương từ điển nếu các khái niệm có thể giải thích đúng lúc; không lặp lại định nghĩa đầy đủ nếu người nghe đã có đủ ngữ cảnh. Với khái niệm phụ thuộc nhiều tiền đề, thiết lập tiền đề trước.

**Ví dụ mới:** "Hệ số sử dụng cho biết một thiết bị thực sự hoạt động bao nhiêu phần thời gian mà ta có thể dùng nó. Một máy có thể chạy mười giờ nhưng thực tế chạy sáu giờ thì theo cách đo đơn giản này, hệ số sử dụng là 60%." Nếu đang dùng một định nghĩa chuyên ngành khác, phải nói rõ mẫu số của nó.

**Tiêu chí đạt:** Sau khi nghe, người không chuyên có thể nói lại khái niệm làm nhiệm vụ gì và vì sao nó cần thiết trong đoạn hiện tại. Không đánh đổi tính đúng để có định nghĩa thật ngắn.

### E2. Dùng số để làm một việc trong lập luận

**[Q]** Mẫu 002 dùng P/E giả định; 003 tính ngược doanh thu và mô phỏng chỉ số theo trọng số; 005 tính chi phí đầu vào; 007 thay mẫu số; 008 quy đổi khoản vay thành tương quan với thanh khoản.

**[T] Chỉ dẫn:** Với số liệu quan trọng, cho người nghe đủ đơn vị, mốc thời gian, đối tượng, mẫu số/mốc chuẩn và ý nghĩa. Ưu tiên các phép tính đơn giản có sức phân biệt giữa hai cách hiểu. Có thể làm tròn để dễ nghe nhưng phải giữ nhất quán và ghi rõ là xấp xỉ. Khi quy đổi tỷ lệ thành một nhóm 100, không ghép tỷ lệ khác mẫu thành một phân bố thật. Phân biệt tăng phần trăm với điểm phần trăm, danh nghĩa với thực, doanh thu với lợi nhuận, dòng tiền với số dư, dự báo với kết quả đã xảy ra. Chỉ sử dụng những phân biệt có liên quan đến chủ đề.

- Với **số liệu thật**, truy ngược về nguồn của skill lõi. Không dùng số liệu transcript mẫu làm dữ kiện cho chủ đề khác.
- Với **ví dụ giả định**, nói rõ giả định trước khi tính và điều chưa tính đến nếu nó ảnh hưởng kết luận.
- Với **phép tính tự xây dựng**, kiểm tra đầu vào, đơn vị, số học, cách làm tròn và độ nhạy. Không đặt ngưỡng có vẻ chính xác khi chưa có căn cứ.
- Với **kết quả nghiên cứu**, nếu cách đo là yếu tố quyết định ý nghĩa, tóm tắt câu hỏi, mẫu, cách kiểm tra, kết quả và giới hạn. Không bắt buộc trình bày tất cả thông tin thư mục trong lời nói; giữ chúng trong hệ thống nguồn của lõi.

**Ví dụ mới:** "Giả sử nhà máy sản xuất 100 món, mỗi món bán 10 đồng. Năm sau bán được 120 món, nhưng mỗi món chỉ còn 8 đồng. Sản lượng tăng 20%, còn doanh thu từ 1.000 xuống 960 đồng. Tăng sản lượng không nhất thiết kéo doanh thu lên." Phép tính đóng vai trò kiểm tra một giả định, không minh họa cho một kết luận đã áp đặt.

**Tiêu chí đạt:** Mỗi cụm số liệu chủ chốt trả lời được câu hỏi 'nếu bỏ nó, lập luận mất gì?'. Phép tính có thể kiểm tra lại; người nghe không phải tự đoán mẫu số hay ghi nhớ hàng loạt số không được sử dụng. Số liệu quan trọng cần bảo toàn theo yêu cầu lõi, không xóa chỉ để giảm mật độ.

### E3. Dùng ví dụ làm phép thử trực giác

**[Q]** Nhiều ví dụ trong 002, 003, 005, 007 và 008 giữ số tròn rồi thay một vài điều kiện để làm rõ kết quả khác với kỳ vọng. Không phải mẫu nào cũng có ví dụ số học nhiều.

**[T] Chỉ dẫn:** Chọn một tình huống nhỏ, giữ các biến phụ ổn định và thay biến đang giải thích. Để người nghe tự theo dõi kết quả. Nói rõ kết luận từ ví dụ trước khi quay về đối tượng thật. Không dùng ví dụ giả định làm bằng chứng về tần suất hoặc mức độ của hiện tượng trong thực tế. Nếu một ví dụ đơn giản hóa quá mức, thêm một giới hạn ngắn hoặc chọn ví dụ khác.

**Ví dụ mới:** "Hai máy đều xử lý được 60 hồ sơ mỗi giờ. Máy thứ nhất luôn nhận đủ hồ sơ, máy thứ hai chỉ nhận được 20 hồ sơ mỗi giờ. Dù công suất giống nhau, kết quả thực tế khác nhau. Muốn tăng đầu ra của máy thứ hai, trước hết phải xem khâu cung cấp hồ sơ." Ví dụ làm rõ sự khác biệt giữa năng lực thiết kế và kết quả vận hành.

**Tiêu chí đạt:** Có thể xác định biến nào thay đổi, biến nào giữ nguyên và điều cần học từ sự thay đổi đó. Ví dụ không cần kiến thức khó hơn chính khái niệm nó giải thích.

### E4. Dùng phép so sánh để chuyển giao cơ chế

**[Q]** Mẫu 002 có so sánh cục bộ; 003 dùng hình ảnh cấu trúc nhiều tầng; 007 dùng mô hình bể chứa để giải thích nhiều thước đo; 004 dùng hình ảnh đèn báo. Không phải mọi video đều có một ẩn dụ xuyên suốt.

**[T] Chỉ dẫn:** Chọn một hình ảnh quen thuộc có cùng quan hệ cốt lõi với khái niệm đích. Nối rõ từng thành phần cần thiết; chỉ giữ tương đồng có ích. Nêu giới hạn nếu người nghe có thể suy rộng sai. Phép so sánh cục bộ kết thúc khi nhiệm vụ hoàn thành. Chỉ duy trì một hình ảnh xuyên nhiều phần nếu nó tiếp tục giải thích quan hệ mới, và có thể quay lại ở kết bài nếu tự nhiên. Không lấy lại các hình ảnh đặc trưng của mẫu chỉ để giống kênh.

**Ví dụ mới:** Giải thích bộ nhớ đệm như một bàn làm việc cạnh kho: thứ được dùng thường xuyên đặt gần tay để giảm thời gian đi lấy. Cái bàn tương ứng dung lượng lưu trữ nhanh, kho tương ứng nguồn chậm hơn, việc đi lấy tương ứng truy cập. Phép so sánh không mô tả mọi chính sách thay thế dữ liệu hay tính nhất quán giữa các bộ nhớ.

**Tiêu chí đạt:** Hình ảnh giúp giải thích đúng một quan hệ, không chỉ trang trí. Có thể chỉ rõ điều gì tương ứng với điều gì; không đưa người nghe đến một suy luận sai vì ẩn dụ.

## 5. V — Văn phong, giọng kể và nhịp lời thoại

Các chỉ dẫn dưới đây dành cho lời nói liền mạch, không quy định cách trình bày hồ sơ nghiên cứu hoặc tài liệu kỹ thuật.

### V1. Giọng kể: người cùng tìm hiểu, không phải người đứng trên giảng bài

**[Q]** Các mẫu dùng ngôn ngữ trực tiếp với người nghe, giải thích như trò chuyện, công khai quan điểm và đôi khi thừa nhận thiếu dữ liệu. Mức độ từ đệm, chêm tiếng Anh và khẩu ngữ khác nhau rõ giữa các mẫu.

**[T] Chỉ dẫn:** Giọng bình tĩnh, cụ thể, có chính kiến ở nơi bằng chứng cho phép, nhưng không phán xét người nghe. Có thể dùng "tôi", "mình", "chúng ta", "bạn" phù hợp giọng thương hiệu và đối tượng người dùng chọn; không bắt buộc bất kỳ đại từ nào. Khi chuyển từ dữ liệu sang diễn giải, dùng cách nói thể hiện mức độ chắc chắn: "kết quả này cho thấy...", "một cách giải thích là...", "từ đó có thể suy ra...", "chưa đủ để kết luận...". Không lạm dụng dè dặt ở những sự thật đã có căn cứ rõ. Không tự nhận đã bỏ tiền, tự đo dữ liệu, thực hiện thí nghiệm, đọc toàn bộ tài liệu hoặc có kinh nghiệm cá nhân nếu việc đó chưa xảy ra; không mạo danh nhà đầu tư hay tác giả mẫu.

**Ví dụ:**

- Xa cách: "Đối tượng cần nhận thức rằng chỉ tiêu này không phản ánh chính xác hiệu quả toàn diện của hệ thống."
- Quá suồng sã: "Cái chỉ số này nhìn ngon thế thôi, tin là ăn đòn ngay."
- Phù hợp: "Chỉ số này cho biết một phần của hiệu quả. Nó chưa tính thời gian chờ, nên nhìn vào nó thôi thì dễ đánh giá quá cao cả hệ thống."

**Tiêu chí đạt:** Người nghe được tôn trọng, hiểu đâu là dữ liệu, đâu là nhận định; giọng gần gũi đến từ sự rõ ràng và thiện chí, không từ việc bắt chước câu cửa miệng.

### V2. Từ ngữ và cấu trúc câu: đơn giản về lời, không đơn giản hóa tư duy

**[Q]** Mẫu dùng nhiều động từ cụ thể (thu, trả, mua, vay, giữ, giảm), giải thích từ chuyên môn bằng hành động và dùng câu chốt ngắn sau đoạn phân tích. Tần suất từ đệm không ổn định giữa các mẫu.

**[T] Chỉ dẫn:**

- Dùng từ thông dụng thay cho danh hóa, thuật ngữ trang trí và lối văn báo cáo khi nghĩa không đổi. Chọn chủ thể và động từ rõ: ai làm gì, bằng cái gì, kết quả ra sao. Dùng thuật ngữ chính xác khi cần, giải thích theo E1. Với tiếng Việt, hạn chế chêm tiếng Anh không có nhiệm vụ; thuật ngữ gốc có thể nêu một lần để người nghe tra cứu.
- Một câu thường gánh một nhiệm vụ nhận thức chính. Câu nhiều vế được giữ khi quan hệ nguyên nhân, điều kiện hoặc tương phản cần chúng; tách nếu chủ thể/đại từ trở nên mơ hồ. Không áp đặt mọi câu ngắn, không tách máy móc thành các câu cụt.
- Dùng câu hỏi ngắn ở những điểm cần đổi nhiệm vụ; dùng câu trần thuật để trả lời và câu giải thích dài hơn khi cơ chế cần thiết. Tránh liên tục mở bằng cùng một từ nối, hỏi rồi tự trả lời khi không thêm hiểu biết, hoặc dùng nhiều câu song hành như khẩu hiệu.
- Chọn từ nối theo quan hệ thật: nguyên nhân (vì), hệ quả (do đó), điều kiện (nếu), đối lập (nhưng), phạm vi (trong trường hợp), chuyển hướng (còn phía...). Không dùng một từ nối để che khoảng trống logic.
- Viết số, đơn vị, tên riêng và chữ viết tắt theo cách đọc tự nhiên, nhất quán với yêu cầu TTS/biên tập của lõi. Tránh dấu ngoặc lồng, công thức khó đọc, chuỗi số dài không có giải thích. Không bỏ mất đơn vị hoặc đổi giá trị khi chuyển sang lời nói.

**Ví dụ:** "Mức độ cải thiện hiệu suất không tỷ lệ thuận với mức độ gia tăng công suất của cấu phần." → "Tăng công suất của một khâu chưa chắc làm cả hệ thống nhanh hơn. Nếu khâu sau vẫn xử lý chậm, hàng chỉ dồn lại ở đó." Chỉ dùng vế sau nếu cơ chế nút thắt phù hợp dữ liệu.

**Tiêu chí đạt:** Đọc thành tiếng có thể xác định chủ thể, hành động và quan hệ giữa các câu ngay lần đầu. Không cần văn bản trên màn hình để hiểu một mệnh đề quan trọng (trừ khi người dùng yêu cầu định dạng dựa trên hình ảnh).

### V3. Nhịp kể: luân phiên nhiệm vụ nhận thức, không đếm từ đệm

**[Q]** Các mẫu thường chuyển từ câu hỏi ngắn sang lời giải thích, số liệu, ý nghĩa và câu chốt. Mẫu dài có nhiều khối nghiên cứu; mẫu ngắn chuyển trực tiếp giữa nhóm câu hỏi và đối tượng so sánh. Không có căn cứ đặt một nhịp câu hay tần suất hỏi cố định.

**[H]** Sự luân phiên giữa phát hiện, giải thích và chốt ý có thể hỗ trợ định hướng người nghe. Chưa có audio/retention để xác định tốc độ nói, khoảng nghỉ hoặc sắc thái âm thanh thực tế.

**[T] Chỉ dẫn:** Tạo nhịp bằng sự thay đổi chức năng đoạn: đặt vấn đề → diễn giải hoặc tính thử → giải thích ý nghĩa → nghỉ nhận thức bằng câu chốt nếu cần. Đặt câu quan trọng sau phần người nghe đủ tiền đề. Khi có cụm số dày, gom theo cùng một mục đích; diễn giải xong trước khi thêm cụm số khác. Đoạn chuyển hoặc câu chốt ngắn hơn đoạn giải thích khi phù hợp, không biến mọi câu thành nhịp giật cục. Không cố tạo cảm xúc căng thẳng, sợ bỏ lỡ hoặc ngạc nhiên ở mọi khối.

**Ví dụ nhịp:** "Giờ nhìn sang thời gian chờ. Giả sử mỗi chuyến xe cách nhau hai mươi phút. Người đến ngẫu nhiên, trong một mô hình đơn giản, phải chờ trung bình khoảng mười phút. Nếu tăng tốc xe mà tần suất vẫn thế, mười phút đó không biến mất. Đó là phần cần tính thêm khi so hai phương án." Số liệu giả định; câu chốt định hướng bước tiếp theo.

**Tiêu chí đạt:** Đọc thử đoạn dày nhất: người nghe có đủ điểm định hướng để hiểu đang giải quyết câu hỏi nào, con số nghĩa gì, điều vừa học thay đổi kết luận ra sao. Không thêm nhạc, hướng dẫn diễn xuất, câu đệm hoặc chỉ định tốc độ giọng đọc nếu người dùng/lõi không yêu cầu.

## 6. Bản đồ tác động lên bốn giai đoạn của skill lõi

Đây là lớp điều chỉnh cho công việc vốn có của các vai trò; không thay thế tài liệu hướng dẫn của vai trò đó. Không tạo sản phẩm bàn giao bắt buộc mới.

| Giai đoạn | Điều chỉnh khi style được chọn | Cách thể hiện trong đầu ra vốn có | Không làm |
|---|---|---|---|
| **Researcher** | D1–D5, E2: ưu tiên câu hỏi nhận thức, kiểm tra giả định và biến số, tìm nguồn đối chiếu/bằng chứng ngược, ghi rõ quan hệ và giới hạn. | Trong hồ sơ nghiên cứu hiện có: câu hỏi/góc nhìn, vai trò của phát hiện và mã nguồn, điều kiện, mức chắc chắn, phép tính có thể kiểm tra; nếu có ích, mô tả quan hệ trung tâm. | Không viết lời mở đầu, không định sẵn kết luận để tìm nguồn thuận, không phát minh số liệu, không đổi schema hoặc bỏ bảng bảo toàn kiến thức. |
| **Story Architect** | D5, N1–N4, E1–E4: chọn logic kể phù hợp, sắp xếp bằng phụ thuộc nhận thức, bố trí điểm phát hiện và giới hạn, chọn vị trí ví dụ/phép so sánh. | Trong dàn ý/thiết kế hiện có: nhiệm vụ từng khối, phát hiện/tiền đề, quan hệ dẫn sang phần tiếp, kiến thức cần giữ, câu trả lời trung tâm. Nếu hữu ích, gắn mã nguồn/luận điểm của lõi vào khối. | Không ép dàn ý cố định, không bắt buộc ba kịch bản, không làm lại nghiên cứu; nếu thiếu căn cứ, dùng cơ chế yêu cầu làm rõ/bổ sung của lõi. |
| **Script Editor** | N2–N4, E1–E4, V1–V3: chuyển thành lời nói có nhịp suy luận, giải thích đúng lúc, dùng ví dụ có nhiệm vụ, câu chuyển tự nhiên, phân biệt quan sát và diễn giải. | Trong bản thảo hiện có: mở bài có nhiệm vụ; mỗi khối giải thích đủ ý; số liệu có ý nghĩa; kết bài trả lời câu hỏi; ngôn ngữ tự nhiên. Giữ định dạng và yêu cầu bảo toàn của lõi. | Không bổ sung dữ kiện mới để làm lời thoại hấp dẫn; không giả mạo kinh nghiệm, giọng, danh tính; không tự chèn CTA hoặc viết lại cấu trúc khi nhiệm vụ chỉ biên tập. |
| **Critical Reviewer** | Áp dụng rubric riêng ở mục 7 trong Macro Review; chọn vấn đề có căn cứ để Micro Revision; kiểm lại lỗi phong cách và lỗi kiến thức sau chỉnh sửa. | Trong báo cáo đánh giá/chỉnh sửa hiện có: điểm style hoặc nhận xét tương ứng, trích đoạn và vị trí, mã quy tắc, mức độ ảnh hưởng, đề xuất sửa nhỏ nhất, kiểm tra bảo toàn nội dung. | Không thay rubric chất lượng lõi, không chấm giống tác giả, không viết lại toàn bộ vì sở thích văn phong, không phạt vì thiếu kỹ thuật tùy chọn. |

Khi các vai trò chạy tách phiên, bộ điều phối cần truyền style đã chọn và các sản phẩm lõi cần thiết cho từng vai trò. Không coi module là nguồn nghiên cứu về chủ đề. Khi người dùng chỉ yêu cầu một giai đoạn, chỉ áp dụng phần liên quan; không tự khởi chạy các giai đoạn còn lại.

## 7. Critical Reviewer — tiêu chí riêng của module

**[T]** Đây là rubric ứng viên để đánh giá phong cách, không phải thang điểm được tác giả sử dụng. Đánh giá dựa trên sản phẩm và hồ sơ bằng chứng, không suy đoán quy trình ngầm. Chỉ dùng khi module được kích hoạt.

### 7.1. Cổng kiểm tra trước khi chấm phong cách

Dùng kiểm tra tính đúng, nguồn, bảo toàn kiến thức và các yêu cầu khác của skill lõi như bình thường. Nếu có lỗi nghiêm trọng, đánh dấu **chưa đạt** dù điểm style cao. Các lỗi cần đặc biệt phát hiện trong phong cách này:

- Nghịch lý giả, giả định số đông vô căn cứ, câu mở đầu đánh tráo câu hỏi của người dùng.
- Ví dụ giả định được dùng như dữ liệu thật; phép tính sai, sai mẫu số/đơn vị, trộn tập dữ liệu hoặc chọn mẫu có lợi cho luận điểm.
- Biến tương quan, tiền lệ hoặc chỉ báo thay thế thành quan hệ nhân quả đã chứng minh; bỏ qua phản biện quan trọng; mô hình tự đặt được trình bày như đã kiểm định.
- Khẳng định đã nghiên cứu, có trải nghiệm, đã kiểm thử hoặc có kế hoạch theo dõi khi chưa có căn cứ; sao chép nhận diện cá nhân tác giả.
- Lời hứa nội dung không hoàn thành, kết luận vượt quá nguồn, xóa luận điểm/số liệu cần bảo toàn, hoặc vi phạm lựa chọn về CTA và phạm vi của người dùng.

Không dùng điểm cao ở giọng kể để bù các lỗi trên. Nếu không có nguồn cần thiết, ghi chưa thể xác minh và xử lý theo cơ chế của lõi; không tự thêm nguồn tưởng tượng.

### 7.2. Rubric style 100 điểm

Chấm từng tiêu chí từ 0 đến 5, có dẫn chứng cụ thể. Điểm có trọng số = trọng số × điểm / 5. Các mức 1, 2, 4 nằm giữa các mô tả mốc dưới đây. Chấm toàn bài, không cộng điểm theo số lần dùng câu hỏi hay ví dụ.

| ID | Tiêu chí | Trọng số | 0 — Không đạt | 3 — Đạt | 5 — Rất tốt |
|---|---|---:|---|---|---|
| R1 | Góc nhìn có nhiệm vụ nhận thức (D1) | 12 | Chủ đề chung, câu hỏi giả hoặc lệch yêu cầu | Câu hỏi rõ, có giá trị | Câu hỏi sắc nét; hiểu vì sao cách nhìn quen thuộc chưa đủ; có thể nghiên cứu được |
| R2 | Khám phá và đối chiếu có căn cứ (D2–D4) | 18 | Xếp dữ kiện hoặc ép nguồn theo kết luận | Có phép kiểm tra phù hợp, giữ giới hạn | Phát hiện quan trọng có nguồn; đối chiếu giúp phân biệt các cách giải thích và làm rõ mức chắc chắn |
| R3 | Tổng hợp và cơ chế (D4–D5) | 15 | Luận điểm rời rạc, quan hệ nhân quả vô căn cứ | Kết nối được phát hiện thành cách hiểu nhất quán | Mô hình giải thích rõ các quan hệ, điều kiện và giới hạn; có giá trị ngoài từng dữ kiện riêng lẻ |
| R4 | Kiến trúc và tiến triển (N1–N2) | 15 | Dàn ý máy móc, lặp, thiếu tiền đề | Trình tự phù hợp, có phát hiện | Kiến trúc được chọn vì câu hỏi; các phát hiện thay đổi hoặc củng cố cách hiểu một cách mạch lạc |
| R5 | Mở đầu, chuyển tiếp và sự tò mò (N3) | 10 | Hook rỗng, câu hỏi treo, chuyển đoạn vô cớ | Câu hỏi rõ; chuyển đoạn hợp lý | Giá trị từng khối; tò mò phát sinh từ điều chưa hiểu thật; không lạm dụng tu từ |
| R6 | Ví dụ, số liệu, phép so sánh (E1–E4) | 12 | Trang trí, sai hoặc gây hiểu nhầm | Giải thích đúng, phù hợp | Phương tiện giải thích được chọn đúng; giúp tự kiểm tra trực giác hoặc hiểu cơ chế; giới hạn rõ |
| R7 | Giọng, văn phong, nhịp nói (V1–V3) | 10 | Khô cứng hoặc giả khẩu ngữ, khó nghe | Tự nhiên, dễ theo dõi | Cụ thể, gần gũi vừa phải, nhịp theo nhiệm vụ nhận thức; phân biệt nguồn và diễn giải |
| R8 | Kết luận, điều kiện và giá trị đọng lại (N4) | 8 | Lặp ý, phán quyết vô căn cứ hoặc không trả lời | Đáp đúng câu hỏi, giữ giới hạn | Cô đọng hiểu biết, cho thấy điều kiện/ngoại lệ có ý nghĩa và khả năng chuyển giao phù hợp |
| | **Tổng** | **100** | | | |

Không chấm thấp vì thiếu ẩn dụ, số liệu, nghiên cứu học thuật, dự báo, CTA hoặc câu hỏi tương tác nếu chúng không cần thiết. R6 đánh giá cách lựa chọn phương tiện giải thích phù hợp, không yêu cầu đủ mọi loại. Với nhiệm vụ chỉ làm một giai đoạn hoặc phần kịch bản, đánh giá các tiêu chí có thể quan sát, ghi N/A cho phần chưa có đầu ra, và chuẩn hóa theo tổng trọng số áp dụng; không suy đoán phần thiếu. Điểm một phần không thể so trực tiếp với điểm toàn bài.

**Ngưỡng tạm thời [T]:** từ 80/100 và không có tiêu chí áp dụng dưới 3/5 là phù hợp để bàn giao về mặt style, nếu các cổng của lõi đều đạt. 65–79 hoặc có tiêu chí dưới 3: xác định chỉnh sửa ưu tiên. Dưới 65: xem lại góc nhìn/kiến trúc trước khi sửa câu. Đây là ngưỡng vận hành đề xuất chưa hiệu chuẩn, không tạo vòng chỉnh sửa vượt giới hạn của lõi, không tự thay đổi tiêu chuẩn chấp nhận của người dùng. Nếu lỗi cấu trúc nằm ngoài quyền sửa của giai đoạn hiện tại, chuyển phản hồi theo cơ chế hiện có.

### 7.3. Macro Review: kiểm tra cơ chế thay vì nhận diện bề mặt

Dùng các phép thử sau cho những vấn đề nổi bật, không cần chạy một quy trình review song song:

1. **Phép thử xóa từ đệm:** bỏ trong tưởng tượng các câu hỏi tu từ, các từ gây tò mò, lời chào. Nội dung còn một vấn đề đáng khám phá và một quá trình suy luận không?
2. **Phép thử hoán đổi:** chọn hai khối chính. Nếu đảo thứ tự mà không mất tiền đề, chúng có thật sự là hai khám phá nối tiếp hay chỉ là hai nhóm kiến thức song song? Không phạt kiến trúc song song hợp lý.
3. **Phép thử nguồn – kết luận:** chỉ ra nguồn/luận điểm nào nâng đỡ mỗi kết luận then chốt; bằng chứng ngược ảnh hưởng ra sao; có kết luận nào mạnh hơn căn cứ không?
4. **Phép thử ví dụ:** thay số/điều kiện trong ví dụ. Quan hệ được giải thích có còn đúng trong phạm vi giả định không? Ví dụ có bị lẫn với dữ kiện thật?
5. **Phép thử chuyển giao:** người nghe có thể trả lời câu hỏi mở đầu bằng lời của mình, giải thích một cơ chế hoặc áp dụng cách hiểu vào tình huống khác không? Khi chưa thử với người nghe, chỉ ghi đây là đánh giá dự kiến.

### 7.4. Micro Revision: chẩn đoán và sửa đúng chỗ

Trong hoạt động chỉnh sửa cục bộ của lõi, ưu tiên lỗi theo mức: sai/thiếu căn cứ → đứt logic → thiếu khả năng giải thích → nhịp và từ ngữ. Không thay toàn bộ bài để đồng nhất giọng kể. Một lỗi góc nhìn hoặc kiến trúc có thể cần quay về công đoạn tương ứng; không che bằng cách viết câu hay hơn.

Mỗi nhận xét quan trọng nên có: **vị trí/trích đoạn – quy tắc – lỗi cụ thể – tác động – hướng sửa nhỏ nhất – nội dung cần bảo toàn – kết quả kiểm tra lại**. Chỉ đề xuất thay câu khi có thể giữ nguyên nghĩa. Nếu phải thay một luận điểm, theo quy trình bảo toàn/kiểm chứng của lõi.

Ví dụ nhận xét: `Khối 3, đoạn 2 | E2/D4 | Đang dùng số tổng để kết luận rủi ro mỗi lượt, thiếu mẫu số | Người nghe có thể hiểu nhầm tần suất | Bổ sung mẫu số nếu hồ sơ có, nếu không thu hẹp kết luận | Giữ số tổng và mã nguồn | Kiểm lại đơn vị và phạm vi.`

Ví dụ chỉnh sửa (giả định):

- Trước: "Số sự cố tăng gấp đôi. Rõ ràng hệ thống đã kém an toàn hơn."
- Sau: "Số sự cố tăng gấp đôi. Nhưng để biết mỗi chuyến đi có rủi ro cao hơn không, còn phải biết số chuyến đã thực hiện. Nếu chưa có con số đó, ta chỉ có thể nói số sự cố tăng."

Đây là sửa giới hạn suy luận, không thêm dữ kiện. Sau khi sửa, kiểm lại đoạn lân cận và kết luận liên quan, độ dài, nguồn, bảng bảo toàn và các yêu cầu lõi. Không tự công bố điểm mới nếu chưa đánh giá lại.

### 7.5. Mẫu ghi kết quả trong báo cáo reviewer hiện có

```text
Style đã chọn: ca-com
Phạm vi đánh giá: [toàn bài / phần / giai đoạn]
Cổng chất lượng lõi: [đạt / chưa đạt / chưa xác minh] + lý do
R1–R8: [điểm 0–5 hoặc N/A] + vị trí và căn cứ ngắn
Điểm style: [x/100; trọng số áp dụng nếu là đánh giá một phần]
Đặc điểm đạt tốt nhất: [bằng chứng trong bài]
Vấn đề ưu tiên: [vị trí, mã quy tắc, nguyên nhân, hướng sửa]
Kỹ thuật tùy chọn không dùng: [chỉ ghi khi cần giải thích lựa chọn]
Micro Revision: [đoạn đã sửa hoặc đề xuất theo quyền của lõi]
Kiểm tra sau sửa: [nguồn, luận điểm, số liệu, logic, giới hạn, độ dài]
Giới hạn đánh giá: [những phần chưa thể xác minh hoặc chưa thử với người nghe]
```

## 8. Khả năng chuyển giao: chọn kỹ thuật theo lĩnh vực, không ép khuôn tài chính

**[T]** Các ví dụ sau mô tả cách chọn logic, không phải dàn ý hoàn chỉnh, cũng không khẳng định dữ kiện mới. Bảy mẫu gốc đều thuộc kinh tế; khả năng chuyển giao ngoài lĩnh vực này là giả thuyết cần kiểm thử.

| Chủ đề mới | Câu hỏi đáng khám phá | Cấu trúc có thể phù hợp | Điều không nên ép |
|---|---|---|---|
| Khoa học: giả thuyết vũ trụ mô phỏng | Một giả thuyết có thể giải thích hiện tượng khác với việc có bằng chứng kiểm nghiệm nó ở đâu? | Tách khái niệm, đối chiếu lập luận và điều kiện kiểm chứng | Không tạo xác suất vũ trụ mô phỏng nếu không có cơ sở; không buộc kết thúc bằng lời khuyên thực hành. |
| Lịch sử: sự phát triển của đường sắt | Những điều kiện nào khiến một tuyến đường sắt có thể đổi cách vận chuyển và tổ chức sản xuất? | Theo cơ chế, biến cố và trường hợp đối chiếu | Không quy mọi thay đổi cho một nhân vật hoặc một nguyên nhân; không dự báo vô cớ. |
| Công nghệ: tối ưu hóa phần mềm | Vì sao một thao tác nhanh hơn nhưng người dùng vẫn chờ lâu? | Tách độ trễ, tìm nút thắt và đo đối chiếu | Không ép ba kịch bản hoặc dùng con số hiệu năng không có phép đo. |
| Kinh tế: sự tồn tại của doanh nghiệp | Vì sao một số hoạt động được tổ chức trong doanh nghiệp thay vì trao đổi riêng lẻ trên thị trường? | Giải thích cơ chế, đối chiếu lựa chọn và giới hạn | Không mặc định phải phân tích cổ phiếu, giá hay đưa lời khuyên đầu tư. |

Nếu người dùng muốn một bài chia sẻ kiến thức thuần túy, giữ D/E/V và kiến trúc có căn cứ; bỏ CTA, dự báo, lời kêu gọi hành động và bất kỳ hiệu ứng hook nào họ không muốn. Nếu dữ liệu không cho phép một phát hiện bất ngờ, kể một quá trình hiểu rõ dần cũng đủ. Không đánh đổi sự trung thực để đạt 'đảo chiều nhận thức'.

## 9. Dấu vết căn cứ từ tập mẫu (tham chiếu phát triển module)

Bảng này dùng để truy nguyên lý do có các quy tắc, không yêu cầu tải lại các kịch bản khi chạy module. Tên tệp và dải dòng chỉ định nguồn quan sát; không chứa câu chữ đặc trưng để tái sử dụng. Dải dòng theo bản chuyển lời đã cung cấp; số dòng có thể khác nếu bản được định dạng lại. Các số liệu tài chính trong mẫu chưa được xác minh nguồn gốc, và có lỗi nhận diện lời nói. Không dùng chúng làm nguồn dữ kiện hiện hành.

| Mẫu | Dấu hiệu quan sát và vị trí | Quy tắc liên quan |
|---|---|---|
| 002 — Bắt đáy | 1–58: đổi câu hỏi và lộ trình; 115–148: ví dụ định giá; 150–250: kể nghiên cứu và giới hạn; 357–547: đối chiếu khung thời gian; 614–649: mẫu nhỏ; 844–899: tổng hợp; 900–1106: áp dụng và điều kiện đổi nhận định. | D1–D5, N1–N4, E1–E3, V1–V3 |
| 003 — Bong bóng AI | 39–72: tách công nghệ và định giá; 130–233: dòng tiền và ẩn dụ; 318–340: tính ngược; 443–481: ví dụ trọng số; 505–616: lan truyền, kịch bản; 630–690 và 773–790: nhận định có điều kiện, quay về mô hình. | D1–D5, N1–N4, E2–E4 |
| 004 — Lạm phát/tỷ giá | 1–21: vấn đề bất định; 69–132: hệ thống chỉ báo và nguyên nhân chung; 135–181: đối chiếu lịch sử; 182–292: phân lớp tài sản; 293–332: tương tác và điều kiện đổi quan điểm. | D1–D5, N1, N3–N4, E1–E2 |
| 005 — Quặng sắt/HPG | 18–67: giả định và phép tính cấu phần; 85–136: giá bán, độ trễ, đối chiếu doanh nghiệp; 137–227: giả thuyết cạnh tranh và lịch sử; 228–278: kịch bản; 335–432: tín hiệu, kiểm thử; 433–470: tổng hợp và điều kiện đổi quan điểm. | D2–D5, N1–N4, E2–E3 |
| 006 — HAG | 1–74: hành trình tái cấu trúc; 75–178: cơ cấu hoạt động, lãi bất thường và dòng tiền; 179–312: giá trị và mô hình kịch bản; 392–476: câu hỏi tương tác, kiểm thử, rủi ro, thiên kiến và theo dõi. | D2–D5, N1–N4, E1–E3, V1 |
| 007 — Thông tư/ngân hàng | 27–56: thời điểm và điều kiện quy định; 68–124: giải thích bằng mô hình; 125–152: mẫu số; 192–246: kỳ hạn và sử dụng tiền; 247–295: phân loại giao dịch; 296–357: giới hạn dữ liệu; 395–477: tổng hợp tác động và điều kiện cập nhật. | D1–D5, N1–N4, E1–E4 |
| 008 — Đối chiếu 2022 | 1–98: câu hỏi và lịch sử; 99–259: cơ chế và so sánh; 260–363: dấu vết, tỷ số đòn bẩy/thanh khoản và khác biệt; 375–436: chính sách và giới hạn; 437–597: kịch bản, phản biện, điều kiện đổi quan điểm. | D1–D5, N1–N4, E1–E3 |

### 9.1. Đặc điểm có phạm vi hẹp hơn

[Q] Trong tập mẫu, việc dùng nghiên cứu học thuật chi tiết tập trung ở 002; mô hình ẩn dụ kéo dài rõ hơn ở 003 và 007; ba kịch bản xuất hiện ở 002, 003, 005, 006 và 008 nhưng không phải cấu trúc chính ở 004, 007. CTA và hẹn theo dõi xuất hiện ở các video phân tích thời sự; không suy rộng thành yêu cầu cho mọi thể loại. Khẩu ngữ thay đổi giữa các bản chuyển lời; dấu câu và cách xuống dòng không cho phép suy ra chính xác nhịp giọng.

[T] Không sử dụng những đặc điểm hẹp này như dấu hiệu đủ hoặc cần để nhận diện style. Điều cốt lõi cần đánh giá là chức năng nhận thức, bằng chứng và cách truyền đạt, không phải tần suất xuất hiện hình thức.

## 10. Giả thuyết và kiểm thử module (không tự chạy khi viết content)

Các giả thuyết dưới đây dành cho phát triển phiên bản sau, không phải yêu cầu tạo thêm bước trong skill lõi. Chỉ tiến hành thí nghiệm khi người dùng yêu cầu.

| Giả thuyết [H] | Thiết kế kiểm thử [T] | Kết quả khiến cần sửa hoặc bỏ |
|---|---|---|
| Các thao tác khám phá tạo góc nhìn có giá trị hơn. | Cùng chủ đề và tài liệu ban đầu, so đề xuất góc nhìn khi bật/tắt D1–D2. Chấm ẩn danh trước khi viết. | Góc nhìn không khả thi, không sâu hơn hoặc thường tạo nghịch lý giả. |
| Tổng hợp quan hệ trước khi triển khai làm tăng chiều sâu. | Cùng hồ sơ và skill lõi; bật/tắt ưu tiên D5 trong công đoạn sẵn có; giữ ngân sách tương đương. | Không cải thiện R3/R4 hoặc chỉ tăng sơ đồ, thời gian và token. |
| Kiến trúc thích ứng tốt hơn một dàn ý cố định. | Cùng chủ đề và thông tin; so N1 thích ứng với một cấu trúc đối chứng qua nhiều dạng câu hỏi. | Không cải thiện độ hiểu và tiến triển, hoặc hiệu quả chỉ có ở một dạng tài chính. |
| Vòng khám phá có giá trị ngoài khẩu ngữ. | Cùng dữ kiện; so bản có logic N2 với bản thông báo kết quả; giữ giọng, độ dài và chất lượng bằng chứng tương đương. | Không cải thiện hiểu cơ chế, ghi nhớ hay mong muốn nghe tiếp. |
| Module đầy đủ tạo chất lượng chuyển giao sang chủ đề mới. | So skill lõi bật và tắt module, trên các chủ đề chưa dùng khi phát triển. | Không tăng chất lượng độc lập, giảm độ đúng, làm bài giống khuôn hoặc làm tăng chi phí không tương xứng. |

Ẩn phương pháp khỏi người chấm, xáo trộn thứ tự, giữ đối tượng/độ dài/ngôn ngữ/nguồn/ngân sách tương đương. Khóa tiêu chí và kết quả trước khi tiết lộ nhóm; chấm độ chính xác độc lập và dùng thêm thước đo chất lượng chung không thiên vị style. Nếu thử với người nghe, dùng cùng giọng đọc, tốc độ và điều kiện âm thanh, đo hiểu cơ chế, ghi nhớ và khả năng chuyển giao. Bảy mẫu đã dùng phát triển module nên không còn là tập giữ kín. Không dùng khả năng nhận ra tác giả làm tiêu chí thành công.

Hiện chưa có kết quả thực nghiệm. Mọi trọng số, ngưỡng điểm, tên module, cơ chế kích hoạt đề xuất và ví dụ mới là thiết kế chuyển giao, chưa hiệu chuẩn. Sau kiểm thử, chỉ thay những quy tắc được chứng minh hữu ích hoặc có lỗi rõ; giữ tính tùy chọn và không sửa hành vi mặc định của skill lõi.
