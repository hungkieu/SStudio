// Bộ cảnh Collage 2D của video 0001: vật cắt giấy, nhân vật giấy idle, các mẫu cảnh và bảng gán cảnh cho từng nhịp (SCENES).
// Ảnh vật/nền dùng chung ở shared/assets/img (tạo bằng ChatGPT theo PROMPTS.md ở đó, danh mục shared/assets/catalog.json), <tên>.png (nền trong suốt). Có file thì Prop dùng ảnh,
// chưa có thì vẽ tạm mảnh giấy ghi tên. Bố cục: khung flex + gap, chuyển động bằng transform (AGENTS.md).
import { createContext, useContext, type CSSProperties, type ReactNode } from "react";
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from "remotion";
import { dur, ease, stagger, useTween } from "../../../shared/motion";
import { mau, so } from "../../../shared/shots/chung";
import { collage, paperSurface } from "../../../shared/shots/intro/collage";
import { PaperPerson, type Pose } from "../../../shared/shots/intro/paperPerson";

// ── Ảnh từ shared/assets/img (webpack tự quét thư mục; thêm file thì Studio nạp lại) ──
type Ctx = { keys(): string[]; (k: string): string | { default: string } };
const ctx = (require as unknown as { context: (d: string, sub: boolean, re: RegExp) => Ctx }).context("../../../shared/assets/img", false, /\.png$/);
export const IMG: Record<string, string> = Object.fromEntries(
  ctx.keys().map((k) => {
    const m = ctx(k);
    return [k.replace(/^\.\//, "").replace(/\.png$/, ""), typeof m === "string" ? m : m.default];
  }),
);

// ── Nhịp: thời điểm câu trong nhịp, để điểm nhấn rơi đúng câu đang đọc ──
type Line = { readonly block: string; readonly i: number; readonly start: number };
export const BeatCtx = createContext<{ lines: readonly Line[]; offset: number }>({ lines: [], offset: 0 });
// c(i): giây (tính từ đầu nhịp) khi câu i bắt đầu; c(i, 1) = sau đó 1 giây.
const useCue = () => {
  const { lines, offset } = useContext(BeatCtx);
  const { fps } = useVideoConfig();
  return (i: number, plus = 0) => Math.max(0, (lines.find((l) => l.i === i)?.start ?? 0) - offset / fps) + plus;
};

// Đã tới giây t (tính trong nhịp) chưa: đổi trạng thái tại một câu.
const useAfter = (t: number) => useCurrentFrame() / useVideoConfig().fps >= t;

// ── Màu nhân vật ──
const YOU = `color-mix(in srgb, ${mau.series[0]} 72%, ${collage.ink})`; // bạn (người xem)
const A = collage.red; // gia đình bên trái
const B = collage.blue; // gia đình bên phải
const OLD = `color-mix(in srgb, ${collage.paper} 70%, ${collage.ink})`; // bác đầu ngõ, nhà nghiên cứu
const BANK = `color-mix(in srgb, ${collage.ink} 80%, ${collage.blue})`;
const SOIL = `color-mix(in srgb, ${collage.red} 30%, ${collage.paper})`;
const FIELD = `color-mix(in srgb, ${mau.up} 34%, ${collage.paper})`;
const alpha = (c: string, p: number) => `color-mix(in srgb, ${c} ${p}%, transparent)`;
const TORN = "polygon(0 3%, 40% 0, 100% 2%, 98% 98%, 55% 100%, 2% 98%)";

// ── Chuyển động cơ bản ──
type From = "up" | "down" | "left" | "right" | "pop" | "fade";
// Vào cảnh từ giây `at` (tính trong nhịp): trượt + nghiêng về chỗ, giảm tốc (ease.out). `pop` nảy nhẹ cho điểm nhấn.
export const In = ({ at = 0, from = "up", children, style }: { readonly at?: number; readonly from?: From; readonly children: ReactNode; readonly style?: CSSProperties }) => {
  const k = useTween();
  const p = k(at, at + dur.slow);
  const off = { up: [0, 140], down: [0, -140], left: [-260, 0], right: [260, 0], pop: [0, 0], fade: [0, 0] }[from];
  const s = from === "pop" ? k(at, at + dur.base, 0.55, 1, ease.pop) : 1;
  const r = from === "pop" || from === "fade" ? 0 : (1 - p) * 5;
  return (
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", opacity: k(at, at + dur.quick), transform: `translate(${off[0] * (1 - p)}px, ${off[1] * (1 - p)}px) scale(${s}) rotate(${r}deg)`, ...style }}>
      {children}
    </div>
  );
};

// Idle cho vật: lơ lửng và lắc rất nhẹ, lệch pha theo seed.
const Bob = ({ seed = 0, amp = 6, children }: { readonly seed?: number; readonly amp?: number; readonly children: ReactNode }) => {
  const t = useCurrentFrame() / useVideoConfig().fps + seed;
  return <div style={{ display: "flex", transform: `translateY(${Math.sin(t * 2.2) * amp}px) rotate(${Math.sin(t * 1.4) * 1.2}deg)` }}>{children}</div>;
};

// Đi ngang từ x0 tới x1 (px) trong [a, b] giây, có bước chân.
const Walk = ({ a, b, x0, x1, ...p }: { readonly a: number; readonly b: number; readonly x0: number; readonly x1: number } & Parameters<typeof PaperPerson>[0]) => {
  const k = useTween();
  const v = k(a, b, 0, 1, ease.inOut);
  const moving = v > 0 && v < 1;
  return (
    <div style={{ display: "flex", transform: `translateX(${x0 + (x1 - x0) * v}px)` }}>
      <PaperPerson {...p} pose={moving ? "walk" : (p.pose ?? "idle")} />
    </div>
  );
};

// ── Vật ──
// Ảnh ChatGPT nếu có, không thì `fb` (vẽ bằng code) hoặc mảnh giấy ghi tên.
// ponytail: một hệ số chung cho mọi vật (người dùng muốn ảnh to hơn); cảnh nào chật thì giảm w của cảnh đó.
const GROW = 1.3;
export const Prop = ({ n, w: w0 = 260, h: h0, fb, dim = false, tilt = 0 }: { readonly n: string; readonly w?: number; readonly h?: number; readonly fb?: ReactNode; readonly dim?: boolean; readonly tilt?: number }) => {
  const w = w0 * GROW, h = h0 && h0 * GROW;
  const style: CSSProperties = { width: w, height: h, rotate: `${tilt}deg`, opacity: dim ? 0.35 : 1, flex: "none" };
  if (IMG[n]) return <Img src={IMG[n]} style={{ ...style, height: h ?? "auto", objectFit: "contain", filter: collage.shadow }} />;
  if (fb) return <div style={{ ...style, display: "flex", justifyContent: "center", alignItems: "flex-end" }}>{fb}</div>;
  return (
    <div style={{ ...style, height: h ?? w * 0.75, ...paperSurface(collage.paper), clipPath: TORN, filter: collage.shadow, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: collage.serif, fontSize: 26, lineHeight: 1.2, color: alpha(collage.ink, 60) }}>
      {n}
    </div>
  );
};

// Nhà (vẽ bằng code, cũng là bản tạm của ảnh nha-lang).
export const House = ({ s = 1 }: { readonly s?: number }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", filter: collage.shadow, flex: "none" }}>
    <div style={{ width: 220 * s, height: 92 * s, ...paperSurface(collage.ink), clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }} />
    <div style={{ width: 172 * s, height: 124 * s, ...paperSurface(), display: "flex", justifyContent: "center", alignItems: "flex-end" }}>
      <div style={{ width: 44 * s, height: 70 * s, ...paperSurface(collage.blue) }} />
    </div>
  </div>
);

// Sổ nhỏ; empty = ô viền đứt cùng cỡ (chưa có sổ).
export const MiniBook = ({ empty = false, s = 1 }: { readonly empty?: boolean; readonly s?: number }) => (
  <div
    style={{
      width: 60 * s,
      height: 82 * s,
      borderRadius: 4 * s,
      rotate: "-6deg",
      boxSizing: "border-box",
      flex: "none",
      ...(empty ? { border: `${3 * s}px dashed ${alpha(collage.ink, 45)}` } : { ...paperSurface(collage.red), filter: collage.shadow, boxShadow: `inset ${8 * s}px 0 0 ${alpha(mau.bg, 25)}` }),
    }}
  />
);

const SoDo = ({ w = 150 }: { readonly w?: number }) => <Prop n="so-do" w={w} fb={<MiniBook s={w / 60} />} />;
const NhaLang = ({ s = 1 }: { readonly s?: number }) => <Prop n="nha-lang" w={230 * s} fb={<House s={s} />} />;

const cap = (t: ReactNode) => (typeof t === "string" ? t.charAt(0).toUpperCase() + t.slice(1) : t);

// Mẩu giấy chữ: số liệu, từ khóa. Ít chữ, chữ đậm serif. Chữ cái đầu tự viết hoa.
export const Tag = ({ children, color = collage.ivory, size = 44, tilt = -3 }: { readonly children: ReactNode; readonly color?: string; readonly size?: number; readonly tilt?: number }) => (
  <div
    style={{
      ...paperSurface(color),
      color: color === collage.red || color === collage.blue || color === collage.ink ? collage.ivory : collage.ink,
      fontFamily: collage.serif,
      fontWeight: 700,
      fontSize: size,
      lineHeight: 1.2,
      padding: `${size * 0.22}px ${size * 0.55}px`,
      rotate: `${tilt}deg`,
      filter: collage.shadow,
      whiteSpace: "nowrap",
      flex: "none",
    }}
  >
    {cap(children)}
  </div>
);

// Dòng chữ lớn cho câu chốt (dùng rất ít).
const Big = ({ children, size = 88 }: { readonly children: ReactNode; readonly size?: number }) => (
  <div style={{ fontFamily: collage.serif, fontWeight: 700, fontSize: size, lineHeight: 1.18, letterSpacing: -size * 0.02, color: collage.ink, textAlign: "center", maxWidth: 1500 }}>{children}</div>
);

// Mũi tên giấy, vẽ dần.
const Arrow = ({ at = 0, w = 160, color = collage.ink }: { readonly at?: number; readonly w?: number; readonly color?: string }) => {
  const k = useTween();
  const p = k(at, at + dur.base);
  return (
    <svg width={w} height={60} viewBox={`0 0 ${w} 60`} style={{ flex: "none", filter: collage.shadow }}>
      <path d={`M8 30 L${8 + (w - 40) * p} 30`} stroke={color} strokeWidth={10} strokeLinecap="round" />
      {p > 0.9 && <path d={`M${w - 44} 12 L${w - 10} 30 L${w - 44} 48 Z`} fill={color} />}
    </svg>
  );
};

// Dấu gạch chéo đỏ (bỏ, không được).
const Cross = ({ at = 0, s = 120 }: { readonly at?: number; readonly s?: number }) => {
  const p = useTween()(at, at + dur.base);
  return (
    <svg width={s} height={s} viewBox="0 0 64 64" style={{ flex: "none" }}>
      <path d={`M12 12 L${12 + 40 * p} ${12 + 40 * p} M52 12 L${52 - 40 * p} ${12 + 40 * p}`} stroke={collage.red} strokeWidth={9} strokeLinecap="round" />
    </svg>
  );
};

const Check = ({ at = 0, s = 110 }: { readonly at?: number; readonly s?: number }) => {
  const p = useTween()(at, at + dur.base);
  return (
    <svg width={s} height={s} viewBox="0 0 64 64" style={{ flex: "none" }}>
      <path d="M10 34 L26 50 L54 14" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} stroke={`color-mix(in srgb, ${mau.up} 60%, ${mau.bg})`} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
};

// ── Khung cảnh ──
type Dir = "row" | "column";
export const Stage = ({ children, bg = collage.paleBlue, dir = "row", gap = 56, pad = "80px 120px", align = "center" }: { readonly children: ReactNode; readonly bg?: string; readonly dir?: Dir; readonly gap?: number; readonly pad?: string; readonly align?: CSSProperties["alignItems"] }) => (
  <AbsoluteFill style={{ ...paperSurface(bg), overflow: "hidden" }}>
    <div style={{ height: "100%", display: "flex", flexDirection: dir, alignItems: align, justifyContent: "center", gap, padding: pad, boxSizing: "border-box" }}>{children}</div>
  </AbsoluteFill>
);

const Row = ({ children, gap = 40, align = "flex-end" }: { readonly children: ReactNode; readonly gap?: number; readonly align?: CSSProperties["alignItems"] }) => (
  <div style={{ display: "flex", alignItems: align, justifyContent: "center", gap }}>{children}</div>
);
const Col = ({ children, gap = 24 }: { readonly children: ReactNode; readonly gap?: number }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap }}>{children}</div>
);

