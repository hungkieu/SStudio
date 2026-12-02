# Hình, âm thanh dùng chung

Ảnh cắt giấy, nhạc nền và các vật vẽ bằng code dùng lại cho nhiều video. Xem ở preview `docs` (`/shots/#asset`): có ảnh, nút nghe nhạc, nút Copy chép cách dùng cho agent.

- `catalog.json`: danh sách asset. **Đọc file này để chọn asset**, không mở từng ảnh.
- `img/*.png`: vật và nền phong cách Collage 2D cắt giấy, tạo bằng ChatGPT. Vật có nền trong suốt; riêng `ngo-lang.png` là nền 16:9 kín khung. Ảnh vào git.
- `img/PROMPTS.md`: đoạn phong cách chung và prompt từng ảnh. Tạo ảnh mới thì dùng đúng đoạn phong cách chung để giữ cùng bộ.
- `audio/*.mp3`: nhạc nền. **Không vào git**, chép sang Windows bằng `bash scripts/win.sh push`. Bản gốc còn ở `shared/audio/` của repo studio cũ.
- `SOURCES.md`: nguồn và giấy phép từng file.

## Trường trong catalog

`id` (tên file không đuôi), `kind` (`img`, `audio`, `code`), `cat` (nhóm), `name`, `one` (một câu tả), `file` (đường dẫn tương đối repo), `size` (kích thước ảnh hoặc độ dài nhạc), `alpha` (ảnh nền trong suốt), `source`, `license`, `used` (video đã dùng), `notes`. Mục `code` có ảnh xem trước ở `docs/shots/media/asset/<id>.jpg`.

## Dùng trong video

- Ảnh: nạp cả thư mục bằng `require.context("../../../shared/assets/img", false, /\.png$/)` rồi lấy theo tên, như `Prop` trong `videos/kinh-te-88/0001-gia-tri-so-do/scenes.tsx`. Prop có hệ số phóng chung `GROW` và hình vẽ tạm khi thiếu ảnh.
- Nhạc: `import nhac from "../../../shared/assets/audio/<file>.mp3"`, lặp bằng nhiều `Sequence` chồng nhau (mẫu `Music` trong `videos/kinh-te-88/0001-gia-tri-so-do/Video.tsx`).
- Nhân vật giấy: `shared/shots/intro/paperPerson.tsx`. Bản đồ Việt Nam: `shared/shots/map/assets/viet-nam.json`, ghép Hoàng Sa, Trường Sa như `VN_MAP` trong `videos/kinh-te-88/0001-gia-tri-so-do/Video.tsx`.
- Ghi asset đã dùng vào `assets/SOURCES.md` của video, bật nhãn nội dung AI khi đăng nếu dùng ảnh ChatGPT. Thêm id video vào trường `used`.

## Thêm asset

1. Ảnh: viết prompt vào `img/PROMPTS.md` (phong cách chung + một dòng mô tả vật), người dùng tạo bằng ChatGPT và lưu `img/<id>.png`. Xem lướt toàn bộ ảnh mới trước khi dùng (thu nhỏ bằng `sips -Z 140`, đọc từng ảnh), loại ảnh lệch prompt.
2. Nhạc: chép vào `audio/`, đo độ dài và loudness (`ffmpeg -af ebur128`), ghi nguồn và giấy phép vào `SOURCES.md`. Không rõ giấy phép thì ghi "Chưa ghi", không đoán.
3. Thêm một mục vào `catalog.json`.

## Kinh nghiệm (video 0001, 12/2026)

**Ảnh ChatGPT**
- Lượt đầu, vài ảnh ra người cầm vật thay vì chỉ vật (`so-do.png` thành cô gái cầm sổ, `to-tra-gia.png` thành người bán hàng). Prompt phải nói rõ chỉ một vật, không người, không tay. Luôn soát lại cả bộ trước khi render.
- Ảnh dùng `filter: drop-shadow` được trình duyệt vẽ ở lớp trên nội dung thường. Chữ đặt chồng lên ảnh (giá trên tờ trả giá) bị che mất. Chữ chồng lên ảnh cần `position: relative`.
- Chồng hai lớp (ảnh + chữ, ảnh + khung kẻ đứt) bằng grid một ô (`gridArea: "1 / 1"`), không dùng `absolute`. Vẽ thêm lên ảnh thì dùng SVG có `viewBox` theo pixel ảnh, ví dụ `Boundary` trong `scenes.tsx` của 0001.
- Người dùng thường muốn ảnh to hơn bản đầu. Để một hệ số chung (`GROW`) thay vì sửa từng cảnh, rồi xem lại cảnh chật.

**Chuyển động**
- Vật bay bằng `transform` thoát khỏi ô flex của nó: flex không chặn. Ô phải đủ rộng cho cả quãng bay; kiểm khung giữa chuyển động.
- Hai nhịp liền nhau cùng một hình (biểu đồ đang vẽ) phải dùng chung một bố cục, nếu không hình nhảy khi sang nhịp. Ví dụ `SlopeScene` trong `scenes.tsx` của 0001.
- Nhịp đầu của biểu đồ không để trống: thêm chú giải bằng hình (sổ, ô trống) và dấu "?" ở cột chưa có số.
- Đổi tư thế tức thì trông giật. Dùng `blend` của `PaperPerson` với `useTween` (khoảng 0,8 s). Nhún nhẹ: đường cos, 6–8 px, dưới 1 nhịp/giây.

**Bản đồ**
- Natural Earth không gộp Hoàng Sa, Trường Sa vào VNM. Bản đồ Việt Nam luôn tự chấm hai quần đảo theo toạ độ các đảo chính và ghi tên.

**Âm thanh**
- Nhạc nền lặp: bỏ đoạn lặng đầu và đoạn tự nhỏ dần cuối bài, các lần lặp chồng 2 s có mờ vào/ra. Âm lượng 0,11 dưới giọng là vừa với "Moving On".
