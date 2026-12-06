// Cảnh của 0006 (bước 6). Khoá "Bxx-câu" khớp nhịp trong beats.ts; Video.tsx tra SCENES, thiếu thì hiện khung tạm.
// Cảnh tính theo giây trong CỤM (T), mốc câu S(i) lấy từ vo.json: hai nhịp liền nhau dùng chung một cảnh thì hình nối liền, không giật.
// Ba sân khấu (script.md): A nến 4 giờ (xau-h4.json), B nến ngày (xau-d1.json), C thẻ tin. Nến dựng bằng nen.py, số trên hình theo SPEC.
// Bố cục flex + gap; absolute chỉ cho lớp phủ cả khung (thẻ trên chart dùng AbsoluteFill có flex bên trong).
import { createContext, useContext, type CSSProperties, type FC, type ReactNode } from "react";
import { AbsoluteFill, Html5Audio, interpolate, Sequence, useCurrentFrame } from "remotion";
import { ease } from "../../../shared/motion";
import { neon } from "../../../shared/shots/neon/neon";
import { chartLight, viewAt, ViewChart, type Geo, type Ohlc, type View } from "../../../shared/chart";
import { LogoKinhTe88 } from "../../../shared/brand/LogoKinhTe88";
import impact from "../../../shared/assets/audio/sfx-impact.wav";
import h4 from "./assets/xau-h4.json";
import d1 from "./assets/xau-d1.json";

// 25 fps: người dùng chọn xuất nhanh 1,2x (6/12). Render 25 fps rồi tăng tốc 1,2x ra đúng 30 fps, không bỏ khung (TASKS.md).
export const FPS = 25;
const K = { ...chartLight, font: neon.font };
const C = { bg: "#ffffff", ink: K.ink, soft: K.muted, line: "#e5e7eb", up: K.up, down: K.down, gold: "#c99a06", blue: "#2563eb", goldBand: "rgba(201,154,6,0.28)" };
const tint = (hex: string, a: number) => `${hex}${Math.round(a * 255).toString(16).padStart(2, "0")}`;

// ── Thời gian ────────────────────────────────────────────
export const BeatCtx = createContext<{ lines: readonly { i: number; start: number }[]; offset: number }>({ lines: [], offset: 0 });
const useT = () => {
  const f = useCurrentFrame();
  const { lines, offset } = useContext(BeatCtx);
  return { T: (f + offset) / FPS, S: (i: number) => lines.find((l) => l.i === i)?.start ?? 0, offset };
};
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
// Tiến trình 0 → 1 từ giây `at` (trong cụm), ease.out.
const pr = (T: number, at: number, len = 0.45) => interpolate(T, [at, at + len], [0, 1], { ...clamp, easing: ease.out });

// Tiếng động tại giây `at` của cụm.
const Sfx = ({ at, src, volume = 0.45 }: { readonly at: number; readonly src: string; readonly volume?: number }) => {
  const { offset } = useT();
  return (
    <Sequence from={Math.round(at * FPS) - offset} durationInFrames={2 * FPS} layout="none">
      <Html5Audio src={src} volume={volume} />
    </Sequence>
  );
};

// ── Chữ, thẻ ─────────────────────────────────────────────
const tx = (size: number, color = C.ink, weight = 700): CSSProperties => ({
  fontFamily: neon.font, fontSize: size, fontWeight: weight, lineHeight: 1.15, letterSpacing: -size * 0.02, color, whiteSpace: "nowrap",
});
const wrap: CSSProperties = { whiteSpace: "normal" };

const In = ({ p, children, dy = 30, style }: { readonly p: number; readonly children: ReactNode; readonly dy?: number; readonly style?: CSSProperties }) => (
  <div style={{ opacity: p, transform: `translateY(${(1 - p) * dy}px)`, ...style }}>{children}</div>
);

const Chip = ({ text, p, color = C.ink, solid = false }: { readonly text: string; readonly p: number; readonly color?: string; readonly solid?: boolean }) => (
  <In p={p} dy={16}>
    <div style={{ display: "flex", padding: "12px 26px", borderRadius: 999, background: solid ? color : tint(color, 0.1), border: `3px solid ${tint(color, 0.35)}` }}>
      <div style={tx(32, solid ? "#fff" : color, 700)}>{text}</div>
    </div>
  </In>
);

const Card = ({ children, color = C.line, style }: { readonly children: ReactNode; readonly color?: string; readonly style?: CSSProperties }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: "40px 48px", border: `3px solid ${color}`, borderRadius: 28, background: "#fff", boxShadow: "0 14px 40px rgba(17,24,39,0.07)", ...style }}>
    {children}
  </div>
);

const Stat = ({ big, label, p, color = C.ink }: { readonly big: string; readonly label: string; readonly p: number; readonly color?: string }) => (
  <In p={p} style={{ flex: 1, display: "flex" }}>
    <Card style={{ flex: 1 }}>
      <div style={tx(120, color, 800)}>{big}</div>
      <div style={{ ...tx(40, C.soft, 600), ...wrap }}>{label}</div>
    </Card>
  </In>
);

// Trang thẻ tin (sân khấu C): dòng nhỏ màu vàng + tiêu đề, phần dưới căn giữa theo chiều dọc.
const Page = ({ kicker, title, children, align = "stretch" }: { readonly kicker?: string; readonly title?: string; readonly children: ReactNode; readonly align?: CSSProperties["alignItems"] }) => (
  <AbsoluteFill style={{ background: C.bg }}>
    <div style={{ display: "flex", flexDirection: "column", gap: 40, padding: "72px 96px", height: "100%", boxSizing: "border-box" }}>
      {kicker || title ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {kicker ? <div style={tx(34, C.gold, 700)}>{kicker}</div> : null}
          {title ? <div style={tx(68, C.ink, 800)}>{title}</div> : null}
        </div>
      ) : null}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: align, gap: 40 }}>{children}</div>
    </div>
  </AbsoluteFill>
);

