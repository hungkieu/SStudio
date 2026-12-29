# AGENTS.md

Quy tắc bắt buộc cho mọi LLM/agent làm việc trong repo này. Repo dùng để sản xuất video đăng TikTok, YouTube và Facebook.

File này nạp vào mọi phiên, nên chỉ giữ điều phiên nào cũng cần. Quy tắc mới: máy kiểm được thì đưa vào linter hoặc script, chỉ dùng cho một loại việc thì đưa vào README của việc đó, code đã thể hiện rõ thì không ghi.

## Giao tiếp

- Luôn gắn `[BOT]` vào đầu mọi câu trả lời.
- Nhãn, ghi chú, tài liệu bằng tiếng Việt. Nội dung video theo ngôn ngữ ghi trong spec của video đó.
- Có mặc định hợp lý thì tự chọn và ghi 1 dòng "đã chọn X", không hỏi.

## Quy trình

Mọi việc đều chạy theo sơ đồ này, xong từng bước nhỏ cũng vậy:

```mermaid
flowchart TD
  A["Giao nhiệm vụ"] --> B["AI thực hiện"]
  B --> C["Chạy ứng dụng"]
  C --> D["Thu thập log và kết quả<br/>(quyết định, token, số đo)"]
  D --> E{"Đạt tiêu chí?"}
  E -->|Chưa| F["Phân tích và điều chỉnh"]
  F --> C
  E -->|Đạt| G["Báo cáo kèm bằng chứng"]
```

Log ghi ngay lúc làm vào `TASKS.md` của việc đó, không để cuối mới gom. Phim gấu: tiêu chí ở `docs/PHIM-GAU.md` mục 9, kết quả ghi `shared/phim/nghiem-thu.md`.

- Luôn là spec > plan > task. Video mới hoặc thay đổi lớn: cập nhật spec trước, rồi plan, rồi task.
- **Làm video: đọc `videos/README.md` trước** (7 bước, điểm dừng chờ duyệt, mẫu file, cách đặt thư mục) và `CHANNEL.md` của kênh. Dựng hình chỉ khi người dùng yêu cầu. Không làm đẹp khi nhịp chưa được duyệt.
- Dùng lại trước, làm mới sau. Thứ dùng cho nhiều video để ở `shared/`, không copy vào từng video. Chọn bằng catalog, không mở code hay từng ảnh:

  | Cần | Chọn ở | Cách dùng, cách thêm |
  |---|---|---|
  | Shot (cảnh chuyển động dựng sẵn) | `shared/shots/catalog.json` | `shared/shots/README.md` |
  | Ảnh cắt giấy, nhạc nền, nhân vật giấy, bản đồ | `shared/assets/catalog.json` | `shared/assets/README.md` |
  | Phim gấu: nhân vật, quần áo, cảnh | `shared/phim/README.md` | Skill `nhan-vat-phim-gau`: tạo nhân vật, tạo hoạt ảnh (hình mới do máy vẽ ảnh vẽ, có điểm dừng chờ duyệt) |
  | Mô hình, nhân vật, chuyển động 3D (Blender) | `shared/3d/catalog.json` | `shared/3d/README.md` |

- Màu, easing, độ dài lấy từ theme/motion chung, không cứng màu trong cảnh dùng chung.
- Font: Roboto, dùng `FONT` từ `shared/font.ts`. Font khác chỉ khi người dùng chọn cho video đó: ghi vào `SPEC.md`, nạp trong thư mục video. Chữ trong ảnh SVG dạng `data:` không nạp được font: vẽ SVG inline.
- Mọi thứ chạy local. Không dùng dịch vụ render/sinh media trả phí hay API có key khi chưa được người dùng đồng ý cho video đó.
- Git không chứa video, âm thanh; media lưu và sao lưu ngoài git.

## Công cụ

- Remotion (React), một project ở gốc repo. Sửa code xong chạy `npm run lint`.
- Máy không có `ffmpeg`/`ffprobe` thì dùng `npx remotion ffmpeg` / `npx remotion ffprobe`.
- Xuất mặc định bằng Remotion. Xuất nhanh trên máy Windows: `node tools/seek2mp4/render.mjs <id> <out.mp4> [qp]`, không dùng cho video có `<OffthreadVideo>`.
- seek2mp4 khóa đúng 0.2.11: không tự cập nhật, không gọi `npx seek2mp4`. Nâng bản phải hỏi người dùng và so lại từng khung với bản cũ.
- Từ Mac sang máy Windows: mọi thao tác qua `bash scripts/win.sh up|push|run|pull`, cách dùng ở đầu file đó.

## Thông số xuất (mặc định, spec của video có thể ghi đè)

| Đích | Kích thước | Thời lượng |
|---|---|---|
| TikTok | 1080×1920 | Theo spec; ưu tiên 15–60s |
| YouTube Shorts | 1080×1920 | ≤ 3 phút |
| YouTube video | 1920×1080 (hoặc 3840×2160) | Theo spec |
| Facebook Reels | 1080×1920 | Theo spec |
| Facebook video (feed) | 1920×1080 hoặc 1080×1350 | Theo spec |