// Một thửa: tờ giấy sọc xanh, vật ở trên, nhà và người ở dưới. Thumbnail dùng chung.
export const Lot = ({ tilt, height = 520, grow = 1, children }: { readonly tilt: number; readonly height?: number | string; readonly grow?: number; readonly children: ReactNode }) => (
  <div
    style={{
      flex: grow,
      height,
      ...paperSurface(FIELD),
      backgroundImage: `repeating-linear-gradient(115deg, transparent 0 34px, ${alpha(collage.ink, 14)} 34px 38px), ${collage.texture}`,
      clipPath: TORN,
      filter: collage.shadow,
      rotate: `${tilt}deg`,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "48px 20px 56px",
      boxSizing: "border-box",
    }}
  >
    {children}
  </div>
);

// Hình xuyên suốt: hai thửa sát nhau, cùng con đường. l/r: vật trên thửa; lp/rp: người đứng cạnh nhà; mid: dải giữa hai thửa (người mua, dải đất tranh chấp, giếng).
export const Lots = ({ l, r, lp, rp, mid, rGrow = 1, house = true, road }: { readonly l?: ReactNode; readonly r?: ReactNode; readonly lp?: ReactNode; readonly rp?: ReactNode; readonly mid?: ReactNode; readonly rGrow?: number; readonly house?: boolean; readonly road?: ReactNode }) => (
  <Stage dir="column" gap={20} pad="48px 80px 40px" align="stretch">
    <div style={{ flex: 1, display: "flex", gap: 40, alignItems: "stretch" }}>
      {[
        [l, lp, -1.5, 1],
        [r, rp, 1.5, rGrow],
      ].map(([items, people, tilt, grow], k) => (
        <div key={k} style={{ display: "contents" }}>
          {k === 1 && mid && <div style={{ width: 300, display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", gap: 16, paddingBottom: 30 }}>{mid}</div>}
          <Lot tilt={tilt as number} height="100%" grow={grow as number}>
            <div style={{ minHeight: 220, display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "center", gap: 28 }}>{items as ReactNode}</div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 24 }}>
              {house && <NhaLang />}
              {people as ReactNode}
            </div>
          </Lot>
        </div>
      ))}
    </div>
    {/* Con đường chung trước hai thửa; xe hoặc người có thể đi trên đó */}
    <div style={{ height: 44, ...paperSurface(collage.ink), opacity: 0.85, display: "flex", alignItems: "center" }}>{road}</div>
  </Stage>
);

// Ô giá: tờ trả giá, ghi `?` hoặc số.
const Price = ({ v = "1 tỷ", at = 0 }: { readonly v?: string; readonly at?: number }) => (
  <In at={at} from="pop">
    <div style={{ display: "grid", placeItems: "center" }}>
      <div style={{ gridArea: "1 / 1", display: "flex" }}>
        <Prop n="to-tra-gia" w={170} fb={<div style={{ width: 150, height: 110, ...paperSurface(collage.ivory), clipPath: TORN, filter: collage.shadow }} />} />
      </div>
      {/* position: relative để chữ vẽ trên ảnh: ảnh có filter nên được vẽ ở lớp trên nội dung thường */}
      <div style={{ gridArea: "1 / 1", position: "relative", paddingTop: 24, fontFamily: collage.serif, fontWeight: 700, fontSize: 50, lineHeight: 1.2, color: collage.ink, whiteSpace: "nowrap" }}>{v}</div>
    </div>
  </In>
);

// Người: viết tắt cho bảng cảnh.
const P = (color: string, pose: Pose = "idle", o: { hat?: boolean; flip?: boolean; seed?: number; h?: number; blend?: number } = {}) => <PaperPerson color={color} pose={pose} hat={o.hat} flip={o.flip} seed={o.seed ?? 0} height={o.h ?? 280} blend={o.blend} />;

// Thẻ nhà nghiên cứu: nhân vật giấy chung chung (không dùng ảnh người thật) + tên.
const People = ({ names, note, color = OLD }: { readonly names: readonly string[]; readonly note?: ReactNode; readonly color?: string }) => (
  <Stage dir="column" gap={48}>
    <Row gap={120}>
      {names.map((n, k) => (
        <In key={n} at={k * 0.35} from="up">
          <Col gap={20}>
            {P(color, k % 2 ? "wave" : "idle", { seed: k, h: 380, flip: k % 2 === 1 })}
            <Tag size={46} tilt={k % 2 ? 2 : -2}>
              {n}
            </Tag>
          </Col>
        </In>
      ))}
    </Row>
    {note && <In at={0.9}>{note}</In>}
  </Stage>
);

// Hàng thẻ giấy vào lần lượt (bốn quyền, danh sách việc).
const Cards = ({ items, at = 0, gap = 1, color = collage.ivory }: { readonly items: readonly ReactNode[]; readonly at?: number; readonly gap?: number; readonly color?: string }) => (
  <Row gap={36} align="center">
    {items.map((it, k) => (
      <In key={k} at={at + k * gap} from="pop">
        <div style={{ ...paperSurface(color), clipPath: TORN, filter: collage.shadow, padding: "36px 32px", minWidth: 260, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, rotate: `${k % 2 ? 2 : -2}deg`, fontFamily: collage.serif, fontWeight: 700, fontSize: 40, lineHeight: 1.2, color: collage.ink }}>
          {it}
        </div>
      </In>
    ))}
  </Row>
);

// Xấp giấy chuyển nhượng nối nhau bằng chỉ; `seek` = chỉ số tờ đang được soi; `broken` = tờ ở giữa không khớp.
const Chain = ({ n = 5, seek = -1, broken = false, at = 0 }: { readonly n?: number; readonly seek?: number; readonly broken?: boolean; readonly at?: number }) => {
  const k = useTween();
  return (
    <Row gap={0} align="center">
      {Array.from({ length: n }, (_, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center" }}>
          {i > 0 && <div style={{ width: 60, height: 6, background: broken && i === Math.floor(n / 2) ? collage.red : collage.ink, opacity: k(at + i * stagger * 3, at + i * stagger * 3 + dur.base) }} />}
          <In at={at + i * stagger * 3} from="down">
            <div style={{ width: 210, height: 280, ...paperSurface(i === n - 1 ? collage.paper : collage.ivory), clipPath: TORN, filter: collage.shadow, rotate: `${(i % 2 ? 3 : -3) + (broken && i === Math.floor(n / 2) ? 9 : 0)}deg`, outline: i === seek ? `8px solid ${collage.red}` : "none", display: "flex", flexDirection: "column", gap: 18, padding: 28, boxSizing: "border-box" }}>
              {[70, 90, 55, 80].map((w, j) => (
                <div key={j} style={{ height: 10, width: `${w}%`, background: alpha(collage.ink, 35) }} />
              ))}
              <div style={{ marginTop: "auto", alignSelf: "flex-end", width: 44, height: 44, borderRadius: "50%", border: `5px solid ${alpha(collage.red, 70)}` }} />
            </div>
          </In>
        </div>
      ))}
    </Row>
  );
};

// Hai nhóm tỉnh (S04 bảng 4A): tỷ trọng diện tích cây lâu năm và cây ăn quả, đợt 1992–93 và 1997–98. `full` = vẽ tới đợt sau.
const SLOPE = [
  { name: "Tỉnh cấp giấy rộng", a: 8.7, b: 13.72, color: collage.red },
  { name: "Tỉnh cấp giấy hẹp", a: 10.17, b: 9.59, color: collage.blue },
];
const Slope = ({ full, at = 0, gap = false }: { readonly full: boolean; readonly at?: number; readonly gap?: boolean }) => {
  const k = useTween();
  const W = 1100, H = 560, x0 = 150, x1 = 900, y = (v: number) => H - 40 - ((v - 6) / 10) * (H - 100);
  const p = full ? k(at, at + dur.slow * 2, 0, 1, ease.inOut) : 0;
  return (
    <svg width={W} height={H} style={{ filter: collage.shadow, overflow: "visible" }}>
      {["1992–93", "1997–98"].map((t, i) => (
        <text key={t} x={i ? x1 : x0} y={H} textAnchor="middle" fontFamily={collage.serif} fontSize={36} fill={collage.ink} opacity={i && !full ? 0.3 : 0.8}>
          {t}
        </text>
      ))}
      {SLOPE.map((s) => {
        const xb = x0 + (x1 - x0) * p, yb = y(s.a) + (y(s.b) - y(s.a)) * p;
        return (
          <g key={s.name}>
            <line x1={x0} y1={y(s.a)} x2={xb} y2={yb} stroke={s.color} strokeWidth={12} strokeLinecap="round" />
            <circle cx={x0} cy={y(s.a)} r={16} fill={s.color} stroke={collage.ivory} strokeWidth={4} />
            <text x={x0 - 30} y={y(s.a) + 13} textAnchor="end" fontFamily={collage.serif} fontWeight={700} fontSize={38} fill={collage.ink}>
              {so(s.a, 2)}%
            </text>
            {p > 0.98 && (
              <>
                <circle cx={xb} cy={yb} r={16} fill={s.color} stroke={collage.ivory} strokeWidth={4} />
                <text x={xb + 30} y={yb + 13} fontFamily={collage.serif} fontWeight={700} fontSize={38} fill={collage.ink}>
                  {so(s.b, 2)}%
                </text>
              </>
            )}
            {!full && (
              <text x={x1} y={y(s.b) + 20} textAnchor="middle" fontFamily={collage.serif} fontWeight={700} fontSize={60} fill={s.color} opacity={0.5}>
                ?
              </text>
            )}
          </g>
        );
      })}
      {gap && p > 0.98 && (
        <g opacity={k(at + dur.slow * 2, at + dur.slow * 2 + dur.base)}>
          <line x1={x1 - 60} y1={y(13.72)} x2={x1 - 60} y2={y(9.59)} stroke={collage.ink} strokeWidth={4} strokeDasharray="10 8" />
        </g>
      )}
    </svg>
  );
};

// Cảnh biểu đồ B03: chú giải hai nhóm tỉnh (sổ phát nhiều / ít) bên trái, biểu đồ bên phải, ô chữ cố định bên dưới.
// B03-27 và B03-28 dùng chung bố cục nên khi sang nhịp, hình đứng yên, chỉ đường kẻ vẽ tiếp.
const SlopeScene = ({ full, at = 0, note }: { readonly full: boolean; readonly at?: number; readonly note?: ReactNode }) => (
  <Stage dir="column" gap={20}>
    <Row gap={60} align="center">
      <Col gap={56}>
        {SLOPE.map((s, k) => (
          <Col key={s.name} gap={14}>
            <Row gap={10} align="center">{[0, 1, 2].map((i) => (k === 0 || i === 0 ? <SoDo key={i} w={56} /> : <MiniBook key={i} empty s={1.2} />))}</Row>
            <Tag size={34} color={s.color} tilt={k ? 2 : -2}>{s.name}</Tag>
          </Col>
        ))}
      </Col>
      <Slope full={full} at={at} gap={full} />
    </Row>
    <div style={{ height: 110, display: "flex", alignItems: "center" }}>{note}</div>
  </Stage>
);

// Ô kẻ đứt quanh thửa đất trên trang bản đồ của so-do-mo.png (toạ độ theo pixel ảnh 1448×1086), hiện khi nhắc "ranh giới".
const Boundary = ({ at }: { readonly at: number }) => {
  const p = useTween()(at, at + dur.slow);
  return (
    <svg viewBox="0 0 1448 1086" style={{ gridArea: "1 / 1", width: "100%", height: "100%", opacity: p, transform: `scale(${1.15 - 0.15 * p})`, overflow: "visible" }}>
      <rect x={130} y={210} width={410} height={490} rx={10} fill="none" stroke={collage.red} strokeWidth={12} strokeDasharray="34 22" strokeDashoffset={-useCurrentFrame() * 1.5} />
    </svg>
  );
};

// Nhún nhẹ tại chỗ: đường cos trơn (không nảy gắt ở đáy), 0,9 nhịp/giây, tối đa 7px; `v` 0..1 tăng dần biên độ.
const Hop = ({ v, seed = 0, children }: { readonly v: number; readonly seed?: number; readonly children: ReactNode }) => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return <div style={{ display: "flex", transform: `translateY(${-((1 - Math.cos(t * Math.PI * 1.8 + seed * 0.9)) / 2) * 7 * v}px)` }}>{children}</div>;
};

