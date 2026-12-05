// Cảnh riêng của 0005 (bước 6). Video.tsx tra SCENES theo key "<cụm>-<câu bắt đầu>" của beats.ts.
// Hai lớp dựng bằng props: Neon trắng (N*: số, thanh, thẻ, lưới người, đường, bảng) và cắt giấy (GScene, Vong).
// Thời điểm hiện từng phần lấy theo câu đang đọc (cue), không ghi cứng giây. Bố cục flex + gap; absolute chỉ cho lớp phủ.
// Số liệu đối chiếu SPEC/TASKS ("Nguồn cần ghi"); số tự tính ghi "ước tính".
import { createContext, useContext, type ComponentType, type CSSProperties, type ReactNode } from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { dur, ease, useTween } from "../../../shared/motion";
import { collage, paperSurface } from "../../../shared/shots/intro/collage";
import { PaperPerson } from "../../../shared/shots/intro/paperPerson";
import { CityPopUp, NeonCamTrack, NeonCamZoom, NeonHeadlines, NeonHub, TimelineFold } from "../../../shared/shots";
import { DashPath, neon, neonA, neonGlow, NeonCard, NeonIcon, softShadow, type NeonIconName } from "../../../shared/shots/neon/neon";

// ── Thời điểm câu trong nhịp ──
type Line = { readonly i: number; readonly start: number };
export const BeatCtx = createContext<{ lines: readonly Line[]; offset: number; len: number }>({ lines: [], offset: 0, len: 0 });
// c(i): giây (tính từ đầu nhịp) khi câu i bắt đầu; câu không có trong nhịp thì 0.
const useCue = () => {
  const { lines, offset } = useContext(BeatCtx);
  const { fps } = useVideoConfig();
  return (i?: number, plus = 0) => (i === undefined ? plus : Math.max(0, (lines.find((l) => l.i === i)?.start ?? 0) - offset / fps) + plus);
};
const useSec = () => useCurrentFrame() / useVideoConfig().fps;

// ponytail: In/IMG chép từ 0001/scenes.tsx; video thứ ba cần thì đưa vào shared.
type From = "up" | "left" | "right" | "pop" | "fade";
const In = ({ at = 0, from = "up", children, style }: { readonly at?: number; readonly from?: From; readonly children: ReactNode; readonly style?: CSSProperties }) => {
  const k = useTween();
  const p = k(at, at + dur.slow);
  const off = { up: [0, 120], left: [-220, 0], right: [220, 0], pop: [0, 0], fade: [0, 0] }[from];
  const s = from === "pop" ? k(at, at + dur.base, 0.55, 1, ease.pop) : 1;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: k(at, at + dur.quick), transform: `translate(${off[0] * (1 - p)}px, ${off[1] * (1 - p)}px) scale(${s})`, ...style }}>
      {children}
    </div>
  );
};

type Ctx = { keys(): string[]; (k: string): string | { default: string } };
const ctx = (require as unknown as { context: (d: string, sub: boolean, re: RegExp) => Ctx }).context("../../../shared/assets/img", false, /\.png$/);
const IMG: Record<string, string> = Object.fromEntries(ctx.keys().map((k) => { const m = ctx(k); return [k.replace(/^\.\//, "").replace(/\.png$/, ""), typeof m === "string" ? m : m.default]; }));

// ══ Neon trắng, khung 16:9 ══
const NFrame = ({ title, source, children }: { readonly title?: string; readonly source?: string; readonly children: ReactNode }) => {
  const k = useTween();
  const { len } = useContext(BeatCtx);
  return (
    <AbsoluteFill style={{ background: neon.bg, color: neon.ink, fontFamily: neon.font, padding: "90px 150px 70px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 40 }}>
      <div style={{ height: 72, fontSize: 56, fontWeight: 800, letterSpacing: -1, lineHeight: 1.2, color: neon.hotDeep, whiteSpace: "nowrap", opacity: k(0, 0.45), transform: `translateY(${k(0, 0.45, 20, 0)}px)` }}>{title}</div>
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k(0, Math.max(1, len), 1, 1.03, ease.inOut)})` }}>{children}</div>
      <div style={{ height: 30, fontSize: 24, lineHeight: 1.2, color: neon.inkSoft }}>{source}</div>
    </AbsoluteFill>
  );
};

// Chip neon: nền quét từ trái qua tại giây `at`, chữ đổi trắng theo nền.
const Hot = ({ at, children, size = 64, color = neon.hot }: { readonly at: number; readonly children: ReactNode; readonly size?: number; readonly color?: string }) => {
  const k = useTween();
  const p = k(at, at + 0.5, 0, 1, ease.inOut);
  const pc = `${(p * 100).toFixed(1)}%`;
  return (
    <span style={{ fontSize: size, fontWeight: 800, lineHeight: 1.25, padding: "2px 14px", backgroundImage: `linear-gradient(90deg, ${color} ${pc}, transparent ${pc})`, boxShadow: p > 0 ? `0 8px 22px ${neonA(0.3 * p, color)}` : undefined }}>
      <span style={{ backgroundImage: `linear-gradient(90deg, ${neon.bg} ${pc}, ${neon.ink} ${pc})`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>{children}</span>
    </span>
  );
};

// Câu chữ nhiều dòng: mỗi dòng một div; dòng hot là chip quét đúng câu `at`.
type TLine = { readonly t: string; readonly hot?: boolean; readonly at?: number; readonly size?: number; readonly soft?: boolean };
export const NText = ({ title, lines, source }: { readonly title?: string; readonly lines: readonly TLine[]; readonly source?: string }) => {
  const c = useCue();
  return (
    <NFrame title={title} source={source}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 34 }}>
        {lines.map((l, k) => (
          <In key={k} at={c(l.at, 0.1 + k * 0.08)}>
            {l.hot ? <Hot at={c(l.at, 0.5)} size={l.size ?? 72}>{l.t}</Hot> : <div style={{ fontSize: l.size ?? 64, fontWeight: 800, lineHeight: 1.25, color: l.soft ? neon.inkSoft : neon.ink, textAlign: "center" }}>{l.t}</div>}
          </In>
        ))}
      </div>
    </NFrame>
  );
};

// Hàng số lớn: mỗi số hiện đúng câu `at`, số vừa hiện sáng neon, số cũ về mực.
type Num = { readonly v: string; readonly l: string; readonly at?: number; readonly ghost?: boolean };
export const NNums = ({ title, items, note, source }: { readonly title?: string; readonly items: readonly Num[]; readonly note?: TLine; readonly source?: string }) => {
  const c = useCue();
  const s = useSec();
  const starts = items.map((it, k) => c(it.at, 0.2 + k * 0.15));
  const last = starts.reduce((m, t, k) => (s >= t ? k : m), -1);
  return (
    <NFrame title={title} source={source}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 70 }}>
        <div style={{ display: "flex", gap: 60, alignItems: "flex-start" }}>
          {items.map((it, k) => (
            <In key={k} at={starts[k]} from="pop">
              <div style={{ fontSize: items.length > 2 ? 120 : 160, fontWeight: 800, letterSpacing: -3, lineHeight: 1.15, fontVariantNumeric: "tabular-nums", color: it.ghost ? neon.ghost : k === last ? neon.hot : neon.ink, filter: k === last && !it.ghost ? neonGlow(neon.hot, 0.6) : undefined }}>{it.v}</div>
              <div style={{ maxWidth: 440, fontSize: 34, fontWeight: 700, lineHeight: 1.25, textAlign: "center", color: neon.inkSoft }}>{it.l}</div>
            </In>
          ))}
        </div>
        {note && (
          <In at={c(note.at, 0.4)}>
            {note.hot ? <Hot at={c(note.at, 0.7)} size={note.size ?? 50}>{note.t}</Hot> : <div style={{ fontSize: note.size ?? 44, fontWeight: 700, lineHeight: 1.25, color: neon.inkSoft }}>{note.t}</div>}
          </In>
        )}
      </div>
    </NFrame>
  );
};

// Thanh ngang: dài theo v/max, chạy dần từ câu `at`; thanh hot sáng neon.
type Bar = { readonly l: string; readonly v: number; readonly text: string; readonly at?: number; readonly hot?: boolean };
export const NBars = ({ title, bars, max, note, source }: { readonly title?: string; readonly bars: readonly Bar[]; readonly max: number; readonly note?: TLine; readonly source?: string }) => {
  const c = useCue();
  const k = useTween();
  return (
    <NFrame title={title} source={source}>
      <div style={{ width: 1500, display: "flex", flexDirection: "column", gap: 44 }}>
        {bars.map((b, i) => {
          const t = c(b.at, 0.2 + i * 0.2);
          const p = k(t, t + 1, 0, 1, ease.inOut);
          return (
            <div key={i} style={{ display: "flex", flexDirection: "column", gap: 12, opacity: k(t, t + 0.3) }}>
              <div style={{ fontSize: 36, fontWeight: 700, lineHeight: 1.2, color: neon.ink }}>{b.l}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                <div style={{ width: 1180, height: 64, borderRadius: 14, background: neon.card, display: "flex" }}>
                  <div style={{ width: `${(100 * p * b.v) / max}%`, borderRadius: 14, background: b.hot ? neon.hot : neon.ink, filter: b.hot ? neonGlow(neon.hot, 0.6 * p) : undefined }} />
                </div>
                <div style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.2, fontVariantNumeric: "tabular-nums", color: b.hot ? neon.hot : neon.ink, opacity: p }}>{b.text}</div>
              </div>
            </div>
          );
        })}
        {note && (
          <In at={c(note.at, 0.6)} style={{ alignItems: "flex-start" }}>
            {note.hot ? <Hot at={c(note.at, 0.9)} size={46}>{note.t}</Hot> : <div style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.25, color: neon.inkSoft }}>{note.t}</div>}
          </In>
        )}
      </div>
    </NFrame>
  );
};

// Hàng thẻ icon: thẻ hiện theo câu, thẻ `hot` bật viền neon. join: "plus" (dấu + bị gạch tại câu crossAt), "arrow", "neq".
type Card = { readonly icon?: NeonIconName; readonly l: string; readonly at?: number; readonly hot?: boolean; readonly ghost?: boolean; readonly sub?: string };
export const NCards = ({ title, cards, join, crossAt, note, source }: { readonly title?: string; readonly cards: readonly Card[]; readonly join?: "plus" | "arrow" | "neq"; readonly crossAt?: number; readonly note?: TLine; readonly source?: string }) => {
  const c = useCue();
  const k = useTween();
  const x = crossAt === undefined ? 0 : k(c(crossAt, 0.4), c(crossAt, 0.9));
  const size = cards.length > 4 ? 260 : cards.length > 3 ? 310 : 360;
  return (
    <NFrame title={title} source={source}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 60 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
          {cards.map((cd, i) => {
            const t = c(cd.at, 0.2 + i * 0.15);
            return [
              i > 0 && join && (
                <div key={`j${i}`} style={{ display: "flex", fontSize: 90, fontWeight: 800, color: x > 0 ? neon.hot : neon.inkSoft, opacity: k(t, t + 0.3), position: "relative" }}>
                  {join === "plus" ? "+" : join === "arrow" ? "→" : "≠"}
                  {x > 0 && <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 8, background: neon.hot, transform: `rotate(-30deg) scaleX(${x})` }} />}
                </div>
              ),
              <In key={i} at={t} from="pop">
                <NeonCard size={size} on={cd.hot ? k(t + 0.3, t + 0.8) : 0} style={{ opacity: cd.ghost ? 0.4 : 1 }}>
                  {cd.icon && <NeonIcon name={cd.icon} size={size * 0.4} />}
                  <div style={{ fontSize: cd.icon ? 36 : 52, fontWeight: 700, lineHeight: 1.2, textAlign: "center", maxWidth: "86%" }}>{cd.l}</div>
                </NeonCard>
                {cd.sub && <div style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.2, fontVariantNumeric: "tabular-nums", color: cd.hot ? neon.hot : neon.ink }}>{cd.sub}</div>}
              </In>,
            ];
          })}
        </div>
        {note && (
          <In at={c(note.at, 0.6)}>
            {note.hot ? <Hot at={c(note.at, 0.9)} size={50}>{note.t}</Hot> : <div style={{ fontSize: 44, fontWeight: 700, lineHeight: 1.25, color: neon.inkSoft }}>{note.t}</div>}
          </In>
        )}
      </div>
    </NFrame>
  );
};

// Lưới người: mỗi nhóm n biểu tượng, hiện dần theo câu; màu hot / ink / ghost.
type Group = { readonly n: number; readonly l: string; readonly tone: "hot" | "ink" | "ghost"; readonly at?: number };
export const NGrid = ({ title, groups, cols = 10, note, source }: { readonly title?: string; readonly groups: readonly Group[]; readonly cols?: number; readonly note?: TLine; readonly source?: string }) => {
  const c = useCue();
  const k = useTween();
  return (
    <NFrame title={title} source={source}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 50 }}>
        <div style={{ display: "flex", gap: 80, alignItems: "flex-end" }}>
          {groups.map((g, gi) => {
            const t = c(g.at, 0.2 + gi * 0.3);
            const color = { hot: neon.hot, ink: neon.ink, ghost: neon.ghost }[g.tone];
            return (
              <div key={gi} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
                <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(cols, g.n)}, 40px)`, gap: 7 }}>
                  {Array.from({ length: g.n }, (_, i) => (
                    <svg key={i} width={40} height={40} viewBox="0 0 100 100" style={{ opacity: k(t + i * 0.012, t + i * 0.012 + 0.2) }}>
                      <circle cx={50} cy={27} r={16} fill={color} />
                      <path d="M18 92 C18 62 32 50 50 50 C68 50 82 62 82 92 Z" fill={color} />
                    </svg>
                  ))}
                </div>
                <div style={{ fontSize: 38, fontWeight: 800, lineHeight: 1.2, color: g.tone === "hot" ? neon.hot : neon.ink, opacity: k(t, t + 0.4) }}>{g.l}</div>
              </div>
            );
          })}
        </div>
        {note && (
          <In at={c(note.at, 0.6)}>
            {note.hot ? <Hot at={c(note.at, 0.9)} size={48}>{note.t}</Hot> : <div style={{ fontSize: 42, fontWeight: 700, lineHeight: 1.25, color: neon.inkSoft }}>{note.t}</div>}
          </In>
        )}
      </div>
    </NFrame>
  );
};

