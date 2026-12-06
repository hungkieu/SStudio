// Chart giá có trục và camera (khung ngang 16:9). Mang từ studio cũ `shared/scenes/chartkit.tsx` (ViewChart, video 0031), thêm bảng màu.
// Camera = khung nhìn trên dữ liệu {i0, i1, lo, hi} (chỉ số nến, giá), không phóng CSS: zoom vào vẫn thấy trục giá, nhãn, mốc.
// Trục giá bên phải (bước tự chọn), trục thời gian dưới (times(i) trả nhãn ở nến bắt đầu một mốc, kèm vạch ngăn mờ).
// Nhãn giá cuối nằm trên trục giá. under = lớp dưới nến (vùng giá), draw = lớp trên (vòng khoanh, vạch, nhãn), cả hai nhận Geo.
// n = số nến đã hiện (có thể lẻ: nến cuối mọc dần), dùng cho cảnh nến mọc.
import type { ReactNode } from "react";
import { useId } from "react";
import { interpolate } from "remotion";
import { ease } from "./motion";

export type Ohlc = readonly [open: number, high: number, low: number, close: number];
export type View = { readonly i0: number; readonly i1: number; readonly lo: number; readonly hi: number };
export type Geo = { readonly x: (i: number) => number; readonly y: (p: number) => number; readonly step: number; readonly pw: number; readonly ph: number };
export type ChartColors = { readonly ink: string; readonly muted: string; readonly grid: string; readonly axis: string; readonly up: string; readonly down: string; readonly font: string };

// Nền trắng (video 0006). Nến xanh lá / đỏ đậm cho đủ tương phản trên nền sáng.
export const chartLight: ChartColors = {
  ink: "#111827",
  muted: "#6b7280",
  grid: "#eef0f3",
  axis: "#d1d5db",
  up: "#16a34a",
  down: "#dc2626",
  font: "'Avenir Next', Inter, system-ui, sans-serif",
};

// Số kiểu Việt: 3.794,59 → "3.795" (làm tròn), dec = số chữ số thập phân.
export const vn = (p: number, dec = 0) => p.toLocaleString("de-DE", { minimumFractionDigits: dec, maximumFractionDigits: dec });

// Camera theo khoá thời gian [giây, View], chuyển giữa hai khoá bằng ease.inOut.
export const viewAt = (t: number, keys: readonly (readonly [number, View])[]): View => {
  if (keys.length === 1) return keys[0][1];
  const ts = keys.map((x) => x[0]);
  const f = (k: keyof View) => interpolate(t, ts, keys.map((x) => x[1][k]), { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.inOut });
  return { i0: f("i0"), i1: f("i1"), lo: f("lo"), hi: f("hi") };
};

const niceStep = (r: number) => {
  const raw = r / 6;
  const p = 10 ** Math.floor(Math.log10(raw));
  return ([1, 2, 2.5, 5, 10].find((m) => m * p >= raw) ?? 10) * p;
};

export const AXIS_W = 150;
export const TIME_H = 56;

export const ViewChart = ({
  data, width, height, view, n = data.length, times, tag = true, colors = chartLight, under, draw,
}: {
  readonly data: readonly Ohlc[];
  readonly width: number;
  readonly height: number;
  readonly view: View;
  readonly n?: number;
  readonly times?: (i: number) => string | null;
  readonly tag?: boolean;
  readonly colors?: ChartColors;
  readonly under?: (g: Geo) => ReactNode;
  readonly draw?: (g: Geo) => ReactNode;
}) => {
  const c = colors;
  const id = useId();
  const pw = width - AXIS_W;
  const ph = height - TIME_H;
  const step = pw / (view.i1 - view.i0);
  const g: Geo = { x: (i) => (i + 0.5 - view.i0) * step, y: (p) => (ph * (view.hi - p)) / (view.hi - view.lo), step, pw, ph };
  const tk = niceStep(view.hi - view.lo);
  const ticks: number[] = [];
  for (let p = Math.ceil(view.lo / tk) * tk; p <= view.hi; p += tk) ticks.push(p);
  const li = Math.min(data.length - 1, Math.max(0, Math.ceil(n) - 1));
  const lp = Math.min(1, Math.max(0, n - li));
  const last = data[li][0] + (data[li][3] - data[li][0]) * lp;
  const a = Math.max(0, Math.floor(view.i0) - 1);
  const b = Math.min(data.length - 1, Math.ceil(view.i1));
  const idx = Array.from({ length: Math.max(0, b - a + 1) }, (_, k) => a + k);
  return (
    <svg width={width} height={height} style={{ display: "block", overflow: "visible", fontFamily: c.font }}>
      <defs>
        <clipPath id={id}>
          <rect width={pw} height={ph} />
        </clipPath>
      </defs>
      {ticks.map((p) => (
        <g key={p}>
          <line x1={0} x2={pw} y1={g.y(p)} y2={g.y(p)} stroke={c.grid} strokeWidth={2} />
          <text x={pw + 18} y={g.y(p) + 9} fill={c.muted} fontSize={26} fontWeight={500}>{vn(p)}</text>
        </g>
      ))}
      {times && idx.map((i) => {
        const t = times(i);
        const x = g.x(i) - step / 2;
        return t && x >= 0 && x <= pw ? (
          <g key={`t${i}`}>
            <line x1={x} x2={x} y1={0} y2={ph} stroke={c.grid} strokeWidth={2} />
            <text x={x + 8} y={ph + 38} fill={c.muted} fontSize={26} fontWeight={500}>{t}</text>
          </g>
        ) : null;
      })}
      <line x1={pw} x2={pw} y1={0} y2={ph} stroke={c.axis} strokeWidth={2} />
      <line x1={0} x2={pw} y1={ph} y2={ph} stroke={c.axis} strokeWidth={2} />
      <g clipPath={`url(#${id})`}>
        {under?.(g)}
        {idx.map((i) => {
          const p = Math.min(1, Math.max(0, n - i));
          if (p <= 0) return null;
          const [o, h, l, cl] = data[i];
          const cc = o + (cl - o) * p;
          const col = cl >= o ? c.up : c.down;
          const cx = g.x(i);
          const top = g.y(Math.max(o, cc));
          return (
            <g key={i}>
              <line x1={cx} x2={cx} y1={g.y(o + (h - o) * p)} y2={g.y(o + (l - o) * p)} stroke={col} strokeWidth={Math.max(2, Math.min(4, step * 0.08))} />
              <rect x={cx - step * 0.32} y={top} width={step * 0.64} height={Math.max(3, g.y(Math.min(o, cc)) - top)} fill={col} />
            </g>
          );
        })}
      </g>
      {draw?.(g)}
      {tag && n > 0 && (
        <g>
          <rect x={pw} y={g.y(last) - 24} width={AXIS_W} height={48} fill={data[li][3] >= data[li][0] ? c.up : c.down} />
          <text x={pw + 18} y={g.y(last) + 10} fill="#fff" fontSize={28} fontWeight={700}>{vn(last)}</text>
        </g>
      )}
    </svg>
  );
};
