// 0006 · Vàng tuần 30/11–4/12/2026 · YouTube 16:9, nền trắng.
// Có: video gia-vang-tuan-4-12-youtube dựng theo nhịp trong beats.ts, cảnh ở scenes.tsx (bước 6), nhạc nền + tiếng động.
// Bìa 1280×720 gia-vang-tuan-4-12-thumb (phương án A, người dùng chốt 5/12). Bản B, C đã bỏ, xem git nếu cần.
// Bố cục: khung flex + gap, không định vị tuyệt đối. Nến vẽ bằng SVG từ số xấp xỉ đọc trên ảnh OANDA (SPEC mục "Số liệu").
import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Composition, Html5Audio, interpolate, Sequence, Series, Still, useCurrentFrame, useVideoConfig } from "remotion";
import { ease } from "../../../shared/motion";
import { Music } from "../../../shared/music";
import whoosh from "../../../shared/assets/audio/sfx-whoosh.wav";
import { BeatCtx, FPS, SCENES } from "./scenes";
import { BEATS, type Beat } from "./beats";
// Audio không vào git: thiếu file thì ghép lại theo TASKS.md (bước Audio, có bước đổi tên B00 → B01).
import vo from "./assets/vo.json";
import b01 from "./assets/vo/B01.m4a";
import b02 from "./assets/vo/B02.m4a";
import b03 from "./assets/vo/B03.m4a";
import b04 from "./assets/vo/B04.m4a";
import b05 from "./assets/vo/B05.m4a";
import b06 from "./assets/vo/B06.m4a";
import b07 from "./assets/vo/B07.m4a";
import b08 from "./assets/vo/B08.m4a";
import b09 from "./assets/vo/B09.m4a";
import b10 from "./assets/vo/B10.m4a";
import b11 from "./assets/vo/B11.m4a";
import b12 from "./assets/vo/B12.m4a";
import b13 from "./assets/vo/B13.m4a";
import b14 from "./assets/vo/B14.m4a";

// ponytail: màu nền trắng riêng của video này; repo chưa có theme sáng chung, có thì chuyển sang đó.
const C = {
  bg: "#ffffff",
  ink: "#111827",
  soft: "#6b7280",
  grid: "#e5e7eb",
  up: "#16a34a",
  down: "#dc2626",
  gold: "#c99a06",
  goldBand: "rgba(201,154,6,0.38)",
};
const FONT = "'Avenir Next', Inter, system-ui, sans-serif";

const text = (size: number, color = C.ink, weight = 700): CSSProperties => ({
  fontFamily: FONT,
  fontWeight: weight,
  fontSize: size,
  lineHeight: 1.15,
  letterSpacing: -size * 0.02,
  color,
  whiteSpace: "nowrap",
});

type Bar = { o: number; h: number; l: number; c: number };

// Từ chuỗi giá đóng cửa ra nến: mở = đóng nến trước, râu mặc định 8 USD, ghi đè râu ở các mốc đã biết.
const toBars = (closes: number[], start: number, wick: Record<number, Partial<Bar>> = {}, w = 8): Bar[] =>
  closes.map((c, i) => {
    const o = i ? closes[i - 1] : start;
    return { o, c, h: Math.max(o, c) + w, l: Math.min(o, c) - w, ...wick[i] };
  });

// Nến 4 giờ 25/11–4/12 (xấp xỉ từ ảnh; đáy 3.427, đáy thứ Ba ~3.570, đáy thứ Sáu 3.630,72, đóng 3.794,59).
const H4 = toBars(
  [
    3560, 3520, 3470, 3445, 3560, 3589, 3575, 3590, 3560, 3580, 3570, 3566, 3590, 3640, 3660, 3672, 3650, 3652, 3665, 3690, 3670,
    3640, 3620, 3630, 3610, 3590, 3578, 3600, 3620, 3640, 3650, 3665, 3660, 3680, 3690, 3702, 3722, 3760, 3778, 3765, 3750, 3733,
    3700, 3650, 3700, 3740, 3763, 3794.59,
  ],
  3600,
  { 3: { l: 3427 }, 15: { h: 3689 }, 26: { l: 3570 }, 38: { h: 3782 }, 43: { l: 3630.72 }, 47: { h: 3796.83 } },
);

type Line = { y: number; color: string; dash?: boolean };
type Band = { y0: number; y1: number };
type Dot = { i: number; v: number; color: string };