// Đường theo thời gian (số minh họa): vẽ dần, đường hot sáng; fill tô diện tích dưới đường đó; marks là nhãn trục x.
type Series = { readonly l: string; readonly v: readonly number[]; readonly hot?: boolean; readonly at?: number };
export const NCurve = ({ title, series, fill, marks, note, source }: { readonly title?: string; readonly series: readonly Series[]; readonly fill?: number; readonly marks?: readonly string[]; readonly note?: TLine; readonly source?: string }) => {
  const c = useCue();
  const k = useTween();
  const W = 1400, H = 520;
  const max = Math.max(...series.flatMap((s) => s.v));
  const pts = (v: readonly number[]) => v.map((y, i) => [(i / (v.length - 1)) * W, H - (y / max) * (H - 30)] as const);
  const d = (v: readonly number[]) => pts(v).map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  return (
    <NFrame title={title} source={source ?? "Số minh họa"}>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <svg width={W} height={H} style={{ overflow: "visible" }}>
          <line x1={0} y1={H} x2={W} y2={H} stroke={neon.line} strokeWidth={3} />
          {fill !== undefined && (
            <path d={`${d(series[fill].v)} L${W} ${H} L0 ${H} Z`} fill={neonA(0.16)} opacity={k(c(series[fill].at, 0.6), c(series[fill].at, 1.4))} />
          )}
          {series.map((s, i) => {
            const t = c(s.at, 0.2 + i * 0.3);
            const p = k(t, t + 1.6, 0, 1, ease.inOut);
            return <path key={i} d={d(s.v)} pathLength={1} strokeDasharray={`${p} 1`} fill="none" stroke={s.hot ? neon.hot : neon.ink} strokeWidth={s.hot ? 8 : 6} strokeLinejoin="round" style={s.hot ? { filter: neonGlow(neon.hot, 0.6) } : undefined} />;
          })}
        </svg>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 20 }}>
          {(marks ?? []).map((m) => (
            <div key={m} style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.2, color: neon.inkSoft }}>{m}</div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 48 }}>
          {series.map((s) => (
            <div key={s.l} style={{ display: "flex", gap: 14, alignItems: "center", fontSize: 34, fontWeight: 700, lineHeight: 1.2 }}>
              <div style={{ width: 40, height: 8, borderRadius: 4, background: s.hot ? neon.hot : neon.ink }} />
              {s.l}
            </div>
          ))}
          {note && <div style={{ marginLeft: "auto", display: "flex" }}><Hot at={c(note.at, 0.8)} size={40}>{note.t}</Hot></div>}
        </div>
      </div>
    </NFrame>
  );
};

