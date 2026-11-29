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

Trang có nút "Copy lệnh dựng hình". Lệnh đó trỏ về mục này.

- `Video.tsx` trong thư mục video. Đăng ký composition trong `src/Root.tsx`, trong `<Folder name="videos">`, id `<slug>-<tiktok|shorts|youtube>` (khớp tên file xuất trong `AGENTS.md`).
- Dùng lại trước: shot ở `shared/shots/`, easing ở `shared/motion.ts`.
- File riêng của video vào `assets/`, nguồn và giấy phép ghi `assets/SOURCES.md`.
- Thông số, bố cục 9:16, kiểm trước khi báo xong: theo `AGENTS.md`.

## Giữ tài liệu cho chủ repo

Trang `docs/scripts/index.html` có mục **Hướng dẫn**. Đổi quy trình, mẫu file, tên trường SPEC hoặc cách suy trạng thái: **sửa cả mục đó trong cùng lần sửa.** Đổi cách suy trạng thái thì sửa `scripts/docs-server.mjs`.
