# AGENTS.md

Quy tắc bắt buộc cho mọi LLM/agent làm việc trong repo này. Repo dùng để sản xuất video đăng TikTok và YouTube.

## Giao tiếp

- Luôn gắn `[BOT]` vào đầu mọi câu trả lời.
- Nhãn, ghi chú, tài liệu bằng tiếng Việt. Nội dung video theo ngôn ngữ ghi trong spec của video đó.

## Quy trình

1. Luôn là spec > plan > task. Video mới hoặc thay đổi lớn: cập nhật spec trước, rồi plan, rồi task. Không làm đẹp khi nhịp (bản dựng thô) chưa được duyệt.
2. Video chia theo kênh: `videos/<kênh>/CHANNEL.md` ghi tên kênh, chủ đề, giọng, phong cách và các mạng xã hội kênh đăng (mặc định cho mọi video của kênh). Hiện có `kinh-te-88` (YouTube) và `10-gio-di-ngu` (Facebook, sắp mở). Mỗi video một thư mục `videos/<kênh>/NNNN-<slug>/` (đánh số tăng dần trong kênh):

   | File / thư mục | Nội dung |
   |---|---|
   | `SPEC.md` | Mục tiêu, nền tảng đích, thời lượng, ngôn ngữ, hook, CTA, theme |
   | `script.md` | Kịch bản theo cảnh: thời điểm, lời thoại, hình (ghi nguồn), chữ trên màn hình |
   | `TASKS.md` | Checklist sản xuất, shot list cần quay, ghi chú duyệt |
   | `Video.tsx` | Code video + các composition (dọc, ngang, biến thể) |
   | `assets/` | File của riêng video này (kèm `SOURCES.md`) |
   | `out/` | File xuất, không commit |

3. Thứ dùng lại cho nhiều video để ở `shared/` (theme, motion, cảnh, footage, audio, brand). Không copy vào từng video. Dùng lại trước, làm mới sau.
   Shot (cảnh chuyển động dựng sẵn, 1080×1080, 5s) ở `shared/shots/`: chọn shot bằng `shared/shots/catalog.json`, cách dùng và cách tạo shot mới ở `shared/shots/README.md`. Xem ở preview `docs` (`/shots/`).
   Ảnh cắt giấy, nhạc nền, nhân vật giấy, bản đồ dùng chung: chọn bằng `shared/assets/catalog.json`, cách dùng và kinh nghiệm dựng ở `shared/assets/README.md`. Xem ở preview `docs` (`/shots/#asset`).
   Asset 3D làm trong Blender (mô hình, nhân vật, chuyển động): chọn bằng `shared/3d/catalog.json`, cách thêm ở `shared/3d/README.md`. File `.blend` nằm trên máy Windows, không vào git. Xem ở preview `docs` (`/shots/#3d`).
   Làm video theo quy trình 7 bước (kịch bản > thumbnail + title > lời > audio > phân nhịp hình > hoàn thiện + khớp âm thanh > kiểm và xuất), dựng hình chỉ khi người dùng yêu cầu: cách đặt thư mục, mẫu file, điểm dừng ở `videos/README.md`. Người dùng đọc kịch bản ở preview `docs` (`/scripts/`), tự thu giọng ở `/thu-am/` (bước 4, cần máy Windows bật để có mốc từng chữ).
4. Màu, font, easing, độ dài lấy từ theme/motion chung. Không cứng màu trong cảnh dùng chung.
   **Font cố định: Roboto** cho mọi video, thumbnail, shot (người dùng yêu cầu 12/12/2026). Dùng `FONT` từ `shared/font.ts` (gói `@fontsource-variable/roboto`, OFL-1.1, chờ nạp đủ dấu tiếng Việt rồi mới render). Không khai báo font khác trong cảnh hay video. Chữ trong ảnh SVG dạng `data:` không nạp được font này: vẽ SVG inline.
5. Mọi thứ chạy local. Không dùng dịch vụ render/sinh media trả phí hay API có key khi chưa được người dùng đồng ý cho video đó.
6. Git không chứa video, âm thanh; media lưu và sao lưu ngoài git.