// Bảng tổng kết B13: các dòng hiện tới `upto` (dòng mới nhất sáng), camera trượt nhẹ theo dòng mới. sigma: dấu Σ bị gạch; tags: hiện nhãn kỳ/phạm vi.
type Row = { readonly col: 0 | 1; readonly l: string; readonly v: string; readonly tag: string };
const ROWS: readonly Row[] = [
  { col: 0, l: "Hệ sinh thái xây dựng", v: "~250.000", tag: "Vinhomes, 12/2026" },
  { col: 0, l: "VinCons", v: "~160.000", tag: "Vinhomes, 12/2026" },
  { col: 0, l: "Ngoài VinCons (ước tính)", v: "≈ 90.000", tag: "tự tính" },
  { col: 0, l: "VinCons nhân sự · cơ hữu", v: ">158.000 · ~141.000", tag: "đến 10/2026" },
  { col: 0, l: "Mục tiêu cơ hữu Q1/2027", v: "200.000", tag: "mục tiêu" },
  { col: 0, l: "Khoảng cách (phép tính)", v: "~59.000", tag: "tự tính" },
  { col: 1, l: "VinFast nhân viên", v: "~30.000", tag: "Form 20-F" },
  { col: 1, l: "Trong đó sản xuất", v: ">25.000", tag: "Form 20-F" },
  { col: 1, l: "Nhà cung cấp toàn cầu", v: "~1.900", tag: "VinFast công bố" },
];
export const NTable = ({ upto, sigmaAt, tags, wide }: { readonly upto: number; readonly sigmaAt?: number; readonly tags?: boolean; readonly wide?: boolean }) => {
  const c = useCue();
  const k = useTween();
  const sg = sigmaAt === undefined ? 0 : k(c(sigmaAt, 0.3), c(sigmaAt, 0.9));
  const sx = sigmaAt === undefined ? 0 : k(c(sigmaAt + 1, 0.2), c(sigmaAt + 1, 0.7));
  const lastCol = ROWS[Math.min(upto, ROWS.length) - 1]?.col ?? 0;
  const pan = wide ? 0 : k(0, 1.2, 0, lastCol === 1 ? -180 : 120, ease.inOut);
  const col = (ci: 0 | 1, head: string) => (
    <div style={{ width: 790, display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.2, color: neon.hotDeep }}>{head}</div>
      {ROWS.map((r, i) => (r.col !== ci ? null : (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, padding: "14px 24px", borderRadius: 14, background: i === upto - 1 ? neon.bg : neon.card, boxShadow: i === upto - 1 ? `0 0 0 3px ${neon.hot}, 0 0 30px ${neonA(0.35)}` : softShadow, opacity: i < upto ? 1 : 0.18 }}>
          <div style={{ flex: 1, fontSize: tags ? 26 : 30, fontWeight: 700, lineHeight: 1.25 }}>{r.l}</div>
          <div style={{ fontSize: 38, fontWeight: 800, lineHeight: 1.2, fontVariantNumeric: "tabular-nums", color: i === upto - 1 ? neon.hot : neon.ink }}>{r.v}</div>
          {tags && <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.2, color: neon.bg, background: neon.inkSoft, padding: "4px 10px", borderRadius: 8, opacity: k(0.3 + i * 0.12, 0.6 + i * 0.12) }}>{r.tag}</div>}
        </div>
      )))}
    </div>
  );
  return (
    <NFrame title="Cách 1: đếm người đang làm" source="Số công bố, kỳ và phạm vi khác nhau">
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30, transform: `translateX(${pan}px)` }}>
        <div style={{ display: "flex", gap: 40 }}>
          {col(0, "Xây dựng")}
          {col(1, "Sản xuất ô tô")}
        </div>
        {sigmaAt !== undefined && (
          <div style={{ display: "flex", alignItems: "center", gap: 24, opacity: sg, position: "relative" }}>
            <div style={{ fontSize: 90, fontWeight: 800, lineHeight: 1.1, color: neon.ink }}>Σ = ?</div>
            <div style={{ position: "absolute", left: -20, right: -20, top: "50%", height: 10, background: neon.hot, transform: `rotate(-12deg) scaleX(${sx})` }} />
          </div>
        )}
      </div>
    </NFrame>
  );
};


// ── Cảnh minh họa thêm (thay cảnh chỉ có chữ) ──
const Note = ({ note, delay = 0.6 }: { readonly note?: TLine; readonly delay?: number }) => {
  const c = useCue();
  if (!note) return null;
  return (
    <In at={c(note.at, delay)}>
      {note.hot ? <Hot at={c(note.at, delay + 0.3)} size={note.size ?? 50}>{note.t}</Hot> : <div style={{ fontSize: note.size ?? 42, fontWeight: 700, lineHeight: 1.25, color: neon.inkSoft }}>{note.t}</div>}
    </In>
  );
};
const Person = ({ size, color }: { readonly size: number; readonly color: string }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx={50} cy={27} r={16} fill={color} />
    <path d="M18 92 C18 62 32 50 50 50 C68 50 82 62 82 92 Z" fill={color} />
  </svg>
);

// Lan ra: thẻ giữa, hai cột thẻ hai bên nối bằng nét đứt vẽ dần; tới câu hotAt các thẻ quanh bật neon.
// Kích thước cố định: khung 1500×590, thẻ quanh 170 (3 thẻ/cột, khe 40), thẻ giữa 300.
type SNode = { readonly l: string; readonly icon?: NeonIconName };
export const NSpread = ({ title, center, nodes, at, hotAt, note, source }: { readonly title?: string; readonly center: SNode; readonly nodes: readonly SNode[]; readonly at?: number; readonly hotAt?: number; readonly note?: TLine; readonly source?: string }) => {
  const c = useCue();
  const k = useTween();
  const W = 1500, H = 590, S = 170, C = 300;
  const t0 = c(at, 0.2);
  const on = hotAt === undefined ? 0 : k(c(hotAt, 0.3), c(hotAt, 0.8));
  const ys = [S / 2, H / 2, H - S / 2];
  const col = (side: 0 | 1) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
      {nodes.slice(side * 3, side * 3 + 3).map((nd, i) => (
        <In key={i} at={t0 + 0.8 + (side * 3 + i) * 0.15} from="pop">
          <NeonCard size={S} on={on}>
            {nd.icon && <NeonIcon name={nd.icon} size={64} />}
            <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.2, textAlign: "center", maxWidth: "88%" }}>{nd.l}</div>
          </NeonCard>
        </In>
      ))}
    </div>
  );
  return (
    <NFrame title={title} source={source}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
        <div style={{ width: W, height: H, position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            {[0, 1].flatMap((side) => ys.map((y, i) => {
              const x0 = side ? W / 2 + C / 2 : W / 2 - C / 2, x1 = side ? W - S : S;
              const p = k(t0 + 0.5 + (side * 3 + i) * 0.15, t0 + 1.3 + (side * 3 + i) * 0.15);
              return <DashPath key={`${side}${i}`} id={`sp${side}${i}`} d={`M${x0} ${H / 2} C${(x0 + x1) / 2} ${H / 2} ${(x0 + x1) / 2} ${y} ${x1} ${y}`} p={p} color={on > 0 ? neon.hot : neon.inkSoft} width={4} glow={on * 0.5} />;
            }))}
          </svg>
          {col(0)}
          <In at={t0} from="pop">
            <NeonCard size={C} on={1 - on * 0.6}>
              {center.icon && <NeonIcon name={center.icon} size={120} />}
              <div style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.2 }}>{center.l}</div>
            </NeonCard>
          </In>
          {col(1)}
        </div>
        <Note note={note} />
      </div>
    </NFrame>
  );
};

// So sánh hai bên: mỗi bên một hình (lưới người, icon, vài icon, dấu hỏi), số và nhãn; giữa là dấu (≠, hay…). cross: gạch bên đó tại câu.
type Side = { readonly v?: string; readonly l: string; readonly people?: number; readonly icon?: NeonIconName; readonly icons?: number; readonly q?: boolean; readonly at?: number; readonly hot?: boolean; readonly cross?: number; readonly tone?: "hot" | "ink" | "ghost" };
const SidePanel = ({ s, t }: { readonly s: Side; readonly t: number }) => {
  const c = useCue();
  const k = useTween();
  const color = s.tone === "ghost" ? neon.ghost : s.hot || s.tone === "hot" ? neon.hot : neon.ink;
  const x = s.cross === undefined ? 0 : k(c(s.cross, 0.5), c(s.cross, 1));
  let vis: ReactNode = null;
  if (s.people)
    vis = (
      <div style={{ display: "grid", gridTemplateColumns: `repeat(10, 40px)`, gap: 7 }}>
        {Array.from({ length: s.people }, (_, i) => <div key={i} style={{ display: "flex", opacity: k(t + i * 0.01, t + i * 0.01 + 0.2) }}><Person size={40} color={color} /></div>)}
      </div>
    );
  else if (s.q) vis = <div style={{ fontSize: 300, fontWeight: 900, lineHeight: 1, color: neon.hot, filter: neonGlow(neon.hot, 0.6) }}>?</div>;
  else if (s.icon) vis = (
    <div style={{ display: "flex", gap: 30 }}>
      {Array.from({ length: s.icons ?? 1 }, (_, i) => <NeonIcon key={i} name={s.icon!} size={s.icons ? 150 : 230} />)}
    </div>
  );
  return (
    <In at={t} from="pop" style={{ width: 640, gap: 26 }}>
      <div style={{ height: 320, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
        {vis}
        {x > 0 && <div style={{ position: "absolute", left: -20, right: -20, top: "50%", height: 14, borderRadius: 7, background: neon.hot, transform: `rotate(-18deg) scaleX(${x})`, boxShadow: `0 0 20px ${neonA(0.5)}` }} />}
      </div>
      {s.v && <div style={{ fontSize: 100, fontWeight: 800, letterSpacing: -2, lineHeight: 1.15, fontVariantNumeric: "tabular-nums", color: s.hot ? neon.hot : neon.ink }}>{s.v}</div>}
      <div style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.25, textAlign: "center", color: s.hot ? neon.hot : neon.ink }}>{s.l}</div>
    </In>
  );
};
export const NCompare = ({ title, left, right, sign = "≠", note, source }: { readonly title?: string; readonly left: Side; readonly right: Side; readonly sign?: string; readonly note?: TLine; readonly source?: string }) => {
  const c = useCue();
  const tl = c(left.at, 0.2), tr = c(right.at, 0.6);
  return (
    <NFrame title={title} source={source}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 50 }}>
          <SidePanel s={left} t={tl} />
          <In at={tr - 0.2} from="pop"><div style={{ fontSize: sign.length > 1 ? 64 : 130, fontWeight: 800, lineHeight: 1.1, color: neon.hot, whiteSpace: "nowrap" }}>{sign}</div></In>
          <SidePanel s={right} t={tr} />
        </div>
        <Note note={note} />
      </div>
    </NFrame>
  );
};

