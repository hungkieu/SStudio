# Do dự đâu phải là không muốn

Quy trình rút gọn theo yêu cầu người dùng (23/12/2026): file này gồm cả spec, kịch bản hình, prompt ảnh và việc còn lại. Lời đọc ở `assets/loi.txt`.

- Tóm tắt: Phản biện câu "đối với người, do dự nghĩa là không muốn" và hai bình luận trong bài TikTok gốc
- Bài gốc: https://www.tiktok.com/@notchusa_1314/photo/7721709848349527297 (nội dung lấy từ hai ảnh chụp người dùng gửi)
- Nền tảng: TikTok, 1080×1920, 30 fps
- Thời lượng: 44,7 giây (giọng 41,5 giây, chèn 2 giây lặng ở phần đầu)
- Ngôn ngữ: Tiếng Việt, xưng "tôi", giữ nguyên chữ kịch bản người dùng viết
- Hook: khung đầu có câu nói gốc tô vàng, mèo đang lè lưỡi chê
- CTA: câu hỏi cuối của kịch bản, không thêm lời kêu gọi
- Theme: nền ảnh rừng, font Roboto, phụ đề đốt vào video
- Nhân vật: mèo meme ảnh thật, sprite 6 khung mỗi cảm xúc. Không dùng ảnh Lai Quán Lâm, không hiện tên người bình luận
- Giọng: CapCut TTS "Confident Male", bản 2 người dùng tạo 23/12/2026 (`assets/vo/capcut-lan-2.mp3`). TTS bỏ mất cụm "Người ta nói," nên phụ đề bỏ theo. Mốc câu đã đối chiếu từng chữ bằng PhoWhisper trên máy Windows

## Hình theo câu

Đơn giản: nền rừng, mèo, ảnh bình luận (người dùng chốt 23/12/2026). Bỏ biểu cảm `khoc`. Câu đánh số từ 1 theo `assets/loi.txt`; mảng `TAM` và `CANH` trong `Video.tsx`.

Bình luận hiện liên tục, mèo nhỏ một cỡ (`CO_MEO`) và cố ý kém nét (`NET` trong `tach-sprite.py`), không nhạc nền, không SFX (người dùng 23/12/2026).

| Câu | Mèo | Ảnh bình luận |
|---|---|---|
| 1–3 | `gian` | Câu gốc |
| 4–14 | `hoi`, `them`, `soc`, `nhun` | Bình luận 2.102 tim |
| 15–18 | `gian`, `soc`, `hoi` | Bình luận 336 tim |
| 19–20 | `nhun` | Câu gốc |

Giọng cắt thành từng file câu ở điểm lặng (`tach-cau.py` → `assets/cau/`), mỗi câu một clip trong Studio. Không dùng một file kèm trim: Studio phát chồng câu. Khoảng lặng chèn thêm chỉnh ở `LANG` trong `Video.tsx`.

Mốc câu trong `assets/loi-doc.cues.json` đã sửa tay. Chạy lại `tts-cues.mjs` sẽ ghi đè.

## Prompt sprite mèo (ChatGPT)

Mèo phải vẫn là con mèo ảnh thật người dùng gửi, KHÔNG vẽ thành hoạt hình (người dùng nhắc 23/12/2026). "Sprite" chỉ là cách xếp khung chuyển động như trong game. Mỗi bảng 6 khung từ mặt thường tới đỉnh cảm xúc, phát xuôi rồi ngược là thành vòng lặp.

Đính kèm ảnh mèo gốc, dán khối dưới, rồi mỗi lượt nhắn một dòng tiếp theo. Lưu vào `assets/meo/sprite/<tên>.png`.

```text
Edit the attached photo into a sprite sheet, the way 2D games store character animation frames. Keep the REAL cat from the photo: it must be instantly recognizable as the exact same cat. Photographic look, real fur. Do NOT turn it into a cartoon, drawing, illustration, 3D render or pixel art.

Keep identical in every frame: white face, black patch on top of the head between the ears, very puffy round cheeks, small half-closed eyes looking in slightly different directions, pink nose, long white whiskers, black fur on the back. Same camera angle, same lighting on the cat, same framing as the photo (head, chest and upper body).

Look: slightly low-resolution, lightly compressed internet meme photo, cut out with clean hard edges like a cheap meme cutout.

Layout: one image, landscape 3:2, exactly 6 frames in a grid of 3 columns x 2 rows, all cells equal squares, read left to right, top to bottom. The frames are consecutive moments of ONE movement: frame 1 is the calm neutral face with the mouth closed, frame 6 is the strongest expression, and frames 2 to 5 are small even steps between them.

Alignment: the cat has the same size and the chest stays at exactly the same position in every cell. Only the head, eyes, ears, mouth and tongue move. Leave empty space around the head so nothing touches or crosses a cell edge.

Background: remove the original background and light rays. One solid flat green (#00FF00) everywhere, no grid lines, no borders, no shadows, no green tint on the fur, no text, no numbers.

First sheet, "gian": the mouth opens wider and the tongue comes out further in each frame, ending exactly like the "bleh" face in the attached photo.
```

```text
Next sheet: same real cat, same photo look, same grid and alignment. "hoi", confused: the head tilts a little more to one side in each frame, one eye opens wider than the other
```

```text
Next sheet: same real cat, same photo look, same grid and alignment. "them", begging: the eyes gradually open into huge round shiny pleading eyes, the head lowers slightly and looks up
```

```text
Next sheet: same real cat, same photo look, same grid and alignment. "soc", shocked: the eyes pop wide open, the ears go up, the jaw drops step by step into a silent scream
```

```text
Next sheet: same real cat, same photo look, same grid and alignment. "khoc", crying: the eyes squeeze and fill with tears, the mouth opens into an ugly crying wail, tears run down the puffy cheeks
```

```text
Next sheet: same real cat, same photo look, same grid and alignment. "nhun", giving up: the eyelids droop, the ears drop sideways, the head sinks down with a tired deadpan stare
```

## Việc còn lại

- [x] Sprite, tách nền (`tach-sprite.py`), giọng, dựng
- [ ] Người dùng duyệt nhịp mới trên Studio (`do-du-tiktok`)
- [ ] Xuất lại `out/do-du-tiktok.mp4` (file đang có là bản cũ), kiểm ffprobe và −14 LUFS
- [ ] Người dùng kiểm quyền ảnh mèo, đăng (bật nhãn AI)
