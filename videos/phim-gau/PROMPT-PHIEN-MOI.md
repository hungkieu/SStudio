# Prompt cho phiên mới

Mở phiên mới trong `E:\Git\studio-v2`, **không dùng worktree** (phần lớn việc phim gấu chưa commit, ảnh mẫu nằm ngoài git). Ảnh vừa vẽ thì lưu vào đúng thư mục gói, đặt tên `ket-qua.png`, đừng chỉ dán vào chat (ảnh dán bị thu nhỏ). Rồi dán phần cần làm.

## 1. Lắp thêm dáng Hà Nhân (việc kế tiếp)

```text
Dùng skill nhan-vat-phim-gau. Đọc shared/phim/README.md trước.
Tôi đã vẽ xong Hà Nhân gói <3 | 4>, ảnh là ket-qua.png trong out/nhan-vat-can-ve/00-ha-nhan-<số>-.../. Thứ tự mảnh và cách tả ở prompt.txt cùng thư mục, khung ở shared/phim/khung/ve-goi-ha-nhan.py.
- Chép ảnh gốc vào shared/phim/thu/ha-nhan-4/goi-<số>.png (nền xanh thì tách nền trước), khai tên thân vào GOI trong lap-ha-nhan-4.py, thêm vào ANH_HN4 trong Gau.tsx. Thân thấp (ngồi, quỳ, bò) phải theo cỡ thân đứng, đừng phóng lên cho cao bằng.
- Có thân giơ tay và tát thì dựng cảnh tát theo mục "Ra đòn không cần tay rời" trong GOC-DANG.md.
- So với Hà Nhân trong videoexample_3 (khung 3-5310, 3-3745, 3-634, 3-424) và đặt cạnh hong-y, toc-bac, ac-nu. Tự nêu điểm kém trước.
- Gửi một ảnh ghép rồi DỪNG chờ tôi duyệt. Không commit, không xuất mp4.
```

## 2. Lắp vai phụ tôi vừa vẽ

```text
Dùng skill nhan-vat-phim-gau. Tôi đã vẽ xong vai <tên>, ảnh là ket-qua.png trong out/nhan-vat-can-ve/<số>-<tên>/. Tách nền, xuất bằng ve-vai.py, gửi hồ sơ biểu cảm và ảnh đứng cạnh hong-y, toc-bac, ac-nu, rồi DỪNG chờ duyệt.
```

## 3. Bài kiểm tra nhân vật bất ngờ

```text
Dùng skill nhan-vat-phim-gau. NHÂN VẬT: <tả một câu, ví dụ: bà đồng xem bói, béo, áo tím, tính lươn lẹo>
Tra mẫu (mau.py tim), khai vai, vẽ khung, xuất gói bằng ve-vai.py goi <vai> cho tôi tự vẽ, rồi DỪNG. Không tự nhờ ChatGPT vẽ.
Khi tôi đưa ảnh thì lắp tới lúc nói được trong Remotion. Đạt khi:
- Hồ sơ phim-ho-so-<vai> đủ thuong, cuoi, gian, hoang và biểu cảm riêng hợp vai; ngậm và há đúng; mắt, mũi, miệng không chạm tóc.
- Lệnh xuat không còn dòng HỎNG, hoặc nói rõ dòng nào chấp nhận và vì sao.
- Đặt cạnh khung mẫu cùng loại và cạnh Hà Nhân: mức chi tiết ngang nhau, tỉ lệ đầu và thân không lệch.
- Gật, thụt cổ, nhún, quay phải không hở lớp. npm run lint sạch.
```

## 4. Dựng lại đoạn giới thiệu (khi đủ các vai của phim)

```text
Dùng skill nhan-vat-phim-gau. Đọc videos/README.md, videos/phim-gau/CHANNEL.md và shared/phim/README.md trước.
Làm ở videos/phim-gau/<số kế tiếp>-gioi-thieu-lam-lai, composition gioi-thieu-v2-youtube. Không sửa 0001-gioi-thieu.
- Dùng lại lời, giọng, mốc chữ của 0001. Giọng kể chuyện thì Hà Nhân không nhép miệng.
- Hà Nhân dùng bo="ha-nhan-4", mặt m-* gọi bằng anhMieng. Vai phụ dùng <Vai>, không dùng bộ VaiPhu kiểu cũ.
- Trước khi dựng, liệt kê mọi vai, dáng, biểu cảm, nền, đồ vật từng cảnh cần. Thiếu nhân vật thì xuất gói cho tôi vẽ, không dựng bằng hình tạm rồi mới báo thiếu.
- Mỗi cảnh nghĩ 3 cách dựng rồi bốc bằng chon-canh.py, góc quay theo shared/phim/GOC-DANG.md.
- Bốn điểm dừng chờ duyệt: danh sách hình còn thiếu; dung-canh.md; bản nháp nhịp; bản đủ hình.
- Xem ở Remotion Studio cổng 8080 đang mở, không xuất mp4, không commit. Ghi log vào TASKS.md ngay lúc làm.
```

## Trạng thái ngày 29/12/2026

- Đủ nét chuẩn, người dùng vẽ: `hong-y`, `toc-bac`, `ac-nu`.
- Hà Nhân áo đen `ha-nhan-4` **đã duyệt**: 4 dáng (dung, khoanh-tay, quay-lung, dang-tay), 26 mặt `m-*`. Mẫu cử động: `phim-thu-khoe`, `phim-thu-khinh-cong` (`shared/phim/ThuHaNhan.tsx`).
- Chờ người dùng vẽ: Hà Nhân gói 3, 4, rồi `dai-su-huynh`, `tieu-su-muoi`, `nguyen-anh`, `phan-dien` (cần cho phim giới thiệu), sau đó 7 vai còn lại trong `out/nhan-vat-can-ve/`.
- Chưa có người vẽ: 4 nền mới (nền hiện tại còn nhạt).
