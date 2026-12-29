// Tên kênh mờ, bay chậm quanh giữa màn hình suốt video. Đặt làm phần tử cuối của composition để nằm trên cùng.
// Chữ trắng viền tối nhạt: nền sáng hay tối đều đọc được. Hai chu kỳ lệch nhau nên đường bay lâu mới lặp lại.
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "./font";

export const Watermark: React.FC<{ chu: string; mo?: number }> = ({ chu, mo = 0.15 }) => {
  const { fps, width, height } = useVideoConfig();
  const t = (useCurrentFrame() / fps) * 2 * Math.PI;
  const co = Math.min(width, height) * 0.05;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: co, lineHeight: 1.2, whiteSpace: "nowrap", color: "#fff", WebkitTextStroke: `${co * 0.06}px rgba(17,17,17,.5)`, paintOrder: "stroke fill", opacity: mo, transform: `translate(${0.17 * width * Math.sin(t / 23)}px, ${0.13 * height * Math.sin(t / 15)}px) rotate(${4 * Math.sin(t / 19)}deg)` }}>{chu}</div>
    </AbsoluteFill>
  );
};
