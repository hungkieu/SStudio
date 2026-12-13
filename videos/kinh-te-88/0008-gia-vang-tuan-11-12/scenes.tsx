// Cảnh của 0008 (bước 6). Khoá "Bxx-câu" khớp nhịp trong beats.ts; Video.tsx tra SCENES, thiếu thì hiện khung tạm.
// Cảnh tính theo giây trong CỤM (T), mốc câu S(i) lấy từ vo.json: nhiều nhịp liền nhau dùng chung một cảnh thì hình nối liền.
// Bốn sân khấu (script.md): A nến 4 giờ (xau-h4.json), B nến ngày (xau-d1.json), C thẻ tin, D ống nước dự trữ. Số trên hình theo ledger.json.
// Bố cục flex + gap; absolute chỉ cho lớp phủ cả khung. Hình vẽ (ống, cán cân, đồng hồ) là SVG trong khung cố định.
// ponytail: các khối chữ, thẻ, lớp vẽ chart chép gọn từ 0006/scenes.tsx; video giá vàng thứ ba dùng thì gom vào shared/.
import { createContext, useContext, type CSSProperties, type FC, type ReactNode } from "react";
import { AbsoluteFill, Html5Audio, interpolate, Sequence, useCurrentFrame } from "remotion";
import { ease } from "../../../shared/motion";
import { FONT } from "../../../shared/font";
import { chartLight, viewAt, ViewChart, type Geo, type Ohlc, type View } from "../../../shared/chart";
import { LogoKinhTe88 } from "../../../shared/brand/LogoKinhTe88";
import { PaperPerson } from "../../../shared/shots/intro/paperPerson";
import impact from "../../../shared/assets/audio/sfx-impact.wav";
import bankImg from "../../../shared/assets/img/quay-ngan-hang.png";
import bagImg from "../../../shared/assets/img/tui-tien.png";
import pumpImg from "../../../shared/assets/img/may-bom.png";
import h4 from "./assets/xau-h4.json";
import d1 from "./assets/xau-d1.json";

export const FPS = 30;
const K = { ...chartLight, font: FONT };
const C = { bg: "#ffffff", ink: K.ink, soft: K.muted, line: "#e5e7eb", up: K.up, down: K.down, gold: "#c99a06", blue: "#2563eb", water: "#3b82f6", band: "rgba(201,154,6,0.22)" };
const tint = (hex: string, a: number) => `${hex}${Math.round(a * 255).toString(16).padStart(2, "0")}`;

// ── Thời gian ────────────────────────────────────────────
export const BeatCtx = createContext<{ lines: readonly { i: number; start: number }[]; offset: number }>({ lines: [], offset: 0 });
const useT = () => {
  const f = useCurrentFrame();
  const { lines, offset } = useContext(BeatCtx);
  return { T: (f + offset) / FPS, S: (i: number) => lines.find((l) => l.i === i)?.start ?? 0, offset };
};
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pr = (T: number, at: number, len = 0.45) => interpolate(T, [at, at + len], [0, 1], { ...clamp, easing: ease.out });

const Sfx = ({ at, src, volume = 0.4 }: { readonly at: number; readonly src: string; readonly volume?: number }) => {
  const { offset } = useT();
  return (
    <Sequence from={Math.round(at * FPS) - offset} durationInFrames={2 * FPS} layout="none">
      <Html5Audio src={src} volume={volume} />
    </Sequence>
  );
};

// ── Chữ, thẻ ─────────────────────────────────────────────
const tx = (size: number, color = C.ink, weight = 700): CSSProperties => ({
  fontFamily: FONT, fontSize: size, fontWeight: weight, lineHeight: 1.18, letterSpacing: -size * 0.02, color, whiteSpace: "nowrap",
});
const wrap: CSSProperties = { whiteSpace: "normal" };
const row = (gap: number, extra?: CSSProperties): CSSProperties => ({ display: "flex", alignItems: "center", gap, ...extra });
const col = (gap: number, extra?: CSSProperties): CSSProperties => ({ display: "flex", flexDirection: "column", gap, ...extra });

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
  <div style={{ ...col(16), padding: "40px 48px", border: `3px solid ${color}`, borderRadius: 28, background: "#fff", boxShadow: "0 14px 40px rgba(17,24,39,0.07)", ...style }}>{children}</div>
);
const Stat = ({ big, label, p, color = C.ink, size = 120 }: { readonly big: string; readonly label: string; readonly p: number; readonly color?: string; readonly size?: number }) => (
  <In p={p} style={{ flex: 1, display: "flex" }}>
    <Card style={{ flex: 1 }}>
      <div style={tx(size, color, 800)}>{big}</div>
      <div style={{ ...tx(40, C.soft, 600), ...wrap }}>{label}</div>
    </Card>
  </In>
);
const Page = ({ kicker, title, children, align = "stretch" }: { readonly kicker?: string; readonly title?: string; readonly children: ReactNode; readonly align?: CSSProperties["alignItems"] }) => (
  <AbsoluteFill style={{ background: C.bg }}>
    <div style={{ ...col(40), padding: "72px 96px", height: "100%", boxSizing: "border-box" }}>
      {kicker || title ? (
        <div style={col(10)}>
          {kicker ? <div style={tx(34, C.gold, 700)}>{kicker}</div> : null}
          {title ? <div style={tx(68, C.ink, 800)}>{title}</div> : null}
        </div>
      ) : null}
      <div style={{ flex: 1, ...col(40), justifyContent: "center", alignItems: align }}>{children}</div>
    </div>
  </AbsoluteFill>
);
const Big = ({ rows, at = 0.1, size = 104 }: { readonly rows: readonly (readonly [string, string?])[]; readonly at?: number; readonly size?: number }) => {
  const { T } = useT();
  return (
    <Page align="center">
      <div style={{ ...col(18), alignItems: "center" }}>
        {rows.map(([t, color], k) => (
          <In key={t} p={pr(T, at + k * 0.35, 0.6)} dy={40}>
            <div style={tx(size, color ?? C.ink, 800)}>{t}</div>
          </In>
        ))}
      </div>
    </Page>
  );
};

// ── Lớp vẽ trên chart ───────────────────────────────────
type Anchor = "start" | "middle" | "end";
const Lbl = ({ x, y, text, color = C.ink, size = 32, anchor = "middle", p = 1 }: { readonly x: number; readonly y: number; readonly text: string; readonly color?: string; readonly size?: number; readonly anchor?: Anchor; readonly p?: number }) => (
  <text x={x} y={y} fill={color} fontSize={size} fontWeight={800} textAnchor={anchor} opacity={p} stroke="#fff" strokeWidth={10} strokeLinejoin="round" paintOrder="stroke" fontFamily={FONT}>
    {text}
  </text>
);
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
const Band = ({ g, lo, hi, p, color, label, labelColor, right = false, below = false }: { readonly g: Geo; readonly lo: number; readonly hi: number; readonly p: number; readonly color: string; readonly label?: string; readonly labelColor?: string; readonly right?: boolean; readonly below?: boolean }) =>
  p <= 0 ? null : (
    <g opacity={p}>
      <rect x={0} width={g.pw} y={g.y(hi)} height={Math.max(14, g.y(lo) - g.y(hi))} fill={color} />
      {label ? <Lbl x={right ? g.pw - 16 : 16} y={below ? g.y(lo) + 40 : g.y(hi) - 14} text={label} color={labelColor ?? C.ink} size={30} anchor={right ? "end" : "start"} /> : null}
    </g>
  );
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
const D1 = d1.map((x) => x.b as unknown as Ohlc);
// Nến 4 giờ: 6 nến một ngày, nến đầu ngày lúc 5h sáng giờ VN (nen.py). Nến 41 = 1h–5h sáng thứ Năm 10/12, giờ Fed công bố.
const DAYS = ["T3 1/12", "T4 2/12", "T5 3/12", "T6 4/12", "T2 7/12", "T3 8/12", "T4 9/12", "T5 10/12", "T6 11/12"];
const t4 = (i: number) => (i % 6 === 0 ? (DAYS[i / 6] ?? null) : null);
const t1 = (i: number) => (i === 0 || d1[i]?.d.slice(5, 7) !== d1[i - 1]?.d.slice(5, 7) ? (d1[i] ? `Tháng ${+d1[i].d.slice(5, 7)}` : null) : null);
// Mốc nến 4 giờ: đáy 2/12 (3.570), đáy 4/12 (3.629), đỉnh đầu tuần 3.823, nến Fed, đáy thứ Sáu, nến cuối.
const A_ = { low1: 7, low2: 20, mon: 24, fed0: 40, fed: 41, thu: 46, fri: 49, last: H4.length - 1 };
// Mốc nến ngày: đỉnh 25/8, 3/9, 18/9, 9/11; đáy 25/11; nến thứ Tư 9/12 (đỉnh Fed), nến thứ Năm 10/12 (nhấn chìm), nến cuối.
const B_ = { p1: 16, p2: 23, p3: 33, p4: 69, low: 81, wed: 90, thu: 91, last: D1.length - 1 };

