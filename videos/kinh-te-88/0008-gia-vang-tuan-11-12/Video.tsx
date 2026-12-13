// Video 0008 · Vàng tuần 7–11/12/2026, Fed tăng lãi suất và RMP (kinh-te-88). Kịch bản: script.md.
// Bìa 1280×720 gia-vang-tuan-11-12-thumb (phương án C, người dùng chốt 12/12). Bản A, B đã bỏ, xem git nếu cần. Video gia-vang-tuan-11-12-youtube: cụm F5 theo vo.json, nhịp hình ở beats.ts, cảnh ở scenes.tsx (bước 5–6).
import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Composition, Html5Audio, interpolate, Sequence, Series, Still, useCurrentFrame } from "remotion";
import { ease } from "../../../shared/motion";
import { Music } from "../../../shared/music";
import whoosh from "../../../shared/assets/audio/sfx-whoosh.wav";
import { BEATS, type Beat } from "./beats";
import { BeatCtx, COLD, FPS, SCENES } from "./scenes";
import { ViewChart, type Ohlc } from "../../../shared/chart";
import { FONT } from "../../../shared/font";
import h4 from "./assets/xau-h4.json";
import vo from "./assets/vo.json";

// ponytail: bảng màu nền trắng như 0006 (repo chưa có theme sáng chung), có thì chuyển sang đó.
const C = { bg: "#ffffff", ink: "#111827", soft: "#6b7280", up: "#16a34a", down: "#dc2626", gold: "#c99a06" };
const text = (size: number, color = C.ink, weight = 800): CSSProperties => ({
  fontFamily: FONT, fontWeight: weight, fontSize: size, lineHeight: 1.15, letterSpacing: -size * 0.02, color, whiteSpace: "nowrap",
});

const BARS = h4.map((x) => x.b as unknown as Ohlc); // nến 4 giờ 1/12–11/12 (nen.py), chỉ số 41 = đỉnh sau Fed 3.856
const PEAK = { i: 41, v: 3856 };

const Lines = ({ rows, size = 96 }: { readonly rows: [string, string?][]; readonly size?: number }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
    {rows.map(([t, color]) => (
      <div key={t} style={text(size, color)}>{t}</div>
    ))}
  </div>
);

const Frame = ({ left, right, leftW }: { readonly left: React.ReactNode; readonly right: React.ReactNode; readonly leftW: number }) => (
  <AbsoluteFill style={{ background: C.bg }}>
    <div style={{ display: "flex", alignItems: "center", gap: 48, padding: "56px 64px", height: "100%", boxSizing: "border-box" }}>
      <div style={{ flex: "none", width: leftW, display: "flex", flexDirection: "column", gap: 28 }}>{left}</div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24 }}>{right}</div>
    </div>
  </AbsoluteFill>
);

// Nến 4 giờ 7–11/12: vạch 3.880 (điều kiện của tập trước) nét đứt đỏ, khoanh đỉnh bị đánh bật.
const Chart = ({ w, h }: { readonly w: number; readonly h: number }) => (
  <ViewChart
    data={BARS} width={w} height={h} view={{ i0: 22, i1: BARS.length + 3, lo: 3600, hi: 3920 }}
    draw={(g) => (
      <g>
        <line x1={0} x2={g.pw} y1={g.y(3880)} y2={g.y(3880)} stroke={C.down} strokeWidth={5} strokeDasharray="16 10" />
        <text x={12} y={g.y(3880) - 14} fill={C.down} fontSize={30} fontWeight={800}>3.880</text>
        <circle cx={g.x(PEAK.i)} cy={g.y(PEAK.v)} r={30} fill="none" stroke={C.gold} strokeWidth={7} />
      </g>
    )}
  />
);

// C · Chữ Fed bơm tiền bên trái, biểu đồ vàng bị chặn bên phải, nhãn tuần.
const ThumbC = () => (
  <Frame
    leftW={520}
    left={
      <>
        <Lines rows={[["FED BƠM"], ["10 TỶ $", C.gold], ["VÀNG GIẢM?"]]} size={78} />
        <div style={{ display: "flex" }}>
          <div style={{ ...text(40, "#fff", 800), background: C.down, padding: "10px 22px" }}>Vàng −1,7% tuần</div>
        </div>
      </>
    }
    right={<Chart w={568} h={560} />}
  />
);

