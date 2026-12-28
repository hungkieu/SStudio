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