const VA: View = { i0: -1, i1: 57, lo: 3540, hi: 3920 };
const VB: View = { i0: -2, i1: 96, lo: 3330, hi: 4800 };
const CW = 1760;
const CH = 892;

const Stage = ({ head, chart, overlay, right }: { readonly head?: ReactNode; readonly chart: ReactNode; readonly overlay?: ReactNode; readonly right?: boolean }) => (
  <AbsoluteFill style={{ background: C.bg }}>
    <div style={{ ...col(24), padding: "48px 80px 40px", height: "100%", boxSizing: "border-box" }}>
      <div style={{ height: 76, ...row(20) }}>{head}</div>
      <div style={{ position: "relative", flex: 1 }}>
        {chart}
        {overlay ? <AbsoluteFill style={{ display: "flex", alignItems: "flex-start", justifyContent: right ? "flex-end" : "flex-start", padding: right ? "32px 190px 32px 32px" : 32 }}>{overlay}</AbsoluteFill> : null}
      </div>
    </div>
  </AbsoluteFill>
);
const Title = ({ text }: { readonly text: string }) => <div style={tx(32, C.soft, 600)}>{text}</div>;
const TA = <Title text="Vàng thế giới · XAU/USD · nến 4 giờ" />;
const TB = <Title text="Vàng thế giới · XAU/USD · nến ngày" />;
const ChartA = ({ view, n, draw }: { readonly view: View; readonly n?: number; readonly draw?: (g: Geo) => ReactNode }) => (
  <ViewChart data={H4} width={CW} height={CH} view={view} n={n} times={t4} colors={K} draw={draw} />
);
const ChartB = ({ view, draw }: { readonly view: View; readonly draw?: (g: Geo) => ReactNode }) => (
  <ViewChart data={D1} width={CW} height={CH} view={view} times={t1} colors={K} draw={draw} />
);
// Hai vạch của tập trước (0006).
const Prev = ({ g, p }: { readonly g: Geo; readonly p: number }) => (
  <>
    <HL g={g} v={3880} p={p} color={C.down} dash label="3.880 · đổi xu hướng" />
    <HL g={g} v={3630} p={p} color={C.up} dash label="3.630" below />
  </>
);

// ── B00 · Cold open: nến đi ngang ~3.800, một cây vọt sát 3.880, bị đánh bật, rơi về 3.641, hồi 3.730.
export const COLD = 8;
const Cold = () => {
  const { T } = useT();
  const n = interpolate(T, [0, 2.6, 3.4, 4.0, 6.2, 7.2], [22, 41, 41.9, 42, 50, H4.length], clamp);
  const near: View = { i0: 26, i1: 56, lo: 3600, hi: 3920 };
  const view = viewAt(T, [[0, VA], [2.2, VA], [3.0, near], [5.6, near], [6.6, VA]]);
  return (
    <>
      <Stage head={TA} chart={<ChartA view={view} n={n} draw={(g) => (<>
        <HL g={g} v={3880} p={1} color={C.down} dash label="3.880" />
        <Ring g={g} i={A_.fed} v={3856} p={pr(T, 3.4, 0.4)} color={C.down} />
      </>)} />} />
      <Sfx at={3.4} src={impact} />
    </>
  );
};

// ── B01 ─────────────────────────────────────────────────
const B01Week = () => {
  const { T, S } = useT();
  return (
    <Stage
      head={<><Chip text="−1,7% cả tuần" p={pr(T, 0.3)} color={C.down} solid />{TA}</>}
      chart={<ChartA view={VA} draw={(g) => (<>
        <Prev g={g} p={pr(T, S(2), 0.8)} />
        <Ring g={g} i={A_.fed} v={3856} p={pr(T, S(3) + 1.5, 0.6)} color={C.down} label="~3.850 · Đỉnh tuần" above />
        <Ring g={g} i={A_.fri} v={3637} p={pr(T, S(4) + 0.3, 0.6)} color={C.up} label="3.641 · Đáy sáng thứ Sáu" anchor="end" />
        <Lbl x={g.x(A_.last) + 10} y={g.y(3728) - 36} text="3.730" color={C.ink} anchor="end" p={pr(T, S(4) + 2.5)} />
      </>)} />}
    />
  );
};
const B01Cards = () => {
  const { T } = useT();
  return (
    <Page kicker="Cùng một tuần">
      <div style={row(48, { alignItems: "stretch" })}>
        <Stat big="+0,25" label="Fed tăng lãi suất · thứ Năm 10/12" p={pr(T, 0.15)} color={C.down} />
        <In p={pr(T, 0.9)} style={{ display: "flex", alignItems: "center" }}><div style={tx(140, C.gold, 800)}>?</div></In>
        <Stat big="10 tỷ USD" label="Fed mua trong 1 tháng · công bố thứ Sáu 11/12" p={pr(T, 0.5)} color={C.blue} />
      </div>
    </Page>
  );
};
const B01Q = () => <Big rows={[["Tăng lãi suất"], ["mà lại bơm tiền?", C.gold]]} />;

// ── B02 · Đầu tuần ──────────────────────────────────────
const B02Chart = () => {
  const { T, S } = useT();
  const near: View = { i0: 18, i1: 44, lo: 3700, hi: 3900 };
  return (
    <Stage
      head={<><Chip text="Đầu tuần · chờ Fed" p={pr(T, 0.2)} color={C.soft} />{TA}</>}
      chart={<ChartA view={viewAt(T, [[0, VA], [0.6, VA], [1.8, near]])} n={A_.fed0} draw={(g) => (<>
        <Band g={g} lo={3775} hi={3810} p={pr(T, 0.8)} color={tint(C.soft, 0.12)} label="Đi ngang quanh 3.800" labelColor={C.soft} right />
        <Ring g={g} i={A_.mon} v={3823} p={pr(T, S(2) + 1.4, 0.6)} color={C.gold} label="3.823 · cao nhất từ 18/11" above />
      </>)} />}
    />
  );
};