// Bốn ô đếm được (B07): ô sáng dần theo câu.
const TILES = [
  { n: "cay-ca-phe", t: "cây mới trồng" },
  { n: "canh-dong", t: "đất vào sản xuất" },
  { n: "may-bom", t: "khoản đầu tư mới" },
  { n: "dong-ho", t: "công xác minh bớt được" },
];
const Tiles = ({ lit }: { readonly lit: readonly number[] }) => (
  <Stage gap={32}>
    {TILES.map((t, k) => {
      const on = lit[k];
      return (
        <div key={t.n} style={{ flex: 1, height: 600, ...paperSurface(on !== undefined ? collage.ivory : alpha(collage.ivory, 35)), clipPath: TORN, filter: collage.shadow, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28, rotate: `${k % 2 ? 1.5 : -1.5}deg` }}>
          {on !== undefined ? (
            <In at={on} from="pop">
              <Col gap={28}>
                <Bob seed={k}>
                  <Prop n={t.n} w={220} />
                </Bob>
                <div style={{ fontFamily: collage.serif, fontWeight: 700, fontSize: 38, lineHeight: 1.2, color: collage.ink, textAlign: "center" }}>{t.t}</div>
              </Col>
            </In>
          ) : (
            <div style={{ fontFamily: collage.serif, fontSize: 120, lineHeight: 1.2, color: alpha(collage.ink, 30) }}>?</div>
          )}
        </div>
      );
    })}
  </Stage>
);

