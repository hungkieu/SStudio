# Thư viện shot

Shot là cảnh chuyển động dựng sẵn, dùng lại được: **1080×1080, 5 giây (150 khung @30fps)**. Mọi số liệu truyền qua props, không cần sửa code shot.

- `catalog.json`: danh sách shot. **Đọc file này để chọn shot, không mở code.** Mỗi mục có `id`, `cat` (nhóm), `component` (tên export), `use` (khi nào dùng), `props`, `end` (khung cuối hiện gì).
- `index.ts`: cửa vào duy nhất. Import mọi shot từ đây.
- `chung.tsx`: phần dùng chung (`mau`, `Khung`, `so`, `tab`, vùng biểu đồ `X0 X1 Y0 Y1`).
- `<cat>/<Ten>.tsx`: code từng shot, ví dụ `chart/CandleChart.tsx`.
- Xem thử: preview `docs` (`http://localhost:8091/shots/`). Nút **Studio** trên thẻ mở shot trong Remotion Studio (`npm run dev`, cổng 8080); thử props ở tab JSON của panel "Default props" (giữ khoá `_props`, đó là gợi ý lấy từ catalog). Studio báo không lưu được là bình thường, props thật vẫn truyền trong video.

## Dùng shot trong video

```tsx
import { Freeze, Sequence } from "remotion";
import { LineChart } from "../../../shared/shots";

<Sequence from={90} durationInFrames={150}>
  <LineChart
    title="Giá vàng SJC 30 ngày"
    sub="triệu đồng/lượng"
    data={[84.2, 84.9, 85.1 /* … */]}
  />
</Sequence>;
```

- **Video 9:16:** với shot vuông ngoài nhóm Collage 2D, bọc shot trong khung `<div style={{ position: "absolute", top: 420, width: 1080, height: 1080 }}>`. Khoảng 420–1500 nằm trong vùng an toàn.
- **Cần giữ lâu hơn 5s:** sau Sequence của shot, thêm `<Sequence from={…}><Freeze frame={149}><Shot …/></Freeze></Sequence>`.
- **Không có số thật:** bỏ trống `data` thì shot dùng dữ liệu giả từ `seed`. Cùng seed ra cùng hình, đổi seed ra hình khác. Không dùng số giả trong video thật.
- **Kiểu dữ liệu `data` theo shot:** nến `{o,h,l,c}[]`, đường `number[]`, cột và tròn `{label,value}[]`.

### Nhóm Collage 2D trong video ngang và dọc

Các shot Collage 2D dùng hình vuông 1080×1080 làm bản mẫu. Khi đặt trực tiếp trong `Sequence`, shot đọc kích thước video và tự thu hình về vùng an toàn. Khung dọc chừa 150 px trên, 400 px dưới và 140 px bên phải ở 1080×1920. Khung ngang chừa lề 5% mỗi cạnh, phần ngoài hình vuông nối màu nền.

`HouseShadow`, `FinePrint`, `PullPin`, `PaperBreakdown` và `PaperSieve` dùng màu xanh dương chung của nhóm, có độ sáng gần màu đỏ gạch của `MapPin`. Mỗi shot tạo một chuyển động chính trong bốn giây đầu rồi giữ kết quả ít nhất một giây.

```tsx
import { Sequence, useVideoConfig } from "remotion";
import { TimelineFold } from "../../../shared/shots";

const CanhTienDo = () => {
  const { fps } = useVideoConfig();
  return (
    <Sequence durationInFrames={5 * fps}>
      <TimelineFold data={{ title: "Tiến độ dự án", events: [
        { date: "Tháng 1", label: "Khởi động" },
        { date: "Tháng 3", label: "Bàn giao" },
      ] }} />
    </Sequence>
  );
};
```

Thay dữ liệu qua prop `data` theo danh mục. Khi thay ảnh, dùng URL từ `import` và chỉnh `photoPosition` theo CSS nếu cần đổi điểm lấy khung. Với `MapPin`, truyền ảnh bản đồ vuông cùng vị trí ghim theo tỷ lệ `0–1` tính từ góc trái trên.

### Nhóm Neon (nền trắng)

