// Khung video theo nhịp, dùng chung cho video giọng TTS liền một file (10-gio-di-ngu 0001, 0002).
// vo.json ghi thời điểm tuyệt đối trong file giọng; cụm bắt đầu ở câu đầu của nó, kết thúc ở câu đầu cụm sau.
// Mỗi nhịp (beats.ts) là một Sequence; hình lấy từ scenes["<cụm>-<câu bắt đầu>"], thiếu cảnh thì hiện khung tạm ghi mô tả.
// Cảnh đọc BeatCtx để biết lúc từng câu bắt đầu (lines, at = khung đầu nhịp trong cả file giọng, len = số khung của nhịp).
import { createContext, type FC } from "react";
import { AbsoluteFill, Html5Audio, interpolate, Sequence, Series, useCurrentFrame, useVideoConfig } from "remotion";
import { ease } from "./motion";
import { mau } from "./shots/chung";
import nhac from "./assets/audio/nhac-nen-moving-on-wayne-jones.mp3";
import { FONT } from "./font";

export type Line = { block: string; i: number; text: string; start: number; dur: number };
export type Beat = readonly [block: string, from: number, kind: string, desc: string];
export const BeatCtx = createContext<{ lines: Line[]; at: number; len: number }>({ lines: [], at: 0, len: 1 });

const FPS = 30;
export const size = { fps: FPS, width: 1920, height: 1080 } as const;

export const beatVideo = ({
  vo,
  beats,
  scenes,
  voice,
  tail = 5, // giây sau câu cuối (đồng hồ đếm ngược)
}: {
  vo: Line[];
  beats: readonly Beat[];
  scenes: Record<string, FC>;
  voice: string;
  tail?: number;
}) => {
  const ids = [...new Set(vo.map((v) => v.block))];
  const end = Math.max(...vo.map((v) => v.start + v.dur));
  const blocks = ids.map((id, k) => {
    const lines = vo.filter((v) => v.block === id);
    const from = k === 0 ? 0 : Math.round(lines[0].start * FPS);
    const to = k + 1 < ids.length ? Math.round(vo.find((v) => v.block === ids[k + 1])!.start * FPS) : Math.ceil((end + tail) * FPS);
    const own = beats.filter((b) => b[0] === id);
    const at = (i: number) => (i === 1 ? 0 : Math.round(lines.find((l) => l.i === i)!.start * FPS) - from);
    return {
      id,
      lines,
      from,
      frames: to - from,
      beats: own.map((beat, n) => {
        const a = at(beat[1]);
        return { beat, n: n + 1, from: a, len: (n + 1 < own.length ? at(own[n + 1][1]) : to - from) - a };
      }),
    };
  });
  const total = blocks.reduce((s, b) => s + b.frames, 0);

  // Khung tạm: loại + mô tả hình, câu đang đọc ở dưới.
  const Placeholder = ({ block, n, beat, lines, at }: { readonly block: string; readonly n: number; readonly beat: Beat; readonly lines: Line[]; readonly at: number }) => {
    const t = (useCurrentFrame() + at) / FPS;
    const now = [...lines].reverse().find((l) => l.start <= t) ?? lines[0];
    return (
      <AbsoluteFill style={{ background: mau.bg, color: mau.ink, fontFamily: FONT }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 40, height: "100%", padding: "80px 140px", boxSizing: "border-box" }}>
          <div style={{ fontSize: 34, lineHeight: 1.2, opacity: 0.6 }}>
            {block} · nhịp {n} · {beat[2]}
          </div>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.25 }}>{beat[3]}</div>
          <div style={{ fontSize: 36, lineHeight: 1.3, opacity: 0.75, borderTop: `2px solid ${mau.muted}`, paddingTop: 28 }}>
            {now.i}. {now.text}
          </div>
        </div>
      </AbsoluteFill>
    );
  };

  // Một cụm, không tiếng. Chuyển cảnh: cụm mới rõ dần và trượt lên 0,45 s (ease.out), trừ cụm đầu (hook hiện ngay khung đầu).
  const Block = ({ id }: { readonly id: string }) => {
    const b = blocks.find((x) => x.id === id)!;
    const f = useCurrentFrame();
    const { fps } = useVideoConfig();
    const vin = id === ids[0] ? 1 : interpolate(f, [0, 0.45 * fps], [0, 1], { extrapolateRight: "clamp", easing: ease.out });
    return (
      <AbsoluteFill style={{ background: mau.bg }}>
        <AbsoluteFill style={{ opacity: vin, transform: `translateY(${(1 - vin) * 40}px)` }}>
          {b.beats.map(({ beat, n, from, len }) => {
            const Scene = scenes[`${b.id}-${beat[1]}`];
            return (
              <Sequence key={n} from={from} durationInFrames={len} name={`${b.id} · ${n} · ${beat[2]}`}>
                <BeatCtx.Provider value={{ lines: b.lines, at: b.from + from, len }}>
                  {Scene ? <Scene /> : <Placeholder block={b.id} n={n} beat={beat} lines={b.lines} at={b.from + from} />}
                </BeatCtx.Provider>
              </Sequence>
            );
          })}
        </AbsoluteFill>
      </AbsoluteFill>
    );
  };

  // Nhạc nền: lặp đoạn 12–137 s của "Moving On", mỗi lần lặp chồng 2 s, mờ vào/ra; 0,055 ≈ thấp hơn giọng 28 dB (0,11 trước 12/2026) (shared/assets/README.md).
  const MUSIC = { from: 12 * FPS, len: 125 * FPS, step: 123 * FPS, fade: 2 * FPS, volume: 0.055 };
  const Music = () => (
    <>
      {Array.from({ length: Math.ceil(total / MUSIC.step) }, (_, k) => (
        <Sequence key={k} from={k * MUSIC.step} durationInFrames={MUSIC.len} name={`Nhạc ${k + 1}`}>
          <Html5Audio
            src={nhac}
            trimBefore={MUSIC.from}
            volume={(f) => MUSIC.volume * Math.min(1, f / MUSIC.fade, (MUSIC.len - f) / MUSIC.fade, (total - k * MUSIC.step - f) / MUSIC.fade)}
          />
        </Sequence>
      ))}
    </>
  );

  // Cả video: giọng + nhạc + các cụm nối liền.
  const Full = () => (
    <AbsoluteFill style={{ background: mau.bg }}>
      <Html5Audio src={voice} />
      <Music />
      <Series>
        {blocks.map((b) => (
          <Series.Sequence key={b.id} durationInFrames={b.frames} name={b.id}>
            <Block id={b.id} />
          </Series.Sequence>
        ))}
      </Series>
    </AbsoluteFill>
  );

  return { blocks, total, Block, Full };
};