// ── B03 · Fed tăng lãi suất ─────────────────────────────
const Step = ({ m, up, p }: { readonly m: string; readonly up: boolean | null; readonly p: number }) => (
  <In p={p} style={{ flex: 1, display: "flex" }}>
    <div style={{ flex: 1, ...col(12), alignItems: "center", padding: "26px 0", borderRadius: 22, background: up ? tint(C.down, 0.1) : tint(C.soft, 0.08) }}>
      <div style={tx(64, up ? C.down : C.soft, 800)}>{up ? "▲ +0,25" : "—"}</div>
      <div style={tx(34, C.soft, 600)}>{m}</div>
    </div>
  </In>
);
const B03Rate = () => {
  const { T, S } = useT();
  return (
    <Page kicker="Fed · 2 giờ sáng thứ Năm 10/12 giờ Việt Nam">
      <div style={row(56, { alignItems: "stretch" })}>
        <In p={pr(T, 0.3)} style={{ flex: 1, display: "flex" }}>
          <Card style={{ flex: 1 }}>
            <div style={tx(40, C.soft, 600)}>Lãi suất mới</div>
            <div style={tx(132, C.ink, 800)}>4,00–4,25%</div>
            <div style={tx(44, C.down, 700)}>+0,25 điểm %</div>
          </Card>
        </In>
        <div style={{ flex: 1, ...col(24) }}>
          <div style={tx(36, C.soft, 600)}>Năm 2026</div>
          <div style={row(20, { alignItems: "stretch" })}>
            <Step m="Tháng 9" up p={pr(T, S(2))} />
            <Step m="Tháng 10" up={false} p={pr(T, S(2) + 0.3)} />
            <Step m="Tháng 12" up p={pr(T, S(2) + 0.6)} />
          </div>
          <Chip text="12 / 12 phiếu đồng ý" p={pr(T, S(2) + 2)} color={C.ink} />
        </div>
      </div>
    </Page>
  );
};
const Dots = ({ n, color, p }: { readonly n: number; readonly color: string; readonly p: number }) => (
  <div style={row(14)}>
    {Array.from({ length: n }, (_, k) => (
      <div key={k} style={{ width: 44, height: 44, borderRadius: 22, background: color, opacity: Math.min(1, Math.max(0, p * n - k)), transform: `scale(${0.6 + 0.4 * Math.min(1, Math.max(0, p * n - k))})` }} />
    ))}
  </div>
);
const B03Dots = () => {
  const { T, S } = useT();
  return (
    <Page kicker="Fed dự tính lãi suất cuối năm sau" title="Điều thị trường chờ">
      <div style={row(64, { alignItems: "stretch" })}>
        <In p={pr(T, S(4))} style={{ display: "flex" }}>
          <Card style={{ justifyContent: "center" }}>
            <div style={row(28)}>
              <div style={tx(110, C.soft, 800)}>4,1%</div>
              <div style={tx(80, C.soft, 600)}>→</div>
              <div style={{ ...tx(110, C.down, 800), opacity: pr(T, S(5)) }}>4,6%</div>
            </div>
            <div style={tx(36, C.soft, 600)}>Dự tính tháng 9 → tháng 12</div>
            <div style={{ ...tx(40, C.down, 700), opacity: pr(T, S(5) + 1) }}>≈ thêm 2 lần tăng</div>
          </Card>
        </In>
        <div style={{ flex: 1, ...col(30), justifyContent: "center" }}>
          <div style={{ ...tx(36, C.soft, 600), opacity: pr(T, S(6)) }}>18 người đưa dự tính</div>
          <div style={col(10)}><div style={tx(36, C.ink, 700)}>9 người · thêm 2 lần</div><Dots n={9} color={C.gold} p={pr(T, S(6) + 0.6, 1)} /></div>
          <div style={col(10)}><div style={tx(36, C.ink, 700)}>8 người · thêm 3 lần</div><Dots n={8} color={C.down} p={pr(T, S(6) + 1.6, 1)} /></div>
          <div style={col(10)}><div style={tx(36, C.soft, 600)}>1 người · khác</div><Dots n={1} color={C.soft} p={pr(T, S(6) + 2.5, 0.4)} /></div>
        </div>
      </div>
    </Page>
  );
};

// ── B04 · Vọt lên rồi quay đầu ──────────────────────────
const B04Fed = () => {
  const { T, S } = useT();
  const near: View = { i0: 30, i1: 50, lo: 3680, hi: 3910 };
  const n = interpolate(T, [S(4), S(4) + 2], [A_.fed0 + 1, A_.fed + 1], clamp);
  return (
    <Stage
      head={<>
        <Chip text="Fed công bố · đô la tăng" p={pr(T, S(2))} color={C.blue} />
        <Chip text="Họp báo · đô la bị bán" p={pr(T, S(3))} color={C.down} />
      </>}
      chart={<ChartA view={viewAt(T, [[0, VA], [0.5, VA], [1.6, near]])} n={n} draw={(g) => (<>
        <HL g={g} v={3880} p={1} color={C.down} dash label="3.880" />
        <Trail g={g} pts={[[A_.fed, 3752], [A_.fed, 3856]]} p={pr(T, S(4) + 0.4, 1.4)} color={C.up} dash={false} w={8} />
        <Lbl x={g.x(A_.fed) + 40} y={g.y(3800)} text="+100 USD trong ~3 giờ" color={C.up} anchor="start" size={38} p={pr(T, S(4) + 1.6)} />
        <Ring g={g} i={A_.fed} v={3856} p={pr(T, S(4) + 2, 0.5)} color={C.down} label="~3.850" above />
        <Ring g={g} i={A_.thu} v={3720} p={pr(T, S(5), 0.6)} color={C.down} label="Thứ Năm quay đầu" anchor="start" />
      </>)} />}
    />
  );
};
const B04Daily = () => {
  const { T, S } = useT();
  const near: View = { i0: 76, i1: 96, lo: 3380, hi: 3940 };
  const cut = 90.6;
  const trend = (i: number) => 3427 + ((3630 - 3427) / (87 - B_.low)) * (i - B_.low);
  return (
    <Stage
      head={<><Chip text="Nến nhấn chìm giảm" p={pr(T, S(6) + 0.8)} color={C.down} solid /><Chip text="Thủng đường xu hướng" p={pr(T, S(6) + 3)} color={C.down} />{TB}</>}
      chart={<ChartB view={viewAt(T, [[0, VB], [0.4, VB], [1.6, near]])} draw={(g) => (<>
        <Trail g={g} pts={[[B_.low, 3427], [cut, trend(cut)]]} p={pr(T, 0.6, 1.2)} color={C.up} dash={false} />
        <Ring g={g} i={B_.wed} v={3800} p={pr(T, S(6) + 0.3, 0.5)} color={C.soft} label="Thứ Tư" above />
        <Ring g={g} i={B_.thu} v={3760} p={pr(T, S(6) + 0.8, 0.5)} color={C.down} label="Thứ Năm" anchor="start" />
        <circle cx={g.x(cut)} cy={g.y(trend(cut))} r={22} fill={C.down} opacity={0.35 * pr(T, S(6) + 3) * (1 + Math.sin(T * 9)) / 2} />
      </>)} />}
    />
  );
};

