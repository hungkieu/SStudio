---
name: tach-fla
description: Tách biểu cảm, khuôn mặt nhân vật từ file Adobe Animate (.fla) thành SVG, xem hình, gắn cảm xúc, tag, mô tả rồi lưu vào database SQLite; và tìm biểu cảm trong database đó. Dùng khi người dùng đưa file .fla, nói tách, bóc, lấy hình từ FLA, hoặc cần tìm một biểu cảm đã lưu.
---

# Tách FLA vào database

Mọi lệnh gọi qua một script, chỉ cần Python (và Chrome để chụp bảng xem). Chạy từ gốc repo:

    KP=.claude/skills/tach-fla/scripts/kho.py

Database: `shared/phim/tham-khao/bieu-cam.db`. SVG nằm cạnh đó: `<bộ>/<id>-<khung>.svg`.

## Chỉ cần tìm

    python $KP tim "tức giận" "lộ răng"           # khớp mọi từ; thêm --bo, --muc 1|2|3, --mieng ngậm|hé|mở
    python $KP sql "select cam_xuc, count(*) n from bieu_cam group by 1 order by n desc"

Từ là cảm xúc hoặc tag thì khớp đúng, từ khác thì tìm trong id, mô tả và lúc dùng. Bảng: `bo`, `bieu_cam`, `khung`, `tag`, `bo_qua`.

Mặt hay gặp nhất ở phim mẫu có tag `hay dùng`: chọn trong nhóm này trước.

Nền, tiền cảnh, đồ vật nằm cùng database, bảng `mon`:

    python $KP tim-mon nền rừng                    # không ghi từ nào thì in hết, cột 3 là cách gọi trong code
    python $KP nap-mon mon.txt --nguon … --giay-phep …   # định dạng dòng: xem hàm nap_mon

## Tách file mới

1. **Tìm symbol danh sách.** `python $KP liet-ke <file.fla>`. Lấy dòng đầu nếu nó có nhiều nội dung khác nhau: mỗi keyframe là một biểu cảm. Không có symbol như vậy thì dùng `"<nhóm>/*"`, mỗi symbol trong nhóm là một mặt. Chưa chắc thì xem bên trong: `liet-ke <file.fla> <symbol>`.
2. **Tách vào thư mục tạm** (scratchpad, không phải trong repo): `python $KP tach <file.fla> "<symbol>" <tạm>`. Lệnh in đường dẫn các ảnh `bang-*.png`. Nhiều file thì chạy song song, mỗi file một thư mục tạm.
3. **Xem từng ảnh bảng.** Nếu:
   - Mặt dính cái đầu bên dưới: tìm tên symbol đầu bằng `liet-ke`, tách lại với `--bo "<symbol đầu>"`.
   - Mặt lộn ngược: tách lại với `--lat <số> <số>`. Có file lộn sẵn từ gốc, không phải lỗi vẽ.
   - Mặt nhỏ, khó đọc: `python $KP xem <tạm> 5 20 30` để phóng to. Không đoán cảm xúc khi chưa nhìn rõ.
   - Có dòng `cảnh báo:` thì đối chiếu hình kỹ hơn, vì phần đó không được vẽ.
4. **Viết `<tạm>/nhan.txt`**, mỗi số một dòng (dòng bắt đầu bằng `#` là ghi chú):

       số|id|cảm xúc|mức|tag, tag|miệng từng khung|mô tả|lúc dùng|khung lấy (không bắt buộc)
       7|quat-lech-may|tức giận|3|khó chịu,mắt trợn,mày cau|mở,hé|Mày bên cao bên thấp, một mắt trợn, miệng quát|Mắng cấp dưới
       20|cuoi-pha-len|cười lớn|3|vui,mắt nhắm|mở,hé|Mắt híp, miệng há to|Cười nhạo|1,3
       8|-|trùng số 7

   Mặt không lấy phải ghi `số|-|lý do`. Lệnh nạp báo lỗi nếu còn số nào chưa nhắc tới.
5. **Nạp:** `python $KP nap <tạm> <bộ> --loai "Vector đen xám" --nguon "<nơi tải>" --giay-phep "<giấy phép>"`. Có lỗi nhãn thì in hết và chưa ghi gì. Bộ đã có thì phải thêm `--ghi-de`, lệnh này **thay cả bộ**: hỏi người dùng trước nếu bộ đó không phải do bạn vừa tạo.
6. **Kiểm:** chạy thử `tim`, rồi báo người dùng số mặt đã lấy, số mặt bỏ kèm lý do, và đường dẫn `bang-mau.html` để họ tự xem.

## Cách gắn nhãn

- **id:** kebab không dấu, tả đúng hình (`cuoi-khay-liec-ngang`), không đánh số, không trùng trong toàn database.
- **Cảm xúc chính**, chọn một: vui, cười lớn, đắc ý, đểu, ngầu, tức giận, khó chịu, khinh bỉ, nghi ngờ, ngạc nhiên, sợ hãi, lo lắng, buồn, khóc, đau, ngượng, mê mẩn, mệt mỏi, bình thản, choáng.
- **Mức:** 1 nhẹ, 2 vừa, 3 quá đà.
- **Tag:** cảm xúc phụ và chi tiết nhìn thấy. Dùng lại tag đã có trước khi đặt tag mới: `python $KP sql "select tag, count(*) n from tag group by 1 order by n desc"`.
- **Miệng:** `ngậm`, `hé` hoặc `mở`, đúng thứ tự khung. Đây là dữ liệu để khớp miệng với giọng nên phải đúng.
- **Mô tả** tả thứ nhìn thấy: mắt, mày, miệng, dấu phụ. **Lúc dùng** là tình huống trong truyện. Có máu, thuốc lá thì ghi "cân nhắc khi đăng".
- Không nêu tên người thật dù nét mặt giống ai.

## Bản quyền

- Không rõ giấy phép thì ghi "Chưa rõ, chỉ để tham khảo", không đoán. Đồ này không đưa vào video (mục 6, `docs/PHIM-GAU.md`).
- `.fla`, SVG và `bang-mau.html` không vào git, chỉ database và README được vào.

## Giới hạn

Chưa nội suy tween, chưa vẽ layer mask và hiệu ứng màu của symbol. FLA đời cũ (không phải zip, trước CS5) không đọc được: nhờ người dùng mở bằng Animate rồi lưu lại.

Sửa script xong chạy `python .claude/skills/tach-fla/scripts/test_kho.py`.