// Chữ lớn giữa khung, từng dòng hiện lần lượt.
const Big = ({ rows, at, size = 112 }: { readonly rows: readonly (readonly [string, string?])[]; readonly at: number; readonly size?: number }) => {
  const { T } = useT();
  return (
    <Page align="center">
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        {rows.map(([t, color], k) => (
          <In key={t} p={pr(T, at + k * 0.35, 0.6)} dy={40}>
            <div style={tx(size, color ?? C.ink, 800)}>{t}</div>
          </In>
        ))}
      </div>
    </Page>
  );
};

// ── Lớp vẽ trên chart (SVG, cùng hệ toạ độ Geo) ─────────
const Lbl = ({ x, y, text, color = C.ink, size = 32, anchor = "middle", p = 1 }: { readonly x: number; readonly y: number; readonly text: string; readonly color?: string; readonly size?: number; readonly anchor?: "start" | "middle" | "end"; readonly p?: number }) => (
  <text x={x} y={y} fill={color} fontSize={size} fontWeight={800} textAnchor={anchor} opacity={p} stroke="#fff" strokeWidth={10} strokeLinejoin="round" paintOrder="stroke" fontFamily={neon.font}>
    {text}
  </text>
);

type Anchor = "start" | "middle" | "end";
const Ring = ({ g, i, v, p, color, label, above = false, anchor = "middle" }: { readonly g: Geo; readonly i: number; readonly v: number; readonly p: number; readonly color: string; readonly label?: string; readonly above?: boolean; readonly anchor?: Anchor }) => {
  if (p <= 0) return null;
  const r = Math.max(26, g.step * 0.9);
  const cx = g.x(i);
  const cy = g.y(v);
  const lx = anchor === "end" ? cx + r : anchor === "start" ? cx - r : cx;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={6} pathLength={1} strokeDasharray={`${p} 1`} transform={`rotate(-90 ${cx} ${cy})`} />
      {label ? <Lbl x={lx} y={above ? cy - r - 18 : cy + r + 42} text={label} color={color} p={p} anchor={anchor} /> : null}
    </g>
  );
};

const HL = ({ g, v, p, color, dash = false, label, w = 4, right = false, below = false }: { readonly g: Geo; readonly v: number; readonly p: number; readonly color: string; readonly dash?: boolean; readonly label?: string; readonly w?: number; readonly right?: boolean; readonly below?: boolean }) =>
  p <= 0 ? null : (
    <g opacity={Math.min(1, p * 2)}>
      <line x1={0} x2={g.pw * p} y1={g.y(v)} y2={g.y(v)} stroke={color} strokeWidth={w} strokeDasharray={dash ? "14 10" : undefined} />
      {label ? <Lbl x={right ? g.pw - 16 : 16} y={below ? g.y(v) + 40 : g.y(v) - 14} text={label} color={color} size={30} anchor={right ? "end" : "start"} p={p} /> : null}
    </g>
  );

const Band = ({ g, lo, hi, p, color, label, labelColor, right = false }: { readonly g: Geo; readonly lo: number; readonly hi: number; readonly p: number; readonly color: string; readonly label?: string; readonly labelColor?: string; readonly right?: boolean }) =>
  p <= 0 ? null : (
    <g opacity={p}>
      <rect x={0} width={g.pw} y={g.y(hi)} height={Math.max(14, g.y(lo) - g.y(hi))} fill={color} />
      {label ? <Lbl x={right ? g.pw - 16 : 16} y={g.y(hi) - 14} text={label} color={labelColor ?? C.ink} size={30} anchor={right ? "end" : "start"} /> : null}
    </g>
  );

// Đường nối các điểm [nến, giá], vẽ dần theo p (nhãn, mũi tên chạy theo đầu nét).
const partial = (xy: readonly (readonly [number, number])[], p: number) => {
  const seg = xy.slice(1).map((q, k) => Math.hypot(q[0] - xy[k][0], q[1] - xy[k][1]));
  let left = p * seg.reduce((a, b) => a + b, 0);
  const out: [number, number][] = [[xy[0][0], xy[0][1]]];
  for (let k = 0; k < seg.length && left > 0; k++) {
    const f = Math.min(1, left / seg[k]);
    out.push([xy[k][0] + (xy[k + 1][0] - xy[k][0]) * f, xy[k][1] + (xy[k + 1][1] - xy[k][1]) * f]);
    left -= seg[k];
  }
  return out;
};
const Trail = ({ g, pts, p, color, dash = true, w = 5 }: { readonly g: Geo; readonly pts: readonly (readonly [number, number])[]; readonly p: number; readonly color: string; readonly dash?: boolean; readonly w?: number }) =>
  p <= 0 ? null : (
    <polyline points={partial(pts.map(([i, v]) => [g.x(i), g.y(v)] as const), p).map((q) => q.join(",")).join(" ")} fill="none" stroke={color} strokeWidth={w} strokeDasharray={dash ? "16 12" : undefined} strokeLinecap="round" strokeLinejoin="round" />
  );

// ── Dữ liệu và sân khấu chart ───────────────────────────
const H4 = h4.map((x) => x.b as unknown as Ohlc);
const E4 = h4.map((x, i) => [i, x.ema] as const);
const D1 = d1.map((x) => x.b as unknown as Ohlc);
const E1 = d1.map((x, i) => [i, x.ema] as const);
// Nến 4 giờ: 6 nến một ngày, nến đầu ngày lúc 5h sáng giờ VN (0031 nến 44 = sáng 25/11).
const DAYS = ["T4 25/11", "T5 26/11", "T6 27/11", "T2 30/11", "T3 1/12", "T4 2/12", "T5 3/12", "T6 4/12"];
const t4 = (i: number) => (i % 6 === 0 ? (DAYS[i / 6] ?? null) : null);
const t1 = (i: number) => (i === 0 || d1[i]?.d.slice(5, 7) !== d1[i - 1]?.d.slice(5, 7) ? (d1[i] ? `Tháng ${+d1[i].d.slice(5, 7)}` : null) : null);
// Mốc nến 4 giờ (xem bảng in từ nen.py): đáy 25/11, đỉnh hồi 27/11, đáy tuần sáng thứ Tư, nến đóng trên 3.690, đỉnh thứ Năm, đáy thứ Sáu, nến cuối.
const A_ = { low0: 4, peak0: 14, low1: 31, cross: 38, thu: 39, low2: 44, last: H4.length - 1 };
// Mốc nến ngày: bốn đỉnh 25/8, 3/9, 18/9, 9/11; nến gãy 18/11; đáy 25/11; nến thứ Sáu.
const B_ = { p1: 16, p2: 23, p3: 33, p4: 69, brk: 76, low: 81, last: D1.length - 1 };

