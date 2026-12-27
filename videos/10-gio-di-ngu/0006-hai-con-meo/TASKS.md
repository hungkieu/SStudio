# Việc cần làm

- [x] Duyệt kịch bản
- [x] Nhạc: gốc `assets/nhac-goc.wav` (−16,2 LUFS), bản dùng `assets/nhac.wav` tăng 2,2 dB (−14,0 LUFS, đỉnh −1,7 dBFS)
- [ ] Người dùng cho biết công cụ tạo nhạc và quyền đăng thương mại
- [x] Đo phách (`nhip.json`), khớp mốc từng tiếng (`khop-loi.py` → `loi.ts`)
- [ ] Người dùng nghe lại 2:04 và 2:24, xem lời hát có đúng lời gửi không
- [x] Tạo lại ảnh hai nhân vật `assets/meo/hai-meo-2.png` theo `assets/mau/mau-net.png`
- [x] Tải thử `happy` và `vuong-mien`, gom bảng 6 khung
- [x] Xóa nền hai con, dựng thử 8 phách 108 BPM (`out/thu-nhay.mp4`, tiếng gõ nhịp thay nhạc)
- [x] Bốn mèo meme và gà avatar nhảy theo nhạc thật (`out/thu-nhay-3.mp4`)
- [x] Người dùng duyệt đoạn nhảy thử và tốc độ (27/12/2026, `out/thu-nhay-3.mp4`)
- [x] Đủ 19 ảnh ChatGPT, tách nền bằng `tach-sprite.py` → `assets/meo/khung/`
- [x] Dựng B01 (`B01.tsx`, composition `hai-con-meo-tiktok`, 26,4 giây đầu)
- [x] B01 duyệt, sửa lớp mặt Tam thể sát ống kính nằm trước mèo đen
- [x] Dựng B02–B17 trong `Bai.tsx` (66 cảnh, giờ đổi cảnh ở `CANH`), hình vẽ bằng code ở `Hinh.tsx`
- [x] Viết prompt các tư thế và phông nền còn lại
- [ ] Chốt tên bài và thumbnail
- [x] Dựng thô cả bài: tư thế, cắt cảnh, lời theo nhạc
- [x] Người dùng duyệt cả bài trong Studio, cho xuất (27/12/2026)
- [x] Xuất và kiểm `out/hai-con-meo-tiktok.mp4`

## Cần để ý khi dựng

- Lời hát: chữ đen viền trắng, không nền, tối đa 2 dòng, nằm trên vùng 400px dưới cùng và ngoài 140px mép phải. Tên bài cách mép trên ít nhất 194px.
- Khung B03, B06, B09 dùng chung một cảnh bệ cửa, chỉ đổi vị trí Đen và vệt nắng. B01, B16, B17 dùng chung một khung.
- Bài dài 3:09, Shorts không nhận. Muốn đăng Shorts thì cắt riêng một đoạn, ví dụ 2:04–3:09 (đối đáp tới hết).

- Nhảy theo nhịp: một vòng 6 khung bằng nửa phách hoặc một phách, hai phách là quá chậm. chọn khung theo vị trí trong phách (`usePhach()` trong `Nhay.tsx`), không phát GIF theo tốc độ gốc.

- Ô sprite chỉ 512px mà cảnh cận phóng tới khoảng 1000px: thử một khung cận trước, mờ thì tạo lại riêng ảnh đó khổ lớn.

## Ghi chú duyệt

- 27/12/2026: mèo nam đổi từ mướp vàng sang đen; ảnh do ChatGPT tạo; thêm mèo nhảy từ GIF, là các con mèo meme nổi tiếng.
- 27/12/2026: đổi sang lời bản 2, giọng miền Tây; hình đổi theo (ghe, đò ngang, dừa nước, đuôi quấn ba vòng).
- 27/12/2026: thử bộ lọc hoạt hình không AI (làm mịn, gom màu, vẽ viền) trên ảnh mèo của video 0003: ra ảnh mèo bệt màu, viền đứt, không giống nét của mẫu. Không dùng.
- 27/12/2026: tốc độ nhảy đã khớp nhịp, giữ nguyên `vong` trong `Nhay.tsx`.
- 27/12/2026: xem thử bằng Studio, không xuất mp4 thử. Bảng `duoi` lệch nhau giữa các ô, phải canh theo đuôi đen khi dựng B14.
- 27/12/2026: lời hát bỏ nền, font Cherry Bomb One bản sửa dấu, đổi màu cả chữ khi hát tới. Lời đã so nguyên văn với bản người dùng gửi (62/62 câu). Mốc chữ dời 0,09 giây.
- 27/12/2026, khác kịch bản: B07 bỏ câu chuyện vồ mây trên nhiều mái nhà, chia hai cảnh (vồ bóng mây, đám nhảy trên mái); B08 không có cảnh mèo đen nhỏ dần trên bệ; B17 bỏ đoạn đuôi mèo đen quấn thử nửa vòng vì chưa có hình.
- 27/12/2026, người dùng xem lượt 1: giây 9 giữ góc mặt Tam thể thấp, ló từ dưới khung và che luôn lời; 1:45 thêm đám nhảy vào hiên; hình phụ (diều, mây, ảnh) phải hiện ít nhất nửa giây trước khi cắt cảnh.
- 27/12/2026, bản xuất TikTok: `node tools/seek2mp4/render.mjs hai-con-meo-tiktok <out> 5` (44 giây). 1080×1920, 30 fps, H.264 High yuv420p bt709, 5673 khung, 189,1 giây, 22 Mbps, 527 MB, AAC 48 kHz 317 kbps, −14,0 LUFS, đỉnh −1,7 dBFS. So 126 khung với bản Remotion: hình khớp. qp 11 ra 8 Mbps, qp 4 ra 24,5 Mbps.