// Cả làng: lưới thửa nhỏ, mỗi thửa một nhà; `tag` hiện trên từng thửa lần lượt.
const Village = ({ tag, at = 0, people = false }: { readonly tag?: ReactNode; readonly at?: number; readonly people?: boolean }) => (
  <Stage pad="60px 100px">
    <div style={{ display: "flex", flexWrap: "wrap", gap: 28, justifyContent: "center", width: 1600 }}>
      {Array.from({ length: 10 }, (_, i) => (
        <div key={i} style={{ width: 290, height: 420, ...paperSurface(FIELD), clipPath: TORN, filter: collage.shadow, rotate: `${((i * 37) % 7) - 3}deg`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", padding: "26px 0 30px", boxSizing: "border-box" }}>
          <div style={{ height: 80, display: "flex", alignItems: "center" }}>{tag && <In at={at + i * 0.12} from="pop">{tag}</In>}</div>
          <Row gap={10}>
            <NhaLang s={0.6} />
            {people && P(i % 2 ? A : B, "idle", { h: 150, seed: i, hat: true })}
          </Row>
        </div>
      ))}
    </div>
  </Stage>
);

// Sổ cái hai cột (ví dụ giả định): mỗi cột một dòng số, kết quả ở dưới.
const Ledger = ({ cols, result, at = 0 }: { readonly cols: readonly { t: ReactNode; v: string; c: string }[]; readonly result?: ReactNode; readonly at?: number }) => (
  <Stage dir="column" gap={44}>
    <Row gap={64} align="stretch">
      {cols.map((c, k) => (
        <In key={k} at={at + k * 1.2} from="up">
          <div style={{ width: 520, ...paperSurface(collage.ivory), clipPath: TORN, filter: collage.shadow, padding: "40px 44px", display: "flex", flexDirection: "column", gap: 24, rotate: `${k ? 1.5 : -1.5}deg` }}>
            <div style={{ fontFamily: collage.serif, fontSize: 40, lineHeight: 1.2, color: alpha(collage.ink, 70) }}>{c.t}</div>
            <div style={{ fontFamily: collage.serif, fontWeight: 700, fontSize: 84, lineHeight: 1.15, color: c.c }}>{c.v}</div>
          </div>
        </In>
      ))}
    </Row>
    {result && <In at={at + cols.length * 1.2 + 0.4} from="pop">{result}</In>}
    <Tag size={30} color={collage.paper} tilt={0}>
      ví dụ giả định
    </Tag>
  </Stage>
);

// Đồng xu chuyển từ người trả sang người nhận: một bên +, một bên −.
const Transfer = ({ at = 0, sum = false }: { readonly at?: number; readonly sum?: boolean }) => {
  const k = useTween();
  const v = k(at, at + 1.6, 0, 1, ease.inOut);
  return (
    <Stage dir="column" gap={36}>
      <Row gap={80} align="center">
        <Col gap={16}>
          {P(A, "hold", { seed: 1, h: 320 })}
          <Tag color={collage.ivory}>+ tiền thuê</Tag>
        </Col>
        <div style={{ width: 520, height: 120, display: "flex", alignItems: "center", transform: `translateX(${(1 - v) * 360 - 180}px) translateY(${-60 - Math.sin(v * Math.PI) * 90}px)` }}>
          <Prop n="tien-xu" w={120} fb={<div style={{ width: 110, height: 110, borderRadius: "50%", ...paperSurface(mau.series[0]), filter: collage.shadow }} />} />
        </div>
        <Col gap={16}>
          {P(B, "point", { seed: 2, h: 320, flip: true, hat: true })}
          <Tag color={collage.ivory}>− tiền thuê</Tag>
        </Col>
      </Row>
      {sum && (
        <In at={at + 2} from="pop">
          <Tag size={64} color={collage.paper}>
            + và − = 0
          </Tag>
        </In>
      )}
    </Stage>
  );
};

// Hai quầy cho vay minh họa (không logo).
const Counters = ({ left, right, crowd = false }: { readonly left?: ReactNode; readonly right?: ReactNode; readonly crowd?: boolean }) => (
  <Stage gap={140} align="flex-end" pad="80px 120px 120px">
    {[
      ["Ngân hàng Nông nghiệp", left, false],
      ["Ngân hàng Chính sách xã hội", right, crowd],
    ].map(([name, mark, group], k) => (
      <Col key={k} gap={20}>
        <div style={{ height: 120, display: "flex", alignItems: "flex-end" }}>{mark as ReactNode}</div>
        <Row gap={12}>
          {(group as boolean) && [0, 1].map((s) => <div key={s}>{P(s ? A : YOU, "idle", { h: 220, seed: s + 4, hat: true })}</div>)}
          <Prop n="quay-ngan-hang" w={420} fb={<div style={{ width: 400, height: 300, ...paperSurface(collage.ivory), clipPath: TORN, filter: collage.shadow }} />} />
          {P(BANK, "idle", { h: 240, seed: k + 2, flip: true })}
        </Row>
        <Tag size={32} color={collage.paper} tilt={0}>
          {name as string}
        </Tag>
      </Col>
    ))}
  </Stage>
);

// Ngõ làng: nền ảnh ngo-lang (nếu có), người đứng trên một hàng.
const Lane = ({ children, door = "open" }: { readonly children: ReactNode; readonly door?: "open" | "locked" }) => (
  <AbsoluteFill style={{ ...paperSurface(collage.paleBlue), overflow: "hidden" }}>
    {IMG["ngo-lang"] && <Img src={IMG["ngo-lang"]} style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute" }} />}
    <div style={{ height: "100%", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 70, padding: "0 120px 90px", boxSizing: "border-box", position: "relative" }}>
      <Col gap={0}>
        <Prop n="nha-bac" w={460} fb={<House s={1.6} />} />
        {door === "locked" && (
          <div style={{ marginTop: -150, height: 150, display: "flex", alignItems: "center" }}>
            <Prop n="khoa" w={90} fb={<div style={{ width: 70, height: 80, borderRadius: 10, ...paperSurface(mau.series[0]), filter: collage.shadow }} />} />
          </div>
        )}
      </Col>
      {children}
    </div>
  </AbsoluteFill>
);

// ── Bảng cảnh: key "<cụm>-<câu bắt đầu nhịp>" khớp beats.ts ──
// Nhịp shot có sẵn nằm ở SHOTS trong Video.tsx.
type Scene = () => ReactNode;
const S: Record<string, Scene> = {
  // B01 · Hai mảnh đất
  "B01-1": () => <Lots mid={<Walk a={0} b={3} x0={-260} x1={0} color={YOU} />} />,
  "B01-3": () => {
    const c = useCue();
    return <Lots l={<Price />} r={<><Price at={0.3} /><In at={c(3, 3)} from="pop"><MiniBook empty s={2.4} /></In></>} rp={P(B, "point", { flip: true, seed: 2 })} mid={P(YOU, "idle")} />;
  },
  "B01-4": () => {
    const c = useCue();
    const ask = useAfter(c(5));
    return <Lots l={<><Price /><In at={0.4} from="down"><SoDo /></In></>} r={<><Price v={ask ? "?" : "1 tỷ"} /><MiniBook empty s={2.4} /></>} lp={P(A, "hold", { seed: 1 })} rp={P(B, "idle", { flip: true, seed: 2 })} mid={<In at={c(5)} from="fade">{P(YOU, "point", { flip: true })}</In>} />;
  },
  "B01-6": () => {
    const c = useCue();
    const got = useAfter(c(6, 2.2));
    return <Lots l={<><Price /><SoDo /></>} r={<><Price v={useAfter(c(7)) ? "1 tỷ" : "?"} />{got ? <In at={c(6, 2.2)} from="down"><SoDo /></In> : <MiniBook empty s={2.4} />}</>} lp={P(A, "idle", { seed: 1 })} rp={P(B, "wave", { flip: true, seed: 2 })} mid={P(YOU, "idle")} />;
  },
  "B01-8": () => (
    <Stage dir="column" gap={60}>
      <Row gap={60}>
        <Bob><SoDo w={180} /></Bob>
        {P(YOU, "idle", { h: 340 })}
        <Price v="+ ?" />
      </Row>
      <In at={0.6}><Big>Bạn trả thêm cho điều gì?</Big></In>
    </Stage>
  ),

  // B02 · Người mua thực sự trả tiền cho điều gì?
  "B02-1": () => {
    const c = useCue();
    const cheer = useTween()(c(2, 1.8), c(2, 1.8) + dur.slow, 0, 1, ease.inOut); // tay từ idle lên vẫy trong 0,8 giây
    return (
      <Stage dir="column" gap={40}>
        <Row gap={30}>
          {[A, B, YOU, OLD, A].map((col, k) => <In key={k} at={k * stagger * 3}><Hop v={cheer} seed={k}>{P(col, "wave", { h: 240, seed: k, hat: k % 2 === 0, blend: cheer })}</Hop></In>)}
        </Row>
        <Prop n="manh-dat" w={860} h={340} />
        <In at={c(2, 1)} from="pop"><Tag size={56}>quyền sử dụng đất</Tag></In>
      </Stage>
    );
  },
  "B02-3": () => (
    <Stage gap={80}>
      <Col gap={0}>
        <Prop n="manh-dat" w={700} h={300} />
        <In at={1.5} from="down" style={{ marginTop: -200 }}><Prop n="so-do-mo" w={420} /></In>
      </Col>
      {P(A, "hold", { h: 360, hat: true, flip: true })}
    </Stage>
  ),
  "B02-5": () => (
    <Stage>
      <Cards
        gap={1.6}
        items={([
          ["Chuyển nhượng", A, "hold", "hop-dong", true],
          ["Cho thuê", B, "point", "nha-lang", false],
          ["Thừa kế", OLD, "idle", "so-do", true],
          ["Thế chấp", BANK, "wave", "tui-tien", false],
        ] as const).map(([t, col, pose, n, hat], k) => (
          <>
            <Row gap={8}>{P(col, pose, { h: 260, seed: k, hat })}<Prop n={n} w={130} /></Row>
            {t}
          </>
        ))}
      />
    </Stage>
  ),
  "B02-6": () => <People names={["Douglass North", "Robert Fogel"]} note={<Row gap={24} align="center"><Prop n="huy-chuong" w={130} /><Tag color={collage.red}>Nobel Kinh tế 1993</Tag></Row>} />,
  "B02-7": () => (
    <Stage gap={60}>
      {P(A, "hold", { h: 340, seed: 1 })}
      <Bob><Prop n="so-tay-luat" w={360} /></Bob>
      {P(B, "hold", { h: 340, flip: true, seed: 2 })}
    </Stage>
  ),
  "B02-8": () => {
    const c = useCue();
    return (
      <Stage dir="column" gap={40}>
        <Row gap={50}>
          {P(A, "hold", { h: 340, seed: 1 })}
          <In at={0.3} from="pop"><SoDo w={180} /></In>
          <In at={c(8, 4)} from="fade">{P(B, "hold", { h: 340, flip: true, seed: 2 })}</In>
        </Row>
        <In at={c(8, 5)} from="pop"><Check /></In>
      </Stage>
    );
  },
  "B02-9": () => <Lots l={<In from="pop"><Prop n="so-do-mo" w={300} /></In>} r={<SoDo />} lp={P(A, "hold", { seed: 1 })} rp={P(B, "idle", { flip: true, seed: 2 })} mid={P(YOU, "idle")} />,
  "B02-11": () => {
    const c = useCue();
    return (
      <Stage gap={60}>
        <In from="pop">
          <div style={{ display: "grid" }}>
            <div style={{ gridArea: "1 / 1", display: "flex" }}><Prop n="so-do-mo" w={820} /></div>
            <Boundary at={c(12)} />
          </div>
        </In>
        <Col gap={28}>
          <In at={0.5} from="right"><Tag>tên người</Tag></In>
          <In at={c(12)} from="right"><Tag>ranh giới</Tag></In>
          <In at={c(12, 1.2)} from="right"><Tag>diện tích</Tag></In>
        </Col>
      </Stage>
    );
  },
  "B02-13": () => <Lots l={<><SoDo /><In at={2} from="pop"><Check /></In></>} r={<><MiniBook empty s={2.4} /><Cross at={2.4} /></>} lp={P(A, "idle", { seed: 1 })} rp={P(B, "idle", { flip: true, seed: 2 })} mid={P(YOU, "idle")} />,
  "B02-16": () => {
    const c = useCue();
    return (
      <Stage gap={120}>
        {[true, false].map((paper, k) => (
          <Col key={k} gap={24}>
            <div style={{ height: 110, display: "flex", alignItems: "flex-end" }}>{paper && <In at={c(16, 7)} from="pop"><Tag size={72} color={collage.red}>+7,2%</Tag></In>}</div>
            <In at={k * 0.4} from="up"><Prop n="tin-rao" w={360} /></In>
            <Row gap={16} align="center">{paper ? <SoDo w={70} /> : <MiniBook empty />}<Tag size={34} color={collage.paper}>giá chào</Tag></Row>
          </Col>
        ))}
      </Stage>
    );
  },
  "B02-17": () => (
    <Stage gap={50}>
      <In from="left"><Tag size={60}>giá chào</Tag></In>
      <In at={0.6} from="pop"><Big size={110}>≠</Big></In>
      <In at={1} from="right"><Tag size={60} color={collage.paper}>giá giao dịch</Tag></In>
      {P(YOU, "idle", { h: 320 })}
    </Stage>
  ),
  "B02-19": () => (
    <Stage gap={40}>
      <SoDo w={260} />
      <Bob amp={14}><Prop n="kinh-lup" w={300} /></Bob>
      {P(YOU, "point", { h: 320, flip: true })}
    </Stage>
  ),
  "B02-20": () => (
    <Stage dir="column" gap={40}>
      <Prop n="manh-dat" w={760} h={320} />
      <Row gap={30} align="center"><In at={1.6} from="pop"><Tag size={72}>1 tỷ đồng</Tag></In><Tag size={30} color={collage.paper} tilt={0}>ví dụ giả định</Tag></Row>
    </Stage>
  ),
  "B02-24": () => (
    <Stage dir="column" gap={40}>
      <Row gap={80}>
        {["800 triệu", "980 triệu"].map((v, k) => <Col key={v} gap={20}><Prop n="manh-dat" w={520} h={240} /><Tag size={60} color={k ? collage.ivory : collage.paper}>{v}</Tag></Col>)}
      </Row>
      <In at={1.2} from="pop"><Tag size={72} color={collage.red}>chênh 180 triệu</Tag></In>
    </Stage>
  ),
  "B02-25": () => (
    <Stage gap={80}>
      <Prop n="manh-dat" w={640} h={300} dim />
      <In at={0.5} from="pop"><Prop n="con-dau" w={300} fb={<Tag size={70} color={collage.red} tilt={-12}>GIẢ ĐỊNH</Tag>} /></In>
    </Stage>
  ),
  "B02-26": () => {
    const c = useCue();
    return (
      <Stage gap={50}>
        <Prop n="manh-dat" w={560} h={280} />
        <In at={c(26, 4)} from="fade"><Big size={120}>+</Big></In>
        <In at={c(26, 5)} from="pop"><Col gap={10}><SoDo w={170} /><Check /></Col></In>
        {P(YOU, "idle", { h: 320, flip: true })}
      </Stage>
    );
  },
  "B02-27": () => <Lots l={<SoDo />} r={<SoDo />} lp={P(A, "wave", { seed: 1 })} rp={P(B, "idle", { flip: true, seed: 2 })} />,

  // B03 · Cái cây chưa được trồng
  "B03-1": () => {
    const c = useCue();
    return <Lots l={<In at={c(3)} from="pop"><Prop n="cay-ngan-ngay" w={200} dim /></In>} lp={<In at={c(2)} from="fade">{P(YOU, "idle", { hat: true })}</In>} rp={P(B, "idle", { flip: true, hat: true, seed: 2 })} />;
  },
  "B03-4": () => {
    const c = useCue();
    return <Lots l={[0, 1, 2].map((k) => <In key={k} at={k * 0.3} from="down"><Prop n="bau-ca-phe" w={110} /></In>)} mid={<In at={c(5)} from="up"><div style={{ width: 200, height: 640, ...paperSurface(SOIL), clipPath: TORN, filter: collage.shadow }} /></In>} lp={P(YOU, "idle", { hat: true })} rp={P(B, "idle", { flip: true, hat: true, seed: 2 })} />;
  },
  "B03-6": () => {
    const c = useCue();
    return (
      <Stage gap={50}>
        <Prop n="bau-ca-phe" w={200} />
        <Arrow at={0.5} />
        <In at={c(7)} from="pop"><Prop n="lich" w={260} fb={<Tag size={64} color={collage.ivory}>vài năm</Tag>} /></In>
        <Arrow at={c(7, 1)} />
        <Prop n="cay-ca-phe" w={320} dim />
      </Stage>
    );
  },
  "B03-8": () => <Lots l={<Prop n="bau-ca-phe" w={110} />} mid={<div style={{ width: 200, height: 640, ...paperSurface(SOIL), clipPath: TORN, filter: collage.shadow, outline: `6px dashed ${collage.red}` }} />} lp={P(YOU, "idle", { hat: true })} rp={P(B, "point", { flip: true, hat: true, seed: 2 })} />,
  "B03-11": () => {
    const c = useCue();
    const k = useTween();
    return (
      <Stage gap={90}>
        <div style={{ display: "flex", transform: `scale(${0.6 + 0.4 * k(c(12), c(13, 2))})`, transformOrigin: "bottom" }}><Prop n="cay-ca-phe" w={380} /></div>
        <Col gap={20}>
          <In at={c(12)} from="pop"><Prop n="lich" w={220} fb={<Tag size={56}>1 năm</Tag>} /></In>
          <In at={c(13)} from="pop"><Prop n="lich" w={220} fb={<Tag size={56}>2 năm</Tag>} /></In>
        </Col>
      </Stage>
    );
  },
  "B03-14": () => (
    <Stage gap={60}>
      {P(YOU, "point", { hat: true, h: 320 })}
      <Col gap={20}><Bob><Prop n="dong-ho" w={200} /></Bob><Bob seed={1}><Prop n="tien-xu" w={150} /></Bob></Col>
      {P(B, "point", { flip: true, hat: true, h: 320, seed: 2 })}
    </Stage>
  ),
  "B03-15": () => <Lots l={<In from="down"><Prop n="cay-ngan-ngay" w={240} /></In>} mid={<div style={{ width: 200, height: 640, ...paperSurface(SOIL), clipPath: TORN, outline: `6px dashed ${collage.red}` }} />} lp={P(YOU, "idle", { hat: true })} rp={P(B, "idle", { flip: true, hat: true, seed: 2 })} />,
  "B03-17": () => {
    const c = useCue();
    return <Lots l={<Prop n="cay-ngan-ngay" w={200} />} mid={<><In at={c(18)} from="pop"><Prop n="bien-ban" w={220} /></In><div style={{ width: 12, height: 360, background: collage.ink }} /></>} lp={P(YOU, "hold", { hat: true })} rp={P(B, "hold", { flip: true, hat: true, seed: 2 })} />;
  },
  "B03-19": () => {
    const c = useCue();
    return <Lots l={<><Prop n="bau-ca-phe" w={110} /><In at={c(21)} from="down"><Prop n="cay-ca-phe" w={220} /></In></>} mid={<div style={{ width: 12, height: 360, background: collage.ink }} />} lp={P(YOU, "wave", { hat: true })} rp={P(B, "idle", { flip: true, hat: true, seed: 2 })} />;
  },
  "B03-22": () => (
    <Stage gap={50}>
      <SoDo w={200} />
      <Arrow at={0.6} />
      {P(YOU, "hold", { hat: true, h: 340 })}
      <Arrow at={1.6} />
      <In at={2.2} from="pop"><Prop n="cay-ca-phe" w={360} /></In>
    </Stage>
  ),
  "B03-24": () => <People names={["Đỗ Quy Toàn", "Lakshmi Iyer"]} />,
  "B03-26": () => (
    <Stage gap={60}>
      <Prop n="canh-dong" w={760} />
      <Col gap={16}>{P(OLD, "point", { flip: true, h: 320 })}<Prop n="so-ghi-chep" w={180} /></Col>
    </Stage>
  ),
  "B03-27": () => <SlopeScene full={false} />,
  "B03-28": () => <SlopeScene full at={0.2} note={<In at={2.4} from="pop"><Tag size={60} color={collage.red}>chênh 5,6 điểm %</Tag></In>} />,
  "B03-30": () => (
    <Stage gap={40}>
      <div style={{ opacity: 0.5, display: "flex" }}><Slope full at={-9} /></div>
      <In at={0.5} from="right"><Prop n="kinh-lup" w={260} /></In>
    </Stage>
  ),
  "B03-31": () => {
    const c = useCue();
    return (
      <Stage gap={140}>
        {[["vay vốn", 32], ["thu nhập nông nghiệp", 33]].map(([t, i]) => (
          <In key={t} at={c(i as number)} from="up">
            <Col gap={20}>
              <svg width={360} height={160}><path d="M10 110 C 120 104, 240 100, 350 96" stroke={collage.ink} strokeWidth={10} fill="none" strokeLinecap="round" /></svg>
              <Tag size={44}>{t}</Tag>
            </Col>
          </In>
        ))}
      </Stage>
    );
  },
  "B03-34": () => <Lots l={<><Prop n="bau-ca-phe" w={110} /><Prop n="bau-ca-phe" w={110} /><SoDo w={110} /></>} lp={P(YOU, "hold", { hat: true })} rp={P(B, "idle", { flip: true, hat: true, seed: 2 })} />,
  "B03-36": () => <Lots l={<><Prop n="ro-trong" w={200} /><SoDo w={110} /></>} lp={P(YOU, "idle", { hat: true })} rp={P(B, "idle", { flip: true, hat: true, seed: 2 })} />,
  "B03-37": () => {
    const c = useCue();
    return <Lots l={<><In from="down"><Prop n="cay-ca-phe" w={240} /></In><In at={c(37, 4)} from="pop"><Prop n="ro-day" w={200} /></In></>} lp={P(YOU, "wave", { hat: true })} rp={P(B, "idle", { flip: true, hat: true, seed: 2 })} />;
  },
  "B03-38": () => (
    <Stage gap={36}>
      <SoDo w={150} /><Arrow at={0.4} w={120} />{P(YOU, "hold", { hat: true, h: 280 })}<Arrow at={1.2} w={120} /><Prop n="cay-ca-phe" w={260} /><Arrow at={2} w={120} /><In at={2.4} from="pop"><Prop n="ro-day" w={220} /></In>
    </Stage>
  ),

  // B04 · Khi hai người lạ muốn làm ăn với nhau
  "B04-1": () => (
    <Lane>
      <Prop n="manh-rau" w={420} />
      {P(A, "point", { flip: true, hat: true, seed: 1 })}
      <Col gap={0}>{P(YOU, "idle", { flip: true })}</Col>
      <Prop n="vali" w={130} />
    </Lane>
  ),
  "B04-3": () => {
    const c = useCue();
    return (
      <Lane>
        <In at={c(5)} from="fade">{P(OLD, "wave", { seed: 3 })}</In>
        {P(A, "point", { flip: true, hat: true, seed: 1 })}
        {P(YOU, "idle", { flip: true })}
      </Lane>
    );
  },
  "B04-6": () => <Lane>{P(OLD, "wave", { seed: 3 })}{P(A, "idle", { flip: true, hat: true, seed: 1 })}{P(YOU, "idle", { flip: true })}<In at={2} from="pop"><Check /></In></Lane>,
  "B04-7": () => {
    const c = useCue();
    return (
      <Lane door="locked">
        {P(A, "idle", { flip: true, hat: true, seed: 1 })}
        <In at={c(9)} from="fade"><Row gap={10}>{P(YOU, "idle", { flip: true })}<Prop n="vali" w={130} /><Prop n="ve-xe" w={140} /></Row></In>
        <In at={c(10)} from="pop"><Big size={140}>?</Big></In>
      </Lane>
    );
  },
  "B04-11": () => (
    <Stage gap={70}>
      {P(YOU, "hold", { h: 320 })}
      <Bob><Prop n="tui-tien" w={180} /></Bob>
      <In at={1} from="pop"><Prop n="to-danh-sach" w={340} fb={<div style={{ width: 300, height: 400, ...paperSurface(collage.ivory), clipPath: TORN, filter: collage.shadow }} />} /></In>
      {P(A, "hold", { h: 320, flip: true, hat: true })}
    </Stage>
  ),
  "B04-12": () => <Stage><Cards gap={1.5} items={[["tìm người", "kinh-lup"], ["kiểm tra", "xap-giay"], ["xác minh", "so-do-mo"], ["thương lượng", "tien-xu"], ["xử lý bất đồng", "bua"]].map(([t, n]) => <><Prop n={n} w={150} />{cap(t)}</>)} /></Stage>,
  "B04-13": () => {
    const c = useCue();
    const k = useTween();
    const g = k(c(14), c(14, 1), 0, 1, ease.inOut);
    return (
      <Stage dir="column" gap={50}>
        <Row gap={60 - 50 * g}>
          {["dong-ho", "tien-xu", "lich", "bua"].map((n, i) => <In key={n} at={i * 0.8} from="pop"><Prop n={n} w={190 - 60 * g} /></In>)}
        </Row>
        <In at={c(14, 0.6)} from="pop"><Big>Chi phí giao dịch</Big></In>
      </Stage>
    );
  },
  "B04-15": () => <People names={["Douglass North"]} />,
  "B04-16": () => {
    const c = useCue();
    return (
      <Stage gap={30}>
        {P(A, "hold", { h: 340, hat: true })}
        <In at={c(17)} from="up"><Prop n="cau-giay" w={700} fb={<div style={{ width: 640, height: 40, ...paperSurface(collage.paper), filter: collage.shadow }} />} /></In>
        {P(YOU, "hold", { h: 340, flip: true })}
      </Stage>
    );
  },
  "B04-18": () => <Stage><Chain /></Stage>,
  "B04-20": () => {
    const c = useCue();
    const t = useCurrentFrame() / useVideoConfig().fps;
    return <Stage><Chain seek={t < c(21) ? 4 : t < c(22) ? 3 : 2} at={-9} /></Stage>;
  },
  "B04-23": () => (
    <Stage gap={60}>
      <Chain broken at={-9} />
      <NhaLang s={1.1} />
    </Stage>
  ),
  "B04-26": () => {
    const c = useCue();
    return (
      <Stage gap={80}>
        <Col gap={22}>
          {["kiểm tra tài sản", "xem giấy tờ", "hẹn nhân chứng"].map((t, i) => (
            <Row key={t} gap={20} align="center"><Tag size={44} tilt={0}>{t}</Tag>{i === 2 && <Cross at={c(26, 3)} s={90} />}</Row>
          ))}
        </Col>
        {P(YOU, "idle", { h: 340 })}
      </Stage>
    );
  },
  "B04-28": () => (
    <Stage gap={60}>
      <Bob><Prop n="dong-ho" w={220} /></Bob>
      <Arrow at={0.8} />
      <In at={1.4}><Row gap={20}><Prop n="manh-rau" w={360} />{P(YOU, "hold", { hat: true, h: 320 })}</Row></In>
    </Stage>
  ),
  "B04-29": () => {
    const c = useCue();
    return (
      <Stage gap={30}>
        {P(A, "idle", { hat: true, h: 300 })}
        {[0, 1].map((s) => <div key={s}>{P(s ? OLD : B, "idle", { h: 260, seed: s + 3, hat: true })}</div>)}
        <Walk a={c(30)} b={c(30, 2.5)} x0={600} x1={0} color={YOU} flip height={300} />
        <In at={c(31)} from="pop"><Walk a={c(31)} b={c(31, 2)} x0={500} x1={0} color={BANK} flip seed={5} height={300} /></In>
      </Stage>
    );
  },
  "B04-32": () => {
    const c = useCue();
    return (
      <Lane>
        {P(A, "idle", { flip: true, hat: true, seed: 1 })}
        <Walk a={c(33)} b={c(33, 3)} x0={700} x1={0} color={BANK} flip height={290} />
        <In at={c(34)} from="pop"><Prop n="tui-tien" w={160} /></In>
      </Lane>
    );
  },

  // B05 · Một khu vườn có thể giúp mua chiếc máy bơm như thế nào?
  "B05-1": () => {
    const c = useCue();
    return <Lots l={<Prop n="vuon-kho" w={300} />} lp={P(YOU, "idle", { hat: true })} r={<In at={c(3)} from="pop"><Prop n="may-bom" w={260} dim /></In>} rp={P(B, "idle", { flip: true, hat: true, seed: 2 })} />;
  },
  "B05-4": () => {
    const c = useCue();
    return <Lots l={<Prop n="vuon-kho" w={300} />} lp={P(YOU, "idle", { hat: true })} r={<><Price v="bán?" at={c(6)} /><Cross at={c(6, 2)} /></>} rp={P(B, "idle", { flip: true, hat: true, seed: 2 })} />;
  },
  "B05-7": () => {
    const c = useCue();
    const k = useTween();
    return (
      <Stage gap={60} align="flex-end">
        <Col gap={10}><Prop n="vuon-kho" w={360} />{P(YOU, "hold", { hat: true, h: 300 })}</Col>
        <div style={{ display: "flex", transform: `translateX(${k(c(8), c(8, 2), 0, 260, ease.inOut)}px)` }}><SoDo w={150} /></div>
        <Row gap={0}><Prop n="quay-ngan-hang" w={460} />{P(BANK, "idle", { flip: true, h: 280 })}</Row>
      </Stage>
    );
  },
  "B05-9": () => (
    <Stage gap={50} align="flex-end">
      <Col gap={0}><In at={0.4} from="pop"><Prop n="kinh-lup" w={180} /></In><SoDo w={170} /></Col>
      <Prop n="quay-ngan-hang" w={520} />
      {P(BANK, "point", { flip: true, h: 300 })}
    </Stage>
  ),
  "B05-11": () => {
    const c = useCue();
    return (
      <Stage gap={50} align="flex-end">
        <SoDo w={170} />
        <Prop n="quay-ngan-hang" w={520} />
        {P(BANK, "idle", { flip: true, h: 300 })}
        <In at={c(12, 1)} from="pop"><Prop n="con-dau" w={200} fb={<Check s={160} />} /></In>
      </Stage>
    );
  },
  "B05-13": () => {
    const c = useCue();
    return (
      <Stage gap={80}>
        <Col gap={0}>
          <In from="pop"><Prop n="dien-thoai" w={360} fb={<div style={{ width: 300, height: 560, borderRadius: 40, ...paperSurface(collage.ink), filter: collage.shadow }} />} /></In>
          <div style={{ marginTop: -360, height: 360 }}><In at={0.8} from="pop"><Tag size={54} color={collage.ivory} tilt={0}>+100 triệu</Tag></In></div>
        </Col>
        <In at={c(15)} from="fade">{P(YOU, "wave", { h: 360 })}</In>
        <Tag size={30} color={collage.paper} tilt={0}>ví dụ giả định</Tag>
      </Stage>
    );
  },
  "B05-16": () => (
    <Ledger
      cols={[
        { t: "Tiền trong tài khoản", v: "+100 triệu", c: collage.ink },
        { t: "Nợ gốc", v: "+100 triệu", c: collage.red },
      ]}
      result={<Tag size={56}>tài sản ròng: +0</Tag>}
    />
  ),
  "B05-18": () => <Lots l={<><In from="down"><Bob><Prop n="may-bom" w={240} /></Bob></In><Prop n="cay-ca-phe" w={200} /></>} lp={P(YOU, "idle", { hat: true })} rp={P(B, "idle", { flip: true, hat: true, seed: 2 })} />,
  "B05-21": () => (
    <Ledger
      cols={[
        { t: "Sản lượng giữ được", v: "+", c: collage.ink },
        { t: "Đầu tư, vận hành, lãi, công", v: "−", c: collage.red },
      ]}
      result={<Row gap={20} align="center"><Tag size={56}>lớn hơn</Tag><Check /></Row>}
    />
  ),
  "B05-23": () => (
    <Stage gap={40}>
      <SoDo w={180} /><Arrow at={0.5} /><In at={1}><Prop n="tui-tien" w={200} /></In><Arrow at={1.6} /><In at={2.2}><Prop n="may-bom" w={300} /></In>
    </Stage>
  ),
  "B05-25": () => {
    const c = useCue();
    return (
      <Counters
        left={<In at={c(25, 12)} from="pop"><Tag size={64} color={collage.red}>+8,8 điểm %</Tag></In>}
        right={<In at={0.4} from="down"><Prop n="phieu-khao-sat" w={200} fb={<Tag size={40}>khảo sát 2004</Tag>} /></In>}
      />
    );
  },
  "B05-26": () => <Counters crowd right={<In at={2} from="pop"><Tag size={50} color={collage.paper}>chưa thấy rõ</Tag></In>} />,
  "B05-27": () => {
    const c = useCue();
    return (
      <Stage gap={160}>
        <In at={c(28)} from="up"><Col gap={14}><Row gap={10}><SoDo w={90} /><Prop n="tui-tien" w={120} /></Row>{P(A, "point", { hat: true, h: 300 })}</Col></In>
        <In at={c(29)} from="up"><Col gap={14}><SoDo w={90} />{P(B, "idle", { hat: true, h: 300, flip: true, seed: 2 })}</Col></In>
      </Stage>
    );
  },
  "B05-30": () => <Counters crowd left={<Check s={110} />} right={<SoDo w={90} />} />,
  "B05-31": () => (
    <Stage gap={80}>
      <SoDo w={240} />
      <In at={1.4} from="fade"><Big size={110}>+</Big></In>
      <In at={2} from="pop"><Prop n="bua" w={280} /></In>
    </Stage>
  ),
  "B05-32": () => <Lots l={<Prop n="vuon-kho" w={280} />} lp={P(YOU, "idle", { hat: true })} r={<In at={1.5} from="pop"><Prop n="may-bom" w={260} /></In>} rp={P(B, "wave", { flip: true, hat: true, seed: 2 })} />,

  // B06 · Khi đất, người và máy móc tìm được nhau
  "B06-1": () => {
    const c = useCue();
    return <Lots l={<><Prop n="co-dai" w={200} /><In at={c(2, 2)} from="right"><Prop n="thi-tran" w={240} /></In></>} lp={<Walk a={c(3)} b={c(3, 3)} x0={0} x1={60} color={A} seed={1} />} rGrow={0.6} />;
  },
  "B06-4": () => <Lots l={<Prop n="co-dai" w={200} />} r={<In from="pop"><Prop n="may-bom" w={220} /></In>} rp={<Row gap={0}>{P(B, "hold", { flip: true, hat: true, seed: 2 })}{P(B, "idle", { flip: true, hat: true, seed: 3, h: 240 })}</Row>} rGrow={0.6} house={false} />,
  "B06-6": () => <Lots l={<Bob><Prop n="co-dai" w={220} /></Bob>} r={<Bob seed={1}><Prop n="may-bom" w={220} /></Bob>} rp={P(B, "idle", { flip: true, hat: true, seed: 2 })} rGrow={0.6} house={false} />,
  "B06-8": () => {
    const c = useCue();
    return <Lots l={<In from="pop"><Prop n="co-dai" w={240} /></In>} r={<In at={c(9)} from="pop"><Prop n="may-bom" w={240} /></In>} rp={<In at={c(9)} from="fade">{P(B, "hold", { flip: true, hat: true, seed: 2 })}</In>} mid={<In at={c(10)} from="pop"><Big size={140}>?</Big></In>} rGrow={0.6} house={false} />;
  },
  "B06-11": () => (
    <Stage gap={60}>
      {P(A, "hold", { h: 360, seed: 1 })}
      <In at={0.8} from="pop"><Prop n="hop-dong" w={380} /></In>
      {P(B, "hold", { h: 360, flip: true, hat: true, seed: 2 })}
    </Stage>
  ),
  "B06-12": () => <Lots l={<><In from="down"><Prop n="cay-ngan-ngay" w={220} /></In><Prop n="may-bom" w={200} /></>} lp={P(B, "hold", { hat: true, seed: 2 })} r={<In at={1.5} from="pop"><Prop n="tien-xu" w={140} /></In>} rp={P(A, "wave", { flip: true, seed: 1 })} rGrow={0.6} house={false} />,
  "B06-14": () => <Transfer at={0.6} />,
  "B06-16": () => <Transfer at={-9} sum />,
  "B06-17": () => {
    const c = useCue();
    return <Lots l={<><Prop n="cay-ca-phe" w={220} /><In at={2} from="pop"><Prop n="ro-day" w={200} /></In></>} lp={P(B, "hold", { hat: true, seed: 2 })} r={<In at={c(18)} from="pop"><Prop n="thi-tran" w={300} /></In>} rp={<In at={c(18)} from="fade">{P(A, "idle", { flip: true, seed: 1 })}</In>} rGrow={0.7} house={false} />;
  },
  "B06-19": () => {
    const c = useCue();
    return (
      <Stage gap={50}>
        <Prop n="manh-dat" w={420} h={220} dim={false} />
        <In at={c(21)} from="pop"><Row gap={0}>{P(A, "hold", { h: 300, seed: 1 })}{P(B, "hold", { h: 300, flip: true, hat: true, seed: 2 })}</Row></In>
        <Prop n="may-bom" w={260} />
      </Stage>
    );
  },
  "B06-22": () => <People names={["Klaus Deininger", "Songqing Jin"]} note={<Row gap={20}>{[0, 1, 2].map((s) => <div key={s}>{P(B, "idle", { h: 200, hat: true, seed: s })}</div>)}<Prop n="manh-dat" w={300} h={150} /></Row>} />,
  "B06-24": () => (
    <Stage gap={60}>
      <Prop n="ro-day" w={300} />
      <Bob amp={12}><Prop n="kinh-lup" w={260} /></Bob>
      <In at={1.5} from="pop"><Big size={140}>?</Big></In>
    </Stage>
  ),
  "B06-25": () => {
    const k = useTween();
    return (
      <Stage gap={40} align="flex-end">
        {P(A, "idle", { h: 320, seed: 1 })}
        <div style={{ display: "flex", transform: `translateX(${k(1, 3.5, -200, 200, ease.inOut)}px)` }}><Prop n="manh-dat" w={360} h={180} /></div>
        <Row gap={0}>{P(B, "hold", { h: 320, flip: true, hat: true, seed: 2 })}<Prop n="may-bom" w={200} /></Row>
      </Stage>
    );
  },
  "B06-26": () => {
    const c = useCue();
    return (
      <>
        <Village people />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}><In at={c(26, 0.5)} from="pop"><Tag size={80}>Phân bổ nguồn lực</Tag></In></AbsoluteFill>
      </>
    );
  },
  "B06-28": () => (
    <Stage gap={40}>
      <In from="left"><Prop n="manh-dat" w={380} h={200} /></In>
      <In at={0.6} from="up"><Row gap={0}>{P(A, "hold", { h: 280, seed: 1, hat: true })}{P(B, "hold", { h: 280, seed: 2, hat: true })}</Row></In>
      <In at={1.2} from="right"><Prop n="tui-tien" w={200} /></In>
    </Stage>
  ),
  "B06-29": () => {
    const c = useCue();
    return (
      <Stage dir="column" gap={40}>
        <Row gap={50}>
          <SoDo w={160} /><Arrow at={0.6} /><In at={1}><Prop n="nen-kinh-te" w={620} fb={<Row gap={10}><NhaLang s={0.7} /><Prop n="nha-may" w={260} /><NhaLang s={0.7} /></Row>} /></In>
        </Row>
        <In at={c(31)} from="pop"><Big>Giá đất tăng = giàu hơn?</Big></In>
      </Stage>
    );
  },

  // B07 · Khi giá đất tăng nhưng của cải không tăng
  "B07-1": () => <Lots mid={<In at={0.6} from="pop"><Prop n="gieng" w={240} /></In>} lp={P(A, "hold", { seed: 1 })} rp={P(B, "hold", { flip: true, hat: true, seed: 2 })} />,
  "B07-3": () => {
    const c = useCue();
    return <Lots l={<In at={c(3, 4)} from="right"><Prop n="gieng" w={220} /></In>} mid={<div style={{ width: 10, height: 520, background: collage.red, rotate: "8deg" }} />} lp={P(A, "idle", { seed: 1 })} rp={P(B, "point", { flip: true, hat: true, seed: 2 })} />;
  },
  "B07-4": () => {
    const c = useCue();
    return <Lots l={<><Prop n="gieng" w={220} /><Price v="↑" at={c(4, 1)} /></>} lp={P(A, "wave", { seed: 1 })} rp={P(B, "idle", { flip: true, hat: true, seed: 2 })} mid={<In at={c(5)} from="fade">{P(YOU, "point", { flip: true })}</In>} />;
  },
  "B07-6": () => (
    <Stage gap={60}>
      <Prop n="so-do-mo" w={600} />
      <In at={0.8} from="pop"><Prop n="but-muc" w={200} /></In>
      <In at={2} from="pop"><Big size={140}>?</Big></In>
    </Stage>
  ),
  "B07-7": () => <Lots l={<Bob><Prop n="gieng" w={220} /></Bob>} lp={P(A, "idle", { seed: 1 })} rp={P(B, "point", { hat: true, seed: 2 })} />,
  "B07-11": () => (
    <Stage gap={60}>
      {P(A, "point", { h: 340, seed: 1 })}
      <Col gap={20}><Prop n="gieng" w={220} /><Row gap={20}><Bob><Prop n="dong-ho" w={130} /></Bob><Bob seed={1}><Prop n="tien-xu" w={110} /></Bob></Row></Col>
      {P(B, "point", { h: 340, flip: true, hat: true, seed: 2 })}
    </Stage>
  ),
  "B07-13": () => (
    <Stage gap={60}>
      <Col gap={0}>
        <Prop n="so-do-mo" w={720} />
        <div style={{ marginTop: -380, height: 380, display: "flex", justifyContent: "center", alignItems: "center" }}><In at={0.8} from="fade"><div style={{ width: 10, height: 300, background: collage.red, rotate: "10deg" }} /></In></div>
      </Col>
      <In at={1.6} from="pop"><Cross s={150} /></In>
    </Stage>
  ),
  "B07-14": () => {
    const c = useCue();
    return (
      <Stage gap={80}>
        <Col gap={16}><Prop n="so-do-mo" w={520} /><Tag size={34} color={collage.paper}>hồ sơ</Tag></Col>
        <In at={c(14, 4)} from="right"><Col gap={16}><Prop n="manh-dat" w={520} h={300} /><Tag size={34} color={collage.paper}>ngoài thực tế</Tag></Col></In>
      </Stage>
    );
  },
  "B07-15": () => <Stage gap={50}><Chain n={4} seek={2} at={-9} />{P(YOU, "point", { flip: true, h: 320 })}</Stage>,
  "B07-16": () => <People names={["Douglass North"]} note={<Row gap={50} align="center"><Prop n="so-tay-luat" w={220} /><Big size={90}>+</Big><Prop n="bua" w={220} /></Row>} />,
  "B07-19": () => {
    const c = useCue();
    return <Village tag={<Tag size={40} color={collage.red}>+20%</Tag>} at={c(20, 2)} />;
  },
  "B07-21": () => {
    const c = useCue();
    return (
      <>
        <Village tag={<Tag size={40} color={collage.red}>+20%</Tag>} at={-9} />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}><In at={c(24)} from="pop"><Big size={160}>?</Big></In></AbsoluteFill>
      </>
    );
  },
  "B07-25": () => {
    const c = useCue();
    return (
      <Stage gap={40}>
        <Col gap={30}>
          <In at={c(26)} from="left"><Prop n="to-danh-sach" w={160} /></In>
          <In at={c(26, 1.5)} from="left"><Prop n="cay-ca-phe" w={160} /></In>
          <In at={c(26, 3)} from="left"><Prop n="ro-day" w={160} /></In>
        </Col>
        <Arrow at={1} w={220} />
        <Price v="giá" />
      </Stage>
    );
  },
  "B07-27": () => (
    <Stage gap={40}>
      {P(YOU, "hold", { h: 320 })}
      <Bob><Prop n="tui-tien" w={180} /></Bob>
      <Arrow at={0.8} />
      {P(A, "hold", { h: 320, flip: true, seed: 1 })}
      <Prop n="lich" w={200} />
    </Stage>
  ),
  "B07-28": () => {
    const c = useCue();
    return (
      <Stage gap={60}>
        <Tag size={64}>giá tăng</Tag>
        <Big size={110}>+</Big>
        <Col gap={0}><Tag size={64} color={collage.paper}>lợi ích</Tag><div style={{ marginTop: -110, height: 110 }}><Cross at={c(29)} /></div></Col>
      </Stage>
    );
  },
  "B07-30": () => (
    <Stage gap={60}>
      <Village tag={<Tag size={36} color={collage.red}>+20%</Tag>} at={-9} />
    </Stage>
  ),
  "B07-31": () => (
    <Stage gap={60}>
      <Prop n="bang-gia" w={380} dim />
      {P(YOU, "point", { h: 340 })}
      <In at={1.2} from="right"><Prop n="canh-dong" w={600} /></In>
    </Stage>
  ),
  "B07-32": () => {
    const c = useCue();
    return <Tiles lit={[c(32), c(33)]} />;
  },
  "B07-34": () => {
    const c = useCue();
    return <Tiles lit={[-9, -9, c(34), c(35)]} />;
  },
  "B07-36": () => <Tiles lit={[-9, -9, -9, -9]} />,

  // B08 · Mở lại hai tờ trả giá
  "B08-1": () => <Lots l={<Price />} r={<Price at={0.3} />} lp={P(A, "idle", { seed: 1 })} rp={P(B, "idle", { flip: true, seed: 2 })} mid={P(YOU, "idle")} />,
  "B08-5": () => {
    const c = useCue();
    return <Lots l={<><SoDo /><In at={c(6)} from="pop"><Tag size={36}>chuyển nhượng</Tag></In></>} r={<><SoDo /><In at={c(7)} from="pop"><Tag size={36}>thỏa thuận</Tag></In></>} lp={P(A, "idle", { seed: 1 })} rp={P(B, "idle", { flip: true, seed: 2 })} mid={P(YOU, "idle")} />;
  },
  "B08-8": () => <Lots l={<><SoDo /><In from="pop"><Prop n="cay-ca-phe" w={160} /></In><In at={1.5} from="pop"><Prop n="tui-tien" w={130} /></In></>} r={<><SoDo /><In at={3.5} from="pop"><Prop n="hop-dong" w={170} /></In></>} lp={P(A, "idle", { seed: 1 })} rp={P(B, "idle", { flip: true, seed: 2 })} mid={P(YOU, "idle")} />,
  "B08-9": () => <Lots l={<><SoDo /><Check at={1} /></>} r={<><SoDo /><Check at={1.3} /></>} lp={P(A, "wave", { seed: 1 })} rp={P(B, "wave", { flip: true, seed: 2 })} mid={P(YOU, "idle")} />,
  "B08-10": () => <Lots l={<><SoDo /><Price v="↑" at={0.5} /></>} r={<><SoDo /><Price v="↑" at={0.8} /></>} lp={P(A, "idle", { seed: 1 })} rp={P(B, "idle", { flip: true, seed: 2 })} mid={P(YOU, "hold")} />,
  "B08-11": () => {
    const c = useCue();
    return (
      <Stage gap={70}>
        <SoDo w={220} />
        {([["ro-day", 11], ["nha-lang", 12], ["may-bom", 13]] as const).map(([n, i]) => <In key={n} at={c(i)} from="fade"><Prop n={n} w={240} dim fb={n === "nha-lang" ? <House /> : undefined} /></In>)}
      </Stage>
    );
  },
  "B08-14": () => <Lots l={<><SoDo /><In at={1} from="pop"><Prop n="cay-ca-phe" w={170} /></In></>} r={<><SoDo /><In at={2} from="pop"><Prop n="may-bom" w={170} /></In></>} lp={P(A, "hold", { seed: 1, hat: true })} rp={P(B, "hold", { flip: true, hat: true, seed: 2 })} />,
  "B08-15": () => <People names={["Douglass North"]} note={<Row gap={24} align="center"><Prop n="huy-chuong" w={130} /><Tag color={collage.red}>Nobel Kinh tế 1993</Tag></Row>} />,
  "B08-16": () => {
    const c = useCue();
    return (
      <Stage gap={50}>
        {[["manh-dat", 0], ["tai-nguyen", 1.2], ["nha-may", 2.4]].map(([n, a]) => <In key={n} at={c(17, a as number)} from="up"><Prop n={n as string} w={300} h={n === "manh-dat" ? 180 : undefined} /></In>)}
        <In at={c(17, 3.6)} from="up"><Row gap={0}>{[A, B, YOU].map((col, k) => <div key={k}>{P(col, "idle", { h: 240, seed: k, hat: k !== 2 })}</div>)}</Row></In>
      </Stage>
    );
  },
  "B08-18": () => {
    const c = useCue();
    return (
      <Stage dir="column" gap={50}>
        <Row gap={30}>{[A, B, YOU, OLD].map((col, k) => <div key={k}>{P(col, k === 2 ? "point" : "idle", { h: 260, seed: k })}</div>)}</Row>
        <In at={c(19)} from="up"><Big>Con người có thể làm được gì với những thứ họ đang có?</Big></In>
      </Stage>
    );
  },
  "B08-20": () => (
    <Stage gap={100}>
      {[true, false].map((ok, k) => (
        <Col key={k} gap={20}>
          <Row gap={10}><NhaLang s={0.7} /><Prop n="manh-dat" w={260} h={140} /></Row>
          <Row gap={0}>{P(A, ok ? "hold" : "point", { h: 240, seed: k, hat: true })}{P(B, ok ? "hold" : "point", { h: 240, seed: k + 2, hat: true, flip: true })}</Row>
          {ok ? <In at={1.4} from="pop"><Prop n="hop-dong" w={160} /></In> : <In at={1.4} from="pop"><Cross s={100} /></In>}
        </Col>
      ))}
    </Stage>
  ),
  "B08-21": () => (
    <Stage gap={60}>
      <Cards gap={1} items={[<Prop key="a" n="cay-ca-phe" w={180} />, <Prop key="b" n="ro-day" w={180} />, <Prop key="c" n="hop-dong" w={180} />]} />
    </Stage>
  ),
  "B08-22": () => {
    const c = useCue();
    const k = useTween();
    return (
      <Lots
        l={<In at={c(23)} from="pop"><SoDo w={170} /></In>}
        r={<SoDo />}
        lp={P(A, "idle", { seed: 1 })}
        rp={P(B, "idle", { flip: true, seed: 2 })}
        road={<div style={{ display: "flex", transform: `translate(${k(c(24), c(25, 3), -300, 1900, ease.inOut)}px, -70px)` }}><Prop n="xe-nong-san" w={260} /></div>}
      />
    );
  },
  "B08-26": () => <Lots l={<SoDo />} r={<SoDo />} lp={P(A, "wave", { seed: 1 })} rp={P(B, "wave", { flip: true, seed: 2 })} mid={P(YOU, "wave")} />,
  "B08-29": () => <Lots l={<SoDo />} r={<SoDo />} lp={P(A, "idle", { seed: 1 })} rp={P(B, "idle", { flip: true, seed: 2 })} mid={P(YOU, "wave")} />,
};

export const SCENES = S;