// Vòng phần trăm: cung neon chạy tới v%, số ở giữa.
export const NDonut = ({ title, v, text, l, at, source }: { readonly title?: string; readonly v: number; readonly text: string; readonly l: string; readonly at?: number; readonly source?: string }) => {
  const c = useCue();
  const k = useTween();
  const t = c(at, 0.2);
  const p = k(t, t + 1.4, 0, 1, ease.inOut);
  return (
    <NFrame title={title} source={source}>
      <div style={{ display: "flex", alignItems: "center", gap: 90 }}>
        <div style={{ display: "grid", placeItems: "center" }}>
          <svg width={520} height={520} viewBox="0 0 520 520" style={{ gridArea: "1 / 1", transform: "rotate(-90deg)" }}>
            <circle cx={260} cy={260} r={220} fill="none" stroke={neon.card} strokeWidth={56} />
            <circle cx={260} cy={260} r={220} fill="none" stroke={neon.hot} strokeWidth={56} strokeLinecap="round" pathLength={100} strokeDasharray={`${p * v} 100`} style={{ filter: neonGlow(neon.hot, 0.5) }} />
          </svg>
          <div style={{ gridArea: "1 / 1", fontSize: 120, fontWeight: 800, letterSpacing: -3, lineHeight: 1.15, fontVariantNumeric: "tabular-nums", color: neon.ink, opacity: k(t + 0.4, t + 0.9) }}>{text}</div>
        </div>
        <In at={t + 0.8} style={{ alignItems: "flex-start", maxWidth: 620 }}>
          <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.25, color: neon.ink }}>{l}</div>
        </In>
      </div>
    </NFrame>
  );
};

// Tảng băng: phần nổi nhỏ (sáng neon) trên mặt nước, phần chìm lớn hiện dần sau.
export const NIceberg = ({ title, top, below, at, source }: { readonly title?: string; readonly top: string; readonly below: readonly string[]; readonly at?: number; readonly source?: string }) => {
  const c = useCue();
  const k = useTween();
  const { len } = useContext(BeatCtx);
  const t = c(at, 0.2);
  const tb = Math.min(t + 1.6, Math.max(t + 0.8, len * 0.45));
  const W = 1500, H = 720, WL = 230;
  return (
    <NFrame title={title} source={source}>
      <div style={{ width: W, height: H, position: "relative", display: "flex", flexDirection: "column" }}>
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          <rect x={0} y={WL} width={W} height={H - WL} fill={neonA(0.07, neon.cool)} opacity={k(t, t + 0.6)} />
          <line x1={0} y1={WL} x2={W} y2={WL} stroke={neon.cool} strokeWidth={4} strokeDasharray="14 10" opacity={k(t, t + 0.6)} />
          <polygon points={`420,${WL} 1080,${WL} 1200,430 960,690 540,680 300,440`} fill={neon.card} stroke={neon.inkSoft} strokeWidth={4} strokeDasharray="12 10" opacity={k(tb, tb + 0.8)} />
          <polygon points={`640,${WL} 730,40 800,110 860,${WL}`} fill={neon.hot} style={{ filter: neonGlow(neon.hot, 0.6) }} opacity={k(t + 0.2, t + 0.6)} transform={`translate(0 ${k(t + 0.2, t + 0.9, 60, 0, ease.out)})`} />
        </svg>
        <div style={{ height: WL, display: "flex", alignItems: "center", paddingLeft: 920 }}>
          <In at={t + 0.6} style={{ alignItems: "flex-start" }}><Hot at={t + 0.9} size={56}>{top}</Hot></In>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 22 }}>
          {below.map((b, i) => (
            <In key={b} at={tb + 0.4 + i * 0.25}><div style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.2, color: neon.inkSoft }}>{b}</div></In>
          ))}
        </div>
      </div>
    </NFrame>
  );
};

// Camera lùi: mở đầu sát một thẻ sáng (công ty được đếm), lùi ra thấy lưới 3×9 thẻ quanh nó.
export const NZoomOut = ({ title, hot, others, note, at }: { readonly title?: string; readonly hot: string; readonly others: readonly string[]; readonly note?: TLine; readonly at?: number }) => {
  const c = useCue();
  const k = useTween();
  const t = c(at, 0.4);
  const s = k(t, t + 2, 3, 1, ease.inOut);
  const z = k(t + 0.6, t + 1.8);
  return (
    <NFrame title={title}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 50 }}>
        <div style={{ width: 1590, display: "flex", flexWrap: "wrap", gap: 30, transform: `scale(${s})` }}>
          {Array.from({ length: 27 }, (_, i) =>
            i === 13 ? (
              <NeonCard key={i} size={150} on={1}>
                <NeonIcon name="people" size={60} />
                <div style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.2 }}>{hot}</div>
              </NeonCard>
            ) : (
              <NeonCard key={i} size={150} on={0} style={{ opacity: 0.25 + 0.75 * z }}>
                <NeonIcon name="people" size={60} ink={neon.inkSoft} hot={neon.ghost} />
                <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.2, color: neon.inkSoft }}>{others[i % others.length]}</div>
              </NeonCard>
            ),
          )}
        </div>
        <Note note={note} delay={2} />
      </div>
    </NFrame>
  );
};

// Hai vòng giao nhau: tập lớn (cả ngành) và tập nhỏ lệch ra ngoài một phần.
export const NVenn = ({ title, big, small, at, note, source }: { readonly title?: string; readonly big: string; readonly small: string; readonly at?: number; readonly note?: TLine; readonly source?: string }) => {
  const c = useCue();
  const k = useTween();
  const t = c(at, 0.2);
  return (
    <NFrame title={title} source={source}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ width: 560, height: 560, borderRadius: "50%", background: neon.card, border: `5px solid ${neon.ink}`, display: "flex", alignItems: "center", justifyContent: "flex-start", paddingLeft: 70, boxSizing: "border-box", opacity: k(t, t + 0.4), transform: `scale(${k(t, t + 0.6, 0.7, 1, ease.pop)})` }}>
            <div style={{ width: 260, fontSize: 44, fontWeight: 800, lineHeight: 1.2 }}>{big}</div>
          </div>
          <div style={{ marginLeft: -200, width: 400, height: 400, borderRadius: "50%", background: neonA(0.1), border: `5px solid ${neon.hot}`, boxShadow: `0 0 40px ${neonA(0.3)}`, display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 50, boxSizing: "border-box", opacity: k(t + 0.8, t + 1.2), transform: `scale(${k(t + 0.8, t + 1.4, 0.7, 1, ease.pop)})` }}>
            <div style={{ width: 170, fontSize: 40, fontWeight: 800, lineHeight: 1.2, color: neon.hot, textAlign: "right" }}>{small}</div>
          </div>
        </div>
        <Note note={note} />
      </div>
    </NFrame>
  );
};

// Khoảng cách trên một thước: phần đã có (mực) tới mốc hiện tại, phần thiếu (nét đứt neon) tới mục tiêu.
export const NGap = ({ title, have, target, haveL, gapL, targetL, at, note, source }: { readonly title?: string; readonly have: number; readonly target: number; readonly haveL: string; readonly gapL: string; readonly targetL: string; readonly at?: number; readonly note?: TLine; readonly source?: string }) => {
  const c = useCue();
  const k = useTween();
  const t = c(at, 0.2);
  const W = 1500, wh = Math.round((W * have) / target);
  const p = k(t, t + 1, 0, 1, ease.inOut);
  const g = k(t + 1, t + 1.6, 0, 1, ease.inOut);
  return (
    <NFrame title={title} source={source}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 60 }}>
        <div style={{ width: W, display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex" }}>
            <div style={{ width: wh }} />
            <div style={{ width: W - wh, display: "flex", justifyContent: "center", opacity: g }}><div style={{ fontSize: 90, fontWeight: 800, letterSpacing: -2, lineHeight: 1.15, color: neon.hot, filter: neonGlow(neon.hot, 0.5) }}>{gapL}</div></div>
          </div>
          <div style={{ height: 90, display: "flex", borderRadius: 16, background: neon.card }}>
            <div style={{ width: wh * p, borderRadius: "16px 0 0 16px", background: neon.ink }} />
            <div style={{ width: (W - wh) * g, boxSizing: "border-box", border: `5px dashed ${neon.hot}`, borderRadius: "0 16px 16px 0", background: neonA(0.1) }} />
          </div>
          <div style={{ display: "flex" }}>
            <div style={{ width: wh, fontSize: 36, fontWeight: 700, lineHeight: 1.25, opacity: p }}>{haveL}</div>
            <div style={{ width: W - wh, fontSize: 36, fontWeight: 700, lineHeight: 1.25, textAlign: "right", opacity: g }}>{targetL}</div>
          </div>
        </div>
        <Note note={note} delay={1.8} />
      </div>
    </NFrame>
  );
};

// ══ Cắt giấy ══
type GItem =
  | { readonly img: string; readonly h?: number; readonly l?: string; readonly at?: number; readonly cross?: number; readonly faded?: boolean; readonly tilt?: number }
  | { readonly people: number; readonly color?: string; readonly h?: number; readonly l?: string; readonly at?: number; readonly faded?: boolean; readonly pose?: "idle" | "point" | "wave" | "hold" | "walk"; readonly hat?: boolean; readonly cross?: number }
  | { readonly text: string; readonly size?: number; readonly bg?: string; readonly l?: string; readonly at?: number; readonly cross?: number; readonly faded?: boolean; readonly tilt?: number }
  | { readonly sym: string; readonly at?: number; readonly size?: number };

const Label = ({ children }: { readonly children: ReactNode }) => (
  <div style={{ ...paperSurface(collage.ink), padding: "4px 18px" }}>
    <div style={{ fontFamily: collage.serif, fontWeight: 700, fontSize: 34, lineHeight: 1.2, color: collage.ivory, whiteSpace: "nowrap" }}>{children}</div>
  </div>
);

