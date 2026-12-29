# Biên bản nghiệm thu

Tiêu chí: mục 9 của `docs/PHIM-GAU.md`. Ảnh bằng chứng: `out/nghiem-thu/gd2/` (không vào git), tạo lại bằng `python shared/phim/lap-thu.py` (trừ ảnh 2.7).

## Giai đoạn 2: thử nhân vật (29/12/2026)

| Mã | Kết quả | Số đo | Bằng chứng |
|---|---|---|---|
| 2.1 | Đạt | 6 ảnh: 4 góc alpha 0, mỗi hình một mảnh liền; không thấy viền trắng trên nền đậm | `2.5-bang-ghep.png` |
| 2.2 | Đạt | Đầu 35,3% chiều cao ở hai thân đứng; cỡ đầu 462px ở cả ba thân | Lệnh `lap-thu.py` |
| 2.3 | Đạt | Đứng và ngồi, −5/0/+5 độ, không hở cổ | `2.3-dau-dung.png`, `2.3-dau-ngoi.png` |
| 2.4 | Đạt | Ba tay, −15/0/+15 độ quanh góc gốc 20 độ, không lộ chỗ nối | `2.4-tay-*.png` |
| 2.5 | Đạt ở vòng 2 | Đủ ngón, không chữ lạ; màu lệch ảnh chuẩn tối đa 1/255 | `2.5-bang-ghep.png` |
| 2.6 | Chờ bạn | Ảnh 1 mất 2 lượt; ảnh 2–6 chưa biết số lượt | `nhat-ky-anh.csv` |
| 2.7 | Chờ bạn | | `2.7-lap-du.png` |

**Vòng 1 hỏng ở 2.5, hai nguyên nhân:**

- Mỗi ảnh ChatGPT tô lệch màu một chút (ví dụ kênh đỏ của cà vạt từ 141 tới 169). Sửa: `lap-thu.py` kéo mọi ảnh về màu ảnh 1.
- Ảnh ngồi thiếu một ngón ở bàn tay bên trái ảnh. Sửa: thay bằng bàn tay còn lại của chính ảnh đó, lưu `4-ngoi-sua.png`, giữ nguyên ảnh gốc.

**Cho máy dựng (giai đoạn 3):** điểm neo, tỉ lệ và màu chuẩn nằm ở đầu `lap-thu.py`. Thân có tay liền và thân thiếu tay lệch nhau vài px, nên cảnh có động tác tay thì dùng thân thiếu tay từ đầu tới cuối cảnh, không đổi giữa chừng.

## Giai đoạn 4, 5 (chưa xuất): phim 0002 "Quá trình làm phim hoạt hình gấu" (29/12/2026)

| Mã | Kết quả | Số đo | Bằng chứng |
|---|---|---|---|
| 4.1 | Đạt | 9/9 câu có trong `vo.json`. Trường `ai` chưa có, câu tự nói khai ở `noi={[2, 3, 6]}` | `Video.tsx` |
| 4.2 | Đạt | Máy nghe lại từng câu: 9/9 đúng chữ sau khi đọc lại câu 02, 05 | `out/giong/log.txt`, `out/giong/lai/log.txt` |
| 4.4 | Chờ bạn | | Studio |
| 5.1 | Chưa kiểm | Chưa xuất mp4 | |
| 5.3 | Đạt | Câu 2, 3, 6 miệng chạy; câu kể không ai nhép | `out/tam/x/dai-*.png` |
| 5.4 | Đạt | 32 dòng phụ đề, mỗi lần một dòng | `out/tam/x/dai-*.png` |
| 5.6 | Đạt | Đủ mọi món đã dùng | `assets/SOURCES.md` của tập |
| 5.7 | Chờ bạn | | Studio |

## Vai phụ: thêm 9 vai, làm lại 12 vai (29/12/2026)