const VA: View = { i0: -1, i1: 52, lo: 3380, hi: 3900 }; // trần 3.900: chừa chỗ thẻ SJC góc trái trên
const VB: View = { i0: -2, i1: 93, lo: 3330, hi: 4800 };
const CW = 1760;
const CH = 892;

// Khung sân khấu chart: dòng chip trên (76 px), chart dưới; overlay = lớp thẻ phủ vùng chart (flex bên trong).
const Stage = ({ head, chart, overlay }: { readonly head?: ReactNode; readonly chart: ReactNode; readonly overlay?: ReactNode }) => (
  <AbsoluteFill style={{ background: C.bg }}>
    <div style={{ display: "flex", flexDirection: "column", gap: 24, padding: "48px 80px 40px", height: "100%", boxSizing: "border-box" }}>
      <div style={{ height: 76, display: "flex", alignItems: "center", gap: 20 }}>{head}</div>
      <div style={{ position: "relative", flex: 1 }}>
        {chart}
        {overlay ? <AbsoluteFill style={{ display: "flex", alignItems: "flex-start", padding: 32 }}>{overlay}</AbsoluteFill> : null}
      </div>
    </div>
  </AbsoluteFill>
);
const Title = ({ text }: { readonly text: string }) => <div style={tx(32, C.soft, 600)}>{text}</div>;

const ChartA = ({ view, n, draw, width = CW }: { readonly view: View; readonly n?: number; readonly draw?: (g: Geo) => ReactNode; readonly width?: number }) => (
  <ViewChart data={H4} width={width} height={CH} view={view} n={n} times={t4} colors={K} draw={draw} />
);
const ChartB = ({ view, draw }: { readonly view: View; readonly draw?: (g: Geo) => ReactNode }) => (
  <ViewChart data={D1} width={CW} height={CH} view={view} times={t1} colors={K} draw={draw} />
);

// ── Cảnh ────────────────────────────────────────────────
// B00 · Cold open: nến mọc nhanh từ đáy 3.427, chậm lại quanh vạch 3.690 (camera đẩy vào), nhanh tới 3.795, chớp nến cuối.
const Cold = () => {
  const { T } = useT();
  const n = interpolate(T, [0, 4, 7, 9.5], [5, 36, 40, H4.length], clamp);
  const view = viewAt(T, [[0, VA], [4.2, VA], [5.2, { i0: 24, i1: 46, lo: 3560, hi: 3800 }], [7, { i0: 24, i1: 46, lo: 3560, hi: 3800 }], [8.4, VA]]);
  const flash = interpolate(T, [9.5, 9.8, 10.6], [0, 1, 0.85], clamp);
  return (
    <>
      <Stage
        head={<Title text="Vàng thế giới · XAU/USD · nến 4 giờ" />}
        chart={<ChartA view={view} n={n} draw={(g) => (<>
          <HL g={g} v={3690} p={1} color={C.gold} dash label="3.690" />
          <Ring g={g} i={A_.last} v={3794.59} p={flash} color={C.up} />
        </>)} />}
      />
      <Sfx at={5.9} src={impact} volume={0.4} />
    </>
  );
};

// B01 nhịp 1–2 · Cả tuần, khoanh đáy và nến đóng; thẻ SJC trượt vào góc trái.
const B01Week = () => {
  const { T, S } = useT();
  return (
    <Stage
      head={<><Chip text="+3,9% tuần này" p={pr(T, 0.3)} color={C.up} solid /><Title text="Vàng thế giới · XAU/USD · nến 4 giờ" /></>}
      chart={<ChartA view={VA} draw={(g) => (<>
        <Ring g={g} i={A_.low1} v={3569.8} p={pr(T, S(2) + 1.5, 0.6)} color={C.up} label="3.570 · Thấp nhất · sáng thứ Tư" />
        <Ring g={g} i={A_.last} v={3794.59} p={pr(T, S(2) + 6, 0.6)} color={C.up} label="3.795 · Đóng cửa tuần" above anchor="end" />
      </>)} />}
      overlay={
        <In p={pr(T, S(3) + 0.2, 0.6)} dy={-30}>
          <Card>
            <div style={tx(30, C.soft, 600)}>Vàng miếng SJC · chiều 4/12</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
              <div style={tx(96, C.ink, 800)}>135,5</div>
              <div style={tx(34, C.soft, 600)}>triệu đồng/lượng, bán ra</div>
            </div>
            <div style={tx(32, C.gold, 700)}>Tuần trước: 136 · gần như đứng yên</div>
          </Card>
        </In>
      }
    />
  );
};

// B01 nhịp 5–8 · Hai tín hiệu của tập trước, tick khi lời đọc "cả hai đều đã xuất hiện".
const Mini = ({ kind }: { readonly kind: 1 | 2 }) =>
  kind === 1 ? (
    <svg width={460} height={220}>
      <polyline points="10,40 110,190 210,90 300,150 400,40 450,20" fill="none" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
      <circle cx={110} cy={190} r={18} fill="none" stroke={C.up} strokeWidth={6} />
      <circle cx={300} cy={150} r={18} fill="none" stroke={C.up} strokeWidth={6} />
      <line x1={110} y1={190} x2={300} y2={150} stroke={C.up} strokeWidth={5} strokeDasharray="12 9" />
    </svg>
  ) : (
    <svg width={460} height={220}>
      <line x1={0} x2={460} y1={100} y2={100} stroke={C.gold} strokeWidth={6} strokeDasharray="16 10" />
      <polyline points="10,200 120,130 200,170 330,60 450,20" fill="none" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
      <text x={6} y={84} fill={C.gold} fontSize={30} fontWeight={800} fontFamily={neon.font}>3.690</text>
    </svg>
  );