// Gạch chéo đỏ vẽ dần lên vật (lớp phủ trong khung của vật).
const Cross = ({ at }: { readonly at: number }) => {
  const k = useTween();
  const p = k(at, at + 0.45, 0, 1, ease.inOut);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
      <div style={{ width: "120%", height: 14, background: collage.red, borderRadius: 7, transform: `rotate(-20deg) scaleX(${p})`, filter: collage.shadow }} />
    </AbsoluteFill>
  );
};

const GThing = ({ it, seed }: { readonly it: GItem; readonly seed: number }) => {
  const c = useCue();
  if ("sym" in it) return <div style={{ fontFamily: collage.serif, fontWeight: 700, fontSize: it.size ?? 220, lineHeight: 1.1, color: collage.red, filter: collage.shadow }}>{it.sym}</div>;
  const faded = "faded" in it && it.faded ? { opacity: 0.4, filter: "grayscale(1)" } : {};
  let body: ReactNode;
  if ("img" in it) body = IMG[it.img] ? <Img src={IMG[it.img]} style={{ height: it.h ?? 320, filter: collage.shadow, rotate: `${it.tilt ?? 0}deg` }} /> : <Label>{it.img}</Label>;
  else if ("people" in it)
    body = (
      <div style={{ display: "flex", gap: 6, alignItems: "flex-end" }}>
        {Array.from({ length: it.people }, (_, i) => (
          <PaperPerson key={i} height={it.h ?? 240} color={it.color ?? [collage.blue, collage.red, `color-mix(in srgb, ${neon.gold} 80%, ${collage.ink})`][(i + seed) % 3]} pose={it.pose} hat={it.hat ?? (i + seed) % 4 === 1} seed={i + seed * 5} />
        ))}
      </div>
    );
  else
    body = (
      <div style={{ ...paperSurface(it.bg ?? collage.ivory), padding: "18px 34px", filter: collage.shadow, rotate: `${it.tilt ?? -2}deg` }}>
        <div style={{ fontFamily: collage.serif, fontWeight: 700, fontSize: it.size ?? 58, lineHeight: 1.2, color: it.bg && it.bg !== collage.ivory ? collage.ivory : collage.ink, whiteSpace: "nowrap" }}>{it.text}</div>
      </div>
    );
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, ...faded }}>
      <div style={{ position: "relative", display: "flex" }}>
        {body}
        {it.cross !== undefined && <Cross at={c(it.cross, 0.5)} />}
      </div>
      {it.l && <Label>{it.l}</Label>}
    </div>
  );
};

// Cảnh giấy chung: dòng chữ (caption) trên cùng, hàng vật hiện lần lượt theo câu; rows cho hai hàng.
export const GScene = ({ caption, rows, bg = collage.paper }: { readonly caption?: TLine; readonly rows: readonly (readonly GItem[])[]; readonly bg?: string }) => {
  const c = useCue();
  const k = useTween();
  const { len } = useContext(BeatCtx);
  return (
    <AbsoluteFill style={{ ...paperSurface(bg), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 60, padding: "80px 120px", boxSizing: "border-box" }}>
      {caption && (
        <In at={c(caption.at, 0.1)}>
          <div style={{ ...paperSurface(caption.hot ? collage.red : collage.ivory), padding: "10px 32px", filter: collage.shadow, rotate: "-1.5deg" }}>
            <div style={{ fontFamily: collage.serif, fontWeight: 700, fontSize: caption.size ?? 62, lineHeight: 1.2, color: caption.hot ? collage.ivory : collage.ink, whiteSpace: "nowrap" }}>{caption.t}</div>
          </div>
        </In>
      )}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 50, transform: `scale(${k(0, Math.max(1, len), 1, 1.04, ease.inOut)})` }}>
        {rows.map((row, r) => (
          <div key={r} style={{ display: "flex", alignItems: "flex-end", gap: 70 }}>
            {row.map((it, i) => (
              <In key={i} at={c(it.at, 0.25 + i * 0.15 + r * 0.2)} from={"sym" in it ? "pop" : "up"}>
                <GThing it={it} seed={i + r * 3} />
              </In>
            ))}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// Ba vòng việc làm: ba hình tròn chồng tâm (CSS grid cùng một ô), chú giải bên phải.
// lit: vòng sáng (0 trong · 1 giữa · 2 ngoài) theo câu; extra: coins (tiền chảy ra), plus (dấu + bị gạch), fade (vòng ngoài mờ).
const RING = [
  { l: "Trực tiếp", sub: "nhận lương từ doanh nghiệp", img: "to-danh-sach", r: 300, c: collage.red },
  { l: "Gián tiếp", sub: "nhà cung cấp, nhà thầu, vận tải", img: "nha-may", r: 520, c: collage.blue },
  { l: "Phát sinh từ tiêu dùng", sub: "quán ăn, nhà trọ, cửa hàng", img: "tien-xu", r: 740, c: `color-mix(in srgb, ${neon.gold} 75%, ${collage.ink})` },
] as const;
export const Vong = ({ lit, extra, title }: { readonly lit: readonly (readonly [ring: number, at?: number])[]; readonly extra?: "coins" | "plus" | "fade" | "dup"; readonly title?: string }) => {
  const c = useCue();
  const k = useTween();
  const s = useSec();
  const on = (ri: number) => lit.some(([r, at]) => r === ri && s >= c(at, 0.2));
  return (
    <AbsoluteFill style={{ ...paperSurface(collage.paper), display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 100 }}>
      <div style={{ display: "grid", placeItems: "center" }}>
        {[...RING].reverse().map((rg, j) => {
          const ri = 2 - j;
          const lightOn = on(ri);
          const faded = extra === "fade" && ri === 2;
          return (
            <div key={rg.l} style={{ gridArea: "1 / 1", width: rg.r * 1.18, height: rg.r * 1.18, borderRadius: "50%", ...paperSurface(lightOn ? `color-mix(in srgb, ${rg.c} 55%, ${collage.paper})` : `color-mix(in srgb, ${rg.c} 14%, ${collage.paper})`), border: `6px ${faded ? "dashed" : "solid"} ${rg.c}`, opacity: faded ? 0.35 : 1, filter: collage.shadow, transform: `scale(${k(ri * 0.2, ri * 0.2 + dur.slow, 0.6, 1)})` }} />
          );
        })}
        <div style={{ gridArea: "1 / 1", display: "flex", gap: 10, alignItems: "flex-end", position: "relative" }}>
          <PaperPerson height={230} color={collage.red} pose={on(0) ? "hold" : "idle"} />
          {extra === "dup" && (
            <div style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              {[0, 1].map((i) => (
                <Img key={i} src={IMG["con-dau"]} style={{ height: 120, opacity: k(c(undefined, 0.6 + i * 0.6), c(undefined, 0.9 + i * 0.6)), transform: `rotate(${i ? 18 : -18}deg) scale(${k(0.6 + i * 0.6, 1 + i * 0.6, 1.6, 1, ease.pop)})` }} />
              ))}
            </div>
          )}
          {extra === "coins" && [0, 1, 2].map((i) => {
            const t = (s * 0.5 + i / 3) % 1;
            return <Img key={i} src={IMG["tien-xu"]} style={{ position: "absolute", left: "40%", top: "30%", height: 70, opacity: Math.sin(t * Math.PI), transform: `translate(${t * 330}px, ${-t * 120 + i * 60}px)` }} />;
          })}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 34 }}>
        {title && <div style={{ fontFamily: collage.serif, fontWeight: 700, fontSize: 56, lineHeight: 1.2, color: collage.ink }}>{title}</div>}
        {RING.map((rg, ri) => [
          ri > 0 && extra === "plus" && (
            <div key={`p${ri}`} style={{ display: "flex", position: "relative", alignSelf: "center", fontFamily: collage.serif, fontWeight: 700, fontSize: 70, lineHeight: 1, color: collage.red }}>
              +
              <div style={{ position: "absolute", left: -8, right: -8, top: "50%", height: 8, background: collage.red, transform: `rotate(-35deg) scaleX(${k(c(lit[lit.length - 1]?.[1], 0.6), c(lit[lit.length - 1]?.[1], 1))})` }} />
            </div>
          ),
          <div key={rg.l} style={{ display: "flex", alignItems: "center", gap: 24, opacity: on(ri) ? 1 : 0.45, transform: `translateX(${on(ri) ? 0 : 20}px)` }}>
            <Img src={IMG[rg.img]} style={{ height: 110, filter: collage.shadow }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ fontFamily: collage.serif, fontWeight: 700, fontSize: 52, lineHeight: 1.2, color: rg.c }}>{rg.l}</div>
              <div style={{ fontFamily: collage.serif, fontSize: 32, lineHeight: 1.2, color: collage.ink }}>{extra === "fade" && ri === 2 ? "chưa đủ dữ liệu công khai" : rg.sub}</div>
            </div>
          </div>,
        ])}
      </div>
    </AbsoluteFill>
  );
};

// Chip chữ đè lên footage: nền neon quét vào, chữ trắng; nằm trên-trái, ngoài mép 150px.
export const OverChip = ({ t, at = 0.3, size = 66 }: { readonly t: string; readonly at?: number; readonly size?: number }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = interpolate(f, [at * fps, (at + 0.5) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.inOut });
  return (
    <AbsoluteFill style={{ padding: "150px 150px", alignItems: "flex-start" }}>
      <div style={{ background: neon.hot, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, padding: "12px 30px", boxShadow: `0 10px 30px ${neonA(0.45)}` }}>
        <div style={{ fontFamily: neon.font, fontWeight: 800, fontSize: size, lineHeight: 1.2, color: "white", whiteSpace: "nowrap" }}>{t}</div>
      </div>
    </AbsoluteFill>
  );
};

