// neon-cam-zoom · NeonCamZoom · 5s · 1080×1080
// Camera phóng vào chi tiết: đường giá dài vẽ xong, khung nét đứt khoanh một đoạn, camera lao vào khung; phần ngoài nhạt đi, đoạn trong sáng neon, callout số.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md, phong cách: neon/STYLE.md
import { interpolateColors, random } from "remotion";
import { ease, useTween } from "../../motion";
import { so } from "../chung";
import { BODY, Callout, DashPath, neon, neonGlow, NeonStage, useCamera } from "./neon";

type Props = {
  readonly data?: {
    readonly title?: string;
    readonly values?: readonly number[];
    readonly window?: readonly [number, number]; // chỉ số đầu, cuối đoạn phóng to; mặc định 22% cuối
    readonly note?: string; // chữ callout; mặc định "Giảm/Tăng x%" của đoạn
    readonly source?: string;
    readonly seed?: string;
  };
};

const makeLine = (n: number, seed: string) => {
  let v = 100;
  const drop = Math.floor(n * 0.8);
  return Array.from({ length: n }, (_, i) => (v += (random(`${seed}-${i}`) - (i < drop ? 0.4 : 0.66)) * 2.6));
};

// Panel 920×772 là khung nhìn; mọi điểm tính trong toạ độ thế giới (= panel lúc scale 1) rồi chiếu ra màn hình.
const PANEL_H = BODY.h - 24 - 36;
const PX0 = 40;
const PX1 = BODY.w - 40;
const PY0 = 60;
const PY1 = PANEL_H - 60;
const T_DRAW = 0.3;
const T_DRAWN = 1.6;
const T_FRAME = 1.6; // khung khoanh đoạn
const T_ZOOM = 2.05; // camera bắt đầu lao vào
const T_IN = 2.9; // đã vào
const T_NOTE = 3.15;
const FILL = 0.6; // đoạn chiếm 60% bề ngang khung nhìn, lệch trái chừa chỗ callout

export const NeonCamZoom = ({ data = {} }: Props) => {
  const k = useTween();
  const vals = data.values ?? makeLine(160, data.seed ?? "zoom");
  const n = vals.length;
  const [w0, w1] = data.window ?? [Math.floor(n * 0.78), n - 1];
  const lo = Math.min(...vals);
  const hi = Math.max(...vals);
  const wx = (i: number) => PX0 + (i / (n - 1)) * (PX1 - PX0);
  const wy = (v: number) => PY1 - ((v - lo) / (hi - lo)) * (PY1 - PY0);

  // Khung đoạn trong toạ độ thế giới.
  const seg = vals.slice(w0, w1 + 1);
  const fx0 = wx(w0) - 14;
  const fx1 = wx(w1) + 14;
  const fy0 = wy(Math.max(...seg)) - 30;
  const fy1 = wy(Math.min(...seg)) + 30;
  const S = Math.min(4, (BODY.w * FILL) / (fx1 - fx0), (PANEL_H * 0.7) / (fy1 - fy0));
  const cam = useCamera([
    [0, BODY.w / 2, PANEL_H / 2, 1],
    [T_ZOOM, BODY.w / 2, PANEL_H / 2, 1],
    [T_IN, fx0 + (BODY.w / 2 - 70) / S, (fy0 + fy1) / 2, S],
  ]);
  const sx = (x: number) => (x - cam.x) * cam.s + BODY.w / 2;
  const sy = (y: number) => (y - cam.y) * cam.s + PANEL_H / 2;

  const head = k(T_DRAW, T_DRAWN, 0, 1, ease.inOut) * (n - 1);
  const pathOf = (from: number, to: number) =>
    vals
      .slice(from, Math.min(to, Math.floor(head)) + 1)
      .map((v, j) => `${j ? "L" : "M"}${sx(wx(from + j))},${sy(wy(v))}`)
      .join(" ");
  const fade = k(T_ZOOM, T_IN);
  const hot = k(T_IN - 0.2, T_IN + 0.3);
  const minI = w0 + seg.indexOf(Math.min(...seg));
  const chg = ((vals[w1] - vals[w0]) / vals[w0]) * 100;
  const note = data.note ?? `${chg < 0 ? "Giảm" : "Tăng"} ${so(Math.abs(chg), 1)}%`;
  const frame = `M${sx(fx0)} ${sy(fy0)} H${sx(fx1)} V${sy(fy1)} H${sx(fx0)} Z`;

  return (
    <NeonStage title={data.title ?? "Nhìn kỹ đợt giảm gần nhất"}>
      <div style={{ display: "flex", flexDirection: "column", gap: 24, width: BODY.w, height: BODY.h }}>
        <div
          style={{
            position: "relative",
            width: BODY.w,
            height: PANEL_H,
            borderRadius: 22,
            overflow: "hidden",
            background: neon.panel,
            boxShadow: `inset 0 0 0 1px ${neon.line}`,
            opacity: k(0, 0.35),
          }}
        >
          <svg width={BODY.w} height={PANEL_H} style={{ position: "absolute", inset: 0 }}>
            {/* Lưới giãn theo zoom cho cảm giác lao vào */}
            {Array.from({ length: 9 }, (_, i) => PY0 + ((i + 0.5) / 9) * (PY1 - PY0)).map((y) => (
              <line key={y} x1={0} x2={BODY.w} y1={sy(y)} y2={sy(y)} stroke={neon.line} strokeWidth={2} />
            ))}
            <g fill="none" strokeLinejoin="round" strokeLinecap="round">
              <path d={pathOf(0, w0)} stroke={interpolateColors(fade, [0, 1], [neon.ink, neon.ghost])} strokeWidth={4} />
              <path d={pathOf(w0, n - 1)} stroke={interpolateColors(hot, [0, 1], [neon.ink, neon.hot])} strokeWidth={4 + 2 * hot} style={{ filter: neonGlow(neon.hot, hot) }} />
            </g>
            <g opacity={k(T_FRAME, T_FRAME + 0.1) * (1 - 0.75 * fade)}>
              <DashPath id="zoom-frame" d={frame} p={k(T_FRAME, T_ZOOM, 0, 1, ease.inOut)} color={neon.hot} width={3} dash="12 9" />
            </g>
          </svg>
          <Callout x={sx(wx(minI))} y={sy(wy(vals[minI]))} text={note} p={k(T_NOTE, T_NOTE + 0.45)} len={34} />
        </div>
        <div style={{ height: 36, display: "flex", alignItems: "center", fontSize: 24, lineHeight: 1.2, color: neon.inkSoft, opacity: k(0.3, 0.7) }}>
          {data.source ?? "Nguồn: dữ liệu minh hoạ"}
        </div>
      </div>
    </NeonStage>
  );
};
