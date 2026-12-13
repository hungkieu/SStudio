# Bộ phong cách Neon trắng

Rút từ 10 khung hình tham khảo (kênh phân tích tài chính, nền tối + đỏ nhấn), chuyển sang nền trắng theo yêu cầu. Code dùng chung ở `neon.tsx`, shot mẫu ở thư mục này (nhóm `Neon` trong `catalog.json`).

## 1. Phân tích phong cách gốc

| Thành phần | Bản gốc làm gì | Vì sao hiệu quả |
|---|---|---|
| Bảng màu | Nền gần đen phẳng (#15181E), thẻ xám than nhạt hơn nền một bậc, **một màu nhấn duy nhất** (đỏ crimson), trắng/kem cho chi tiết. Màu thứ ba chỉ khi vật có màu thật (tiền xanh, vàng thỏi, cờ) | Mắt chỉ có một chỗ để nhìn: chỗ đỏ. Màu "thật" xuất hiện hiếm nên thành điểm nhấn phụ |
| Neon / glow | Chỉ phần đang được nói tới mới sáng: đoạn cuối đường giá, thẻ đang chọn, cột đang so. Phần còn lại tối đi hoặc mờ (ghost) | Glow = con trỏ. Thay cho mũi tên, khoanh tròn |
| Thẻ (card) | Ô vuông bo góc ~12px, không viền, đổ bóng mềm. Thẻ được chọn: viền sáng mảnh + glow | Mọi khái niệm (người, ngân hàng, thị trường) đều là một ô cùng cỡ, đọc như sơ đồ |
| Icon | Glyph phẳng hai màu (đỏ + trắng kem), dày, ít chi tiết, đặt giữa thẻ, nhãn sans đậm trắng ở dưới | Hiểu được ở cỡ nhỏ trên điện thoại, đồng bộ cả bộ |
| Đường nối | Nét đứt mảnh, gấp khúc vuông góc (hoặc thẳng tới tâm). Trên đường có "huy hiệu" tròn: khiên, dấu X | Biến lời thoại "A ảnh hưởng tới B" thành hình trong một giây |
| Biểu đồ | Panel xám nhạt hơn nền, tiêu đề màu nhấn nhạt góc trái trên, legend nằm trong dải đầu panel, trục mảnh, nguồn + ngày chữ nhỏ góc trái dưới. Phần dữ liệu cũ mờ, đoạn quan trọng sáng + glow, vùng chênh lệch tô gradient | Vừa có cảm giác "dữ liệu thật, có nguồn", vừa chỉ thẳng vào chỗ cần xem |
| Chip / callout | Nền đỏ chữ trắng như bút dạ quang (tiêu đề báo, nhãn trục quan trọng). Callout = chấm tròn → nét → viên thuốc trắng chứa số | Nhấn chữ mà không đổi font, không đổi cỡ |
| Chiều sâu | Lớp sau làm mờ (depth of field) khi lớp trước xuất hiện; kính lúp phóng to một thẻ | Chuyển cảnh mà không cắt cảnh, giữ mạch |
| Chữ | Roboto (`shared/font.ts`, font cố định cho mọi video), đậm cho nhãn, thường cho trục, số tabular | Sạch, "báo cáo phân tích" |
| Chuyển động (suy ra) | Đường giá vẽ dần, thẻ nảy vào lần lượt, nét đứt chạy dần, tiền/chấm chạy dọc đường nối, glow bật lên ở điểm chốt | Mỗi cảnh một ý, kết bằng một chỗ sáng |

## 2. Chuyển sang nền trắng

Đảo vai trò sáng/tối, giữ nguyên ngữ pháp:

| Vai trò | Bản gốc (tối) | Neon trắng | Token |
|---|---|---|---|
| Nền | #15181E | #FFFFFF | `neon.bg` |
| Thẻ, panel | xám than sáng hơn nền | xám rất nhạt **tối hơn** nền | `neon.card` #F2F4F7, `neon.panel` #F7F8FA |
| Viền mảnh | — | #E3E6EC | `neon.line` |
| Đường/chữ chính | trắng | mực đen xanh | `neon.ink` #0E1116 |
| Chữ phụ, nguồn | xám | xám xanh | `neon.inkSoft` #5B6472 |
| Dữ liệu đã qua | trắng mờ | xám nhạt | `neon.ghost` #C5CAD3 |
| **Nhấn neon** | đỏ crimson | **hồng đỏ neon** #FF1F5B | `neon.hot` |
| Tiêu đề, chữ nhấn trên trắng | đỏ nhạt | hồng đỏ đậm hơn (đủ tương phản) | `neon.hotDeep` #D80F4A |
| Nhấn phụ (khi cần 2 phe) | — | xanh điện #0A9CFF | `neon.cool` |
| Màu vật thật | xanh tiền, vàng | giữ: #12B76A, #F5B301 | `neon.money`, `neon.gold` |

Vì sao hồng đỏ #FF1F5B: trên trắng, đỏ thuần (#E11D48) trông như cảnh báo/lỗi và glow ra màu cam bẩn; hồng đỏ có sắc tím nhẹ nên quầng sáng vẫn "neon" trên nền sáng, vẫn gần đỏ crimson của bản gốc. Xanh điện là màu bù, chỉ dùng khi so hai phe.

**Glow trên nền trắng:** quầng màu phải bão hoà và hẹp, không dùng glow trắng (biến mất). Công thức `neonGlow(màu)` = 2 lớp drop-shadow cùng màu: 6px α .55 + 22px α .35. Đường mực đen khi được nhấn dùng bóng xám mềm thay glow.

## 3. Luật dựng shot

1. Một màu nhấn mỗi shot. Hai phe mới thêm `cool`. Màu vật thật (tiền, vàng) chỉ trên icon.
2. Chỉ thứ đang được nói tới mới có glow. Phần còn lại về `ghost` hoặc `card`.
3. Mọi khái niệm là một thẻ vuông cùng cỡ (`NeonCard`) chứa một `NeonIcon` + nhãn ≤ 2 dòng.
4. Nối bằng nét đứt `neon.inkSoft` (quan hệ trung tính) hoặc `neon.hot` (dòng chảy chính). Gấp khúc vuông góc hoặc thẳng, không cong.
5. Biểu đồ: tiêu đề `hotDeep`, legend trên, nguồn chữ nhỏ dưới trái. Dữ liệu cũ mờ, đoạn chính sáng.
6. Nhấn chữ bằng `Chip` (nền neon chữ trắng, quét từ trái qua), nhấn số bằng `Callout` (chấm → nét → viên trắng).
7. Không chèn logo thương hiệu thật; tên nguồn chỉ là chữ thường trên thanh thẻ.
8. Chuyển động: thẻ nảy vào lệch nhau `stagger`, nét đứt vẽ dần, chấm chạy dọc nét, kết bằng glow bật lên rồi giữ ≥ 1s.

## 4. Phần dùng chung (`neon.tsx`)

- `neon`, `neonA(alpha)`, `neonGlow(màu)`: token màu và glow.
- `NeonStage`: nền trắng + tiêu đề + camera đẩy nhẹ; tự thu vào vùng an toàn khi video 9:16 hoặc 16:9. Vùng thân `BODY` = 920×832, gốc toạ độ trái trên của vùng thân.
- `NeonCard`: thẻ vuông, prop `on` (0–1) bật viền + glow neon.
- `NeonIcon`: 13 icon hai màu tự vẽ: `person people bank globe alert dollar flow shield news chart house cross check`.
- `Chip`: chữ nhấn quét nền neon, prop `p` (0–1).
- `Callout`: chấm + nét + viên trắng chứa chữ.
- `DashPath`: vẽ dần một path nét đứt (mask), dùng cho đường nối.
- `CardLabel`, `softShadow`, `BODY`: nhãn trong thẻ, bóng mềm, vùng thân 920×832.
- `useCamera(keys)` + `Camera`: camera trong một cảnh. `keys` = `[giây, x, y, scale]`, (x, y) là điểm của thế giới đặt vào giữa khung nhìn; hai key trùng vị trí = giữ yên. `Camera` bọc lớp thế giới HTML; biểu đồ SVG thì tự chiếu điểm bằng `cam` để nét không phình khi zoom (xem `NeonCamZoom`).

## 5. Cách đưa camera

Bản gốc không cắt cảnh nhiều: camera đi trong một mặt phẳng thẻ, hoặc đổi lớp nét. Ba kiểu, mỗi kiểu một shot mẫu:

| Kiểu | Khi nào | Luật |
|---|---|---|
| **Lia dừng** (`neon-cam-track`) | Chuỗi nguyên nhân, các bước | Thẻ đặt sẵn trên một mặt phẳng, camera bám đầu nét nối, dừng ở từng thẻ ≥ 0,4s, thẻ đang dừng bật glow, thẻ đã qua hạ glow. Kết bằng lùi ra thấy cả chuỗi |
| **Đẩy chiều sâu** (`neon-cam-focus`) | Từ bức tranh chung sang một quan hệ cụ thể | Lớp sau phóng nhẹ (×1,1), nhoè 9px, nhạt 55%; lớp trước đi từ to + nhoè về đúng cỡ + nét. Hai lớp đổi cùng lúc, không cắt |
| **Phóng vào chi tiết** (`neon-cam-zoom`) | Ý chính nằm ở một đoạn dữ liệu | Khoanh trước (khung nét đứt), rồi mới lao vào; phần ngoài về `ghost`, đoạn trong về `hot`. Nét giữ độ dày, lưới giãn theo zoom |

Chung: một chuyển động camera dùng `ease.inOut`, scale chạy theo cấp số nhân. Camera chỉ đi giữa các thành phần của cùng một cảnh, không bay giữa các cảnh. Kết bằng giữ yên ≥ 1s.

## 6. Shot mẫu

| id | Mẫu gốc | Chuyển động |
|---|---|---|
| `neon-spread` | Hình 1–2 (vàng vs cung tiền) | Hai đường vẽ cùng nhau, tới điểm tách thì phần cũ mờ, đoạn sau sáng neon, vùng chênh tô gradient, callout số chênh |
| `neon-hub` | Hình 4 (Liquidity) | Thẻ trung tâm, các thẻ quanh nảy vào, nét đứt vẽ tới từng thẻ, chấm chạy về tâm, tâm bật glow |
| `neon-headlines` | Hình 3 (các tiêu đề báo) | Ba thẻ tin trượt vào, chip quét nhấn từ khoá, nét đứt gấp khúc dồn về thẻ tổng kết |
| `neon-cam-track` | Hình 10 (chuỗi thẻ nối) | Camera lia theo nét nối, dừng từng thẻ, lùi ra thấy cả chuỗi |
| `neon-cam-focus` | Hình 9 (nền nhoè, thẻ trước) | Bảng số liệu lùi ra sau nhoè, hai thẻ nguồn + thẻ đích vào nét, huy hiệu X |
| `neon-cam-zoom` | Hình 1–2 (đoạn cuối biểu đồ) | Khoanh đoạn cuối, camera lao vào, đoạn sáng neon, callout |