const Signal = ({ n, label, kind, p, tick }: { readonly n: string; readonly label: string; readonly kind: 1 | 2; readonly p: number; readonly tick: number }) => (
  <In p={p} style={{ flex: 1, display: "flex" }}>
    <Card color={tick > 0.5 ? C.up : C.line} style={{ flex: 1, alignItems: "center", gap: 28 }}>
      <Mini kind={kind} />
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div style={tx(48, C.gold, 800)}>{n}</div>
        <div style={tx(46, C.ink, 800)}>{label}</div>
        <div style={{ width: 64, height: 64, borderRadius: 32, background: C.up, display: "flex", alignItems: "center", justifyContent: "center", opacity: tick, transform: `scale(${0.6 + 0.4 * tick})` }}>
          <div style={tx(40, "#fff", 800)}>✓</div>
        </div>
      </div>
    </Card>
  </In>
);
const B01Signals = () => {
  const { T, S } = useT();
  return (
    <Page kicker="Tuần trước mình chờ" title="Hai tín hiệu">
      <div style={{ display: "flex", gap: 48 }}>
        <Signal n="1" kind={1} label="Đáy sau cao hơn" p={pr(T, S(6), 0.6)} tick={pr(T, S(8) + 0.3, 0.35)} />
        <Signal n="2" kind={2} label="Vượt đỉnh 3.690" p={pr(T, S(7), 0.6)} tick={pr(T, S(8) + 0.8, 0.35)} />
      </div>
    </Page>
  );
};

// B01 nhịp 9 · Câu hỏi, giữ 3 giây (nhạc lên ở Video.tsx).
const B01Question = () => {
  const { S, T } = useT();
  const z = interpolate(T, [S(9), S(9) + 5.5], [1, 1.05], clamp);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `scale(${z})` }}>
      <Big at={S(9)} rows={[["Vàng đã"], ["quay đầu tăng?", C.gold]]} size={140} />
    </div>
  );
};

// B02 · Đầu tuần: thẻ đô la, ISM; rồi chart tới đáy sáng thứ Tư (n = 32: chưa lộ phần sau của tuần).
const B02Cards = () => {
  const { T, S } = useT();
  return (
    <Page kicker="Đầu tuần · 30/11–1/12" title="Đô la mạnh, kinh tế Mỹ còn khỏe">
      <div style={{ display: "flex", gap: 48 }}>
        <Stat big="+2,4%" label="Đô la tăng trong tháng 11" p={pr(T, S(2), 0.6)} color={C.down} />
        <Stat big="55,4" label="Chỉ số sản xuất ISM · phần việc làm cao nhất 4 năm" p={pr(T, S(3), 0.6)} />
      </div>
    </Page>
  );
};
const B02Chart = () => {
  const { T, S } = useT();
  const view = viewAt(T, [[S(4), VA], [S(4) + 1.2, { i0: 12, i1: 40, lo: 3540, hi: 3730 }]]);
  return (
    <Stage
      head={<Chip text="Cược Fed tăng lãi suất → vàng lùi" p={pr(T, S(4) + 0.6)} color={C.down} />}
      chart={<ChartA view={view} n={32} draw={(g) => <Ring g={g} i={A_.low1} v={3569.8} p={pr(T, S(4) + 4.6, 0.6)} color={C.down} label="3.570" />} />}
    />
  );
};

