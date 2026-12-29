// Dựng ở khổ gốc (mặc định 1920×1080), xuất ở khổ lớn hơn: bọc nội dung trong <PhongTo>, đặt composition 2560×1440 (hoặc 3840×2160).
// Dùng `zoom` nên chữ, viền, hình được vẽ lại ở cỡ thật, không phải ảnh phóng to. Bên trong useVideoConfig() vẫn trả khổ gốc.
import { Sequence, useVideoConfig } from "remotion";

export const PhongTo: React.FC<{ rong?: number; cao?: number; children: React.ReactNode }> = ({ rong = 1920, cao = 1080, children }) => {
  const { width, durationInFrames } = useVideoConfig();
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: rong, height: cao, overflow: "hidden", zoom: width / rong }}>
      <Sequence width={rong} height={cao} durationInFrames={durationInFrames}>{children}</Sequence>
    </div>
  );
};
