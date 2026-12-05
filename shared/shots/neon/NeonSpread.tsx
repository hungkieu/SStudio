// neon-spread · NeonSpread · 5s · 1080×1080
// Hai đường vẽ cùng nhau; qua điểm tách thì phần cũ mờ đi, đoạn sau sáng neon, vùng chênh tô gradient, callout số chênh.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md, phong cách: neon/STYLE.md
import { random } from "remotion";
import { ease, useTween } from "../../motion";
import { so } from "../chung";
import { BODY, Callout, neon, neonA, neonGlow, NeonStage } from "./neon";

type Props = {
  readonly data?: {
    readonly title?: string;
    readonly labelA?: string; // đường mực
    readonly labelB?: string; // đường neon
    readonly a?: readonly number[];
    readonly b?: readonly number[]; // cùng độ dài, cùng thang với a (khác đơn vị thì tự chuẩn hoá)
    readonly split?: number; // chỉ số điểm bắt đầu tách; mặc định 72% chiều dài
    readonly note?: string; // chữ trong callout; mặc định "Chênh x%" tính từ điểm cuối
    readonly source?: string;
    readonly seed?: string;
  };
};

const makePair = (n: number, s: number, seed: string) => {
  let w = 100;
  const a: number[] = [];
  const b: number[] = [];
  for (let i = 0; i < n; i++) {
    w += (random(`${seed}-w${i}`) - 0.4) * 2.4;
    const na = (random(`${seed}-a${i}`) - 0.5) * 4;
    const nb = (random(`${seed}-b${i}`) - 0.5) * 4 + Math.sin(i / 7) * 3;
    const d = Math.max(0, i - s);
    a.push(w + na - d * 1.3);
    b.push(w + nb + d * 0.5);
  }
  return { a, b };
};

const T0 = 0.4; // bắt đầu vẽ
const T1 = 3.0; // vẽ xong
const T_END = 3.1; // callout + glow chốt
const PANEL_H = 700;
const PX0 = 40;
const PX1 = 600; // đường dừng ở 65% panel, phần phải chừa cho callout
const PY0 = 70;
const PY1 = PANEL_H - 60;