// ══ Bảng cảnh theo nhịp: key "<cụm>-<câu bắt đầu>" khớp beats.ts; at = số câu trong cụm ══
const SRC = { vh: "Nguồn: lãnh đạo Vinhomes, 12/2026", f25: "Nguồn: VinFast, Form 20-F (2025)", f24: "Nguồn: VinFast, Form 20-F (2024)", ilo: "Nguồn: ILO, công nghiệp hỗ trợ Việt Nam", est: "Ước tính từ số công bố", demo: "Số minh họa" };
const hill = (n: number) => Array.from({ length: n }, (_, i) => 8 + 92 * Math.sin((Math.PI * i) / (n - 1)) ** 2);
const SITE = [0, 0, 10, 45, 90, 100, 80, 35, 5, 0, 0, 0];
const PLANT = [0, 40, 55, 60, 62, 63, 65, 66, 66, 67, 68, 69];

export const SCENES: Record<string, ReactNode> = {
  "B01-3": <GScene rows={[[{ img: "to-danh-sach", h: 320, l: "1.000 nhân viên", at: 3 }, { people: 3, h: 230, pose: "hold", hat: true, l: "Công nhân" }, { img: "xe-nong-san", h: 220, l: "Vận tải" }, { img: "bua", h: 200, l: "Vật liệu" }]]} />,
  "B01-4": <GScene caption={{ t: "Nên đếm bao nhiêu người?", hot: true, at: 4 }} rows={[[{ people: 5, h: 260 }, { sym: "?", size: 260 }]]} />,

  "B02-3": <NBars title="Hệ sinh thái xây dựng" max={250} source={SRC.vh} bars={[{ l: "Cả hệ sinh thái", v: 250, text: "~250.000", at: 3 }, { l: "VinCons", v: 160, text: "~160.000", at: 3, hot: true }, { l: "Mục tiêu cơ hữu VinCons, Q1/2027", v: 200, text: "200.000", at: 3 }]} />,
  "B02-4": <NCompare source={SRC.vh} left={{ people: 50, v: "250.000", l: "người trong hệ sinh thái", at: 4 }} right={{ q: true, v: "250.000", l: "việc làm mới?", at: 6 }} />,
  "B02-7": <NGrid title="Lực lượng của cả hệ sinh thái" cols={6} groups={[{ n: 30, l: "Doanh nghiệp", tone: "hot", at: 7 }, { n: 30, l: "Nhà thầu", tone: "ink", at: 7 }, { n: 30, l: "Nhà cung cấp", tone: "ghost", at: 7 }]} />,
  "B02-8": <NCards title="Ba câu hỏi" cards={[{ icon: "bank", l: "Thuộc doanh nghiệp?", at: 8 }, { icon: "flow", l: "Nhà thầu, nhà cung cấp?", at: 9 }, { icon: "people", l: "Có thêm việc làm?", at: 10, hot: true }]} />,
  "B02-14": <GScene caption={{ t: "Không chỉ trong danh sách nhân viên", at: 14 }} rows={[[{ img: "to-danh-sach", h: 320 }, { people: 6, h: 210 }]]} />,

  "B03-3": <Vong title="Ba loại việc làm" lit={[[0, 4]]} />,
  "B03-6": <Vong lit={[[0], [1, 6]]} />,
  "B03-8": <Vong lit={[[0], [1], [2, 8]]} />,
  "B03-10": <Vong lit={[[0], [1], [2]]} extra="coins" />,
  "B03-11": <Vong lit={[[0], [1], [2, 11]]} extra="plus" />,
  "B03-13": <GScene caption={{ t: "Một người, đếm hai lần", hot: true, at: 13 }} rows={[[{ img: "con-dau", h: 160, tilt: -15 }, { people: 1, h: 320 }, { img: "con-dau", h: 160, tilt: 15 }]]} />,

  "B04-7": <NCards title="Vật liệu cho một công trình" cards={[{ l: "Thép", at: 7 }, { l: "Xi măng, bê tông", at: 7 }, { l: "Kính", at: 7 }, { l: "Dây điện", at: 7, hot: true }]} />,
  "B04-10": <NCards title="Một đơn hàng thép" join="arrow" cards={[{ icon: "house", l: "Nhà thầu", at: 10 }, { icon: "news", l: "Đơn hàng", at: 10 }, { icon: "flow", l: "Nhà máy thép", at: 11 }, { icon: "people", l: "Tăng ca, tuyển thêm", at: 12, hot: true }]} />,
  "B04-13": <NSpread title="Cách công trường hàng trăm km" at={13} hotAt={14} center={{ icon: "house", l: "Công trường" }} nodes={[{ l: "Nhà máy thép", icon: "flow" }, { l: "Xi măng", icon: "flow" }, { l: "Kính", icon: "flow" }, { l: "Dây điện", icon: "flow" }, { l: "Vận tải", icon: "globe" }, { l: "Đóng gói", icon: "news" }]} note={{ t: "Việc làm gián tiếp", hot: true, at: 14 }} />,

  "B05-2": <NCards title="Nhân lực tại từng công trường" source={SRC.vh} cards={[{ icon: "people", l: "Hùng Vương (Vinhomes Global Centre)", sub: "~20.000", hot: true, at: 2 }]} />,
  "B05-3": <NCards title="Nhân lực tại từng công trường" source={SRC.vh} cards={[{ icon: "people", l: "Hùng Vương (Vinhomes Global Centre)", sub: "~20.000" }, { icon: "people", l: "Global Gate Hạ Long", sub: "~12.000", at: 3, hot: true }, { icon: "people", l: "Green Paradise Cần Giờ", sub: ">15.000", at: 4 }]} />,
  "B05-5": <NCards title="Từng công trường, từng thời điểm" source={SRC.vh} join="plus" crossAt={6} note={{ t: "Không cộng dồn", hot: true, at: 6 }} cards={[{ icon: "people", l: "Hùng Vương", sub: "~20.000" }, { icon: "people", l: "Global Gate Hạ Long", sub: "~12.000" }, { icon: "people", l: "Green Paradise Cần Giờ", sub: ">15.000" }]} />,

  "B06-1": <NBars title="250.000 − 160.000 ≈ 90.000" max={250} source={SRC.est} bars={[{ l: "Hệ sinh thái xây dựng", v: 250, text: "~250.000", at: 1 }, { l: "VinCons", v: 160, text: "~160.000", at: 2 }, { l: "Đơn vị khác (ước tính)", v: 90, text: "≈ 90.000", at: 2, hot: true }]} />,
  "B06-3": <NGrid source={SRC.est} groups={[{ n: 100, l: "100 người VinCons", tone: "ink", at: 3 }, { n: 56, l: "56 người ở đơn vị khác", tone: "hot", at: 3 }]} note={{ t: "100 : 56", hot: true, at: 3 }} />,
  "B06-4": <NCompare left={{ icon: "chart", l: "Ước tính quy mô lực lượng", at: 4 }} right={{ icon: "people", l: "Hệ số việc làm mới", at: 4, cross: 4 }} sign="" />,
  "B06-5": <GScene rows={[[{ people: 2, h: 200, pose: "hold", hat: true, l: "Nhà thầu", at: 5 }, { people: 2, h: 200, pose: "hold", l: "Cung ứng", at: 5 }, { people: 2, h: 200, pose: "point", hat: true, l: "Thi công", at: 5 }], [{ img: "vali", h: 170, l: "Sang dự án khác", at: 6 }]]} />,
  "B06-7": <NZoomOut title="Chỉ đếm một công ty" at={7} hot="VinCons" others={["Nhà thầu", "Cung ứng", "Vận tải", "Thi công", "Vật liệu", "Cơ khí"]} note={{ t: "Bỏ sót phần lớn lực lượng", hot: true, at: 7 }} />,

  "B07-6": <GScene rows={[[{ people: 1, h: 320, pose: "walk", at: 6 }, { img: "vali", h: 180 }, { sym: "→", size: 180 }, { img: "thi-tran", h: 300, l: "Công trường khác" }]]} />,
  "B07-7": <NCards join="neq" cards={[{ icon: "people", l: "Người từng tham gia", at: 7 }, { icon: "check", l: "Việc làm được duy trì", at: 7, hot: true }]} />,
  "B07-8": <GScene caption={{ t: "Năm việc làm (job-years)", at: 8 }} rows={[[{ text: "1 vị trí", size: 80, at: 8 }, { img: "lich", h: 300, l: "2 năm", at: 8 }]]} />,
  "B07-9": <GScene caption={{ t: "1 vị trí × 2 năm = 2 năm việc làm", hot: true, at: 9 }} rows={[[{ people: 1, h: 280 }, { sym: "×", size: 160 }, { img: "lich", h: 220 }, { sym: "≠", size: 160, at: 10 }, { people: 2, h: 280, at: 10, cross: 10 }]]} />,
  "B07-11": <NCurve title="Nhân lực một công trường" series={[{ l: "Nhân lực", v: hill(24), hot: true, at: 11 }]} marks={["Khởi công", "Cao điểm", "Bàn giao"]} note={{ t: "Hàng chục nghìn người, rồi giảm", at: 12 }} />,
  "B07-13": <NCurve title="Nhân lực một công trường" series={[{ l: "Nhân lực", v: hill(24), hot: true }]} fill={0} marks={["Khởi công", "Cao điểm", "Bàn giao"]} note={{ t: "Cả vòng đời dự án", at: 13 }} />,

  "B08-4": <NNums title="VinFast" source={SRC.f25} items={[{ v: "29.878", l: "nhân viên", at: 5 }, { v: "25.389", l: "trong sản xuất", at: 5 }]} />,
  "B08-6": <NDonut title="VinFast" source={SRC.f25} v={92.8} text="92,8%" l="nhân sự làm việc tại Việt Nam" at={6} />,
  "B08-7": <NIceberg title="Chỉ nhìn số nhân viên" at={7} top="~30.000 nhân viên" below={["Nhà cung cấp cấp 1", "Cấp 2, cấp 3", "Vận tải, dịch vụ"]} />,

  "B09-1": <GScene rows={[[{ img: "nha-may", h: 340, at: 1 }], [{ text: "Ghế", at: 2 }, { text: "Kính", at: 2 }, { text: "Lốp", at: 2 }, { text: "Dây điện", at: 2 }, { text: "Điện tử", at: 2 }]]} />,
  "B09-8": <NCards title="Một đơn hàng, nhiều tầng" join="arrow" cards={[{ icon: "bank", l: "Nhà máy lắp ráp", at: 8 }, { icon: "shield", l: "Cấp 1", at: 8 }, { icon: "flow", l: "Cấp 2", at: 8 }, { icon: "people", l: "Cấp 3", at: 8, hot: true }]} />,
  "B09-9": <NCurve title="Công trường: theo địa điểm, theo giai đoạn" series={[{ l: "Công trường", v: SITE, hot: true, at: 10 }]} marks={["Năm 1", "Năm 2", "Năm 3", "Năm 4", "Năm 5"]} />,
  "B09-11": <NCurve title="Nhà máy: theo năm, theo đơn hàng" series={[{ l: "Công trường", v: SITE }, { l: "Nhà máy", v: PLANT, hot: true, at: 11 }]} marks={["Năm 1", "Năm 2", "Năm 3", "Năm 4", "Năm 5"]} />,
  "B09-14": <NCards join="arrow" cards={[{ icon: "bank", l: "Nhà máy ô tô", at: 14 }, { icon: "shield", l: "Xưởng cung cấp", at: 14, hot: true }, { icon: "globe", l: "Khách hàng khác", at: 14 }]} />,

  "B10-1": <NCompare left={{ people: 30, l: "Việc làm ở Việt Nam", at: 1 }} right={{ icon: "globe", l: "Giá trị ở nước ngoài?", at: 1, hot: true }} sign="hay" note={{ t: "Nội địa hóa", hot: true, at: 2, size: 64 }} />,
  "B10-3": <NBars title="Nội địa hóa" max={100} source={SRC.f24} bars={[{ l: "Linh kiện xe điện (trừ pin) sản xuất hoặc đóng gói tại Việt Nam", v: 75, text: "75%", hot: true, at: 3 }]} note={{ t: "Nghe qua, đây là tỷ lệ rất cao", at: 4 }} />,
  "B10-5": <NCards title="Cần hiểu đúng cách tính" cards={[{ icon: "check", l: "Sản xuất tại Việt Nam", at: 5, hot: true }, { icon: "bank", l: "Ai sở hữu?", at: 6 }, { icon: "shield", l: "Ai làm chủ công nghệ?", at: 6 }]} />,
  "B10-7": <GScene caption={{ t: "Việc làm vẫn ở trong nước", at: 7 }} rows={[[{ img: "nha-may", h: 320, l: "Công ty nước ngoài · Hải Phòng", at: 7 }, { people: 4, h: 220, pose: "walk", at: 7 }]]} />,
  "B10-10": <NCards join="arrow" cards={[{ icon: "globe", l: "Nguyên liệu, công nghệ từ nước ngoài", at: 10 }, { icon: "bank", l: "Làm tại Việt Nam", at: 10 }, { icon: "dollar", l: "Phần lớn giá trị ra nước ngoài", at: 10, hot: true }]} />,
  "B10-11": <NCards join="neq" cards={[{ icon: "house", l: "Sản xuất tại VN", at: 11 }, { icon: "bank", l: "Doanh nghiệp VN", at: 11 }, { icon: "dollar", l: "Giá trị giữ lại", at: 11, hot: true }]} note={{ t: "Không phải ba khái niệm giống nhau", at: 12 }} />,
  "B10-13": <NCompare left={{ people: 50, l: "Nhiều việc làm trong nước", at: 13 }} right={{ icon: "bank", icons: 2, l: "Ít doanh nghiệp nội địa đủ mạnh", at: 13, hot: true }} sign="nhưng" />,
  "B10-14": <GScene caption={{ t: "Một mặt", at: 14 }} rows={[[{ people: 4, h: 200, at: 15 }, { text: "Hàng trăm nghìn lao động", size: 48, at: 15 }, { text: "Nhiều đơn hàng", size: 48, at: 15, tilt: 2 }]]} />,
  "B10-16": <GScene caption={{ t: "Mặt khác: lan tỏa có sâu không?", hot: true, at: 16 }} rows={[[{ people: 5, h: 220, faded: true }, { text: "Chỉ công đoạn đơn giản", at: 16 }]]} />,

  "B11-2": <NDonut source={SRC.ilo} v={90} text=">90%" l="việc làm ở nhà cung cấp cấp 2–3" at={2} />,
  "B11-4": <NGrid title="Phía sau thương hiệu trên chiếc xe" cols={15} groups={[{ n: 75, l: "Rất nhiều công ty khác", tone: "ink", at: 4 }]} />,
  "B11-5": <NVenn at={5} big="Công nghiệp hỗ trợ (cả ngành)" small="Chuỗi VinFast" note={{ t: "Số liệu cả ngành, trong phạm vi nghiên cứu", at: 6 }} source={SRC.ilo} />,
  "B11-7": <NCards join="arrow" cards={[{ icon: "bank", l: "Nhà máy lớn", at: 7 }, { icon: "people", l: "Năng lực nhà cung cấp nội địa", at: 7, hot: true }, { icon: "chart", l: "Việc làm lan tỏa", at: 7 }]} />,
  "B11-10": <GScene caption={{ t: "Từ đơn giản tới phức tạp", at: 10 }} rows={[[{ text: "Linh kiện đơn giản", size: 44, at: 10 }, { sym: "→", size: 100 }, { text: "Chi tiết cơ khí", size: 44, bg: collage.blue, at: 10 }, { sym: "→", size: 100 }, { text: "Công đoạn phức tạp", size: 44, bg: collage.red, at: 10 }]]} />,
  "B11-11": <NBars title="Ngành xe máy" max={100} source={SRC.ilo} bars={[{ l: "Linh kiện xe máy do doanh nghiệp nội địa cung ứng", v: 87.5, text: "85–90%", hot: true, at: 11 }]} />,
  "B11-12": <NCards join="neq" cards={[{ icon: "check", l: "Xe máy", sub: "85–90% nội địa", at: 12 }, { icon: "alert", l: "Ô tô: kỹ thuật, vốn, tiêu chuẩn cao hơn", at: 13, hot: true }]} />,
  "B11-15": <NCards title="Muốn lan tỏa, nhà cung cấp cần" cards={[{ icon: "people", l: "Năng lực", at: 15 }, { icon: "shield", l: "Công nghệ", at: 15 }, { icon: "dollar", l: "Vốn", at: 15 }, { icon: "chart", l: "Đơn hàng ổn định", at: 15, hot: true }]} />,

  "B12-1": <NCards title="Ba giới hạn" cards={[{ icon: "flow", l: "1 · Tự động hóa", at: 2, hot: true }, { icon: "globe", l: "2", ghost: true }, { icon: "chart", l: "3", ghost: true }]} />,
  "B12-4": <NBars title="Tự động hóa, VinFast Hải Phòng" max={100} source="Nguồn: VinFast công bố" bars={[{ l: "Xưởng dập", v: 90, text: "~90%", at: 4 }, { l: "Xưởng sơn", v: 95, text: "~95%", at: 4, hot: true }]} />,
  "B12-6": <NCompare title="Tự động hóa vẫn cần người" source={SRC.f25} left={{ icon: "flow", l: "Robot: dập ~90%, sơn ~95%", at: 6 }} right={{ people: 40, v: ">25.000", l: "nhân viên sản xuất", at: 7, hot: true }} sign="vẫn cần" />,
  "B12-10": <GScene caption={{ t: "Loại việc, không chỉ số lượng", hot: true, at: 10 }} rows={[[{ people: 1, h: 300, hat: true, pose: "hold", l: "Thao tác thủ công" }, { sym: "→", size: 160 }, { people: 1, h: 300, pose: "point", l: "Kỹ sư, kỹ thuật viên" }]]} />,
  "B12-13": <NCards title="Mua trong nước" join="arrow" cards={[{ icon: "bank", l: "Nhà máy", at: 13 }, { icon: "news", l: "Đơn hàng trong nước", at: 13 }, { icon: "people", l: "Nhiều xưởng có việc", at: 13, hot: true }]} />,
  "B12-14": <NBars title="3 · Nhu cầu thị trường" max={100} source={SRC.demo} bars={[{ l: "Công suất thiết kế", v: 100, text: "cao", at: 15 }, { l: "Sản lượng thực tế", v: 35, text: "thấp", at: 15, hot: true }]} />,
  "B12-18": <GScene caption={{ t: "Xây theo nhu cầu", at: 18 }} rows={[[{ people: 3, h: 220, hat: true, pose: "hold" }, { img: "bua", h: 180 }, { img: "nha-bac", h: 280 }]]} />,
  "B12-19": <GScene caption={{ t: "“Bán đến đâu xây đến đó”", hot: true, at: 19 }} rows={[[{ img: "bang-gia", h: 280, l: "Vinhomes, 12/2026" }, { img: "nha-bac", h: 320 }]]} />,
  "B12-20": <NBars title="Nhu cầu lao động xây dựng phụ thuộc" max={100} source={SRC.demo} bars={[{ l: "Quy mô dự án được công bố", v: 100, text: "", at: 20 }, { l: "Tốc độ triển khai thực tế", v: 60, text: "", at: 20, hot: true }]} />,

  "B13-1": <NCards title="Vậy là bao nhiêu?" cards={[{ icon: "people", l: "Cách 1", at: 2 }, { icon: "chart", l: "Cách 2", at: 2 }]} />,
  "B13-3": <NCards title="Vậy là bao nhiêu?" cards={[{ icon: "people", l: "Cách 1: đếm người đang làm", hot: true, at: 3 }, { icon: "chart", l: "Cách 2", ghost: true }]} />,
  "B13-4": <NTable upto={2} />,
  "B13-6": <NTable upto={3} />,
  "B13-7": <NTable upto={4} />,
  "B13-8": <NTable upto={5} />,
  "B13-9": <NTable upto={6} />,
  "B13-10": <NGap title="VinCons: cơ hữu → mục tiêu" source={SRC.est} have={141} target={200} at={10} haveL="~141.000 cơ hữu (10/2026)" gapL="~59.000" targetL="200.000 (Q1/2027)" note={{ t: "Phép tính, không phải 59.000 việc làm mới", hot: true, at: 10 }} />,
  "B13-11": <NTable upto={9} />,
  "B13-13": <NTable upto={9} wide />,
  "B13-14": <NTable upto={9} wide sigmaAt={14} />,
  "B13-16": <NTable upto={9} wide tags />,

  "B14-1": <NCards cards={[{ icon: "people", l: "Cách 1", ghost: true }, { icon: "chart", l: "Cách 2: việc làm thực sự tăng thêm", hot: true, at: 1 }]} note={{ t: "Con số khó xác định", at: 2 }} />,
  "B14-3": <GScene caption={{ t: "Chuyển chỗ ≠ việc làm mới", hot: true, at: 4 }} rows={[[{ text: "Công ty A", at: 3 }, { people: 1, h: 260, pose: "walk", at: 3 }, { sym: "→", size: 160 }, { text: "VinCons", at: 3 }], [{ text: "Nền kinh tế: chưa chắc thêm người", bg: collage.ink, at: 5 }]]} />,
  "B14-6": <GScene caption={{ t: "Đơn hàng lớn: tuyển thêm 100 công nhân", at: 6 }} rows={[[{ people: 4, h: 210, faded: true, l: "80 người cũ chuyển sang", at: 7 }, { people: 1, h: 210, l: "Tăng thêm thật: thấp hơn 100", at: 7 }]]} />,
  "B14-8": <NCards title="Muốn tính chính xác, cần biết" cards={[{ icon: "dollar", l: "Mua bao nhiêu hàng hóa, dịch vụ?", at: 8 }, { icon: "flow", l: "Đơn hàng tới NCC trong nước?", at: 8 }, { icon: "people", l: "NCC tuyển thêm bao nhiêu?", at: 8 }, { icon: "alert", l: "Nếu không có đơn hàng?", at: 8, hot: true }]} />,
  "B14-9": <NCards title="Mô hình tác động việc làm" join="arrow" cards={[{ icon: "dollar", l: "Chi tiêu, đơn hàng", at: 9 }, { icon: "chart", l: "Mô hình", at: 9 }, { icon: "people", l: "Việc làm lan tỏa (hệ số)", at: 9, hot: true }]} />,
  "B14-10": <NCompare source={SRC.vh} left={{ people: 50, v: "250.000", l: "người trong hệ sinh thái", at: 10 }} right={{ q: true, v: "250.000", l: "việc làm mới?", at: 10, cross: 10 }} />,
  "B14-13": <Vong title="Chuỗi VinFast" lit={[[0], [1]]} extra="fade" />,

  "B15-1": <GScene caption={{ t: "Quay lại câu hỏi đầu", at: 1 }} rows={[[{ img: "to-danh-sach", h: 340, l: "1.000 nhân viên" }]]} />,
  "B15-4": <Vong title="Phía sau một dự án" lit={[[0], [1], [2]]} />,
  "B15-5": <NCompare left={{ people: 50, l: "Một con số lớn", at: 5 }} right={{ people: 50, tone: "ghost", l: "toàn bộ là việc làm mới?", at: 5, cross: 5 }} />,
  "B15-6": <NCards cards={[{ icon: "people", l: "Đang tham gia", at: 6 }, { icon: "check", l: "Được duy trì", at: 6 }, { icon: "chart", l: "Thực sự tăng thêm", at: 6, hot: true }]} />,
  "B15-8": <NCards title="Câu hỏi đáng quan tâm" cards={[{ icon: "bank", l: "Bao nhiêu doanh nghiệp Việt lớn lên?", at: 8 }, { icon: "check", l: "Bao nhiêu việc làm ổn định hơn?", at: 9 }, { icon: "shield", l: "Còn lại sau khi dự án xong?", at: 10, hot: true }]} />,
  "B15-12": <GScene caption={{ t: "Tự tìm được khách hàng mới", at: 12 }} rows={[[{ img: "nha-may", h: 260, l: "Xưởng Việt" }, { sym: "→", size: 160 }, { text: "Khách hàng mới", at: 12 }, { text: "Thị trường mới", at: 12, tilt: 2 }]]} />,
  "B15-13": <NCards join="arrow" cards={[{ icon: "people", l: "Huy động cho một dự án", at: 13 }, { icon: "chart", l: "Hệ sinh thái tạo việc làm lâu dài", at: 13, hot: true }]} />,
};

