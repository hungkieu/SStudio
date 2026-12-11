// 0007 · Tăng lương cho người lương thấp có hại chính họ? · YouTube 16:9
// Có: thumbnail 1280×720 luong-toi-thieu-mat-viec-thumb (phương án A, người dùng chốt 10/12; B, C đã bỏ): câu hỏi bên trái, bên phải đám đông giấy có vài người xám (mất việc?).
// Có: luong-toi-thieu-mat-viec-youtube 1920×1080: 16 cụm F5 (nhịp 1,3) nối nhau theo vo.json, mỗi nhịp trong beats.ts một Sequence; nhịp shot lấy cảnh từ scenes.tsx, nhịp còn lại là khung tạm (bước 5).
// Bố cục flex + gap, màu từ collage/mau dùng chung.
import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  Composition,
  Html5Audio,
  interpolate,
  Sequence,
  Series,
  Still,
  useCurrentFrame,
} from "remotion";
import nhac from "../../../shared/assets/audio/nhac-nen-moving-on-wayne-jones.mp3";
import whoosh from "../../../shared/assets/audio/sfx-whoosh.wav";
import { BeatCtx, Cam, OnTwos, Rip } from "../../../shared/collageKit";
import { ease } from "../../../shared/motion";
import { mau } from "../../../shared/shots/chung";
import { collage, paperSurface } from "../../../shared/shots/intro/collage";
import { PaperPerson } from "../../../shared/shots/intro/paperPerson";
import vo from "./assets/vo.json";
import { BEATS, type Beat } from "./beats";
import { bgEdges, SCENES } from "./scenes";

const GREEN = mau.series[2];
const GREY = "#9a948a";
const COLORS = [collage.blue, collage.red, mau.series[0], GREEN, mau.series[3]];

// Chữ một dòng, lineHeight 1.15 chừa chỗ dấu tiếng Việt.
const word = (size: number, color: string = collage.ink): CSSProperties => ({
  fontFamily: collage.serif,
  fontWeight: 700,
  fontSize: size,
  lineHeight: 1.15,
  letterSpacing: -size * 0.03,
  color,
  whiteSpace: "nowrap",
});

// Nhãn giấy màu, chữ ngà.
const Tag = ({
  text,
  size,
  bg = collage.red,
  tilt = -2,
}: {
  readonly text: string;
  readonly size: number;
  readonly bg?: string;
  readonly tilt?: number;
}) => (
  <div
    style={{
      ...paperSurface(bg),
      padding: `${size * 0.12}px ${size * 0.35}px`,
      rotate: `${tilt}deg`,
      filter: collage.shadow,
      alignSelf: "flex-start",
    }}
  >
    <div style={word(size, collage.ivory)}>{text}</div>
  </div>
);

// Đám đông giấy: hàng sau nhỏ và chồng lên hàng trước. lost(r, i) = true thì người đó xám mờ (mất việc).
const Crowd = ({
  rows,
  per,
  h,
  lost = () => false,
}: {
  readonly rows: number;
  readonly per: number;
  readonly h: number;
  readonly lost?: (r: number, i: number) => boolean;
}) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 0,
    }}
  >
    {Array.from({ length: rows }, (_, r) => {
      const scale = 0.7 + (0.3 * r) / Math.max(1, rows - 1);
      return (
        <div
          key={r}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 6,
            marginTop: r ? -h * scale * 0.45 : 0,
          }}
        >
          {Array.from({ length: per - (r % 2) }, (_, i) => {
            const off = lost(r, i);
            return (
              <div key={i} style={{ opacity: off ? 0.35 : 1 }}>
                <PaperPerson
                  height={h * scale}
                  color={off ? GREY : COLORS[(i * 3 + r) % COLORS.length]}
                  hat={(i + r) % 4 === 1}
                  seed={i + r * 7}
                />
              </div>
            );
          })}
        </div>
      );
    })}
  </div>
);

const Frame = ({
  bg = collage.paleBlue,
  gap = 48,
  children,
}: {
  readonly bg?: string;
  readonly gap?: number;
  readonly children: React.ReactNode;
}) => (
  <AbsoluteFill style={{ ...paperSurface(bg), overflow: "hidden" }}>
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap,
        padding: "56px 64px",
        height: "100%",
        boxSizing: "border-box",
      }}
    >
      {children}
    </div>
  </AbsoluteFill>
);