- H.264 High, `yuv420p`, 30 hoặc 60 fps cố định, `+faststart`. AAC 48 kHz stereo, khoảng −14 LUFS, true peak ≤ −1 dBTP. Giọng đọc phải nghe rõ trên nhạc nền.
- Tên file, đặt trong thư mục của video (`videos/<kênh>/NNNN-<slug>/out/`, không phải `out/` ở gốc repo): `<slug>-<tiktok|shorts|youtube|facebook>.mp4`. Thumbnail YouTube: `<slug>-thumb.jpg`, 1280×720.
- **Trước khi báo xong một bản xuất:** chạy `node scripts/kiem-xuat.mjs <file>` (kiểm mọi thông số trên, trừ giọng nghe rõ hay không), đối chiếu thời lượng với spec và xem vài khung hình. Chưa chạy thì nói rõ "chưa kiểm".

## Dựng bố cục (thumbnail, cảnh, shot)

- Dựng đủ khung div trước (hàng, cột, kích thước, padding), rồi mới đặt nội dung. Kích thước và khoảng cách để thành số cố định.
- Dùng flex, **luôn có `gap`**. Không đặt từng phần tử bằng `position: absolute` + tọa độ tính tay. `absolute` chỉ cho lớp nền hoặc trang trí phủ cả khung. Chuyển động dùng `transform` trên phần tử đã nằm trong khung flex.
- Chữ nhiều dòng: mỗi dòng một div, `lineHeight` ≥ 1.15 để dấu tiếng Việt (Ổ, Ỏ) không chạm dòng trên.
- Hai hàng cần thẳng cột: cả hai hàng chia cùng số cột `flex: 1`.
- Người dùng gửi phác thảo hộp: dịch thẳng thành cây div flex theo đúng tỉ lệ các hộp. Ví dụ: thumbnail trong `videos/kinh-te-88/0001-gia-tri-so-do/Video.tsx`.

## Bố cục video dọc (9:16)

- Vùng an toàn (cả Facebook Reels): chữ và chi tiết quan trọng không nằm trong 150px trên cùng, 400px dưới cùng, 140px mép phải. Riêng TikTok, chữ phía trên cách mép trên ít nhất **194px**.
- 1–2 giây đầu phải có hook (chữ hoặc hình gây tò mò). Không mở đầu bằng logo/intro dài.
- Phụ đề đốt vào video: chữ to, viền hoặc nền tương phản, tối đa 2 dòng, dễ đọc trên điện thoại khi tắt tiếng.
- Không dùng emoji làm thành phần đồ hoạ, trừ khi spec yêu cầu.

## Bản quyền và nội dung

- Chỉ dùng nhạc, ảnh, clip, font có quyền dùng (tự tạo, miễn phí bản quyền, hoặc đã mua). Video nào cũng có `assets/SOURCES.md` ghi nguồn và giấy phép, kể cả khi chỉ dùng đồ trong `shared/`; nội dung do AI tạo (giọng, hình) ghi rõ để bật nhãn "AI-generated" khi đăng.
- Không chèn logo, nhân vật, giọng nói giả mạo người thật hoặc thương hiệu khác.
- Bản đồ Trung Quốc (mọi shot, video): chỉ tô và viền phần đất liền. Biển và tất cả các đảo, kể cả Hải Nam, để ở lớp nền trung tính, không gạch, tô hay viền sáng. Kiểm lại trước khi xuất. Nguồn biên và cách giữ: `shared/shots/map/assets/SOURCES.md`.
- Không tự đăng video lên TikTok/YouTube/Facebook. Đăng bài luôn do người dùng làm hoặc xác nhận rõ cho từng video.

## Trung thực khi báo cáo

- "Đã viết code/kịch bản" ≠ "đã render" ≠ "đã kiểm". Không trộn lẫn để nghe như đã xong.
- Không khẳng định một file, một cảnh, một hiệu ứng tồn tại nếu chưa xác nhận trong repo hoặc output.
- Báo sai trước đó: sửa ngay, nói thẳng "mình đã báo sai".

## Tiết kiệm token

- Không đọc file video/âm thanh nhị phân. Xem hình: trích khung nhỏ (`-vf scale=540:-1`), tối đa vài tấm mỗi lần kiểm.
- Render dài chạy nền, không chờ trong foreground, không poll file output.
- Video mới không cần ngữ cảnh phiên hiện tại → đề xuất mở phiên mới. `SPEC.md` + `script.md` + `TASKS.md` phải đủ để phiên mới khỏi đọc lại phiên cũ.
- Việc đọc nhiều mà chỉ cần kết luận (đọc link, dò mã nguồn thư viện, xem nhiều still): dùng sub-agent, yêu cầu trả kết luận ngắn, không dán nguyên văn.
