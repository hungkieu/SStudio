# Biểu cảm tham khảo

Biểu cảm tách từ file `.fla`. **Chỉ để xem mẫu, không đưa vào video** khi chưa rõ giấy phép (mục 6, `docs/PHIM-GAU.md`).

- `bieu-cam.db`: SQLite, giữ nhãn, nguồn, giấy phép và tham số tách của từng bộ. Vào git.
- `<bộ>/<id>-<khung>.svg` và `bang-mau.html` (trang xem, có ô lọc): chỉ nằm trên máy.

Tìm, tách thêm file mới, cách gắn nhãn: skill `tach-fla` (`.claude/skills/tach-fla/SKILL.md`).

    python .claude/skills/tach-fla/scripts/kho.py tim "tức giận" "lộ răng"
    python .claude/skills/tach-fla/scripts/kho.py sql "select id, fla, symbol, bo_symbol, lat, nguon, giay_phep from bo"

Mất hình thì tách lại bằng `fla`, `symbol`, `bo_symbol`, `lat` trong bảng `bo`. Số thứ tự ở cột `goc`, mặt đã bỏ ở bảng `bo_qua`.
