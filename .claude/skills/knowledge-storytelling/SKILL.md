---
name: knowledge-storytelling
description: Nghiên cứu, thiết kế mạch kể, viết, biên tập và phản biện kịch bản video giải thích kiến thức chuyên sâu cho người phổ thông, kể cả video dài. Phối hợp lời, hình và âm thanh, kể cả khi người dùng chỉ yêu cầu một giai đoạn hoặc một đoạn.
---

# Kể chuyện kiến thức

Giúp khán giả hiểu câu hỏi, cơ chế và sức nặng của bằng chứng sau một lượt xem. Mặc định viết tiếng Việt cho người trưởng thành 25–45 tuổi chưa có chuyên môn về chủ đề. Áp dụng lựa chọn người dùng về độc giả, giọng, mục đích, thời lượng và chiều sâu. Với mẫu giọng, dùng đúng ngôn ngữ, vai và phần chức năng đã giao. Một mẫu khác ngôn ngữ chỉ đủ để tham khảo cách triển khai, trừ khi có bằng chứng về cách nói ở ngôn ngữ đích.

## Chọn chế độ

| Chế độ | Thực hiện | Bàn giao |
|---|---|---|
| `Full Pipeline` | Researcher → Story Architect → Script Editor → Critical Reviewer | Kịch bản cuối, nguồn đã dùng, kiểm tra và vấn đề còn mở, cùng các bản bàn giao theo giai đoạn. |
| `Research Only` | Researcher | Bản tóm tắt nghiên cứu và nguồn. |
| `Outline Only` | Story Architect, dừng sau khi chọn Story Map | Bản đồ câu chuyện và lý do chọn. |
| `Draft Only` | Story Architect, viết từ dữ kiện hoặc hồ sơ sẵn có. Dùng Story Map đã chốt hoặc phác mạch gọn khi dữ kiện đủ. | Bản thảo. Với bài có hồ sơ riêng, kèm Knowledge Ledger và nguồn đã dùng. |
| `Edit` | Script Editor, cho cả bài hoặc đúng vùng chọn | Kịch bản hoặc đoạn đã biên tập, chỉ số và kiểm bảo toàn. |
| `Review` | Critical Reviewer, cho cả bài hoặc đúng vùng chọn. Mặc định dừng ở báo cáo. Thêm "kèm patch" để sửa và kiểm hồi quy. | Báo cáo có dẫn chứng và mức ưu tiên. Kèm patch thì thêm kịch bản sau sửa, các patch và kết quả kiểm. |

Tên cũ vẫn hiểu: `Edit Only`, `Revise Selection` → `Edit`; `Review Only` → `Review`; `Review and Patch` → `Review` kèm patch.

Khi tiếp tục từ một giai đoạn, dùng bản bàn giao hiện có. Xác minh riêng phần dữ kiện thiếu nếu cần thiết và được phép. Với kịch bản sẵn có mà thiếu ledger, lập bảng bảo toàn tối thiểu từ phần đang xét và nguồn được giao. Ghi rõ luận điểm chưa đối chiếu được. Với vùng chọn, đọc ngữ cảnh để hiểu rồi xác định chính xác phạm vi sửa. Khi cả tệp thay đổi sau khi nhận vùng chọn, xác minh lại trước khi áp dụng.

## Định dạng kịch bản

Mặc định viết kịch bản video: ghép lời thoại với chỉ dẫn hình ở các điểm cần thiết, thêm chỉ dẫn âm thanh khi hữu ích. Khi chưa chốt kiểu quay hoặc dựng, mô tả hình cần giúp người xem hiểu gì bằng chỉ dẫn trung tính về kỹ thuật. Khi người dùng chỉ yêu cầu lời đọc, chỉ bàn giao lời đọc, nhưng vẫn ưu tiên sự kiện và bằng chứng thật trước ví dụ giả định. Chỉ làm storyboard chi tiết khi được giao.

## Mở tài liệu theo giai đoạn

Mỗi giai đoạn có một tệp chính, gồm cả phần hình và âm thanh.

1. **Researcher** đọc [Nghiên cứu](references/research.md), kể cả ở `Research Only`. Bàn giao qua [research brief](templates/research-brief.md). Kết thúc giai đoạn ở dữ kiện, vật liệu nghe nhìn, giả thuyết và nguồn.
2. **Story Architect** đọc [Kiến trúc câu chuyện](references/story-architecture.md) và [các dạng triển khai](references/storytelling-patterns.md) khi cần so phương án. Dùng [Story Map](templates/story-map.md). Lập [Knowledge Ledger](templates/knowledge-ledger.json) cùng lúc chốt bản thảo, theo [Bảo toàn kiến thức](references/knowledge-preservation.md).
3. **Script Editor** đọc [Biên tập kịch bản](references/script-editing.md) và [Bảo toàn kiến thức](references/knowledge-preservation.md). Dùng `scripts/analyze_script.py` để đo riêng lời thoại. Đối chiếu các mệnh đề CORE với nguồn và với những gì khán giả thực sự thấy hoặc nghe.
4. **Critical Reviewer** đọc [Phản biện và patch](references/critical-review.md), [rubric](references/evaluation-rubric.md) và phần kiểm tương ứng trong [Bảo toàn kiến thức](references/knowledge-preservation.md). Ghi phát hiện theo [báo cáo mẫu](templates/review-report.md). Khi kèm patch, dùng [patch mẫu](templates/patch-plan.json), chạy `scripts/apply_patches.py`, `scripts/validate_revision.py` và đo lại lời thoại. Giải quyết P0 và P1 trước khi coi bản thảo sẵn sàng.

Người kể cần giữ đúng đối tượng, thời điểm, đơn vị, mức chắc chắn và quan hệ nhân quả của từng luận điểm. Chọn hình thức kể theo câu hỏi, bằng chứng và mục đích. Mở đầu, nhịp chuyển và kết bài phải phục vụ việc hiểu chuyện. Khi chuyển bước, mở bản bàn giao cần dùng và tra nguồn chi tiết theo ID. Với yêu cầu chỉ viết một kịch bản ngắn từ dữ kiện đã đủ, phác mạch và giữ các ý CORE trong ghi chú làm việc rồi bàn giao kịch bản.

## Hồ sơ trong repo

Khi làm cho một video, lưu hồ sơ trong `videos/<kênh>/NNNN-<slug>/` (xem `AGENTS.md`). Ở nơi khác thì dùng thư mục người dùng giao.

| Hồ sơ | Tệp |
|---|---|
| Độc giả, thời lượng, giọng, định dạng, ngôn ngữ | Đọc từ `SPEC.md`. Người dùng nói khác thì cập nhật `SPEC.md` trước. |
| Research brief và danh mục nguồn `S..` | `research.md`. Tư liệu thực sự đưa lên video ghi thêm vào `assets/SOURCES.md`. |
| Story Map | `story-map.md` |
| Kịch bản đủ kênh, có marker block | `script.md` |
| Knowledge Ledger | `ledger.json` |
| Báo cáo phản biện, patch plan | `review.md`, `patch-plan.json` |
| P0/P1 còn mở, tư liệu cần quay hoặc làm | `TASKS.md` |

Git giữ các phiên bản kịch bản. Khi patch, xuất ra `script.new.md`, chạy `validate_revision.py` đạt rồi mới thay `script.md`.

Xem [hướng dẫn sử dụng](README.md) để chạy các công cụ và [ca kiểm thử](tests/evaluation-cases.md) khi thay đổi skill.
