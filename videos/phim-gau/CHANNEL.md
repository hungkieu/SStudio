# Phim gấu

- Trạng thái: Sắp mở
- Chủ đề: Phim hoạt hình hài tu tiên, xuyên không, nhân vật đầu gấu trúc
- Khán giả: (chưa chốt)
- Ngôn ngữ: Tiếng Việt
- Giọng đọc: HoatNgon tông gốc, giọng máy, tạo bằng `E:/tts-studio/giong-hoatngon/tao.py`
- Phong cách hình: nét đen, màu đậm và sặc sỡ, có mảng bóng (đoạn "Màu của hình mới" trong README phim), xem `docs/PHIM-GAU.md` và `shared/phim/README.md`
- Dựng cảnh: tra sổ tình huống trước (`shared/phim/tra-canh.py`), ưu tiên dùng lại cảnh, bối cảnh có sẵn (người dùng chốt 29/12/2026); mỗi cảnh viết 3 cách bằng chữ rồi bốc ngẫu nhiên, xem mục "Nghĩ 3 cách dựng rồi bốc" trong `shared/phim/README.md`
- Lời chào, lời kết: `Intro`, `Outro` trong `shared/phim/mo-ket/`, gắn vào mọi tập mới (29/12/2026)
- Watermark: `<Watermark chu="@ngo.512" />` từ `shared/Watermark.tsx`, chữ mờ bay chậm quanh giữa màn hình suốt video, đặt cuối composition (người dùng chốt 29/12/2026). Phim 0002 đã chốt nên không gắn

## Quy tắc hình (người dùng chốt 29/12/2026)

- **Show, don't tell.** Hình hoặc lời đã nói thì không ghi thêm chữ, số, nhãn. Thử: che chữ đi mà vẫn hiểu thì bỏ. Chữ là vật có thật trong cảnh (bảng hệ thống, biển hiệu) thì được. Áp dụng ngay khi viết 3 cách dựng: cách nào phải nhờ chữ mới hiểu thì loại trước khi bốc.
- **Bảng hệ thống:** font như v006, hiểu là Cherry Bomb One (`videos/10-gio-di-ngu/0006-hai-con-meo/font.ts`), không dùng Roboto.
- **Tên riêng, địa danh trên hình** (biển cổng, bảng hiệu): chữ Trung. Roboto không có chữ Trung, phải nạp font có giấy phép.
- **Mặt cùng phía với đầu.** Đầu gấu mặc định quay trái, mũi trên mặt phải lệch trái. Mặt đang ngược trong kho: `m-nham-mat`, `m-gian-ngoac` (rõ), `m-ngo-ngac`, `m-mo-gian` (nhẹ); lật bằng `LAT` trong `shared/phim/khung/cat-mat-mau.py`, nhưng đổi kho là đổi cả phim cũ đang dùng mặt đó.

## Mạng xã hội

| Mạng | Định dạng | Thông số | Ghi chú |
|---|---|---|---|
| YouTube | Video dài | 1920×1080, 16:9, 30 fps | Phụ đề đốt vào video, thêm `.srt` |

Các mạng khác chưa chốt.