// ── B05 · Lạm phát ──────────────────────────────────────
const B05Cpi = () => {
  const { T, S } = useT();
  return (
    <Page kicker="Mỹ · lạm phát tháng 11 · tối thứ Năm 10/12" title="Giá tiêu dùng">
      <div style={row(40, { alignItems: "stretch" })}>
        <Stat big="−0,1%" label="So với tháng 10 · nhờ xăng giảm" p={pr(T, S(2))} color={C.up} />
        <Stat big="3,7%" label="So với cùng kỳ năm ngoái" p={pr(T, S(3))} color={C.down} />
        <Stat big="2,9%" label="Lạm phát lõi · bỏ xăng dầu, thực phẩm (tháng 9: 2,6%)" p={pr(T, S(4))} color={C.down} />
      </div>
    </Page>
  );
};
const B05Gas = () => {
  const { T, S } = useT();
  const lift = pr(T, S(6) + 0.3, 0.9);
  return (
    <Page kicker="Tháng 11 so với tháng 10" title="Xăng rẻ che phần còn nóng">
      <div style={row(48, { alignItems: "stretch" })}>
        <Stat big="−8,6%" label="Xăng" p={pr(T, 0.1)} color={C.up} />
        <div style={{ flex: 2, position: "relative", display: "flex" }}>
          <div style={{ flex: 1, ...row(40, { alignItems: "stretch" }) }}>
            <Stat big="+0,5%" label="Thực phẩm · chỉ trong một tháng" p={pr(T, 0.4)} color={C.down} />
            <Stat big="2,9%" label="Lạm phát lõi" p={pr(T, 0.6)} color={C.down} />
          </div>
          <AbsoluteFill style={{ display: "flex", opacity: 1 - lift, transform: `translateY(${-lift * 260}px) rotate(${-lift * 8}deg)` }}>
            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 28, background: "#dcfce7", border: `3px solid ${tint(C.up, 0.4)}` }}>
              <div style={tx(64, C.up, 800)}>Xăng rẻ đi</div>
            </div>
          </AbsoluteFill>
        </div>
      </div>
    </Page>
  );
};
const Gauge = ({ v, p }: { readonly v: number; readonly p: number }) => {
  const a = Math.PI * (1 - v * p);
  const arc = (to: number) => `M 40 260 A 220 220 0 0 1 ${260 + 220 * Math.cos(to)} ${260 - 220 * Math.sin(to)}`;
  return (
    <svg width={520} height={300} viewBox="0 0 520 300">
      <path d={arc(0)} fill="none" stroke={C.line} strokeWidth={40} strokeLinecap="round" />
      {p > 0 ? <path d={arc(a)} fill="none" stroke={C.down} strokeWidth={40} strokeLinecap="round" /> : null}
      <text x={260} y={250} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={110} fill={C.ink}>~{Math.round(v * p * 100)}%</text>
    </svg>
  );
};
const B05Gauge = () => {
  const { T } = useT();
  return (
    <Page kicker="Sau báo cáo lạm phát" align="center">
      <div style={row(72)}>
        <Gauge v={0.8} p={pr(T, 0.3, 1.4)} />
        <In p={pr(T, 0.8)} style={col(14)}>
          <div style={tx(56, C.ink, 800)}>Khả năng Fed tăng tiếp</div>
          <div style={tx(56, C.down, 800)}>cuối tháng 1</div>
          <div style={tx(32, C.soft, 600)}>Thị trường đặt cược · ngày 11/12</div>
        </In>
      </div>
    </Page>
  );
};

// ── B06 · Thứ Sáu ───────────────────────────────────────
const B06Fri = () => {
  const { T, S } = useT();
  const near: View = { i0: 36, i1: 57, lo: 3600, hi: 3880 };
  return (
    <Stage
      head={<>
        <Chip text="Lợi suất, đô la hạ nhiệt" p={pr(T, S(2))} color={C.blue} />
        <Chip text="Cổ phiếu công nghệ bị bán" p={pr(T, S(3))} color={C.down} />
        <Chip text="−65 USD cả tuần" p={pr(T, S(5))} color={C.down} solid />
      </>}
      chart={<ChartA view={viewAt(T, [[0, VA], [0.5, VA], [1.6, near]])} n={interpolate(T, [0, S(4)], [A_.fri + 1, H4.length], clamp)} draw={(g) => (<>
        <HL g={g} v={3630} p={pr(T, 0.6, 0.8)} color={C.up} dash label="3.630 · vạch tập trước" below />
        <Ring g={g} i={A_.fri} v={3637} p={pr(T, S(1) + 1.5, 0.6)} color={C.up} label="3.641 · thấp nhất tuần" above anchor="end" />
        <HL g={g} v={3795} p={pr(T, S(5), 0.8)} color={C.soft} dash label="Đóng tuần trước 3.795" />
        <Trail g={g} pts={[[A_.last + 1.6, 3795], [A_.last + 1.6, 3730]]} p={pr(T, S(5) + 0.6, 0.8)} color={C.down} dash={false} w={6} />
        <Lbl x={g.x(A_.last) + 10} y={g.y(3728) + 50} text="3.730" anchor="end" p={pr(T, S(4) + 1)} />
      </>)} />}
    />
  );
};

// ── B07 · Trong nước ────────────────────────────────────
const Bar = ({ v, max, label, color, p }: { readonly v: number; readonly max: number; readonly label: string; readonly color: string; readonly p: number }) => (
  <div style={{ ...col(14), alignItems: "center", width: 240 }}>
    <div style={{ ...tx(48, color, 800), opacity: p }}>{label}</div>
    <div style={{ width: 200, height: 520, display: "flex", alignItems: "flex-end" }}>
      <div style={{ width: "100%", height: (520 * v * p) / max, background: color, borderRadius: "16px 16px 0 0" }} />
    </div>
  </div>
);
const B07Sjc = () => {
  const { T, S } = useT();
  const gap = pr(T, S(3), 0.6);
  return (
    <Page kicker="Vàng miếng SJC · chiều thứ Sáu 11/12">
      <div style={row(96)}>
        <In p={pr(T, 0.2)} style={{ display: "flex" }}>
          <Card>
            <div style={tx(36, C.soft, 600)}>Triệu đồng/lượng</div>
            <div style={row(28)}><div style={tx(40, C.soft, 600)}>Mua vào</div><div style={tx(96, C.ink, 800)}>131,3</div></div>
            <div style={row(28)}><div style={tx(40, C.soft, 600)}>Bán ra</div><div style={tx(96, C.ink, 800)}>135,3</div></div>
            <div style={tx(34, C.gold, 700)}>Gần bằng tuần trước</div>
          </Card>
        </In>
        <div style={row(40, { alignItems: "flex-end" })}>
          <Bar v={135.3} max={140} label="135,3" color={C.gold} p={pr(T, S(2) - 0.3, 0.8)} />
          <div style={{ ...col(10), alignItems: "center", opacity: gap, paddingBottom: 380 }}>
            <div style={tx(72, C.down, 800)}>~17 triệu</div>
            <div style={tx(32, C.soft, 600)}>đắt hơn</div>
          </div>
          <Bar v={118} max={140} label="~118" color={C.soft} p={pr(T, S(2), 0.8)} />
        </div>
      </div>
      <div style={row(0, { justifyContent: "flex-end", paddingRight: 40 })}>
        <div style={{ ...tx(30, C.soft, 600), opacity: pr(T, S(2) + 1) }}>Phải: giá thế giới quy đổi theo tỷ giá ngân hàng</div>
      </div>
    </Page>
  );
};