// Biểu đồ nến SVG lấp đầy khung cha; pad = số ô trống bên phải (luật studio cũ: nến cuối không sát mép).
const Candles = ({
  bars, min, max, w, h, pad = 4, lines = [], bands = [], dots = [], trend,
}: {
  readonly bars: Bar[]; readonly min: number; readonly max: number; readonly w: number; readonly h: number; readonly pad?: number;
  readonly lines?: Line[]; readonly bands?: Band[]; readonly dots?: Dot[]; readonly trend?: [number, number][];
}) => {
  const step = w / (bars.length + pad);
  const x = (i: number) => step * (i + 0.5);
  const y = (v: number) => h - ((v - min) / (max - min)) * h;
  const body = Math.max(3, step * 0.62);
  return (
    <svg width={w} height={h} style={{ display: "block", overflow: "visible" }}>
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1={0} x2={w} y1={h * f} y2={h * f} stroke={C.grid} strokeWidth={2} />
      ))}
      {bands.map((b) => (
        <rect key={b.y0} x={0} width={w} y={y(b.y1)} height={y(b.y0) - y(b.y1)} fill={C.goldBand} />
      ))}
      {lines.map((l) => (
        <line key={l.y} x1={0} x2={w} y1={y(l.y)} y2={y(l.y)} stroke={l.color} strokeWidth={4} strokeDasharray={l.dash ? "14 10" : undefined} />
      ))}
      {trend ? (
        <polyline points={trend.map(([i, v]) => `${x(i)},${y(v)}`).join(" ")} fill="none" stroke={C.ink} strokeWidth={4} strokeDasharray="14 10" />
      ) : null}
      {bars.map((b, i) => {
        const col = b.c >= b.o ? C.up : C.down;
        return (
          <g key={i}>
            <line x1={x(i)} x2={x(i)} y1={y(b.h)} y2={y(b.l)} stroke={col} strokeWidth={Math.max(2, step * 0.14)} />
            <rect x={x(i) - body / 2} width={body} y={y(Math.max(b.o, b.c))} height={Math.max(2, Math.abs(y(b.o) - y(b.c)))} fill={col} />
          </g>
        );
      })}
      {dots.map((d) => (
        <circle key={d.i} cx={x(d.i)} cy={y(d.v)} r={26} fill="none" stroke={d.color} strokeWidth={6} />
      ))}
    </svg>
  );
};

const Frame = ({ children }: { readonly children: ReactNode }) => (
  <AbsoluteFill style={{ background: C.bg }}>
    <div style={{ display: "flex", alignItems: "center", gap: 48, padding: "56px 64px", height: "100%", boxSizing: "border-box" }}>
      {children}
    </div>
  </AbsoluteFill>
);

const Lines = ({ rows }: { readonly rows: [string, string?][] }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
    {rows.map(([t, color]) => (
      <div key={t} style={text(104, color)}>
        {t}
      </div>
    ))}
  </div>
);

const Tick = ({ label }: { readonly label: string }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 22px", border: `4px solid ${C.up}` }}>
    <div style={text(40, C.up, 800)}>✓</div>
    <div style={text(36)}>{label}</div>
  </div>
);

// A · Câu hỏi bên trái, nến 4 giờ bên phải: khoanh ba đáy cao dần, vạch 3.690 bị vượt, hai dấu tick dưới chart.
const ThumbA = () => (
  <Frame>
    <div style={{ flex: "none", width: 470 }}>
      <Lines rows={[["VÀNG"], ["ĐÃ QUAY", C.gold], ["ĐẦU?"]]} />
    </div>
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 28 }}>
      <Candles
        bars={H4} min={3400} max={3820} w={634} h={470}
        lines={[{ y: 3690, color: C.gold, dash: true }]}
        dots={[{ i: 3, v: 3427, color: C.up }, { i: 26, v: 3570, color: C.up }, { i: 43, v: 3630.72, color: C.up }]}
      />
      <div style={{ display: "flex", gap: 20 }}>
        <Tick label="Đáy cao hơn" />
        <Tick label="Vượt đỉnh" />
      </div>
    </div>
  </Frame>
);

// ── Video YouTube 1920×1080 ──────────────────────────────
// Mỗi cụm một Series.Sequence (audio của cụm + các nhịp trong beats.ts), mỗi nhịp một Sequence tên "Bxx · n · loại".
// Thời điểm từ vo.json, không ghi cứng giây. B00 cold open không lời, cố định COLD giây.
const COLD = 11;
const GAP = 1; // giây lặng cuối mỗi cụm, chỗ cho chuyển cảnh
const PAUSE: Record<string, number> = { B01: 3.5, B14: 4 }; // nghỉ sau câu hỏi mở đầu (luật studio cũ: 3 s có chữ chuyển động); kết: nhạc lên rồi hạ 4 s
const WHOOSH = new Set(["B02", "B07", "B11"]); // sang chương (script.md)
const AUDIO: Record<string, string> = { B01: b01, B02: b02, B03: b03, B04: b04, B05: b05, B06: b06, B07: b07, B08: b08, B09: b09, B10: b10, B11: b11, B12: b12, B13: b13, B14: b14 };
const COLD_BEAT: Beat = ["B00", 1, "A", "Nến 4 giờ mọc nhanh từ đáy 3.427, chậm lại ở vạch 3.690, camera đẩy vào lúc xuyên vạch, nhanh tới 3.795; chớp nến cuối, nhãn giá trên trục"];