// B03 · Tiền rời tiền mã hoá → vàng; nến thứ Năm xuyên 3.690.
const Spark = ({ pts, p, color }: { readonly pts: readonly (readonly [number, number])[]; readonly p: number; readonly color: string }) => (
  <svg width={480} height={240}>
    <polyline points={partial(pts.map(([x, y]) => [x * 480, 16 + y * 208] as const), p).map((q) => q.join(",")).join(" ")} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const B03Crypto = () => {
  const { T, S } = useT();
  const arrow = pr(T, S(4), 0.6);
  return (
    <Page kicker="Thứ Năm · 3/12" title="Tiền rời tiền mã hoá">
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        <In p={pr(T, S(2) + 0.4, 0.6)} style={{ flex: 1, display: "flex" }}>
          <Card style={{ flex: 1, alignItems: "center" }}>
            <div style={tx(48, C.ink, 800)}>Tiền mã hoá</div>
            <Spark p={pr(T, S(2) + 0.8, 4)} color={C.down} pts={[[0, 0.1], [0.15, 0.2], [0.25, 0.12], [0.4, 0.4], [0.5, 0.33], [0.65, 0.62], [0.78, 0.55], [1, 0.95]]} />
            <In p={pr(T, S(3))} dy={12}><div style={tx(40, C.down, 800)}>Bitcoin thấp nhất 2 năm</div></In>
          </Card>
        </In>
        <svg width={160} height={80} style={{ opacity: arrow }}>
          <line x1={10} y1={40} x2={10 + 120 * arrow} y2={40} stroke={C.gold} strokeWidth={10} strokeLinecap="round" />
          <polygon points={`${110 + 30 * arrow},14 ${150},40 ${110 + 30 * arrow},66`} fill={C.gold} />
        </svg>
        <In p={pr(T, S(4) + 0.4, 0.6)} style={{ flex: 1, display: "flex" }}>
          <Card color={C.gold} style={{ flex: 1, alignItems: "center" }}>
            <div style={tx(48, C.gold, 800)}>Vàng</div>
            <Spark p={pr(T, S(4) + 0.8, 1.6)} color={C.gold} pts={[[0, 0.8], [0.2, 0.72], [0.35, 0.78], [0.55, 0.5], [0.7, 0.42], [1, 0.08]]} />
            <div style={tx(40, C.gold, 800)}>Một phần tiền tìm về</div>
          </Card>
        </In>
      </div>
    </Page>
  );
};
const B03Chart = () => {
  const { T, S } = useT();
  const n = interpolate(T, [S(5), S(5) + 4], [36, 42], clamp);
  return (
    <Stage
      head={<><Chip text="+3% · Thứ Năm 3/12" p={pr(T, S(5) + 1)} color={C.up} solid /><Chip text="Cao nhất kể từ 18/11" p={pr(T, S(5) + 4.6)} /></>}
      chart={<ChartA view={{ i0: 22, i1: 50, lo: 3560, hi: 3820 }} n={n} draw={(g) => (<>
        <HL g={g} v={3690} p={1} color={C.gold} dash label="3.690" />
        <Ring g={g} i={A_.thu} v={3778.6} p={pr(T, S(5) + 4.6, 0.6)} color={C.up} label="3.780" above />
      </>)} />}
    />
  );
};

// B04 · Thứ Sáu: rơi về 3.630 (nhịp 1), thẻ việc làm (nhịp 3), bật lên đóng sát đỉnh (nhịp 6). Hai nhịp chart dùng chung cảnh.
const B04Chart = () => {
  const { T, S } = useT();
  const n = interpolate(T, [0.5, 4, S(6), S(6) + 3], [42, 45, 45, H4.length], clamp);
  const up = pr(T, S(6) + 3, 0.8);
  return (
    <Stage
      head={T < S(6) ? (<><Chip text="Sáng thứ Sáu · −2%" p={pr(T, 0.4)} color={C.down} solid /><Chip text="OpenAI trượt mục tiêu doanh thu → bán vàng bù lỗ" p={pr(T, S(2))} /></>) : (<><Chip text="Việc làm yếu → vàng bật lên" p={pr(T, S(6))} color={C.up} solid /><Chip text="Đóng cửa sát đỉnh · 3.795" p={pr(T, S(6) + 3.2)} /></>)}
      chart={<ChartA view={{ i0: 26, i1: 56, lo: 3580, hi: 3830 }} n={n} draw={(g) => {
        const x = g.x(A_.last) + g.step * 1.6;
        return (<>
          <Ring g={g} i={A_.low2} v={3630.72} p={pr(T, 4.4, 0.6)} color={C.down} label="3.630" />
          {up > 0 ? (<g opacity={up}>
            <line x1={x} x2={x} y1={g.y(3630.72)} y2={g.y(3630.72) - (g.y(3630.72) - g.y(3794.59)) * up} stroke={C.up} strokeWidth={6} />
            <line x1={x - 18} x2={x + 18} y1={g.y(3630.72)} y2={g.y(3630.72)} stroke={C.up} strokeWidth={6} />
            <line x1={x - 18} x2={x + 18} y1={g.y(3794.59)} y2={g.y(3794.59)} stroke={C.up} strokeWidth={6} opacity={up > 0.98 ? 1 : 0} />
            <Lbl x={x + 26} y={(g.y(3630.72) + g.y(3794.59)) / 2 + 14} text="+164 USD" color={C.up} size={40} anchor="start" />
          </g>) : null}
        </>);
      }} />}
    />
  );
};
const B04Jobs = () => {
  const { T, S } = useT();
  const a = pr(T, S(4), 0.8);
  const b = pr(T, S(4) + 1.4, 0.5);
  const Col = ({ label, value, h, color, p }: { readonly label: string; readonly value: string; readonly h: number; readonly color: string; readonly p: number }) => (
    <div style={{ width: 380, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
      <div style={{ ...tx(84, color, 800), opacity: p }}>{value}</div>
      <svg width={380} height={420}>
        <line x1={0} x2={380} y1={320} y2={320} stroke={C.ink} strokeWidth={4} />
        <rect x={90} width={200} y={h >= 0 ? 320 - h * p : 320} height={Math.abs(h) * p} fill={color} />
      </svg>
      <div style={tx(40, C.soft, 700)}>{label}</div>
    </div>
  );
  return (
    <Page kicker="20:30 thứ Sáu · giờ Việt Nam" title="Việc làm Mỹ tháng 11">
      <div style={{ display: "flex", justifyContent: "center", gap: 160 }}>
        <Col label="Dự báo" value="+90.000" h={290} color={C.up} p={a} />
        <Col label="Thực tế" value="−6.000" h={-26} color={C.down} p={b} />
      </div>
      <In p={pr(T, S(5))} style={{ alignSelf: "center" }}><div style={tx(40, C.ink, 700)}>Tháng 10 sửa giảm: 165.000 → 144.000</div></In>
      <Sfx at={S(4) + 1.4} src={impact} />
    </Page>
  );
};

// B05 · Ba bậc "lần tăng lãi suất năm sau", bậc ba rơi: 3 → 2; lãi suất kỳ vọng thấp hơn có lợi cho vàng.
const B05Rates = () => {
  const { T, S } = useT();
  const fall = pr(T, S(4) + 0.3, 0.7);
  return (
    <Page title="Vì sao tin xấu của Mỹ lại tốt cho vàng?">
      <In p={pr(T, S(2))}><div style={tx(40, C.soft, 600)}>Năm nay Fed đang tăng lãi suất vì lạm phát còn cao</div></In>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 120 }}>
        <div style={{ width: 760, display: "flex", flexDirection: "column", gap: 90 }}>
          <div style={{ height: 380, display: "flex", alignItems: "flex-end", gap: 28 }}>
            {[1, 2, 3].map((k) => {
              const p = pr(T, S(3) + 0.25 * k, 0.5);
              const out = k === 3 ? fall : 0;
              return (
                <div key={k} style={{ width: 220, height: 120 + 110 * (k - 1), background: k === 3 && out > 0 ? C.soft : C.gold, borderRadius: 16, opacity: p * (1 - 0.8 * out), transform: `translateY(${(1 - p) * 40 + out * 50}px) rotate(${out * 8}deg)`, display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: 20, boxSizing: "border-box" }}>
                  <div style={tx(64, "#fff", 800)}>{k}</div>
                </div>
              );
            })}
          </div>
          <In p={pr(T, S(3) + 0.8)}><div style={{ ...tx(34, C.soft, 600), ...wrap }}>Số lần Fed tăng lãi suất năm sau, thị trường đặt cược</div></In>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 32, paddingBottom: 60 }}>
          <In p={pr(T, S(4), 0.6)}><div style={tx(150, C.ink, 800)}>3 → 2</div></In>
          <Chip text="Lãi suất kỳ vọng ↓" p={pr(T, S(5))} color={C.down} />
          <Chip text="Giữ vàng bớt thiệt ↑" p={pr(T, S(5) + 1.6)} color={C.up} />
        </div>
      </div>
    </Page>
  );
};