// Người mất việc rải đều, không thành khối.
const scattered = (r: number, i: number) => (i * 5 + r * 3) % 7 === 2;

// A · Câu hỏi trái, đám đông có người xám phải.
const ThumbA = () => (
  <Frame gap={40}>
    <div
      style={{
        flex: "none",
        width: 720,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <Tag text="LƯƠNG TỐI THIỂU" size={74} bg={collage.ink} />
      <div style={word(112)}>tăng thì</div>
      <Tag text="MẤT VIỆC?" size={118} tilt={-3} />
    </div>
    <div
      style={{
        flex: 1,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Crowd rows={4} per={5} h={150} lost={scattered} />
    </div>
  </Frame>
);

// ── Bản nghe audio 1920×1080 ──────────────────────────────
// Mỗi cụm một Series.Sequence: file assets/vo/Bxx.m4a + GAP giây lặng cuối cụm. Thời điểm từ vo.json, không ghi cứng giây.
const FPS = 30;
const GAP = 1;
type Ctx = { (k: string): string | { default: string }; keys: () => string[] };
const voFiles = (
  require as unknown as {
    context: (d: string, sub: boolean, re: RegExp) => Ctx;
  }
).context("./assets/vo", false, /\.m4a$/);
const AUDIO = Object.fromEntries(
  voFiles.keys().map((k) => {
    const m = voFiles(k);
    return [
      k.replace(/^.*\/|\.m4a$/g, ""),
      typeof m === "string" ? m : m.default,
    ];
  }),
);
type VLine = {
  readonly block: string;
  readonly i: number;
  readonly text: string;
  readonly start: number;
  readonly dur: number;
};
const blocks = [...new Set((vo as VLine[]).map((v) => v.block))].map((id) => {
  const lines = (vo as VLine[]).filter((v) => v.block === id);
  const last = lines[lines.length - 1];
  return { id, lines, frames: Math.ceil((last.start + last.dur + GAP) * FPS) };
});
const total = blocks.reduce((s, b) => s + b.frames, 0);

// Khung tạm cho nhịp chưa có cảnh: cụm, nhịp, loại, mô tả hình (beats.ts), câu đang đọc ở dưới. Bước 6 thay bằng cảnh thật.
const Placeholder = ({
  beat,
  n,
  from,
  lines,
}: {
  readonly beat: Beat;
  readonly n: number;
  readonly from: number;
  readonly lines: readonly VLine[];
}) => {
  const t = (useCurrentFrame() + from) / FPS;
  const now = [...lines].reverse().find((l) => l.start <= t) ?? lines[0];
  return (
    <AbsoluteFill
      style={{
        ...paperSurface(collage.blue),
        padding: "90px 140px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 40,
      }}
    >
      <div style={word(34, collage.paleBlue)}>
        {beat[0]} · nhịp {n} · {beat[2]}
      </div>
      <div
        style={{
          ...word(58, collage.ivory),
          whiteSpace: "normal",
          lineHeight: 1.25,
        }}
      >
        {beat[3]}
      </div>
      <div
        style={{
          ...word(34, collage.paleBlue),
          whiteSpace: "normal",
          lineHeight: 1.3,
          minHeight: 90,
        }}
      >
        {now.i}. {now.text}
      </div>
    </AbsoluteFill>
  );
};

// Chuyển cảnh giữa các cụm: cụm mới rõ dần, cụm cũ mờ trong giây lặng cuối (ngắn hơn lúc vào). Cụm đầu hiện ngay.
const BlockShell = ({
  first,
  frames,
  children,
}: {
  readonly first: boolean;
  readonly frames: number;
  readonly children: ReactNode;
}) => {
  const f = useCurrentFrame();
  const vin = first
    ? 1
    : interpolate(f, [0, 0.6 * FPS], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: ease.out,
      });
  const vout = interpolate(f, [frames - 0.45 * FPS, frames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.in,
  });
  return (
    <AbsoluteFill style={{ opacity: Math.min(vin, vout) }}>
      {children}
    </AbsoluteFill>
  );
};

// Nhịp trong cụm: từ câu bắt đầu tới câu bắt đầu của nhịp sau (nhịp cuối kéo hết cụm, gồm giây lặng).
const beatsOf = (id: string, lines: readonly VLine[], frames: number) => {
  const own = BEATS.filter((b) => b[0] === id);
  const at = (i: number) =>
    i === 1 ? 0 : Math.round(lines.find((l) => l.i === i)!.start * FPS);
  return own.map((beat, k) => {
    const from = at(beat[1]);
    return {
      beat,
      n: k + 1,
      from,
      len: (k + 1 < own.length ? at(own[k + 1][1]) : frames) - from,
    };
  });
};

// Nhạc nền như 0001: lặp đoạn 12–137 s của "Moving On", mỗi lần chồng 2 s có mờ vào/ra, âm lượng 0,11 dưới giọng.
const MUSIC = {
  from: 12 * FPS,
  len: 125 * FPS,
  step: 123 * FPS,
  fade: 2 * FPS,
  volume: 0.11,
};
const Music = () => (
  <>
    {Array.from({ length: Math.ceil(total / MUSIC.step) }, (_, k) => (
      <Sequence
        key={k}
        from={k * MUSIC.step}
        durationInFrames={MUSIC.len}
        name={`Nhạc ${k + 1}`}
      >
        <Html5Audio
          src={nhac}
          trimBefore={MUSIC.from}
          volume={(f) =>
            MUSIC.volume *
            Math.min(
              1,
              f / MUSIC.fade,
              (MUSIC.len - f) / MUSIC.fade,
              (total - k * MUSIC.step - f) / MUSIC.fade,
            )
          }
        />
      </Sequence>
    ))}
  </>
);

// Xé giấy đầu nhịp chỉ khi nền đổi so với cuối nhịp trước trong cùng cụm (đầu cụm đã có BlockShell mờ chuyển).
const ripHere = (block: string, n: number) => {
  const list = BEATS.filter((x) => x[0] === block);
  if (n < 2) return false;
  const [prev, cur] = [list[n - 2], list[n - 1]];
  return (
    bgEdges(`${prev[0]}-${prev[1]}`, prev[2])[1] !==
    bgEdges(`${cur[0]}-${cur[1]}`, cur[2])[0]
  );
};
// 5 phút đầu (B01–B10, hết ở 5:04) có motion riêng: máy quay trôi, nội dung nhảy kiểu stop-motion 15 hình/giây.
const EARLY = new Set(
  blocks
    .filter(
      (_, i) =>
        blocks.slice(0, i).reduce((a, x) => a + x.frames, 0) < 300 * FPS,
    )
    .map((x) => x.id),
);

const Youtube = () => (
  <AbsoluteFill style={paperSurface(collage.blue)}>
    <Music />
    <Series>
      {blocks.map((b, k) => (
        <Series.Sequence key={b.id} durationInFrames={b.frames} name={b.id}>
          <Html5Audio src={AUDIO[b.id]} />
          {k > 0 && <Html5Audio src={whoosh} volume={0.25} />}
          <BlockShell first={k === 0} frames={b.frames}>
            {beatsOf(b.id, b.lines, b.frames).map(({ beat, n, from, len }) => {
              const Scene = SCENES[`${b.id}-${beat[1]}`];
              return (
                <Sequence
                  key={n}
                  from={from}
                  durationInFrames={len}
                  name={`${b.id} · ${n} · ${beat[2]}`}
                >
                  {Scene ? (
                    <BeatCtx.Provider value={{ lines: b.lines, offset: from }}>
                      <Rip kind={n + k} at={ripHere(b.id, n) ? 0 : -1}>
                        {EARLY.has(b.id) ? (
                          <Cam len={len} seed={n + k}>
                            <OnTwos>
                              <Scene />
                            </OnTwos>
                          </Cam>
                        ) : (
                          <Scene />
                        )}
                      </Rip>
                    </BeatCtx.Provider>
                  ) : (
                    <Placeholder
                      beat={beat}
                      n={n}
                      from={from}
                      lines={b.lines}
                    />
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

export const VideoLuongToiThieu = () => (
  <>
    <Still
      id="luong-toi-thieu-mat-viec-thumb"
      component={ThumbA}
      width={1280}
      height={720}
    />
    <Composition
      id="luong-toi-thieu-mat-viec-youtube"
      component={Youtube}
      durationInFrames={total}
      fps={FPS}
      width={1920}
      height={1080}
    />
  </>
);
