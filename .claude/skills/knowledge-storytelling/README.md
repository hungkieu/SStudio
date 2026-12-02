# Dùng skill kể chuyện kiến thức

Trong Claude Code, gọi `/knowledge-storytelling` hoặc nêu tên skill trong yêu cầu. Skill nằm ở `.claude/skills/knowledge-storytelling/`. Muốn mang sang dự án khác thì sao chép cả thư mục để giữ các đường dẫn tương đối.

## Yêu cầu mẫu

- `/knowledge-storytelling Full Pipeline cho videos/0003-den-ban. Vì sao dịch chuyển một đèn bàn làm độ sáng trên mặt giấy thay đổi? Kịch bản motion graphics, lời tiếng Việt khoảng 550–650 đơn vị cho người chưa học quang học.`
- `/knowledge-storytelling Research Only. Tìm bằng chứng cho hai cách lý giải hiện tượng trong các nguồn mình gửi. Ghi chỗ còn bất đồng và chưa thể kiểm.`
- `/knowledge-storytelling Draft Only. Dùng research.md và story-map.md đã chốt. Giọng gần gũi, mục tiêu 700 đơn vị, giữ nguyên các mệnh đề CORE.`
- `/knowledge-storytelling Review. Đọc script.md và ledger.json. Chỉ trả các phát hiện có bằng chứng.`
- `/knowledge-storytelling Edit, vùng chọn. Chỉ sửa hai câu từ “…” đến “…”, giữ số liệu và các câu xung quanh.`

Có thể chỉ định `Outline Only` hoặc `Review kèm patch` theo cùng cách. Nếu chưa có tốc độ lời đọc, ghi khoảng độ dài mục tiêu và xác nhận thời lượng bằng một lượt đọc thử. Với mẫu giọng, chỉ rõ muốn học bố cục, lời nói hay cả hai và nhóm nội dung áp dụng.

Nêu định dạng nếu đã chốt: hoạt hình 2D, phim tài liệu, motion graphics hoặc video có người dẫn. Có thể yêu cầu riêng lời đọc, hoặc storyboard khi cần bàn giao để dựng. Xem [mẫu kịch bản nhiều kênh](templates/av-script.md).

## Hồ sơ khi làm bài dài

Hồ sơ của một video nằm trong `videos/<kênh>/NNNN-<slug>/`, theo bảng "Hồ sơ trong repo" ở [SKILL.md](SKILL.md). Khi tiếp tục, đưa tên chế độ và các tệp đã có. Trích riêng lời thoại để đo hoặc thu âm. Khi patch và kiểm hồi quy, dùng bản đủ các kênh. Bản làm việc dùng marker `<!-- block:B01 -->` trên dòng riêng.

## Chạy công cụ

Các công cụ dùng Python 3.9 trở lên và thư viện chuẩn. Chạy từ thư mục skill, thay tên tệp bằng đường dẫn tới hồ sơ công việc.

```sh
python3 scripts/analyze_script.py loi-thoai.md --language vi --min-units 550 --max-units 650
shasum -a 256 script.md
python3 scripts/apply_patches.py script.md patch-plan.json --dry-run
python3 scripts/apply_patches.py script.md patch-plan.json --output script.new.md
python3 scripts/validate_revision.py script.md script.new.md ledger.json --patch-plan patch-plan.json
python3 -m unittest discover -s tests -p 'test_*.py' -v
```

Ghi SHA-256 của tệp gốc vào `base_sha256` và đối chiếu `original` đúng từng ký tự. Có thể dùng `DOCUMENT` nếu bản gốc chưa có marker. Để giới hạn vùng chọn, thêm `"selection": {"start": 40, "end": 104}` vào đối tượng patch plan, với chỉ số Unicode bắt đầu từ 0 và `end` loại trừ. Nếu vị trí đến từ trình soạn thảo trả UTF-16, chuyển về chỉ số Unicode trên đúng phiên bản tệp trước khi điền. Công cụ xuất ra một tệp mới và báo lỗi nếu đường dẫn đã tồn tại, hash đã đổi, phần gốc trùng trong phạm vi hoặc nhiều patch chồng nhau.

`analyze_script.py` báo chỉ số để dò lời đọc, kể cả khi số đo lệch mục tiêu. `validate_revision.py` trả mã `1` khi mốc CORE vắng hoặc đầu ra không khớp patch plan. Các công cụ trả `2` khi đầu vào hoặc thao tác tệp lỗi. Đọc `numbers_added` và `numbers_removed` cạnh nguồn. Các mục `pending_semantic_review` vẫn cần đọc đối chiếu nghĩa và điều kiện áp dụng. Xem [ca kiểm thử theo lĩnh vực](tests/evaluation-cases.md) và [kết quả kiểm thử đầu tiên](tests/evaluation-results.md).
