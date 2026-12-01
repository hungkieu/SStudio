# Kịch bản và video

Mỗi video một thư mục `videos/NNNN-<slug>/`. **Viết kịch bản trước, dựng hình sau:** chỉ dựng hình khi người dùng yêu cầu. Người dùng đọc kịch bản ở preview `docs` (`http://localhost:8091/scripts/`). Trang đó đọc thẳng thư mục này, không cần bước dựng.

## Tạo kịch bản mới

1. **Đặt tên thư mục:**
   - `NNNN`: số lớn nhất trong `videos/` cộng 1, đủ 4 chữ số (`0001`).
   - `slug`: tiếng Việt không dấu, kebab, 2–5 từ (`gia-vang-2026`).
2. **Tạo đúng 3 file** theo mẫu bên dưới: `SPEC.md`, `script.md`, `TASKS.md`. Chưa tạo `Video.tsx`, `assets/`.
3. **Chủ đề cần nghiên cứu, giải thích kiến thức, hoặc video dài:** dùng skill `knowledge-storytelling`. Hồ sơ thêm (`research.md`, `story-map.md`, `ledger.json`, `review.md`) để cùng thư mục, theo bảng "Hồ sơ trong repo" của skill.
4. **Kiểm:** `curl -s localhost:8091/api/videos` (preview `docs` phải đang chạy) thấy thư mục mới với đúng `title`, `fields`, `status: "kichban"`.
5. **Dừng và báo người dùng duyệt** trên trang. Góp ý thì sửa `script.md`, ghi chú duyệt vào `TASKS.md`.

## Mẫu SPEC.md

Trang đọc dòng `# ` (tiêu đề) và mọi dòng `- Tên: giá trị`. Thẻ hiện `Tóm tắt`, `Nền tảng`, `Thời lượng`, nên giữ đúng ba tên này.

```md
# <Tiêu đề video>

- Tóm tắt: <một câu, dưới 100 ký tự>
- Nền tảng: TikTok | Shorts | YouTube
- Thời lượng: 45s
- Ngôn ngữ: Tiếng Việt
- Hook: <chữ hoặc hình 1–2 giây đầu>
- CTA: <…>
- Theme: <…>

## Mục tiêu

<Người xem hiểu hoặc làm gì sau video.>
```

## Mẫu script.md

```md
# Kịch bản: <Tiêu đề>

<!-- block:B01 -->
## B01 · 0:00–0:03 · Hook
- **Lời:** <lời đọc>
- **Hình:** <cần thấy gì; dùng shot thì ghi id, ví dụ shot `chart-line`; ghi nguồn tư liệu>
- **Chữ:** <chữ trên màn hình>
- **Âm thanh:** <nhạc, hiệu ứng, khoảng lặng>
```

- Mỗi cụm một marker `<!-- block:Bxx -->` trên dòng riêng (công cụ patch của skill dùng marker này). Giữ ID khi sửa hoặc dời cụm.
- Hình tả điều người xem cần thấy, chưa cần góc máy. Shot chọn từ `shared/shots/catalog.json`.
- Bỏ dòng không dùng. Số liệu phải có nguồn.

## Mẫu TASKS.md

```md
# Việc cần làm

- [ ] Duyệt kịch bản
- [ ] Tư liệu cần tìm hoặc quay: <…>
- [ ] Dựng hình
- [ ] Xuất và kiểm (ffprobe, loudness)

## Ghi chú duyệt
```

## Trạng thái (trang tự suy, không ghi tay)

| Trạng thái | Khi nào |
|---|---|
| Ý tưởng | Chỉ có `SPEC.md` |
| Kịch bản | Có `script.md` |
| Đang dựng | Có `Video.tsx` |
| Đã xuất | `out/` có mp4 |

## Dựng hình (chỉ khi người dùng yêu cầu)

Trang có nút "Copy lệnh dựng hình". Lệnh đó trỏ về mục này: làm tiếp từ bước 2 của mục "Quy trình làm một video".

- `Video.tsx` trong thư mục video. Đăng ký composition trong `src/Root.tsx`, trong `<Folder name="videos">`, id `<slug>-<tiktok|shorts|youtube>` (khớp tên file xuất trong `AGENTS.md`).
- Dùng lại trước: shot ở `shared/shots/`, easing ở `shared/motion.ts`.
- File riêng của video vào `assets/`, nguồn và giấy phép ghi `assets/SOURCES.md`.
- Thông số, bố cục 9:16, kiểm trước khi báo xong: theo `AGENTS.md`.

## Quy trình làm một video (7 bước)

Bước có **DỪNG** thì báo người dùng duyệt rồi mới làm tiếp. Xong bước nào tick trong `TASKS.md` của video. Không render bản dựng thô để duyệt (tốn token, tốn máy): người dùng nghe thẳng audio ở bước 4 và xem trong Remotion Studio (`npm run dev`) ở bước 5.