// B06 · Gió ngược; câu chốt "nhịp hồi".
const B06Wind = () => {
  const { T, S } = useT();
  return (
    <Page kicker="Nhưng" title="Gió ngược vẫn còn">
      <div style={{ display: "flex", gap: 40 }}>
        <Stat big="+0,25" label="Fed gần như chắc chắn tăng lãi suất · 9/12" p={pr(T, S(2), 0.6)} color={C.down} />
        <Stat big="~5%" label="Lợi suất trái phiếu Mỹ 10 năm" p={pr(T, S(3), 0.6)} color={C.down} />
        <Stat big="~2 năm" label="Đô la sắp có chuỗi tuần tăng dài nhất" p={pr(T, S(4), 0.6)} color={C.down} />
      </div>
    </Page>
  );
};
const B06Verdict = () => {
  const { S } = useT();
  return <Big at={S(5) + 0.4} rows={[["Vẫn là nhịp hồi,"], ["chưa phải xu hướng tăng", C.gold]]} size={100} />;
};

// B07 · Kỹ thuật 4 giờ: ba đáy, ba đỉnh cao dần, EMA20.
const B07Tech = () => {
  const { T, S } = useT();
  const lows: [number, number, string, number][] = [[A_.low0, 3427, "3.427", 3], [A_.low1, 3569.8, "3.570", 5], [A_.low2, 3630.72, "3.630", 7]];
  const highs: [number, number, string, number][] = [[A_.peak0, 3684.1, "3.690", 2.4], [A_.thu, 3778.6, "3.780", 4.2], [A_.last, 3796.83, "3.797", 6]];
  return (
    <Stage
      head={<><Chip text="Đáy cao dần" p={pr(T, S(2) + 7.4)} color={C.up} /><Chip text="Đỉnh cao dần" p={pr(T, S(3) + 6.4)} color={C.gold} /><Chip text="Cấu trúc tăng ngắn hạn" p={pr(T, S(5))} color={C.up} solid /></>}
      chart={<ChartA view={VA} draw={(g) => (<>
        <Trail g={g} pts={E4.slice(10)} p={pr(T, S(4), 1.4)} color={C.blue} dash={false} w={5} />
        {pr(T, S(4) + 1.2) > 0 ? <Lbl x={g.x(A_.last) + 10} y={g.y(E4[A_.last][1]) + 44} text="EMA20" color={C.blue} anchor="start" p={pr(T, S(4) + 1.2)} /> : null}
        <Trail g={g} pts={lows.map(([i, v]) => [i, v] as const)} p={pr(T, S(2) + 7.2, 0.8)} color={C.up} />
        <Trail g={g} pts={highs.map(([i, v]) => [i, v] as const)} p={pr(T, S(3) + 6.4, 0.8)} color={C.gold} />
        {lows.map(([i, v, l, at]) => <Ring key={i} g={g} i={i} v={v} p={pr(T, S(2) + at, 0.5)} color={C.up} label={l} />)}
        {highs.map(([i, v, l, at]) => <Ring key={i} g={g} i={i} v={v} p={pr(T, S(3) + at, 0.5)} color={C.gold} label={l} above anchor={i === A_.last ? "end" : "middle"} />)}
      </>)} />}
    />
  );
};

// B08 · Khung ngày: EMA20, nến thứ Sáu râu dưới dài.
const Z1: View = { i0: 62, i1: 92, lo: 3380, hi: 4200 };
const B08Daily = () => {
  const { T, S } = useT();
  const view = viewAt(T, [[0.2, VB], [1.8, Z1]]);
  const wick = pr(T, S(2) + 0.3, 0.7);
  return (
    <Stage
      head={<><Title text="Nến ngày" /><Chip text="Lần đầu đóng cửa trên EMA20 kể từ 10/11" p={pr(T, 2.4)} color={C.blue} /><Chip text="Râu dưới > 160 USD" p={pr(T, S(2) + 0.5)} color={C.up} /><Chip text="Tín hiệu tốt" p={pr(T, S(4))} color={C.up} solid /></>}
      chart={<ChartB view={view} draw={(g) => {
        const [, h, l] = D1[B_.last];
        return (<>
          <Trail g={g} pts={E1.slice(40)} p={pr(T, 1.6, 1.6)} color={C.blue} dash={false} />
          {pr(T, 3) > 0 ? <Lbl x={g.x(B_.last) - 30} y={g.y(E1[B_.last][1]) - 60} text="EMA20 ngày 3.747" color={C.blue} anchor="end" p={pr(T, 3)} /> : null}
          {wick > 0 ? (<g opacity={wick}>
            <ellipse cx={g.x(B_.last)} cy={(g.y(h) + g.y(l)) / 2} rx={g.step * 1.1} ry={(g.y(l) - g.y(h)) / 2 + 24} fill="none" stroke={C.up} strokeWidth={6} />
          </g>) : null}
          <HL g={g} v={3630.72} p={pr(T, S(3), 0.8)} color={C.down} dash label="3.630 · bị bán xuống rồi được gom lại" />
        </>);
      }} />}
    />
  );
};