## Stack

- Remotion (React) render local, một project ở gốc repo. Node 22+.
- `ffmpeg`/`ffprobe`: bản brew nếu có, không thì `npx remotion ffmpeg` / `npx remotion ffprobe`.
- Preview `npm run dev`, kiểm code `npm run lint`.
- Xuất mặc định bằng Remotion. Cần xuất nhanh trên máy Windows (card NVIDIA): `node tools/seek2mp4/render.mjs <id> <out.mp4> [qp]`, hình do seek2mp4 vẽ, tiếng do Remotion xuất rồi ghép. Không dùng cho video có `<OffthreadVideo>` (seek2mp4 không hỗ trợ). Bản xuất cách này vẫn phải xem khung hình và kiểm như mục "Trước khi báo xong một bản xuất".
- seek2mp4 khóa đúng 0.2.11 trong `tools/seek2mp4/`: không tự cập nhật, không gọi `npx seek2mp4`. Nâng bản phải hỏi người dùng và so lại từng khung với bản cũ.
- Máy Windows (`admin@192.168.2.105`, repo ở `E:\Git\studio-v2`): mọi thao tác qua `bash scripts/win.sh up|push|run|pull`. Code đồng bộ qua GitHub (`origin`): `push` = Mac push rồi Windows `pull --ff-only`, `pull` = Mac `pull --ff-only`; media chép qua ssh. Sửa trên Windows thì commit và push từ phiên đăng nhập trên máy đó (qua ssh không có quyền push). Script `.sh` trên Windows chạy bằng `"C:\Program Files\Git\bin\bash.exe"` (`bash` trơn là WSL).

## Thông số xuất (mặc định, spec của video có thể ghi đè)

| Đích | Kích thước | Tỉ lệ | Thời lượng |
|---|---|---|---|
| TikTok | 1080×1920 | 9:16 | Theo spec; ưu tiên 15–60s |
| YouTube Shorts | 1080×1920 | 9:16 | ≤ 3 phút |
| YouTube video | 1920×1080 (hoặc 3840×2160) | 16:9 | Theo spec |
| Facebook Reels | 1080×1920 | 9:16 | Theo spec |
| Facebook video (feed) | 1920×1080 hoặc 1080×1350 | 16:9 hoặc 4:5 | Theo spec |

- Codec: H.264 (High), `yuv420p`, 30 hoặc 60 fps cố định, `-movflags +faststart`. Âm thanh AAC 48 kHz stereo.
- Độ lớn âm thanh: khoảng −14 LUFS integrated, true peak ≤ −1 dBTP. Giọng đọc phải nghe rõ trên nhạc nền.
- Tên file: `out/<slug>-<tiktok|shorts|youtube|facebook>.mp4`. Thumbnail YouTube: `out/<slug>-thumb.jpg`, 1280×720.
- Vùng an toàn ở mục "Bố cục video dọc" áp dụng cho cả Facebook Reels.

## Dựng bố cục (thumbnail, cảnh, shot)

- Dựng đủ khung div trước (hàng, cột, kích thước, padding), rồi mới đặt nội dung. Khung hình cố định nên kích thước và khoảng cách để thành số cố định.
- Dùng flex, **luôn có `gap`** giữa các phần tử. Không dùng `position: absolute` + tọa độ tính tay cho từng phần tử (dễ đặt trùng, chữ dính nhau).
- `absolute` chỉ cho lớp nền hoặc trang trí phủ cả khung. Chuyển động dùng `transform` (translate, scale, rotate) trên phần tử đã nằm trong khung flex.
- Chữ nhiều dòng: mỗi dòng một div, khoảng cách do `gap` quyết định. `lineHeight` ≥ 1.15 để dấu tiếng Việt (Ổ, Ỏ) không chạm dòng trên.
- Hai hàng cần thẳng cột (dấu trên, hình dưới): cả hai hàng chia cùng số cột `flex: 1`.
- Người dùng gửi phác thảo hộp: dịch thẳng thành cây div flex theo đúng tỉ lệ các hộp. Ví dụ: thumbnail trong `videos/kinh-te-88/0001-gia-tri-so-do/Video.tsx`.

