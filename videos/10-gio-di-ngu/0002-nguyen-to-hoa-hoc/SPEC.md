# Không nguyên tử clo nào nặng 35,5 | Hoá 10: Nguyên tố hoá học, đồng vị

- Tóm tắt: Hướng dẫn Hoá 10: nguyên tố, kí hiệu nguyên tử, đồng vị và cách đọc, nguyên tử khối trung bình.
- Nền tảng: Facebook, video feed ngang 16:9 (giống tập 1)
- Thời lượng: 3:48 (giọng 3:43 + 5 giây đếm ngược cuối)
- Ngôn ngữ: Tiếng Việt
- Khán giả: Học sinh lớp 10 (chương trình GDPT 2018) và phụ huynh kèm con học
- Tập: 2 (tập 1: `videos/10-gio-di-ngu/0001-thanh-phan-nguyen-tu`)
- Giọng đọc: TTS CapCut Desktop (giọng AI), giọng "Confident Male", giống tập 1. Văn bản đưa vào TTS: `tts.txt`, sinh từ lời trong `script.md` theo cùng luật phiên âm của tập 1
- Dựng: Remotion, composition `nguyen-to-hoa-hoc-facebook`
- Hook: 2 giây đầu hiện chữ "HOÁ HỌC LỚP 10 · Nguyên tố hoá học" cùng ô Cl ghi 35,5 và dấu hỏi; lời mở bằng "Hướng dẫn Hoá học lớp mười". Câu hỏi treo: không nguyên tử nào chứa nửa hạt, vậy 35,5 ở đâu ra (trả lời ở B06)
- CTA: Câu đố cuối (oxygen-18 có bao nhiêu p, n, e), viết đáp án vào bình luận, theo dõi kênh. Ghim bình luận đáp án sau khi đăng
- Theme: Giữ nhận diện tập 1: nền tối, mô hình nguyên tử 3D (three.js), proton đỏ, neutron xám, electron xanh. Màu chữ, font, easing lấy từ `shared/`
- Tên nguyên tố: trên hình ghi tên IUPAC theo SGK 2018, lần đầu kèm tên tiếng Việt (chlorine (clo), sulfur (lưu huỳnh)); lời đọc theo cách gọi quen của giáo viên, phiên âm trong `tts.txt`
- Xuất: `out/nguyen-to-hoa-hoc-facebook.mp4`, 1920×1080, H.264, 30 fps, AAC 48 kHz, −14 LUFS
- Thumbnail: Không dùng (đăng Facebook)

## Bài đăng Facebook

Title đã chốt (03/12/2026): phương án 1, dòng `# ` ở đầu file.

1. `Không nguyên tử clo nào nặng 35,5 | Hoá 10: Nguyên tố hoá học, đồng vị`: gây tò mò theo câu hỏi của hook, cùng kiểu với title tập 1
2. `Cách đọc đồng vị: ³⁵Cl, Cl-35 là gì? | Hoá 10: Nguyên tố hoá học`: bám mục tiêu chính (B05), dễ trúng khi học sinh tìm cách đọc đồng vị
3. `Nguyên tố hoá học | Hoá 10: Kí hiệu nguyên tử, đồng vị, nguyên tử khối`: đúng tên bài trong SGK, dễ tìm theo tên bài

Mô tả (nháp, dùng chung cho cả ba title):

```text
Hướng dẫn Hoá học lớp 10: Nguyên tố hoá học, gọn trong chưa đầy 4 phút. Tập 2, nối tiếp bài Thành phần của nguyên tử.

Trong video:
• Nguyên tố hoá học là gì: tập hợp các nguyên tử cùng số proton Z
• Đọc kí hiệu nguyên tử ᴬ_Z X ra số proton, neutron, electron
• Đồng vị: cùng số proton, khác số neutron (¹H, ²H, ³H; ¹²C, ¹³C, ¹⁴C)
• Cách đọc đồng vị: ³⁵Cl = Cl-35, đọc "clo ba mươi lăm"
• Bẫy hay gặp: ¹⁴C và ¹⁴N cùng số khối nhưng không phải đồng vị
• Vì sao nguyên tử khối của clo là 35,5: nguyên tử khối trung bình

Thử ngay: oxygen-18 có bao nhiêu proton, neutron, electron? Để đáp án ở bình luận nhé.

Theo dõi trang để học tiếp các bài Hoá 10 theo chương trình GDPT 2018.

#hoahoc10 #hoahoclop10 #dongvi #nguyentohoahoc #lop10 #hoctap
```

Bình luận ghim sau khi đăng: `Đáp án: oxygen-18 (¹⁸₈O) có 8 proton, 8 electron, 18 − 8 = 10 neutron.`

## Mục tiêu

Sau video, học sinh:

1. Nói được nguyên tố hoá học là tập hợp nguyên tử cùng Z; số proton quyết định nguyên tố.
2. Đọc kí hiệu nguyên tử ᴬ_Z X ra số p, e, n.
3. **Đọc được đồng vị** (mục tiêu chính): đọc "clo ba mươi lăm" từ ³⁵Cl hoặc Cl-35, và từ tên đồng vị suy ra số p, n, e; nhận ra hai nguyên tử cùng số khối nhưng khác Z không phải đồng vị.
4. Hiểu nguyên tử khối ≈ số khối và tính được nguyên tử khối trung bình từ tỉ lệ đồng vị (ví dụ clo 35,5).

## Mục tiêu chuyển động (người dùng yêu cầu: nhiều hơn tập 1 ít nhất 30%)

Mốc đo của tập 1 (`0001-thanh-phan-nguyen-tu`, 3:27): 28 nhịp (8,1 nhịp/phút); khoảng 78 lệnh chuyển động trong `scenes.tsx` (23 tween `k(` + 55 hiện chữ `show(`, tức 22,6 lệnh/phút); 3 cảnh chạy liên tục theo khung (nguyên tử xoay, lá vàng, cân). Nhiều nhịp tập 1 là thẻ chữ đứng yên sau khi hiện.

Tập 2 phải đạt, đo trên bản dựng cùng cách đếm:

| Chỉ số | Tập 1 | Tập 2 (tối thiểu) |
|---|---|---|
| Nhịp mỗi phút | 8,1 | 10,6 (ít nhất 41 nhịp cho 3:48) |
| Lệnh chuyển động mỗi phút (`k(` + `show(` + cue khác) | 22,6 | 29,4 (ít nhất 112 lệnh cho 3:48) |
| Nhịp có chuyển động nền liên tục (camera trôi, vật xoay, hạt rung) | một phần | 100% |

Cách tăng: mỗi nhịp có camera trôi chậm hoặc vật 3D quay, chữ không đứng yên quá 3 giây; con số chạy (đếm lên, lăn số) thay vì hiện thẳng; vật bay từ chỗ này sang chỗ khác (số tách khỏi kí hiệu bay vào bộ đếm hạt); chuyển cảnh có chuyển động giữa các cụm. Giữ nhịp đọc được: chuyển động không che chữ đang được đọc, không lắc chữ.

## Phạm vi

Bám bài "Nguyên tố hoá học" trong SGK Hoá học 10 (Kết nối tri thức): nguyên tố hoá học, kí hiệu nguyên tử, đồng vị, nguyên tử khối và nguyên tử khối trung bình. Hạt nhân, Z, A đã nói ở tập 1 nên chỉ nhắc lại. Chưa nói cấu hình electron, bảng tuần hoàn chi tiết (bài sau). Không tính phần trăm đồng vị ngược từ nguyên tử khối (dạng bài nâng cao, để tập luyện tập riêng nếu cần).