// ── B08 · RMP là gì ─────────────────────────────────────
const B08Q = () => <Big rows={[["Fed có đang"], ["bơm tiền?", C.gold]]} />;
const B08Bills = () => {
  const { T, S } = useT();
  return (
    <Page kicker="Fed thông báo · thứ Sáu 11/12">
      <div style={row(64, { alignItems: "stretch" })}>
        <In p={pr(T, 0.2)} style={{ flex: 1, display: "flex" }}>
          <Card style={{ flex: 1, justifyContent: "center" }}>
            <div style={tx(40, C.soft, 600)}>Mua trong khoảng</div>
            <div style={row(24)}>
              <div style={tx(88, C.ink, 800)}>14/12</div>
              <div style={{ flex: 1, height: 10, borderRadius: 5, background: C.gold, transform: `scaleX(${pr(T, 0.8, 1)})`, transformOrigin: "left" }} />
              <div style={tx(88, C.ink, 800)}>14/1</div>
            </div>
          </Card>
        </In>
        <Stat big="≈10 tỷ USD" label="Tín phiếu kho bạc · trái phiếu chính phủ Mỹ kỳ hạn dưới 1 năm" p={pr(T, S(3) - 1.5)} color={C.blue} size={108} />
      </div>
    </Page>
  );
};
const B08Name = () => {
  const { T } = useT();
  const words = [["R", "eserve"], ["M", "anagement"], ["P", "urchases"]] as const;
  return (
    <Page align="center">
      <div style={{ ...col(36), alignItems: "center" }}>
        <div style={row(40)}>
          {words.map(([a, b], k) => (
            <In key={a} p={pr(T, 0.1 + k * 0.2)} style={row(0, { alignItems: "baseline" })}>
              <div style={tx(110, C.gold, 800)}>{a}</div>
              <div style={tx(64, C.soft, 600)}>{b}</div>
            </In>
          ))}
        </div>
        <In p={pr(T, 1)}><div style={tx(80, C.ink, 800)}>Mua để quản lý dự trữ</div></In>
      </div>
    </Page>
  );
};
const Pedal = ({ name, sub, when, color, p, down }: { readonly name: string; readonly sub: string; readonly when: string; readonly color: string; readonly p: number; readonly down: number }) => (
  <In p={p} style={{ flex: 1, display: "flex" }}>
    <Card style={{ flex: 1, alignItems: "center" }} color={tint(color, 0.4)}>
      <div style={tx(34, C.soft, 600)}>{when}</div>
      <div style={{ width: 220, height: 300, borderRadius: 30, background: tint(color, 0.15), border: `6px solid ${color}`, transform: `perspective(600px) rotateX(${down * 28}deg)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={tx(56, color, 800)}>{name}</div>
      </div>
      <div style={tx(44, C.ink, 800)}>{sub}</div>
    </Card>
  </In>
);
const B08Pedals = () => {
  const { T, S } = useT();
  return (
    <Page kicker="Nghe như">
      <div style={row(64, { alignItems: "stretch" })}>
        <Pedal name="Phanh" sub="Tăng lãi suất" when="Thứ Năm 10/12" color={C.down} p={pr(T, 0.1)} down={pr(T, S(6), 0.3)} />
        <Pedal name="Ga" sub="Mua trái phiếu" when="Thứ Sáu 11/12" color={C.up} p={pr(T, 0.5)} down={pr(T, S(6) + 0.4, 0.3)} />
      </div>
    </Page>
  );
};

// ── Sân khấu D · ống nước dự trữ ────────────────────────
// SVG 1760×860: bốn quầy ngân hàng trên, ống ngang nối nhau, ống đứng xuống bể Fed; tuỳ chọn máy bơm, bể Bộ Tài chính, nhãn lãi qua đêm.
// level 0–1: mực nước trong ống và bể; túi tiền chạy theo tốc độ nước, nước dưới 0,35 thì kẹt.
const BANKS = [260, 680, 1100, 1520];
const Pipes = ({ level, show = 1, pipe = 1, pump = 0, drain = 0, tag = 0, note }: { readonly level: number; readonly show?: number; readonly pipe?: number; readonly pump?: number; readonly drain?: number; readonly tag?: number; readonly note?: ReactNode }) => {
  const { T } = useT();
  const y0 = 330;
  const ph = 60;
  const wh = (ph - 12) * level;
  const speed = level < 0.35 ? 0 : 260 * level;
  const tank = { x: 640, y: 560, w: 480, h: 250 };
  const shake = level < 0.35 ? Math.sin(T * 30) * 3 : 0;
  return (
    <svg width={1760} height={860} viewBox="0 0 1760 860">
      {/* ống đứng từ quầy xuống ống ngang, ống xuống bể Fed */}
      {BANKS.map((x) => <rect key={x} x={x - 18} y={230} width={36} height={y0 - 230} fill={C.line} opacity={pipe} />)}
      <rect x={862} y={y0 + ph} width={36} height={tank.y - y0 - ph} fill={C.line} opacity={pipe} />
      {/* ống ngang + nước */}
      <g opacity={pipe}>
        <rect x={140} y={y0} width={1480} height={ph} rx={30} fill="#f3f4f6" stroke={C.soft} strokeWidth={4} />
        <rect x={146} y={y0 + ph - 6 - wh} width={1468} height={wh} rx={Math.min(24, wh / 2)} fill={C.water} opacity={0.75} />
        {BANKS.slice(0, 3).map((x, k) => (
          <image key={x} href={bagImg} width={64} height={64} x={140 + ((T * speed + k * 500) % 1420)} y={y0 - 30 + shake} opacity={Math.min(1, level * 2)} />
        ))}
      </g>
      {/* quầy ngân hàng */}
      {BANKS.map((x, k) => (
        <g key={x} opacity={Math.min(1, Math.max(0, show * 4 - k))}>
          <image href={bankImg} x={x - 140} y={20} width={280} height={210} />
        </g>
      ))}
      {/* bể Fed */}
      <rect x={tank.x} y={tank.y} width={tank.w} height={tank.h} rx={26} fill="#f8fafc" stroke={C.ink} strokeWidth={5} />
      <rect x={tank.x + 8} y={tank.y + tank.h - 8 - (tank.h - 70) * level} width={tank.w - 16} height={(tank.h - 70) * level} rx={18} fill={C.water} opacity={0.6} />
      <text x={tank.x + tank.w / 2} y={tank.y + 52} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={C.ink}>Fed · tài khoản dự trữ</text>
      {/* máy bơm */}
      {pump > 0 ? (
        <g opacity={pump}>
          <image href={pumpImg} x={300} y={560 + Math.sin(T * 24) * 3} width={260} height={260} />
          <text x={430} y={548} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={C.up}>Fed mua tín phiếu</text>
          <rect x={560} y={700} width={80} height={24} fill={C.water} opacity={0.7} />
        </g>
      ) : null}
      {/* bể Bộ Tài chính */}
      {drain > 0 ? (
        <g opacity={Math.min(1, drain * 3)}>
          <rect x={1120} y={690} width={200 * Math.min(1, drain * 2)} height={28} fill={C.water} opacity={0.7} />
          <rect x={1320} y={600} width={360} height={210} rx={26} fill="#f8fafc" stroke={C.soft} strokeWidth={5} />
          <rect x={1328} y={802 - 120 * drain} width={344} height={120 * drain} rx={16} fill={C.water} opacity={0.6} />
          <text x={1500} y={650} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={C.ink}>Bộ Tài chính Mỹ</text>
        </g>
      ) : null}
      {/* nhãn lãi qua đêm */}
      {tag > 0 ? (
        <g opacity={tag} transform={`translate(0 ${(1 - tag) * 40})`}>
          <rect x={1220} y={430} width={480} height={84} rx={42} fill={C.down} />
          <text x={1460} y={486} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={38} fill="#fff">Lãi vay qua đêm ▲</text>
        </g>
      ) : null}
      {note}
    </svg>
  );
};
const DStage = ({ head, children }: { readonly head?: ReactNode; readonly children: ReactNode }) => (
  <AbsoluteFill style={{ background: C.bg }}>
    <div style={{ ...col(20), padding: "48px 80px 40px", height: "100%", boxSizing: "border-box" }}>
      <div style={{ height: 76, ...row(20) }}>{head}</div>
      <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center" }}>{children}</div>
    </div>
  </AbsoluteFill>
);
const B09Reserves = () => {
  const { T, S } = useT();
  return (
    <DStage head={<><Chip text="Dự trữ = tiền ngân hàng gửi ở Fed" p={pr(T, S(3))} color={C.blue} solid /><Chip text="Chuyển cho nhau mỗi ngày" p={pr(T, S(4))} color={C.blue} /></>}>
      <Pipes level={0.85} show={pr(T, S(2), 1.2)} pipe={pr(T, S(4), 0.8)} />
    </DStage>
  );
};
const B09Pipes = () => {
  const { T, S } = useT();
  const level = interpolate(T, [S(6) + 0.6, S(7), S(7) + 1.2], [0.85, 0.85, 0.22], clamp);
  return (
    <DStage head={<><Chip text="Nước đủ · tiền chảy êm" p={pr(T, S(6))} color={C.up} /><Chip text="Nước cạn · vay nhau qua đêm" p={pr(T, S(7))} color={C.down} /></>}>
      <Pipes level={level} tag={pr(T, S(7) + 1.4)} />
    </DStage>
  );
};
const B10Drain = () => {
  const { T, S } = useT();
  const drain = pr(T, S(4), 1.6);
  const level = interpolate(T, [S(2), S(2) + 1.5, S(4), S(4) + 1.6], [0.85, 0.6, 0.6, 0.35], clamp);
  return (
    <DStage head={<><Chip text="Cuối năm · ngân hàng chốt sổ" p={pr(T, S(2))} color={C.gold} /><Chip text="Tháng 4 · nộp thuế" p={pr(T, S(3))} color={C.gold} /></>}>
      <Pipes level={level} drain={drain} />
    </DStage>
  );
};
const B10Signs = () => {
  const { T, S } = useT();
  return (
    <Page kicker="Dấu hiệu đã có" title="Cuối tháng 11">
      <div style={row(48, { alignItems: "stretch" })}>
        <Stat big="+0,13 điểm %" label="Lãi vay qua đêm có thế chấp cao hơn lãi Fed trả trên dự trữ" p={pr(T, S(6))} color={C.down} size={104} />
        <Stat big="65 tỷ USD" label="Ngân hàng vay cửa cho vay thường trực của Fed · 2 ngày" p={pr(T, S(7))} color={C.down} size={104} />
      </div>
    </Page>
  );
};

// ── B11 · Fed thêm nước ─────────────────────────────────
const B11Pump = () => {
  const { T, S } = useT();
  return (
    <DStage head={<Chip text="Trả bằng dự trữ mới" p={pr(T, S(2) + 1)} color={C.up} solid />}>
      <Pipes level={interpolate(T, [0.4, 3.5], [0.3, 0.85], clamp)} pump={pr(T, 0.2)} />
    </DStage>
  );
};
const B11Sum = () => {
  const { T, S } = useT();
  const seg = (h: number, color: string, label: string, p: number) => (
    <div style={{ width: 300, height: h * p, background: color, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <div style={tx(44, "#fff", 800)}>{label}</div>
    </div>
  );
  return (
    <Page kicker="Trong một tháng">
      <div style={row(96)}>
        <div style={{ ...col(8), justifyContent: "flex-end", height: 600 }}>
          {seg(330, C.gold, "12,4 tái đầu tư", pr(T, S(3) + 1.6, 0.6))}
          {seg(270, C.blue, "10 mua mới", pr(T, S(3), 0.6))}
        </div>
        <In p={pr(T, S(4))} style={col(16)}>
          <div style={tx(60, C.soft, 700)}>10 + 12,4 =</div>
          <div style={tx(150, C.ink, 800)}>22,4 tỷ USD</div>
          <div style={tx(38, C.soft, 600)}>Tín phiếu kho bạc Fed mua mỗi tháng</div>
        </In>
      </div>
    </Page>
  );
};
const B11Slice = () => {
  const { T, S } = useT();
  return (
    <Page kicker="So với tài sản Fed đang nắm">
      <div style={row(96)}>
        <In p={pr(T, 0.1)} style={col(0)}>
          <div style={{ width: 640, height: 14, background: C.down, opacity: pr(T, S(6)) }} />
          <div style={{ width: 640, height: 600, background: tint(C.blue, 0.18), border: `4px solid ${C.blue}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={tx(96, C.blue, 800)}>6.700 tỷ</div>
          </div>
        </In>
        <div style={col(24)}>
          <In p={pr(T, S(5) + 0.6)}><div style={tx(56, C.ink, 800)}>6.700 tỷ USD tài sản</div></In>
          <In p={pr(T, S(6))} style={col(10)}>
            <div style={tx(40, C.soft, 600)}>Lát mua thêm tháng này</div>
            <div style={tx(110, C.down, 800)}>{"< 2 phần ngàn"}</div>
          </In>
        </div>
      </div>
    </Page>
  );
};

// ── B12 · Có phải QE? ───────────────────────────────────
const QeRow = ({ name, a, b, p }: { readonly name: string; readonly a: ReactNode; readonly b: ReactNode; readonly p: number }) => (
  <In p={p} style={row(32, { alignItems: "stretch" })}>
    <div style={{ width: 300, ...tx(40, C.soft, 700), display: "flex", alignItems: "center" }}>{name}</div>
    <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "22px 30px", borderRadius: 20, background: tint(C.down, 0.07), minHeight: 120 }}>{a}</div>
    <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "22px 30px", borderRadius: 20, background: tint(C.blue, 0.07), minHeight: 120 }}>{b}</div>
  </In>
);
const Pill = ({ w, label, color }: { readonly w: number; readonly label: string; readonly color: string }) => (
  <div style={row(20)}>
    <div style={{ width: w, height: 48, borderRadius: 12, background: color }} />
    <div style={tx(44, color, 800)}>{label}</div>
  </div>
);
const B12Qe = () => {
  const { T, S } = useT();
  const txt = (s: string) => <div style={{ ...tx(38, C.ink, 700), ...wrap }}>{s}</div>;
  return (
    <Page title="In tiền? Khác ở ba điểm">
      <div style={col(22)}>
        <In p={pr(T, 0.3)} style={row(32)}>
          <div style={{ width: 300 }} />
          <div style={{ flex: 1, ...tx(48, C.down, 800) }}>Nới lỏng định lượng 2020</div>
          <div style={{ flex: 1, ...tx(48, C.blue, 800) }}>Đợt mua 2026</div>
        </In>
        <QeRow name="Mục đích" p={pr(T, S(3))} a={txt("Kéo lãi dài hạn xuống, kích thích vay, chi tiêu")} b={txt("Giữ dòng tiền giữa ngân hàng khỏi tắc")} />
        <QeRow name="Mua gì" p={pr(T, S(6))} a={txt("Trái phiếu dài hạn, chứng khoán thế chấp nhà")} b={txt("Giấy nợ dưới 1 năm")} />
        <QeRow name="Mỗi tháng" p={pr(T, S(9))}
          a={<Pill w={560 * pr(T, S(10) + 0.5, 1)} label="120 tỷ" color={C.down} />}
          b={<Pill w={47 * pr(T, S(11), 0.6)} label="10 tỷ" color={C.blue} />} />
      </div>
    </Page>
  );
};
const B12Tech = () => {
  const { T, S } = useT();
  return (
    <Page kicker="Fed nói rõ" align="center">
      <In p={pr(T, 0.2)}><div style={tx(96, C.ink, 800)}>Việc kỹ thuật</div></In>
      <In p={pr(T, 0.6)}><div style={tx(56, C.soft, 700)}>không đổi lập trường lãi suất</div></In>
      <div style={row(32)}>
        <Chip text="Thứ Năm 10/12 · tăng lãi suất" p={pr(T, S(13))} color={C.down} solid />
        <Chip text="Thứ Sáu 11/12 · đợt mua" p={pr(T, S(13) + 0.5)} color={C.blue} />
      </div>
    </Page>
  );
};
const Dial = ({ p }: { readonly p: number }) => (
  <svg width={420} height={420} viewBox="0 0 420 420">
    <circle cx={210} cy={210} r={180} fill="#fff" stroke={C.ink} strokeWidth={8} />
    {Array.from({ length: 9 }, (_, k) => {
      const a = (-135 + k * 33.75) * (Math.PI / 180);
      return <line key={k} x1={210 + 150 * Math.sin(a)} y1={210 - 150 * Math.cos(a)} x2={210 + 170 * Math.sin(a)} y2={210 - 170 * Math.cos(a)} stroke={k > 5 ? C.down : C.soft} strokeWidth={8} />;
    })}
    <line x1={210} y1={210} x2={210} y2={70} stroke={C.down} strokeWidth={14} strokeLinecap="round" transform={`rotate(${-60 + 110 * p} 210 210)`} />
    <circle cx={210} cy={210} r={22} fill={C.ink} />
  </svg>
);
const B12House = () => {
  const { T } = useT();
  return (
    <Page align="center">
      <div style={row(120)}>
        <In p={pr(T, 0.1)} style={{ ...col(20), alignItems: "center" }}>
          <Dial p={pr(T, 0.5, 1.4)} />
          <div style={tx(48, C.ink, 800)}>Lãi suất</div>
          <div style={tx(34, C.soft, 600)}>nút chỉnh nhiệt độ cả ngôi nhà</div>
        </In>
        <In p={pr(T, 2)} style={{ ...col(20), alignItems: "center" }}>
          <div style={row(0, { alignItems: "flex-end" })}>
            <PaperPerson kind="cong-nhan" pose="hold" height={360} color={C.blue} />
            <div style={{ width: 360, height: 56, borderRadius: 28, background: "#f3f4f6", border: `4px solid ${C.soft}`, display: "flex", alignItems: "flex-end", overflow: "hidden", marginBottom: 120 }}>
              <div style={{ width: "100%", height: 40, background: C.water, opacity: 0.75 }} />
            </div>
          </div>
          <div style={tx(48, C.ink, 800)}>Đợt mua</div>
          <div style={tx(34, C.soft, 600)}>người thợ giữ ống khỏi cạn nước</div>
        </In>
      </div>
    </Page>
  );
};
const B12End = () => <Big rows={[["Châm nước cho ống", C.blue], ["không phải bơm tiền kích thích", C.soft]]} size={84} />;