// Shot có sẵn (5 giây). Video.tsx kéo giãn rồi giữ khung cuối.
const shot = (C: ComponentType<{ data?: never }>, data: unknown): ComponentType => () => <C data={data as never} />;
export const SHOTS: Record<string, ComponentType> = {
  "B02-1": shot(NeonHeadlines, { title: "Vinhomes công bố, 12/2026", headlines: [{ source: "Lãnh đạo Vinhomes, 12/2026", before: "Hệ sinh thái xây dựng ", key: "~250.000 công nhân" }, { source: "Lãnh đạo Vinhomes, 12/2026", before: "VinCons ", key: "~160.000 nhân công" }, { source: "Mục tiêu VinCons", key: "200.000 cơ hữu", after: " vào Q1/2027" }], points: [{ icon: "people", label: "Hệ sinh thái" }, { icon: "house", label: "VinCons" }, { icon: "chart", label: "Mục tiêu" }] }),
  "B04-1": CityPopUp,
  "B04-4": shot(NeonCamTrack, { title: "Một dự án đô thị", steps: [{ icon: "dollar", label: "Chủ đầu tư" }, { icon: "house", label: "Nhà thầu" }, { icon: "people", label: "Công nhân, kỹ sư" }, { icon: "flow", label: "Vật liệu" }] }),
  "B07-3": shot(NeonCamZoom, { title: "Nhân lực một dự án", values: hill(40), window: [14, 26], note: "Cao điểm", source: SRC.demo, seed: "0005" }),
  "B08-8": shot(NeonHub, { title: "~1.900 nhà cung cấp, >1.100 trực tiếp", center: { icon: "bank", label: "Nhà máy ô tô" }, nodes: Array.from({ length: 8 }, () => ({ icon: "people" })) }),
  "B09-6": shot(NeonCamTrack, { title: "Một đơn hàng đi qua nhiều tầng", steps: [{ icon: "bank", label: "Nhà máy lắp ráp" }, { icon: "shield", label: "Cấp 1: ghế" }, { icon: "flow", label: "Cấp 2: vải, thép, nhựa" }, { icon: "people", label: "Cấp 3" }] }),
  "B11-9": shot(TimelineFold, { title: "Ngành xe máy Việt Nam", events: [{ date: "Trước đây", label: "Linh kiện đơn giản", photo: IMG["bua"], cutout: true }, { date: "Qua thời gian", label: "Công đoạn phức tạp hơn", photo: IMG["nha-may"], cutout: true }, { date: "Ngày nay", label: "Chuỗi cung ứng nội địa", photo: IMG["thi-tran"], cutout: true }] }),
};

// Chip chữ trên footage, key như SCENES.
export const OVER: Record<string, { t: string; at?: number }> = {
  "B01-1": { t: "1.000 người = 1.000 việc làm?", at: 0.1 },
  "B02-11": { t: "Xây dựng  |  Sản xuất ô tô" },
  "B04-8": { t: "Vật liệu được sản xuất ở nơi khác" },
  "B04-15": { t: "Việc làm phát sinh từ tiêu dùng" },
  "B04-17": { t: "Không hợp đồng nào, vẫn có thêm khách" },
  "B11-1": { t: "ILO: >2.200 DN vừa và nhỏ, >86.000 lao động" },
  "B12-3": { t: "1 · Tự động hóa" },
  "B12-11": { t: "2 · Phụ thuộc nhập khẩu" },
  "B12-16": { t: "Xây vượt nhu cầu" },
  "B14-12": { t: "~30.000 nhân viên trực tiếp" },
};
