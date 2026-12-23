// Lớp phủ đỏ đánh dấu vùng UI che. Bật bằng prop `guide` của composition khi kiểm khung hình,
// không bao giờ bật trong bản xuất.
import { AbsoluteFill, useVideoConfig } from "remotion";
import { safeArea } from "./theme";

export const SafeAreaGuide = ({ show }: { readonly show: boolean }) => {
  const { width, height } = useVideoConfig();
  if (!show) return null;
  const p = safeArea(width, height);
  const zone = {
    position: "absolute",
    backgroundColor: "rgba(255,0,0,0.35)",
  } as const;
  return (
    <AbsoluteFill name="Vùng UI che (guide)" style={{ pointerEvents: "none" }}>
      <div style={{ ...zone, top: 0, left: 0, right: 0, height: p.top }} />
      <div
        style={{ ...zone, bottom: 0, left: 0, right: 0, height: p.bottom }}
      />
      <div
        style={{
          ...zone,
          top: p.top,
          bottom: p.bottom,
          right: 0,
          width: p.right,
        }}
      />
      <div
        style={{
          ...zone,
          top: p.top,
          bottom: p.bottom,
          left: 0,
          width: p.left,
        }}
      />
    </AbsoluteFill>
  );
};
