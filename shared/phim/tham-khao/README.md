# Biểu cảm tham khảo

Biểu cảm tách từ file `.fla`. Giấy phép chưa rõ, nhưng người dùng đã cho đưa mặt meme vào video (29/12/2026; trừ `ha-nhan`, xem mục 6, `docs/PHIM-GAU.md`). Riêng `nam-phu` là bộ miễn phí.

- `bieu-cam.db`: SQLite, giữ nhãn, nguồn, giấy phép và tham số tách của từng bộ. Vào git.
- `<bộ>/<id>-<khung>.svg` và `bang-mau.html` (trang xem, có ô lọc): chỉ nằm trên máy.

Tìm, tách thêm file mới, cách gắn nhãn: skill `tach-fla` (`.claude/skills/tach-fla/SKILL.md`).

    python .claude/skills/tach-fla/scripts/kho.py tim "tức giận" "lộ răng"
    python .claude/skills/tach-fla/scripts/kho.py sql "select id, fla, symbol, bo_symbol, lat, nguon, giay_phep from bo"

## Mặt hay dùng ở mẫu 3

Quét `videoexample_3.mp4` 3 giây một khung, 556 khung nhận ra được mặt Hà Nhân, gom nhóm bằng máy rồi gộp bằng mắt nên số chỉ gần đúng. **Năm kiểu đầu chiếm khoảng 57%.** Mặt tương ứng trong bộ `mat-nguoi` có tag `hay dùng`.

| Kiểu | Số khung | Mặt trong kho | Nói được |
|---|---|---|---|
| Cười nửa miệng tự tin | 88 | `cuoi-nhech-mot-ben` (gần giống) | **Không** |
| Mày xếch, liếc lạnh | 71 | `luom-lanh-may-rau` (gần giống) | **Không** |
| Nhăn trán, mếu kêu ca | 60 | `nhan-mat-ren` (gần giống) | Có |
| Tròn mắt ngỡ ngàng | 50 | `nhuong-may-hoi-lai` (gần giống) | Có |
| Mày cụp, ngơ ngác | 49 | `met-moi-quang-mat` (gần giống) | Có |
| Mõm thú | 28 | `mom-thu-ngo-ngac` | Có |
| Tự mãn, môi dày | 18 | `tu-dac-mim-cuoi` | Có |
| Đỏ mặt la | 16 | `say-do-mat` | Có |
| Má đỏ gian xảo | 16 | `do-ma-gian-xao` | **Không** |
| Lim dim khinh | 12 | `can-loi-net-manh` | **Không** |
| Trợn mắt giận | 11 | `nhin-chong-choc` (gần giống) | **Không** |
| Cười nghiêng ngả, sầm mặt, há hốc, quát | 25 | `cuoi-lan-meo-mieng`, `gian-meo-mat`, `ha-hoc-tron-mat`, `quat-lech-may` | Có |

**Cần vẽ thêm:** khung há miệng cho 5 mặt không nói được ở trên, ưu tiên hai mặt đầu; và 5 kiểu chưa có trong các bộ đang dùng: mắt hóa vệt đen (ngầu), mặt màu có mỏ hoặc mắt sụp, mếu nhe răng nét vẽ, cười hiền, cười gằn hàm răng to. Vẽ nét mới, không vẽ giống người thật.

Mẫu 3 dùng gần như đúng bộ `ha-nhan` (ảnh chụp mặt người thật). Bộ đó vẫn chưa được dùng trong video, nên ở trên chỉ chọn mặt vẽ nét.

Mất hình thì tách lại bằng `fla`, `symbol`, `bo_symbol`, `lat` trong bảng `bo`. Số thứ tự ở cột `goc`, mặt đã bỏ ở bảng `bo_qua`.