// ── B13 · Đã có từ năm ngoái ────────────────────────────
const MONTHS: readonly (readonly [string, number])[] = [["12/25", 40], ["1/26", 40], ["2", 40], ["3", 40], ["4", 10], ["5", 10], ["6", 10], ["7", 10], ["8", 0], ["9", 0], ["10", 0], ["11", 0], ["12/26", 10]];
const B13Timeline = () => {
  const { T, S } = useT();
  const at = (k: number) => (k < 4 ? S(1) + 2 + k * 0.25 : k < 8 ? S(2) + (k - 4) * 0.2 : k < 12 ? S(3) : S(4));
  return (
    <Page kicker="Đợt mua để quản lý dự trữ · tỷ USD mỗi tháng" title="40 → 10 → 0 → 10">
      <div style={row(18, { alignItems: "flex-end", height: 560 })}>
        {MONTHS.map(([m, v], k) => {
          const p = pr(T, at(k), 0.5);
          const last = k === MONTHS.length - 1;
          return (
            <div key={m} style={{ flex: 1, ...col(12), alignItems: "center", justifyContent: "flex-end", height: "100%" }}>
              <div style={{ ...tx(36, last ? C.gold : C.ink, 800), opacity: p }}>{v ? v : ""}</div>
              <div style={{ width: "100%", height: Math.max(4, v * 10 * p), background: last ? C.gold : v ? C.blue : C.line, borderRadius: 10, boxShadow: last ? `0 0 ${30 * p}px ${tint(C.gold, 0.6)}` : undefined }} />
              <div style={tx(30, C.soft, 600)}>{m}</div>
            </div>
          );
        })}
      </div>
    </Page>
  );
};

