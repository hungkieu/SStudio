// Phần chung của các shot: bảng màu, vùng biểu đồ, khung nền + tiêu đề, định dạng số.
// ponytail: màu ở đây vì repo chưa có theme.ts; có theme thì chuyển sang đó.
import { AbsoluteFill } from "remotion";
import { ease, useTween } from "../motion";
import { FONT } from "../font";

export const mau = {
  bg: "#0b0f17",
  ink: "#e5e7eb",
  mapInk: "#eadfca",
  up: "#22c55e",
  down: "#ef4444",
  muted: "#2a3342",
  series: ["#f5b301", "#3b82f6", "#22c55e", "#a855f7", "#ef4444"],
};

// Vùng biểu đồ chung trong khung 1080×1080 (dưới tiêu đề, chừa chỗ cho dòng kết ở dưới).
export const X0 = 80;
export const X1 = 860;
export const Y0 = 250;
export const Y1 = 880;

const fmt = new Map<number, Intl.NumberFormat>();
export const so = (v: number, d = 1) => {
  if (!fmt.has(d))
    fmt.set(
      d,
      new Intl.NumberFormat("vi-VN", {
        minimumFractionDigits: d,
        maximumFractionDigits: d,
      }),
    );
  return fmt.get(d)!.format(v);
};

export const tab: React.CSSProperties = { fontVariantNumeric: "tabular-nums" };

// Nền + tiêu đề hiện trong 0,5s đầu + camera đẩy rất nhẹ suốt shot.
export const Khung: React.FC<{
  title: string;
  sub?: string;
  len?: number;
  background?: string;
  children: React.ReactNode;
}> = ({ title, sub, len = 5, background = mau.bg, children }) => {
  const k = useTween();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: background,
        color: mau.ink,
        fontFamily: FONT,
      }}
    >
      <AbsoluteFill
        style={{
          transform: `scale(${k(0, len, 1, 1.035, ease.inOut)})`,
          transformOrigin: "50% 60%",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: X0,
            top: 70,
            opacity: k(0, 0.5),
            transform: `translateY(${k(0, 0.5, 24, 0)}px)`,
          }}
        >
          <div style={{ fontSize: 64, fontWeight: 800, letterSpacing: -1 }}>
            {title}
          </div>
          {sub ? (
            <div style={{ fontSize: 34, opacity: 0.6, marginTop: 8 }}>
              {sub}
            </div>
          ) : null}
        </div>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