| Việc | Kết quả | Số đo | Bằng chứng |
|---|---|---|---|
| Chấm 15 vai trong kho | 3 đạt (`hong-y`, `ac-nu`, `toc-bac`), 12 làm lại | 10/12 vai hỏng ít nhất một số đo; `dai-su-huynh`, `lao-nong` đạt số nhưng phẳng, viền dày; `nhi-su-ty` nét áo 13,5, tối đa 9,5 | `ve-vai.py kiem`, xem mắt |
| Khung và ref 21 vai | Đạt | Khung nào cũng qua số đo loại; mỗi gói đủ khung, ref, nét, prompt | `out/nhan-vat-can-ve/` |
| Bàn tay | Đã thêm luật và ref tay vào 21 gói | Hai kiểu tay, cắt từ `hong-y`, `toc-bac` | `4-ref-tay.png` |
| Hình thật | 21/21 đã vẽ, người dùng duyệt 29/12/2026, đã xuất vào kho; bảng biểu cảm duyệt 29/12/2026, sau đó đổi mặt hoảng của `phan-dien` sang `hiep-hoang` | Bàn tay 21 vai đủ ngón (soi mắt); số đo từng vai ở `nhat-ky-anh.csv`; lệch nhiều nhất: `tinh-linh` thân hẹp, `nhi-su-ty` vai 0,70, `dai-su-huynh` cằm 0,47 sau khi nới đầu 8% | `out/nhan-vat-can-ve/duyet-21-vai.png` |

## Cảnh hành động (29/12/2026)

| Việc | Kết quả | Còn kém mẫu |
|---|---|---|
| 13 cảnh `HanhDong.tsx` | Lint sạch; đã xem khung tĩnh của cả 13 cảnh với vai mặc định và thử đổi vai, chưa xem chuyển động liên tục; người dùng nhận nhưng **chấm thấp** (29/12/2026), xếp ưu tiên thấp, làm được cảnh đẹp hơn thì thay | 21 vai phụ còn lại chỉ có dáng đứng: ra đòn không thấy tay, quỳ thua mới là hạ thấp người |
| 7 dáng Hà Nhân gói 3, 4 | Vẽ một lượt mỗi gói; 9 bàn tay đủ ngón (soi phóng to); đã lắp, dáng cũ không đổi byte nào; xem khung tĩnh trong 6 cảnh; chờ người dùng duyệt | Áo ngả xanh và sẫm hơn dáng cũ một chút |
| 6 dáng của 3 vai phụ (ra đòn, quỳ) | ChatGPT vẽ một lượt mỗi vai; 11 bàn tay đủ ngón (soi phóng to); màu áo, màu da khớp về dáng đứng bằng code; xem khung tĩnh trong 6 cảnh; chờ người dùng duyệt | Áo `soi-do` trắng hơn dáng đứng một chút; `dai-su-huynh` dùng kiếm chỉ trong cảnh tát nên thành chọc vào mặt; chưa xem chuyển động liên tục |
| Hiệu ứng lực `Luc.tsx` (luồng chưởng lực, sóng xung kích, vòng sét) | Thay vào `tung-chuong`, `dau-khi`, thêm `ra-mat`; lint sạch; xem 24 khung liên tiếp của tung chưởng, 12 của ra mắt; `dau-khi` mới xem khung rời; seek2mp4 xuất đúng hiệu ứng; người dùng "tạm được" (29/12/2026); đã ghép tiếng nổ, tiếng chém, đo khớp giây chạm | Chưa bẻ cong hình nền theo sóng; chưa thử điện thoại xem ở cỡ nhỏ. Bản đầu cho hai người đứng cạnh nhau bắn, người dùng chê; dựng lại theo mẫu, đánh từ xa |

## Nhép miệng bằng bẻ cong (29/12/2026)

| Việc | Kết quả | Chưa kiểm |
|---|---|---|
| 11 mặt `m-*` một dáng miệng có khung nói riêng | Khung nghỉ của 26 mặt không đổi byte nào, ngoài elip quanh miệng không đổi điểm ảnh (elip chạm một phần mũi ở vài mặt); xem cặp khung tĩnh cả 11 mặt | Chưa xem chuyển động liên tục; chờ người dùng xem Studio |
| Thêm `m-cuoi-nhech` từ cặp ảnh người dùng gửi | Mắt mũi hai khung trùng nhau (xoay 2,8°, lệch 14,67 còn 0,46), chỉ miệng đổi; 52 ảnh của 26 mặt cũ không đổi byte nào | Chưa xem chuyển động liên tục |