// ── B14 · Có giúp vàng không ────────────────────────────
const B14Scale = () => {
  const { T, S } = useT();
  const tilt = 14 * pr(T, S(4), 1.2);
  const pan = (x: number, w: number, h: number, label: string, color: string, p: number) => (
    <g transform={`translate(${x} ${(x - 700) * Math.sin((tilt * Math.PI) / 180)})`} opacity={p}>
      <line x1={0} y1={110} x2={0} y2={300} stroke={C.soft} strokeWidth={4} />
      <rect x={-w / 2} y={300 - h} width={w} height={h} rx={18} fill={color} />
      <text x={0} y={300 - h / 2 + 14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={36} fill="#fff">{label}</text>
      <rect x={-170} y={300} width={340} height={16} rx={8} fill={C.ink} />
    </g>
  );
  return (
    <Page kicker="Với vàng" align="center">
      <svg width={1400} height={640} viewBox="0 0 1400 640">
        <rect x={680} y={110} width={40} height={470} fill={C.ink} />
        <rect x={560} y={580} width={280} height={30} rx={10} fill={C.ink} />
        <g transform={`rotate(${tilt} 700 110)`}><rect x={180} y={100} width={1040} height={20} rx={10} fill={C.ink} /></g>
        {pan(200, 300, 90, "Đợt mua 10 tỷ", C.blue, pr(T, 0.3))}
        {pan(1200, 320, 230, "Fed · lãi suất", C.down, pr(T, S(4)))}
      </svg>
      <div style={row(40)}>
        <Chip text="Giảm rủi ro thị trường tiền bị tắc" p={pr(T, S(2))} color={C.blue} />
        <Chip text="Không đổi hướng lãi suất" p={pr(T, S(3))} color={C.down} />
        <Chip text="Còn tăng bao nhiêu lần?" p={pr(T, S(4) + 1)} color={C.down} solid />
      </div>
    </Page>
  );
};
const B14Headline = () => {
  const { T } = useT();
  const strike = pr(T, 1.2, 0.6);
  return (
    <Page align="center">
      <In p={pr(T, 0.1)} style={{ position: "relative", display: "flex" }}>
        <div style={tx(96, C.soft, 800)}>Fed bơm tiền trở lại</div>
        {/* nét gạch: lớp phủ trang trí trên dòng chữ */}
        <div style={{ position: "absolute", left: 0, top: "56%", width: `${strike * 100}%`, height: 12, background: C.down, borderRadius: 6 }} />
      </In>
      <In p={pr(T, 2.2)}><div style={tx(110, C.blue, 800)}>Fed châm nước cho ống</div></In>
      <In p={pr(T, 3)}><div style={tx(38, C.soft, 600)}>Đọc tin vàng sắp tăng vọt là đọc nhầm</div></In>
    </Page>
  );
};

// ── B15 · Kỹ thuật ──────────────────────────────────────
const PEAKS: readonly (readonly [number, number, string])[] = [[B_.p1, 4690, "4.690"], [B_.p2, 4500, "4.500"], [B_.p3, 4400, "4.400"], [B_.p4, 4150, "4.150"], [B_.wed, 3856, "~3.850"]];
const B15Daily = () => {
  const { T, S } = useT();
  return (
    <Stage
      head={<><Chip text="Đỉnh thấp dần từ tháng 8" p={pr(T, S(3))} color={C.down} solid />{TB}</>}
      chart={<ChartB view={VB} draw={(g) => (<>
        <Band g={g} lo={3870} hi={3880} p={pr(T, S(2) + 3)} color={C.band} label="Cản 3.870–3.880" labelColor={C.gold} />
        <Trail g={g} pts={PEAKS.map(([i, v]) => [i, v] as const)} p={pr(T, 0.6, 3)} color={C.down} />
        {PEAKS.map(([i, v, l], k) => <Ring key={l} g={g} i={i} v={v} p={pr(T, 0.6 + k * 0.6, 0.5)} color={C.down} label={l} above />)}
      </>)} />}
    />
  );
};
const LOWS: readonly (readonly [number, number, string])[] = [[A_.low1, 3570, "3.570"], [A_.low2, 3629, "3.629"], [A_.fri, 3637, "3.641"]];
const B15H4 = () => {
  const { T, S } = useT();
  return (
    <Stage
      head={<><Chip text="Đáy cao dần · 4 giờ" p={pr(T, S(4))} color={C.up} solid /><Chip text="Kẹp giữa hai vạch" p={pr(T, S(5))} color={C.gold} />{TA}</>}
      chart={<ChartA view={VA} draw={(g) => (<>
        <Band g={g} lo={3850} hi={3880} p={pr(T, S(5) + 1.5)} color={tint(C.down, 0.15)} label="3.850–3.880" labelColor={C.down} right />
        <Band g={g} lo={3630} hi={3640} p={pr(T, S(5) + 0.5)} color={tint(C.up, 0.2)} label="3.630" labelColor={C.up} right below />
        <Trail g={g} pts={LOWS.map(([i, v]) => [i, v] as const)} p={pr(T, S(4) + 0.4, 1.8)} color={C.up} />
        {LOWS.map(([i, v, l], k) => <Ring key={l} g={g} i={i} v={v} p={pr(T, S(4) + 0.4 + k * 0.6, 0.5)} color={C.up} label={l} />)}
      </>)} />}
    />
  );
};

// ── B16 · Lịch tuần sau ─────────────────────────────────
const CAL: readonly (readonly [string, string, string, number])[] = [["T2", "14/12", "", 0], ["T3", "15/12", "Giá sản xuất Mỹ", 2], ["T4", "16/12", "Bán lẻ Mỹ", 3], ["T5", "17/12", "ECB · Anh họp", 4], ["T6", "18/12", "Nhật Bản họp", 5]];
const B16Cal = () => {
  const { T, S } = useT();
  return (
    <Page kicker="Tuần đầy đủ cuối cùng trước kỳ nghỉ" title="Lịch tuần sau">
      <div style={row(28, { alignItems: "stretch", height: 440 })}>
        {CAL.map(([d, date, ev, i]) => (
          <In key={d} p={pr(T, 0.3)} style={{ flex: 1, display: "flex" }}>
            <div style={{ flex: 1, ...col(20), padding: "32px 28px", borderRadius: 24, border: `3px solid ${C.line}`, background: i ? "#fff" : "#f9fafb" }}>
              <div style={tx(48, C.ink, 800)}>{d}</div>
              <div style={tx(32, C.soft, 600)}>{date}</div>
              {ev ? <In p={pr(T, S(i))}><div style={{ ...tx(40, C.gold, 800), ...wrap }}>{ev}</div></In> : null}
            </div>
          </In>
        ))}
      </div>
    </Page>
  );
};

// ── B17 · Kịch bản ──────────────────────────────────────
const B17Scen = () => {
  const { T, S } = useT();
  const view: View = { i0: 24, i1: 72, lo: 3460, hi: 3920 };
  const L = A_.last;
  return (
    <Stage
      head={<><Chip text="Đóng cửa ngày > 3.880 = đổi xu hướng" p={pr(T, S(2) + 1)} color={C.down} />{TA}</>}
      chart={<ChartA view={view} draw={(g) => (<>
        <Band g={g} lo={3850} hi={3880} p={pr(T, 0.4)} color={tint(C.down, 0.15)} />
        <Trail g={g} pts={[[L, 3728], [L + 6, 3790], [L + 12, 3865]]} p={pr(T, S(1) + 1, 1.6)} color={C.up} />
        <Lbl x={g.x(L + 12)} y={g.y(3865) - 30} text="Số liệu Mỹ yếu" color={C.up} anchor="end" p={pr(T, S(1) + 2.6)} />
        <Trail g={g} pts={[[L, 3728], [L + 6, 3630], [L + 10, 3600], [L + 16, 3500]]} p={pr(T, S(3) + 0.6, 2)} color={C.down} />
        <HL g={g} v={3600} p={pr(T, S(3) + 2.4)} color={C.down} dash label="3.600" right />
        <HL g={g} v={3500} p={pr(T, S(3) + 3.4)} color={C.down} dash label="3.500" right />
        <Lbl x={g.x(L + 6)} y={g.y(3630) + 46} text="Thủng 3.630" color={C.down} anchor="start" p={pr(T, S(3) + 1.2)} />
        {pr(T, S(4)) > 0 ? (
          <rect x={g.x(L - 14)} y={g.y(3850)} width={g.x(L + 10) - g.x(L - 14)} height={g.y(3640) - g.y(3850)} fill={tint(C.gold, 0.12)} stroke={C.gold} strokeWidth={5} strokeDasharray="16 12" rx={16} opacity={pr(T, S(4))} />
        ) : null}
        <Lbl x={g.x(L - 2)} y={g.y(3850) - 20} text="Mình: đi ngang 3.640–3.850" color={C.gold} p={pr(T, S(4) + 0.6)} />
      </>)} />}
    />
  );
};

// ── B18 · Kết ───────────────────────────────────────────
const B18End = () => {
  const { T, S } = useT();
  return (
    <Page align="center">
      <In p={pr(T, 0.1)}><LogoKinhTe88 h={96} ink={C.ink} /></In>
      <In p={pr(T, 0.3)}><div style={tx(34, C.soft, 600)}>Phân tích cá nhân · không phải lời khuyên đầu tư</div></In>
      <In p={pr(T, S(2))}><div style={tx(72, C.ink, 800)}>Đợt mua: kỹ thuật hay nới lỏng trá hình?</div></In>
      <In p={pr(T, S(3))}><div style={tx(40, C.gold, 700)}>Bình luận cho mình biết</div></In>
      <div style={row(28)}>
        <Chip text="Thích" p={pr(T, S(4))} color={C.down} solid />
        <Chip text="Đăng ký" p={pr(T, S(4) + 0.4)} color={C.down} solid />
      </div>
    </Page>
  );
};

export const SCENES: Record<string, FC> = {
  "B00-1": Cold,
  "B01-1": B01Week, "B01-5": B01Cards, "B01-6": B01Q,
  "B02-1": B02Chart,
  "B03-1": B03Rate, "B03-3": B03Dots,
  "B04-1": B04Fed, "B04-5": B04Daily,
  "B05-1": B05Cpi, "B05-5": B05Gas, "B05-7": B05Gauge,
  "B06-1": B06Fri, "B06-4": B06Fri,
  "B07-1": B07Sjc,
  "B08-1": B08Q, "B08-2": B08Bills, "B08-4": B08Name, "B08-5": B08Pedals,
  "B09-1": B09Reserves, "B09-5": B09Pipes,
  "B10-1": B10Drain, "B10-5": B10Signs,
  "B11-1": B11Pump, "B11-3": B11Sum, "B11-5": B11Slice,
  "B12-1": B12Qe, "B12-3": B12Qe, "B12-6": B12Qe, "B12-9": B12Qe, "B12-12": B12Tech, "B12-14": B12House, "B12-15": B12End,
  "B13-1": B13Timeline,
  "B14-1": B14Scale, "B14-5": B14Headline,
  "B15-1": B15Daily, "B15-4": B15H4, "B15-5": B15H4,
  "B16-1": B16Cal,
  "B17-1": B17Scen, "B17-3": B17Scen, "B17-4": B17Scen,
  "B18-1": B18End,
};
