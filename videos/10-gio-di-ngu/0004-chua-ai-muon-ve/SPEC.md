# Chưa ai muốn về

- Tóm tắt: Video nhạc cổ phong, một đôi nam nữ trên một con thuyền và một đêm trăng không ai muốn về
- Nền tảng: Facebook (kênh 10 giờ đi ngủ), 1920×1080, 30 fps. Bản dọc 1080×1920 cho TikTok/Shorts, 31,1 giây
- Thời lượng: 190,4 giây, bằng đúng bài hát
- Ngôn ngữ: Tiếng Việt, tên phụ 那夜，谁也不愿归
- Hook: Khung đầu đã có tên bài giữa màn hình, lay động nhẹ như nằm trên mặt nước (người dùng chốt 26/12/2026)
- CTA: Không
- Theme: Thủy mặc trên giấy ngà, đèn đỏ son là màu ấm duy nhất

## Đã chốt với người dùng (26/12/2026)

- Phong cách thủy mặc. Tranh do ChatGPT tạo, agent viết prompt, không tự vẽ cảnh bằng code. Code chỉ làm chữ, nước, sương, mưa, máy quay.
- Hai người trên thuyền là một nam một nữ (người dùng nói rõ khi xem ảnh thử 1).
- Tên bài hiện ngay từ khung đầu, không có đoạn chữ tụ lại. Tan vào nước lúc giọng hát sắp vào (15,4 giây).
- Font tên bài: Charm đậm, chữ Hán Ma Shan Zheng (đều OFL-1.1). Ngoại lệ so với quy định Roboto, chỉ cho video này.

- Chuyển động kiểu MV cũ: đồ vật, người lướt nhanh vào khung đúng nhịp (người dùng yêu cầu 26/12/2026). Cách làm: lao vào khoảng 0,3 giây trước phách, tới phách thì gần dừng, sau đó trôi rất chậm. Vật vào đúng chữ gọi tên nó.
- Lời chạy trên hình, đặt ở góc tranh theo từng khổ như thơ đề trên tranh (người dùng yêu cầu 27/12/2026). Chữ Charm, thấm ra theo từng tiếng hát, hết khổ thì tan.
- Lớp sóng nước phủ nhẹ trên cảnh, dưới lời (người dùng yêu cầu 27/12/2026). Độ đậm chung là `DAM` trong `SongNuoc.tsx`, từng cảnh là `song` trong `canh.ts`.
- Cô gái không cười há miệng (ảnh AI hay lỗi). Đổi sang nét cưng chiều: môi khép, mắt mềm, nhìn nhau trìu mến (người dùng yêu cầu 27/12/2026).
- Cuối bài, tên Hán 那夜，谁也不愿归 hiện ở khoảng trống bên trái con thuyền trống (người dùng yêu cầu 27/12/2026).
- Bản dọc cho TikTok/Shorts: biên tập lại từ đoạn 0:43 đến 1:14 (31,1 giây), video dài giữ nguyên (người dùng yêu cầu 27/12/2026). Code ở `VideoDoc.tsx`, composition `chua-ai-muon-ve-tiktok`, 1080×1920.

## Đề xuất, chưa được duyệt

- Màu phụ đổi theo đoạn, xem `script.md`.
- Trăng vỡ rồi liền dưới nước là hình xuyên suốt. Hai người ở điệp khúc 1, chỉ còn người nam ở điệp khúc cuối (giọng hát nam).
- Cả hai còn trẻ, áo rộng đơn sơ: nam áo sẫm ngồi bên trái, nữ áo sáng, tóc dài ngồi bên phải. Giữ y nguyên ở mọi cảnh.
- Cú chốt "Sông nào có rộng đâu": sương tan, lộ ra sông rất hẹp.
- Nhân vật chỉ là dáng nhỏ, không rõ mặt.

## Mục tiêu

Người xem nhớ tới một người mình từng ngồi cạnh rất lâu mà không muốn về.