// ── Video YouTube 1920×1080 ──────────────────────────────
// Mỗi cụm một Series.Sequence (audio của cụm + các nhịp trong beats.ts), mỗi nhịp một Sequence tên "Bxx · n · loại".
// Thời điểm từ vo.json (F5 banghi7, ghép nhịp 1,3), không ghi cứng giây. B00 cold open không lời, cố định COLD giây.
const GAP = 1; // giây lặng cuối mỗi cụm, chỗ cho chuyển cảnh
const PAUSE: Record<string, number> = { B01: 3.5, B18: 4 }; // nghỉ sau câu hỏi mở đầu; kết: nhạc lên rồi hạ 4 s
const WHOOSH = new Set(["B02", "B08", "B15"]); // sang chương: tin tuần, câu hỏi tiêu đề, kỹ thuật
type VLine = { readonly block: string; readonly i: number; readonly text: string; readonly start: number; readonly dur: number };
type Ctx = { (k: string): string | { default: string }; keys: () => string[] };
const voFiles = (require as unknown as { context: (d: string, sub: boolean, re: RegExp) => Ctx }).context("./assets/vo", false, /\.m4a$/);
const AUDIO = Object.fromEntries(
  voFiles.keys().map((k) => {
    const m = voFiles(k);
    return [k.replace(/^.*\/|\.m4a$/g, ""), typeof m === "string" ? m : m.default];
  }),
);
const COLD_BEAT: Beat = ["B00", 1, "A", "Nến đi ngang ~3.800, một cây vọt sát vạch 3.880, bị đánh bật, rơi về 3.641, hồi 3.730"];
const blocks = [
  { id: "B00", frames: COLD * FPS, audio: undefined as string | undefined, lines: [] as VLine[], beats: [{ beat: COLD_BEAT, n: 1, from: 0, len: COLD * FPS }] },
  ...[...new Set((vo as VLine[]).map((v) => v.block))].map((id) => {
    const lines = (vo as VLine[]).filter((v) => v.block === id);
    const last = lines[lines.length - 1];
    const frames = Math.ceil((last.start + last.dur + (PAUSE[id] ?? GAP)) * FPS);
    const own = BEATS.filter((b) => b[0] === id);
    const at = (i: number) => (i === 1 ? 0 : Math.round(lines.find((l) => l.i === i)!.start * FPS));
    const beats = own.map((beat, k) => {
      const from = at(beat[1]);
      return { beat, n: k + 1, from, len: (k + 1 < own.length ? at(own[k + 1][1]) : frames) - from };
    });
    return { id, frames, audio: AUDIO[id], lines, beats };
  }),
];
const total = blocks.reduce((s, b) => s + b.frames, 0);
const startOf = (id: string) => blocks.slice(0, blocks.findIndex((b) => b.id === id)).reduce((s, b) => s + b.frames, 0);

// Nhạc: 0,2 lúc cold open, mức mặc định dưới giọng, lên 0,16 trong 3 s nghỉ sau câu hỏi B01, lên 0,16 ở 4 s cuối.
const q = startOf("B02");
const level = (f: number) =>
  interpolate(
    f,
    [0, COLD * FPS - 15, COLD * FPS + 15, q - 3.4 * FPS, q - 2.9 * FPS, q - 0.6 * FPS, q, total - 4.2 * FPS, total - 3.6 * FPS],
    [0.2, 0.2, 0.055, 0.055, 0.16, 0.16, 0.055, 0.055, 0.16],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

// Khung tạm cho nhịp chưa có cảnh: mô tả hình, câu đang đọc ở dưới.
const Placeholder = ({ beat, n, from, lines }: { readonly beat: Beat; readonly n: number; readonly from: number; readonly lines: readonly VLine[] }) => {
  const t = (useCurrentFrame() + from) / FPS;
  const now = [...lines].reverse().find((l) => l.start <= t) ?? lines[0];
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 40, height: "100%", padding: "80px 140px", boxSizing: "border-box" }}>
        <div style={text(34, C.soft, 600)}>{beat[0]} · nhịp {n} · {beat[2]}</div>
        <div style={{ ...text(64), whiteSpace: "normal", lineHeight: 1.25 }}>{beat[3]}</div>
        <div style={{ ...text(36, C.soft, 500), whiteSpace: "normal", lineHeight: 1.3 }}>{now ? `${now.i}. ${now.text}` : "(không lời)"}</div>
      </div>
    </AbsoluteFill>
  );
};

// Chuyển cảnh giữa các cụm: cụm mới rõ dần (ease.out), cụm cũ mờ đi trong giây lặng cuối (ease.in).
const BlockShell = ({ id, frames, children }: { readonly id: string; readonly frames: number; readonly children: ReactNode }) => {
  const f = useCurrentFrame();
  const vin = id === "B00" ? 1 : interpolate(f, [0, 0.6 * FPS], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.out });
  const vout = interpolate(f, [frames - 0.45 * FPS, frames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.in });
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

export const VideoGiaVangTuan1112 = () => (
  <>
    <Still id="gia-vang-tuan-11-12-thumb" component={ThumbC} width={1280} height={720} />
    <Composition id="gia-vang-tuan-11-12-youtube" component={Youtube} durationInFrames={total} fps={FPS} width={1920} height={1080} />
  </>
);