## Bố cục video dọc (9:16)

- Vùng an toàn: chữ và chi tiết quan trọng không nằm trong 150px trên cùng, 400px dưới cùng, 140px mép phải (bị UI TikTok/Shorts che).
- Video TikTok: chữ ở phía trên bắt đầu cách mép trên ít nhất **194px** (người dùng yêu cầu 27/12/2026: thêm 24px so với mức 170px của "Chưa ai muốn về").
- 1–2 giây đầu phải có hook (chữ hoặc hình gây tò mò). Không mở đầu bằng logo/intro dài.
- Phụ đề đốt vào video (burn-in): chữ to, viền hoặc nền tương phản, tối đa 2 dòng, dễ đọc trên điện thoại khi tắt tiếng.
- Không dùng emoji làm thành phần đồ hoạ, trừ khi spec yêu cầu.

## Bản quyền nội dung

- Chỉ dùng nhạc, ảnh, clip, font có quyền dùng (tự tạo, miễn phí bản quyền, hoặc đã mua). Ghi nguồn và giấy phép vào `assets/SOURCES.md`.
- Không chèn logo, nhân vật, giọng nói giả mạo người thật hoặc thương hiệu khác.
- Nội dung do AI tạo (giọng, hình) ghi rõ trong `SOURCES.md` để bật nhãn "AI-generated" khi đăng.

## Phạm vi bản đồ Trung Quốc

- Mọi shot và video bản đồ Trung Quốc trong repo chỉ tô và vẽ viền phần đất liền theo phạm vi tham chiếu đã duyệt. Biển và tất cả các đảo, kể cả Hải Nam, để ở lớp nền trung tính, không gạch, tô hay viền sáng.
- Giữ quy tắc này khi đổi ảnh nền, nguồn đường biên hoặc thêm biến thể. Trước khi xuất, kiểm rằng lớp nhấn chỉ phủ đất liền.

## Trước khi báo xong một bản xuất

1. `ffprobe` kiểm kích thước, fps, codec, thời lượng khớp bảng thông số.
2. Đo loudness (`ebur128` hoặc `loudnorm` print) nằm trong ngưỡng.
3. Chỉ báo "đã xuất/đã kiểm" khi các bước trên đã thực sự chạy. Chưa chạy thì nói rõ "chưa kiểm".

## Trung thực khi báo cáo

- "Đã viết code/kịch bản" ≠ "đã render" ≠ "đã kiểm". Không trộn lẫn để nghe như đã xong.
- Không khẳng định một file, một cảnh, một hiệu ứng tồn tại nếu chưa xác nhận trong repo hoặc output.
- Báo sai trước đó: sửa ngay, nói thẳng "mình đã báo sai".
- Không tự đăng video lên TikTok/YouTube/Facebook. Đăng bài luôn do người dùng làm hoặc xác nhận rõ cho từng video.

## Tiết kiệm token

1. Không đọc file video/âm thanh nhị phân. Dùng `ffprobe -v error -show_entries ... -of json` lấy thông tin cần.
2. Xem hình: trích khung hình nhỏ (`-vf scale=540:-1`), tối đa vài tấm mỗi lần kiểm.
3. Render dài chạy nền, không chờ trong foreground, không poll file output. Lệnh kiểm tra gộp vào 1 lệnh Bash.
4. Không đọc lại file vừa sửa. Các tool call độc lập gửi cùng lúc.
5. Không hỏi những thứ có mặc định hợp lý: chọn mặc định trong file này, ghi 1 dòng "đã chọn X".
6. Video mới không cần ngữ cảnh phiên hiện tại → đề xuất mở phiên mới. `SPEC.md` + `script.md` + `TASKS.md` phải đủ để phiên mới khỏi đọc lại phiên cũ.
7. Dùng sub-agent cho việc đọc nhiều, chỉ cần kết luận (đọc link, dò mã nguồn thư viện, xem nhiều still). Yêu cầu trả về kết luận ngắn, không dán nguyên văn.