// B09 · Lùi ra từ tháng 8: bốn đỉnh thấp dần, Fibonacci, dải cản 3.870–3.880.
const Z2: View = { i0: 56, i1: 93, lo: 3330, hi: 4260 };
const FIB: [number, string][] = [[3427, "0% · 3.427"], [3703, "38,2% · 3.703"], [3789, "50% · 3.789"], [3874, "61,8% · 3.874"], [4150, "100% · 4.150"]];
const B09Big = () => {
  const { T, S } = useT();
  const view = viewAt(T, [[0, Z1], [2, VB], [S(2), VB], [S(2) + 1.4, Z2]]);
  const peaks: [number, number, string, number][] = [[B_.p1, 4690, "4.690", 4.6], [B_.p2, 4500.5, "4.500", 6.4], [B_.p3, 4399.8, "4.400", 7.9], [B_.p4, 4150, "4.150", 9.4]];
  const slope = (4150 - 4690) / (B_.p4 - B_.p1);
  const late = T >= S(3);
  return (
    <Stage
      head={late ? (<>
        <Chip text="Cản 3.870–3.880" p={pr(T, S(3) + 0.4)} color={C.gold} solid />
        <Chip text="Fibo 61,8%" p={pr(T, S(4))} color={C.gold} />
        <Chip text="Vùng giao dịch dày tuần trước" p={pr(T, S(5) + 2)} color={C.gold} />
        <Chip text="Gãy 18/11" p={pr(T, S(5) + 5.2)} color={C.gold} />
      </>) : (<>
        <Title text="Nến ngày" />
        <Chip text="Đỉnh thấp dần" p={pr(T, 10.2)} color={C.down} solid />
        <Chip text="Mới hồi đúng 50%" p={pr(T, S(2) + 3.6)} color={C.gold} />
      </>)}
      chart={<ChartB view={view} draw={(g) => (<>
        <Band g={g} lo={3870} hi={3880} p={pr(T, S(3) + 0.4, 0.6)} color={C.goldBand} />
        {FIB.map(([v, l], k) => {
          const hot = v === 3789;
          return <HL key={v} g={g} v={v} p={pr(T, S(2) + 1.2 + k * 0.3, 0.6) * (late && !hot && v !== 3874 ? 0.35 : 1)} color={hot ? C.gold : C.soft} w={hot ? 5 : 3} dash={!hot} label={l} right />;
        })}
        <Trail g={g} pts={[[B_.p1, 4690], [B_.p4 + 23, 4150 + slope * 23]]} p={pr(T, 10.2, 1.2)} color={C.down} />
        {peaks.map(([i, v, l, at]) => <Ring key={i} g={g} i={i} v={v} p={pr(T, at, 0.5)} color={C.down} label={l} above />)}
        <Ring g={g} i={B_.brk} v={3800} p={pr(T, S(5) + 5.2, 0.5)} color={C.gold} label="18/11" above />
      </>)} />}
    />
  );
};

// B10 · Ba mức hỗ trợ trên chart 4 giờ.
const B10Support = () => {
  const { T, S } = useT();
  const view = viewAt(T, [[0, VA], [1.2, { i0: 16, i1: 52, lo: 3560, hi: 3830 }]]);
  return (
    <Stage
      head={T < S(5) ? <Title text="Bên dưới: ba mức hỗ trợ" /> : <Chip text="Thủng 3.630 = hết chuỗi đáy cao dần" p={pr(T, S(5))} color={C.down} solid />}
      chart={<ChartA view={view} draw={(g) => (<>
        <HL g={g} v={3750} p={pr(T, S(2), 0.8)} color={C.blue} label="3.750 · EMA20 ngày" />
        <Band g={g} lo={3690} hi={3700} p={pr(T, S(3), 0.6)} color={tint(C.up, 0.3)} label="3.690–3.700 · đỉnh cũ thành hỗ trợ" labelColor={C.up} />
        <HL g={g} v={3630.72} p={pr(T, S(4), 0.8)} color={C.down} w={5} label="3.630 · đáy thứ Sáu" />
      </>)} />}
    />
  );
};