type VLine = { readonly i: number; readonly start: number; readonly text: string };
const blocks = [
  { id: "B00", frames: COLD * FPS, audio: undefined as string | undefined, lines: [] as VLine[], beats: [{ beat: COLD_BEAT, n: 1, from: 0, len: COLD * FPS }] },
  ...Object.keys(AUDIO).map((id) => {
    const lines = vo.filter((v) => v.block === id);
    const last = lines[lines.length - 1];
    const frames = Math.ceil((last.start + last.dur + (PAUSE[id] ?? GAP)) * FPS);
    const own = BEATS.filter((b) => b[0] === id);
    const at = (i: number) => (i === 1 ? 0 : Math.round(lines.find((l) => l.i === i)!.start * FPS));
    const beats = own.map((beat, k) => {
      const from = at(beat[1]);
      return { beat, n: k + 1, from, len: (k + 1 < own.length ? at(own[k + 1][1]) : frames) - from };
    });
    return { id, frames, audio: AUDIO[id], lines: lines.map(({ i, start, text }) => ({ i, start, text })), beats };
  }),
];
const total = blocks.reduce((s, b) => s + b.frames, 0);
const startOf = (id: string) => blocks.slice(0, blocks.findIndex((b) => b.id === id)).reduce((s, b) => s + b.frames, 0);

// Nhạc: 0,25 lúc cold open, 0,11 dưới giọng, lên 0,22 trong 3 s nghỉ sau câu hỏi B01, lên 0,2 ở 4 s cuối rồi mờ hết.
const q = startOf("B02");
const level = (f: number) =>
  interpolate(
    f,
    [0, COLD * FPS - 15, COLD * FPS + 15, q - 3.4 * FPS, q - 2.9 * FPS, q - 0.6 * FPS, q, total - 4.2 * FPS, total - 3.6 * FPS],
    [0.25, 0.25, 0.11, 0.11, 0.22, 0.22, 0.11, 0.11, 0.2],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

const STAGE: Record<string, string> = { A: "Sân khấu A · nến 4 giờ", B: "Sân khấu B · nến ngày", C: "Sân khấu C · thẻ tin", chu: "Chữ chuyển động", ket: "Kết" };

// Khung tạm: sân khấu + mô tả hình, câu đang đọc ở dưới. Bước 6 thay bằng cảnh thật theo khóa "Bxx-câu".
const Placeholder = ({ beat, n, from, lines }: { readonly beat: Beat; readonly n: number; readonly from: number; readonly lines: readonly VLine[] }) => {
  const t = (useCurrentFrame() + from) / FPS;
  const now = [...lines].reverse().find((l) => l.start <= t) ?? lines[0];
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 40, height: "100%", padding: "80px 140px", boxSizing: "border-box" }}>
        <div style={text(34, C.soft, 600)}>
          {beat[0]} · nhịp {n} · {STAGE[beat[2]]}
        </div>
        <div style={{ ...text(64), whiteSpace: "normal", lineHeight: 1.25 }}>{beat[3]}</div>
        <div style={{ ...text(36, C.soft, 500), whiteSpace: "normal", lineHeight: 1.3, borderTop: `2px solid ${C.grid}`, paddingTop: 28, minHeight: 94 }}>
          {now ? `${now.i}. ${now.text}` : "(không lời)"}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Chuyển cảnh giữa các cụm: cụm mới rõ dần (ease.out), cụm cũ mờ đi trong giây lặng cuối (ease.in, ngắn hơn lúc vào). Cụm đầu hiện ngay khung đầu.
const BlockShell = ({ id, frames, children }: { readonly id: string; readonly frames: number; readonly children: ReactNode }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const vin = id === "B00" ? 1 : interpolate(f, [0, 0.6 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.out });
  const vout = interpolate(f, [frames - 0.45 * fps, frames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.in });
  return <AbsoluteFill style={{ opacity: Math.min(vin, vout) }}>{children}</AbsoluteFill>;
};

const Youtube = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Music total={total} level={level} />
    <Series>
      {blocks.map((b) => (
        <Series.Sequence key={b.id} durationInFrames={b.frames} name={b.id}>
          {b.audio ? <Html5Audio src={b.audio} /> : null}
          {WHOOSH.has(b.id) ? <Html5Audio src={whoosh} volume={0.35} /> : null}
          <BlockShell id={b.id} frames={b.frames}>
            {b.beats.map(({ beat, n, from, len }) => {
              const Scene = SCENES[`${b.id}-${beat[1]}`];
              return (
                <Sequence key={n} from={from} durationInFrames={len} name={`${b.id} · ${n} · ${beat[2]}`}>
                  {Scene ? (
                    <BeatCtx.Provider value={{ lines: b.lines, offset: from }}>
                      <Scene />
                    </BeatCtx.Provider>
                  ) : (
                    <Placeholder beat={beat} n={n} from={from} lines={b.lines} />
                  )}
                </Sequence>
              );
            })}
          </BlockShell>
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);

export const VideoGiaVangTuan0412 = () => (
  <>
    <Still id="gia-vang-tuan-4-12-thumb" component={ThumbA} width={1280} height={720} />
    <Composition id="gia-vang-tuan-4-12-youtube" component={Youtube} durationInFrames={total} fps={FPS} width={1920} height={1080} />
  </>
);