Bộ phong cách nền trắng, một màu nhấn hồng đỏ neon, thẻ vuông + icon hai màu + nét đứt + chip nhấn. Luật, bảng màu và phân tích phong cách ở `neon/STYLE.md`; token và thành phần (`NeonStage`, `NeonCard`, `NeonIcon`, `Chip`, `Callout`, `DashPath`, camera `useCamera` + `Camera`) ở `neon/neon.tsx`. Shot mới cùng phong cách dựng từ các thành phần này, không tự đặt màu. Shot nhóm này tự thu vào vùng an toàn khi đặt thẳng trong video 9:16 hoặc 16:9 như nhóm Collage 2D.

## Tạo shot mới

1. **Kiểm `catalog.json` trước.** Có shot gần giống thì thêm prop cho shot đó, đừng tạo shot mới.
2. **Chép shot gần nhất làm điểm xuất phát:** `cp chart/LineChart.tsx <cat>/<Ten>.tsx`.
3. **Đặt tên:**
   - File và component: PascalCase tiếng Anh tả đúng hình, ví dụ `GaugeMeter`, `MapPulse`.
   - id: `<cat>-<ten>` kebab, ví dụ `chart-gauge`.
   - `cat` dùng lại nhóm đã có nếu được: `Chart`, `Text`, `Transition`, `Intro`…
4. **Viết theo luật:**
   - Đầu file đúng 3 dòng: `// <id> · <Component> · 5s · 1080×1080`, một câu tả chuyển động, dòng trỏ về catalog và README.
   - Mọi prop có mặc định, nên `<Shot />` trơn vẫn render đẹp. Dữ liệu đi qua prop `data`. Thiếu `data` thì sinh bằng `random(seed)`, không dùng `Math.random()`.
   - Bọc bằng `<Khung title sub>`. Màu lấy từ `mau`, số định dạng bằng `so()`, số đứng yên thêm `style={tab}`.
   - Easing và nảy dùng `useTween`, `usePop`, `ease` trong `shared/motion.ts`. Mốc thời gian để thành hằng ở đầu file (`T0`, `GAP`, `GROW`…).
   - Kết shot bằng một điểm nhấn (nảy, đổi màu, dòng chốt), rồi giữ yên ≥ 1s trước khung 150.
   - Không để chữ đè chữ. Ví dụ: nhãn trục phải mờ đi khi thẻ giá đi qua (xem `CandleChart`).
   - Bố cục theo mục "Dựng bố cục" trong `AGENTS.md`: khung div flex có `gap` trước, chuyển động bằng `transform`. `box()` (tọa độ tuyệt đối) chỉ cho lớp nền, trang trí. Shot cũ đang dùng `box()` không cần sửa, shot mới làm theo luật này.
5. **Đăng ký:**
   - `index.ts`: thêm import, export và một dòng trong `components`.
   - `catalog.json`: thêm một mục đủ các trường. `one` dưới 50 ký tự (hiện trên thẻ), `props` ghi tên prop, kiểu `data` và mặc định. Nút Copy trên thẻ tự dựng hướng dẫn dùng shot từ `component`, `use`, `props`, `end`, nên viết đủ để agent dùng mà không phải mở code.
6. **Kiểm rẻ trước, render sau:**
   - `npm run lint`.
   - Xem 2–3 khung: `npx remotion still src/index.ts <id> /tmp/a.png --frame=60 --scale=0.4` (thêm khung ~90 và 149).
   - Ổn rồi mới chạy `bash scripts/render-shots.sh <id>`, rồi mở preview `docs` (`/shots/`) xem thẻ.

## Giữ tài liệu cho chủ repo

Trang `docs/shots/index.html` có mục **Tài liệu** (bấm nút ở cuối sidebar, hoặc mở `#doc`). Mục này giải thích cho chủ repo agent được dặn gì. Đổi quy trình, luật, trường của `catalog.json` hoặc nội dung nút Copy: **sửa cả mục Tài liệu trong cùng lần sửa.** Bảng danh sách shot và mẫu nút Copy trong đó tự đọc từ catalog, không cần sửa tay.