// B11 · Lịch tuần sau: 5 ô bằng nhau, thứ Năm sáng; chi tiết thứ Năm bên dưới.
const DAYS_NEXT = [["T2", "7/12"], ["T3", "8/12"], ["T4", "9/12"], ["T5", "10/12"], ["T6", "11/12"]];
const Row = ({ time, text, p, color = C.ink }: { readonly time: string; readonly text: string; readonly p: number; readonly color?: string }) => (
  <In p={p} style={{ display: "flex", alignItems: "baseline", gap: 28 }}>
    <div style={{ ...tx(72, color, 800), width: 220 }}>{time}</div>
    <div style={tx(44, C.ink, 700)}>{text}</div>
  </In>
);
const B11Calendar = () => {
  const { T, S } = useT();
  const hot = pr(T, 1.4, 0.6);
  return (
    <Page kicker="Tuần sau · giờ Việt Nam" title="Hai tin lớn, cùng rơi vào thứ Năm">
      <div style={{ display: "flex", gap: 24 }}>
        {DAYS_NEXT.map(([d, date], k) => {
          const on = k === 3;
          return (
            <div key={d} style={{ flex: 1, height: 150, borderRadius: 24, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, border: `4px solid ${on ? tint(C.gold, 0.2 + 0.8 * hot) : C.line}`, background: on ? tint(C.gold, 0.12 * hot) : "#fff" }}>
              <div style={tx(40, on && hot > 0.5 ? C.gold : C.soft, 800)}>{d}</div>
              <div style={tx(36, C.ink, 700)}>{date}</div>
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <Row time="2:00" text="Fed công bố lãi suất" p={pr(T, S(2))} color={C.gold} />
        <In p={pr(T, S(3))} style={{ display: "flex", gap: 20, paddingLeft: 248 }}>
          <Chip text="+0,25 đã nằm trong giá" p={1} />
          <Chip text="Cần nghe: năm sau tăng mấy lần?" p={pr(T, S(4))} color={C.gold} solid />
        </In>
        <Row time="20:30" text="Lạm phát CPI tháng 11 · dự báo đi ngang" p={pr(T, S(5))} color={C.gold} />
      </div>
    </Page>
  );
};

// B12 · Hai kịch bản: chart thu nhỏ bên trái, hai thẻ bên phải.
const B12Paths = () => {
  const { T, S } = useT();
  const last = 3794.59;
  const Scen = ({ head, target, color, p }: { readonly head: string; readonly target: string; readonly color: string; readonly p: number }) => (
    <In p={p} style={{ display: "flex" }}>
      <Card color={color} style={{ flex: 1, background: tint(color, 0.06) }}>
        <div style={{ ...tx(40, C.ink, 800), ...wrap }}>{head}</div>
        <div style={tx(76, color, 800)}>{target}</div>
      </Card>
    </In>
  );
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 24, padding: "48px 80px 40px", height: "100%", boxSizing: "border-box" }}>
        <div style={{ height: 76, display: "flex", alignItems: "center" }}><div style={tx(56, C.ink, 800)}>Hai kịch bản tuần sau</div></div>
        <div style={{ flex: 1, display: "flex", gap: 48 }}>
          <ChartA width={1080} view={{ i0: 14, i1: 62, lo: 3560, hi: 3990 }} draw={(g) => (<>
            <HL g={g} v={3880} p={pr(T, 0.5, 0.8)} color={C.gold} dash label="3.880" />
            <Band g={g} lo={3910} hi={3930} p={pr(T, S(2))} color={tint(C.up, 0.3)} label="3.910–3.930" labelColor={C.up} />
            <Trail g={g} pts={[[A_.last, last], [52, 3888], [57, 3920]]} p={pr(T, 1, 1.6)} color={C.up} w={6} />
            <Band g={g} lo={3690} hi={3750} p={pr(T, S(3) + 3)} color={tint(C.down, 0.18)} label="3.690–3.750" labelColor={C.down} />
            <Trail g={g} pts={[[A_.last, last], [52, 3745], [57, 3705]]} p={pr(T, S(3) + 1, 1.6)} color={C.down} w={6} />
            <HL g={g} v={3630.72} p={pr(T, S(4), 0.8)} color={C.ink} w={4} label="Giữ 3.630 → nhịp hồi còn nguyên" right below />
          </>)} />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 40 }}>
            <Scen head="Fed ít tăng + lạm phát mềm" target="→ 3.910–3.930" color={C.up} p={pr(T, 0.6, 0.6)} />
            <Scen head="Fed cứng rắn hoặc lạm phát nóng" target="→ 3.690–3.750" color={C.down} p={pr(T, S(3) + 0.4, 0.6)} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// B13 · Quan điểm: dải 3.830–3.880, nến ngày minh hoạ nét đứt đóng trên 3.880.
const B13View = () => {
  const { T, S } = useT();
  const fake = pr(T, S(2) + 0.6, 0.8);
  return (
    <Stage
      head={T < S(2) ? <Chip text="Mình nghiêng về: đi ngang hoặc thử 3.830–3.880" p={pr(T, 0.8)} color={C.gold} /> : (<>
        <Chip text="Đóng cửa ngày > 3.880 = đổi xu hướng" p={pr(T, S(2) + 0.4)} color={C.up} solid />
        <Chip text="Trước đó: nhịp hồi trong xu hướng giảm" p={pr(T, S(3))} />
      </>)}
      chart={<ChartB view={{ i0: 60, i1: 98, lo: 3380, hi: 4120 }} draw={(g) => {
        const x = g.x(B_.last + 2);
        const w = g.step * 0.64;
        return (<>
          <Band g={g} lo={3830} hi={3880} p={pr(T, 0.8, 0.6)} color={C.goldBand} label="3.830–3.880" labelColor={C.gold} right />
          {fake > 0 ? (<g opacity={fake}>
            <line x1={x} x2={x} y1={g.y(3935)} y2={g.y(3780)} stroke={C.up} strokeWidth={4} strokeDasharray="8 6" />
            <rect x={x - w / 2} y={g.y(3910)} width={w} height={g.y(3795) - g.y(3910)} fill={tint(C.up, 0.12)} stroke={C.up} strokeWidth={4} strokeDasharray="10 7" />
            <Lbl x={x} y={g.y(3935) - 20} text="?" color={C.up} size={64} />
          </g>) : null}
        </>);
      }} />}
    />
  );
};

// B14 · Kết: logo, lời nhắc, câu hỏi, thích/đăng ký.
const B14End = () => {
  const { T, S } = useT();
  return (
    <Page align="center">
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 48 }}>
        <In p={pr(T, 0)}><LogoKinhTe88 h={84} ink={C.ink} /></In>
        <In p={pr(T, 0.4)}><div style={tx(40, C.soft, 600)}>Phân tích cá nhân · không phải lời khuyên đầu tư</div></In>
        <In p={pr(T, S(2), 0.6)} dy={40}>
          <div style={{ display: "flex", gap: 28 }}>
            <div style={tx(128, C.ink, 800)}>Vàng vượt</div>
            <div style={tx(128, C.gold, 800)}>3.880?</div>
          </div>
        </In>
        <In p={pr(T, S(3))}><div style={tx(44, C.ink, 700)}>Bình luận cho mình biết nhé</div></In>
        <div style={{ display: "flex", gap: 24 }}>
          <Chip text="Thích" p={pr(T, S(4) + 1)} color={C.ink} solid />
          <Chip text="Đăng ký" p={pr(T, S(4) + 2.2)} color={C.down} solid />
        </div>
      </div>
    </Page>
  );
};

export const SCENES: Record<string, FC> = {
  "B00-1": Cold,
  "B01-1": B01Week, "B01-3": B01Week, "B01-5": B01Signals, "B01-9": B01Question,
  "B02-1": B02Cards, "B02-4": B02Chart,
  "B03-1": B03Crypto, "B03-5": B03Chart,
  "B04-1": B04Chart, "B04-3": B04Jobs, "B04-6": B04Chart,
  "B05-1": B05Rates, "B05-4": B05Rates,
  "B06-1": B06Wind, "B06-5": B06Verdict,
  "B07-1": B07Tech, "B07-3": B07Tech,
  "B08-1": B08Daily, "B08-2": B08Daily,
  "B09-1": B09Big, "B09-2": B09Big, "B09-3": B09Big, "B09-5": B09Big,
  "B10-1": B10Support, "B10-4": B10Support,
  "B11-1": B11Calendar, "B11-3": B11Calendar, "B11-5": B11Calendar,
  "B12-1": B12Paths, "B12-3": B12Paths,
  "B13-1": B13View, "B13-2": B13View,
  "B14-1": B14End, "B14-2": B14End, "B14-4": B14End,
};