1. **Kịch bản, ý tưởng.** `SPEC.md`, `script.md`, `TASKS.md` theo mục "Tạo kịch bản mới". **DỪNG: duyệt kịch bản.**
2. **Thumbnail + Title.** Làm 3 phương án title và 2–3 thumbnail, hỏi người dùng một lần. Thumbnail là `<Still id="<slug>-thumb">` 1280×720 trong `Video.tsx`, xem bằng `npx remotion still … --scale=0.5`. Title chốt ghi vào dòng `# ` của `SPEC.md`, ý thumbnail chốt ghi dòng `- Thumbnail:`. **DỪNG: chọn title, thumbnail.**
3. **Lời.** Sửa lời thoại trong `script.md` cho khớp lời hứa của title và thumbnail (hook ở cụm đầu trả đúng câu hỏi của title). Viết để đọc thành tiếng: số, năm, ký hiệu viết bằng chữ như sẽ đọc.
4. **Audio.** Đọc giọng chính thức (giọng người dùng chọn, ghi trong `SPEC.md` dòng `- Giọng đọc:`; mặc định giọng thật của người dùng, tự thu; chỉ dùng giọng máy khi spec ghi rõ). Mỗi cụm một file `assets/vo/Bxx.m4a`. Đo độ dài từng câu, ghi `assets/vo.json`: `[{ block, i, text, start, dur }]` (`start` tính trong file của cụm). Giọng clone tạo trên MCP Studio (Windows): mỗi câu một clip tên `Bxx-ii`, ghép bằng `node scripts/vo-mcp.mjs videos/NNNN-<slug> <project_id> [project_id ...]`. Sửa vài câu thì sửa lời clip và tạo lại trên dashboard; viết lại cả cụm (số câu đổi) thì tạo dự án mới chỉ gồm các cụm đó và ghi thêm id vào lệnh ghép, dự án sau thay cả cụm của dự án trước. Người dùng nghe thẳng các file. Góp ý thì sửa lời và đọc lại đúng cụm đó, không đọc lại cả bài. **DỪNG: nghe duyệt audio.**
5. **Phân nhịp hình, dựng khung, chuyển cảnh, camera.**
   - Bảng phân nhịp trong `TASKS.md`, mục `## Phân nhịp hình`: mỗi cụm chia nhịp 5–15 giây theo câu trong `vo.json`. Mỗi nhịp ghi: câu từ–tới, hình gì, loại (shot có sẵn kèm id / shot mới / hình riêng của video / tư liệu thật kèm nguồn).
   - `Video.tsx`: mỗi nhịp một `Sequence`, thời điểm tính từ `vo.json`, không ghi cứng giây. Hình chưa làm thì để khung tạm ghi chữ mô tả. Đặt chuyển cảnh giữa các cụm, camera chỉ bay trong một cụm (luật ở `shared/motion.ts`).
   - Hình lặp lại qua nhiều cụm thì dựng một lần, thay props theo cụm.
   - Nhịp dài (nhiều chục nhịp) nên giữ ở `beats.ts` trong thư mục video làm nguồn duy nhất, `Video.tsx` đọc từ đó; in bảng cho `TASKS.md` bằng `node scripts/beats-table.mjs videos/NNNN-<slug>`. Ví dụ: video 0001.
   - **DỪNG: người dùng xem trong Studio, duyệt nhịp hình.**
6. **Hoàn thiện hình + khớp âm thanh.** Thay khung tạm bằng hình thật theo từng cụm. Vật và nền vẽ tay có thể tạo bằng ChatGPT: agent viết prompt (phong cách cắt giấy, nền trong suốt, không chữ) vào `assets/img/PROMPTS.md`, người dùng tạo ảnh và thả vào `assets/img/`; cảnh đọc ảnh theo tên, thiếu ảnh thì vẽ tạm (ví dụ `videos/0001-gia-tri-so-do/scenes.tsx`). Nhân vật giấy chuyển động dùng `shared/shots/intro/paperPerson.tsx`. Shot dùng được cho video khác thì làm ở `shared/shots/` theo README ở đó. Số liệu trên hình đối chiếu `ledger.json`/`research.md`. Điểm nhấn hình rơi đúng câu đang đọc. Thêm nhạc nền, tiếng động có giấy phép (ghi `SOURCES.md`), nhạc hạ xuống khi có lời. Xong cụm nào kiểm 2–3 khung của cụm đó (`npx remotion still … --scale=0.4`).
7. **Kiểm tra và xuất.** Video dài render nền trên máy Windows (`bash scripts/win.sh push` rồi `run`). Chuẩn hóa loudness, kiểm `ffprobe` và `ebur128` theo `AGENTS.md`. Xuất thêm `out/<slug>-thumb.jpg` và phụ đề `out/<slug>.srt` từ `vo.json`. Giọng AI ghi rõ trong `SOURCES.md` để bật nhãn khi đăng. **DỪNG: báo kết quả kiểm, người dùng tự đăng.**

## Giữ tài liệu cho chủ repo

Trang `docs/scripts/index.html` có mục **Hướng dẫn**, trang `docs/shots/index.html` có mục **Tài liệu** (phần quy trình làm một video). Đổi quy trình, mẫu file, tên trường SPEC hoặc cách suy trạng thái: **sửa cả hai trang trong cùng lần sửa.** Đổi cách suy trạng thái thì sửa `scripts/docs-server.mjs`.