export const NeonSpread = ({ data = {} }: Props) => {
  const k = useTween();
  const n0 = 140;
  const mock = makePair(n0, Math.floor(n0 * 0.72), data.seed ?? "spread");
  const a = data.a ?? mock.a;
  const b = data.b ?? mock.b;
  const n = Math.min(a.length, b.length);
  const s = Math.min(n - 2, data.split ?? Math.floor(n * 0.72));

  const all = [...a.slice(0, n), ...b.slice(0, n)];
  const hi = Math.max(...all);
  const lo = Math.min(...all);
  const x = (i: number) => PX0 + (i / (n - 1)) * (PX1 - PX0);
  const y = (v: number) => PY1 - ((v - lo) / (hi - lo)) * (PY1 - PY0);

  const hx = k(T0, T1, 0, 1, ease.inOut) * (n - 1);
  const i0 = Math.floor(hx);
  const at = (v: readonly number[]) => v[i0] + ((v[Math.min(n - 1, i0 + 1)] ?? v[i0]) - v[i0]) * (hx - i0);
  const path = (v: readonly number[], from: number) => {
    if (hx <= from) return "";
    const pts = v.slice(from, i0 + 1).map((val, j) => `${x(from + j)},${y(val)}`);
    return `M${[...pts, `${x(hx)},${y(at(v))}`].join(" L")}`;
  };
  // Phần trước điểm tách mờ dần khi đầu nét đi qua điểm tách.
  const dim = Math.min(1, Math.max(0, (hx - s) / (n * 0.08)));
  const glow = 0.6 + 0.4 * k(T_END, T_END + 0.4);

  const area =
    hx > s
      ? `${path(b, s)} L${[x(hx) + "," + y(at(a)), ...a.slice(s, i0 + 1).map((v, j) => `${x(s + j)},${y(v)}`).reverse()].join(" L")} Z`
      : "";

  const aEnd = a[n - 1];
  const bEnd = b[n - 1];
  const yA = y(aEnd);
  const yB = y(bEnd);
  const bx = PX1 + 22;
  const note = data.note ?? `Chênh ${so(Math.abs((bEnd - aEnd) / aEnd) * 100, 0)}%`;
  const end = k(T_END, T_END + 0.45);

  const legend = [
    { label: data.labelA ?? "Giá vàng", color: neon.ink },
    { label: data.labelB ?? "Cung tiền toàn cầu", color: neon.hot },
  ];

  return (
    <NeonStage title={data.title ?? "Vàng và cung tiền toàn cầu"}>
      <div style={{ display: "flex", flexDirection: "column", gap: 24, width: BODY.w, height: BODY.h }}>
        <div style={{ height: 48, display: "flex", alignItems: "center", gap: 48, opacity: k(0.2, 0.6) }}>
          {legend.map((l) => (
            <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 44, height: 6, borderRadius: 3, background: l.color }} />
              <div style={{ fontSize: 30, fontWeight: 600, lineHeight: 1.2, color: neon.ink }}>{l.label}</div>
            </div>
          ))}
        </div>

        <div
          style={{
            position: "relative",
            width: BODY.w,
            height: PANEL_H,
            borderRadius: 22,
            background: neon.panel,
            boxShadow: `inset 0 0 0 1px ${neon.line}`,
            opacity: k(0, 0.4),
          }}
        >
          <svg width={BODY.w} height={PANEL_H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <defs>
              <linearGradient id="spread-fill" gradientUnits="userSpaceOnUse" x1={x(s)} x2={PX1} y1={0} y2={0}>
                <stop offset="0" stopColor={neon.hot} stopOpacity={0} />
                <stop offset="1" stopColor={neon.hot} stopOpacity={0.5} />
              </linearGradient>
            </defs>
            {[0.25, 0.5, 0.75].map((f) => (
              <line key={f} x1={PX0} x2={BODY.w - PX0} y1={PY0 + f * (PY1 - PY0)} y2={PY0 + f * (PY1 - PY0)} stroke={neon.line} strokeWidth={2} />
            ))}

            {/* Trước điểm tách: hai đường thường, mờ dần về ghost */}
            <g opacity={1 - 0.6 * dim} fill="none" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
              <path d={path(a, 0).split(" L").slice(0, s + 1).join(" L")} stroke={neon.ink} />
              <path d={path(b, 0).split(" L").slice(0, s + 1).join(" L")} stroke={neon.hot} />
            </g>

            {/* Sau điểm tách: vùng chênh + hai đường sáng */}
            <path d={area} fill="url(#spread-fill)" />
            <g fill="none" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
              <path d={path(a, s)} stroke={neon.ink} style={{ filter: `drop-shadow(0 4px 10px ${neonA(0.25 * glow, neon.ink)})` }} />
              <path d={path(b, s)} stroke={neon.hot} style={{ filter: neonGlow(neon.hot, glow) }} />
            </g>

            {/* Đầu nét */}
            {hx > 0 ? (
              <>
                <circle cx={x(hx)} cy={y(at(a))} r={8} fill={neon.ink} stroke={neon.bg} strokeWidth={3} />
                <circle cx={x(hx)} cy={y(at(b))} r={8} fill={neon.hot} stroke={neon.bg} strokeWidth={3} style={{ filter: neonGlow() }} />
              </>
            ) : null}

            {/* Ngoặc đo độ chênh ở điểm cuối */}
            <path
              d={`M${bx} ${yB} h12 V${yA} h-12`}
              fill="none"
              stroke={neon.hot}
              strokeWidth={3}
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={1 - end}
            />
          </svg>
          <Callout x={bx + 12} y={(yA + yB) / 2} text={note} p={end} len={30} />
        </div>

        <div style={{ height: 36, display: "flex", alignItems: "center", fontSize: 24, lineHeight: 1.2, color: neon.inkSoft, opacity: k(0.3, 0.7) }}>
          {data.source ?? "Nguồn: dữ liệu minh hoạ"}
        </div>
      </div>
    </NeonStage>
  );
};
