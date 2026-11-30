# Asset 3D (Blender)

Mô hình, nhân vật và chuyển động làm trong Blender, dùng lại cho nhiều video. Xem ở preview `docs` (`/shots/#3d`).

- `catalog.json`: danh sách asset. **Đọc file này để chọn asset, không mở file `.blend`.**
- File `.blend` nặng (tới 117 MB) và không vào git. Chúng nằm trên máy Windows tại `E:\Git\studio-v2\<file>`, mở bằng Blender 5.3 (`E:\Programs\Blender\blender.exe`).
- Ảnh bìa `docs/shots/media/3d/<id>.jpg` (rộng 540, vào git) và clip thử `<id>.mp4` (không vào git).
- Quy trình gắn chuyển động Mixamo: `docs/BLENDER.md`.

## Trường trong catalog

`id` (cũng là tên ảnh bìa và clip), `cat` (nhóm), `name`, `one` (một câu tả hình), `file` (đường dẫn tương đối repo trên Windows), `size`, `base` (mô hình gốc hoặc asset nó phái sinh từ), `source` (link nguồn), `license`, `rig` (xương, Action, điều khiển), `notes`.

## Thêm asset

1. Lưu `.blend` trên Windows, kèm `SOURCES.md` (nguồn, giấy phép, những gì đã sửa) cùng thư mục.
2. Thêm một mục vào `catalog.json`. Không rõ giấy phép thì ghi "Chưa ghi", không đoán.
3. Ảnh bìa: render PNG trong Blender rồi `npx remotion ffmpeg -i x.png -vf scale=540:-1 -q:v 3 docs/shots/media/3d/<id>.jpg`. Có clip thử thì chép vào `docs/shots/media/3d/<id>.mp4`.

## Dùng trong video

Asset CC BY 4.0 phải ghi công tác giả trong `assets/SOURCES.md` của video và trong mô tả bài đăng. Asset có giấy phép "Chưa ghi" thì kiểm trang nguồn trước khi dùng trong video thật.
