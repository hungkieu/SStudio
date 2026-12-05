// Ngôn ngữ chuyển động của kênh (rút từ skill motion-design):
// 1 đường cong chủ đạo, 3 độ dài, vào cảnh giảm tốc, rời cảnh tăng tốc, rời ngắn hơn vào.
// Dùng bên trong interpolate() viết inline, để Studio vẫn sửa được keyframe.
//
// Motion nâng cao:
//   Camera chỉ bay TRONG MỘT CẢNH, giữa các thành phần của cảnh đó (chuỗi nguyên nhân, các bước, các mốc): đặt thẻ trên một mặt phẳng,
//   camera dừng ở từng thẻ, không thay thẻ tại chỗ. Không bay camera giữa các cảnh.
//   Không cho cả khung trôi liên tục (dải ngang cuộn suốt video, đã thử 12/2026): người xem chóng mặt. Hình phải có lúc đứng yên.
//   Vật lao nhanh (> ~30px/khung: thẻ văng, số đập): bọc motion blur, chỉ bật lúc đang chạy. Không bọc cả video: render chậm gấp `samples` lần.
//   Đường giá, mũi tên, nét nối: vẽ dần, nhãn số chạy theo đầu nét.
//   Không bọc Audio/Sfx trong blur/camera: tiếng bị nhân lên theo số samples.
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const ease = {
  out: Easing.bezier(0.16, 1, 0.3, 1), // vào cảnh: lao nhanh, đáp nhẹ (chủ đạo)
  in: Easing.bezier(0.7, 0, 0.84, 0), // rời cảnh
  inOut: Easing.bezier(0.65, 0, 0.35, 1), // camera, di chuyển giữa hai điểm
  pop: Easing.spring({ damping: 12 }), // nảy nhẹ, chỉ cho điểm nhấn
};

// Đơn vị giây; nhân với fps tại chỗ dùng.
export const dur = {
  quick: 0.25, // chữ phụ, icon
  base: 0.45, // tiêu đề, thẻ
  slow: 0.8, // cảnh mở, reveal lớn
  hold: 1, // tối thiểu giữ yên sau thông tin chính
};

export const stagger = 0.06; // giữa các từ/phần tử; tổng stagger < 0.5s

// k(a, b, từ, tới, easing): giá trị chạy từ giây a tới giây b theo khung cục bộ (trong Sequence), có clamp.
// Dùng cho cảnh dựng bằng code nhiều keyframe; cảnh cần sửa keyframe trong Studio thì viết interpolate() inline.
export const useTween = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (a: number, b: number, from = 0, to = 1, easing = ease.out) =>
    interpolate(f, [a * fps, b * fps], [from, to], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing,
    });
};

// Nảy nhấn: giữ 1 trước giây `at`, rồi from → 1 (ease.pop) trong `len` giây.
// Không viết k(at, at + 0.35, from, 1, ease.pop) cho phần tử đã hiện trước `at`: trước `at` nội suy kẹp ở `from`,
// số đứng phóng to (lố mép) tới khi nảy mới nhỏ lại.
// Muốn số "đập" vào đúng lúc lời đọc tới: cho nó HIỆN ở `at` (opacity) và nảy cùng lúc.
export const usePop = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (at: number, from = 1.15, len = 0.35) =>
    f < at * fps ? 1 : interpolate(f, [at * fps, (at + len) * fps], [from, 1], { extrapolateRight: "clamp", easing: ease.pop });
};

// Đã bỏ khỏi thư viện motion 22/11/2026 (D04), giữ cho video cũ; video mới không dùng.
// Độ lệch px rung tắt dần trong 0,4s từ giây `at`; gắn vào translate của phần tử bị "đập".
export const useShake = (at: number, amp: number) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps - at;
  return t < 0 || t > 0.4 ? 0 : amp * Math.sin(t * 70) * (1 - t / 0.4);
};
