// 0001 · Một cuốn sổ đỏ tạo ra giá trị như thế nào? · YouTube 16:9
// Video gia-tri-so-do-youtube 1920×1080: khung theo nhịp trong beats.ts, audio assets/vo. Thumbnail 1280×720 (gia-tri-so-do-thumb): cuốn sổ bên trái; bên phải hai thửa giấy sọc, mỗi thửa một ngôi nhà: có sổ (✓) và chưa có sổ (✗).
// Bố cục: dựng khung div bằng flex + gap trước, rồi mới đặt nội dung; không định vị tuyệt đối.
// Phong cách Collage 2D giấy, màu lấy từ shared/shots (collage, mau). Hình tự vẽ, không dùng quốc huy hay mẫu giấy chứng nhận thật.
import type { ComponentType, CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Composition, Freeze, Html5Audio, interpolate, Sequence, Series, Still, useCurrentFrame, useVideoConfig } from "remotion";
import { ease } from "../../../shared/motion";
import { CabinetReveal, FinePrint, PaperScale, TimelineFold } from "../../../shared/shots";
import { mau } from "../../../shared/shots/chung";
import { collage, paperSurface } from "../../../shared/shots/intro/collage";
import vietNam from "../../../shared/shots/map/assets/viet-nam.json";
import { BEATS, type Beat } from "./beats";
import { BeatCtx, House, IMG, Lot, MiniBook, SCENES } from "./scenes";
// Audio không vào git: thiếu file thì chạy `node scripts/vo-mcp.mjs` hoặc `bash scripts/win.sh pull` trước.
import vo from "./assets/vo.json";
import b01 from "./assets/vo/B01.m4a";
import b02 from "./assets/vo/B02.m4a";
import b03 from "./assets/vo/B03.m4a";
import b04 from "./assets/vo/B04.m4a";
import b05 from "./assets/vo/B05.m4a";
import b06 from "./assets/vo/B06.m4a";
import b07 from "./assets/vo/B07.m4a";
import b08 from "./assets/vo/B08.m4a";
import nhac from "../../../shared/assets/audio/nhac-nen-moving-on-wayne-jones.mp3";

const alpha = (c: string, p: number) => `color-mix(in srgb, ${c} ${p}%, transparent)`;

// Chữ một dòng: lineHeight 1.15 chừa chỗ dấu tiếng Việt (Ổ, Ỏ), khoảng cách giữa các dòng do gap của khung cha quyết định.
const word = (size: number, color: string): CSSProperties => ({
  fontFamily: collage.serif,
  fontWeight: 700,
  fontSize: size,
  lineHeight: 1.15,
  letterSpacing: -size * 0.03,
  color,
  whiteSpace: "nowrap",
});

// Thửa trong thumbnail: dấu ✓/✗ ở trên, nhà và sổ (hoặc ô trống) ở dưới.
const ThumbLot = ({ ok }: { readonly ok: boolean }) => (
  <Lot tilt={ok ? -2 : 2}>
    <Mark ok={ok} />
    <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
      <House />
      <MiniBook empty={!ok} />
    </div>
  </Lot>
);

// Dấu ✓ (có sổ) hoặc ✗ (chưa có sổ), vẽ bằng nét SVG, không dùng emoji.
const Mark = ({ ok }: { readonly ok: boolean }) => (
  <svg width={110} height={110} viewBox="0 0 64 64">
    <path
      d={ok ? "M10 34 L26 50 L54 14" : "M14 14 L50 50 M50 14 L14 50"}
      stroke={ok ? `color-mix(in srgb, ${mau.up} 60%, ${mau.bg})` : collage.red}
      strokeWidth={10}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

const Thumb = () => (
  <AbsoluteFill style={{ ...paperSurface(collage.paleBlue), overflow: "hidden" }}>
    {/* Khung ngoài: hàng ngang, lề 56/64, hai khối cách nhau 56 */}
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 56,
        padding: "56px 64px",
        height: "100%",
        boxSizing: "border-box",
      }}
    >
      {/* Khối trái: cuốn sổ, hai chữ xếp dọc có gap */}
      <div
        style={{
          flex: "none",
          width: 380,
          height: 560,
          ...paperSurface(collage.red),
          borderRadius: 14,
          boxShadow: `inset 22px 0 0 ${alpha(mau.bg, 25)}`,
          filter: collage.shadow,
          rotate: "-4deg",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          paddingTop: 110,
          boxSizing: "border-box",
        }}
      >
        <div style={word(120, collage.ivory)}>SỔ</div>
        <div style={word(120, collage.ivory)}>ĐỎ</div>
      </div>

      {/* Khối phải: hai tờ giấy xanh sọc (hai thửa) xếp ngang, cách nhau 32 */}
      <div style={{ flex: 1, display: "flex", gap: 32 }}>
        <ThumbLot ok />
        <ThumbLot ok={false} />
      </div>
    </div>
  </AbsoluteFill>
);


// ── Video YouTube 1920×1080 ──────────────────────────────
// Mỗi cụm một Series.Sequence: audio của cụm + các nhịp trong beats.ts. Thời điểm từ vo.json, không ghi cứng giây.
// Nhịp shot dùng shot có sẵn, còn lại là cảnh collage trong scenes.tsx (vật từ ảnh shared/assets/img, nhân vật giấy idle).
const FPS = 30;
const GAP = 1; // giây lặng cuối mỗi cụm, chỗ cho chuyển cảnh
const AUDIO: Record<string, string> = { B01: b01, B02: b02, B03: b03, B04: b04, B05: b05, B06: b06, B07: b07, B08: b08 };
type Line = (typeof vo)[number];

const blocks = Object.keys(AUDIO).map((id) => {
  const lines = vo.filter((v) => v.block === id);
  const last = lines[lines.length - 1];
  const frames = Math.ceil((last.start + last.dur + GAP) * FPS);
  const own = BEATS.filter((b) => b[0] === id);
  const at = (i: number) => (i === 1 ? 0 : Math.round(lines.find((l) => l.i === i)!.start * FPS));
  const beats = own.map((beat, k) => {
    const from = at(beat[1]);
    return { beat, n: k + 1, from, len: (k + 1 < own.length ? at(own[k + 1][1]) : frames) - from };
  });
  return { id, lines, frames, beats };
});
const total = blocks.reduce((s, b) => s + b.frames, 0);

// Bản đồ minh hoạ cho thẻ 2 shot 1993: đất liền từ Natural Earth (scripts/tao-map-hatch.mjs, khung viet-nam, 30 px mỗi độ),
// hai quần đảo Hoàng Sa, Trường Sa chấm theo toạ độ các đảo chính. SVG dạng data URI vì TimelineFold nhận ảnh.
const deg = ([lon, lat]: readonly [number, number]) => [(lon - 101.5) * 30, (24 - lat) * 30];
const HOANG_SA = [[111.61, 16.53], [111.75, 16.45], [111.5, 16.2], [112.33, 16.83], [112.25, 16.97], [112.73, 16.67]] as const;
const TRUONG_SA = [[114.33, 11.43], [114.28, 11.05], [114.36, 10.38], [114.36, 10.18], [114.33, 9.88], [113.8, 8.9], [111.92, 8.65], [112.92, 7.87], [115.5, 10]] as const;
const islands = (pts: readonly (readonly [number, number])[]) => pts.map((p) => { const [x, y] = deg(p); return `<circle cx="${x}" cy="${y}" r="8"/>`; }).join("");
const label = (t: string, lonlat: readonly [number, number]) => { const [x, y] = deg(lonlat); return `<text x="${x}" y="${y}">${t}</text>`; };
const VN_MAP = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vietNam.width} ${vietNam.height}">` +
    `<path d="${vietNam.outline}" style="fill:${collage.red};stroke:${collage.ivory};stroke-width:3;stroke-linejoin:round"/>` +
    `<g style="fill:${collage.red};stroke:${collage.ivory};stroke-width:1.5">${islands(HOANG_SA)}${islands(TRUONG_SA)}</g>` +
    `<g style="fill:${collage.ink};font:700 40px Georgia,serif;text-anchor:middle">${label("Hoàng Sa", [111.9, 15.2])}${label("Trường Sa", [113.4, 12.3])}</g>` +
    `</svg>`,
)}`;

// Shot có sẵn theo nhịp, props lấy từ cột Chữ của script.md (số đối chiếu ledger.json ở bước 6).
const SHOTS: Record<string, ComponentType> = {
  "B02-4": () => (
    <TimelineFold
      data={{
        title: "Việt Nam, 1993",
        events: [
          { date: "1993", label: "Luật Đất đai", photo: IMG["so-tay-luat"], cutout: true },
          { date: "Cả nước", label: "Việt Nam", photo: VN_MAP, cutout: true },
          { date: "Hộ gia đình", label: "Thêm quyền", photo: IMG["nha-lang"], cutout: true },
        ],
      }}
    />
  ),
  "B02-15": () => (
    <FinePrint
      data={{
        title: "TP.HCM, 1998–2001",
        documentTitle: "Tin rao bán nhà (minh họa)",
        lines: ["Nhà một trệt một lầu", "Hẻm xe hơi, điện nước đủ", "Gần chợ, gần trường", "Giá thương lượng"],
        detailLabel: "Tin rao",
        detail: "Giấy tờ hợp lệ",
      }}
    />
  ),
  "B02-22": () => (
    <PaperScale
      data={{
        title: "Giá trị kỳ vọng (giả định)",
        unit: "triệu đồng",
        items: [
          { label: "Rủi ro 20%", value: 800 },
          { label: "Rủi ro 2%", value: 980 },
        ],
      }}
    />
  ),
  "B03-25": () => (
    <TimelineFold
      data={{
        title: "Đỗ và Iyer: so sánh các tỉnh",
        events: [
          { date: "1993", label: "Luật Đất đai" },
          { date: "1993–1998", label: "Mức cấp giấy khác nhau" },
          { date: "1998", label: "Đo lại cây lâu năm" },
        ],
      }}
    />
  ),
  "B04-25": () => <CabinetReveal data={["Hồ sơ đất đai tra cứu được"]} />,
};

// Shot dài 5 giây: hết 150 khung thì giữ khung cuối; Sequence của nhịp tự cắt ở cuối nhịp.
const ShotBeat = ({ Shot }: { readonly Shot: ComponentType }) => (
  <>
    <Sequence durationInFrames={150}>
      <Shot />
    </Sequence>
    <Sequence from={150}>
      <Freeze frame={149}>
        <Shot />
      </Freeze>
    </Sequence>
  </>
);

// Một nhịp: shot có sẵn (SHOTS) hoặc cảnh collage (SCENES trong scenes.tsx). BeatCtx cho cảnh biết thời điểm từng câu trong nhịp.
const BeatFrame = ({ block, beat, lines, offset }: { readonly block: string; readonly beat: Beat; readonly lines: Line[]; readonly offset: number }) => {
  const key = `${block}-${beat[1]}`;
  const Shot = SHOTS[key];
  if (Shot) return <ShotBeat Shot={Shot} />;
  const Scene = SCENES[key];
  return <BeatCtx.Provider value={{ lines, offset }}>{Scene ? <Scene /> : <AbsoluteFill style={{ background: mau.bg }} />}</BeatCtx.Provider>;
};

// Chuyển cảnh giữa các cụm: cụm mới trượt lên và rõ dần (ease.out), cụm cũ mờ đi trong giây lặng cuối (ease.in, ngắn hơn lúc vào).
const BlockShell = ({ frames, children }: { readonly frames: number; readonly children: ReactNode }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const vin = interpolate(f, [0, 0.8 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.out });
  const vout = interpolate(f, [frames - 0.45 * fps, frames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.in });
  return <AbsoluteFill style={{ opacity: Math.min(vin, vout), transform: `translateY(${(1 - vin) * 80}px)` }}>{children}</AbsoluteFill>;
};

// Nhạc nền: lặp đoạn 12–137 s của "Moving On" (bỏ 1 s lặng đầu và đoạn tự nhỏ dần cuối bài), mỗi lần lặp chồng 2 s, mờ vào/ra để không nghe chỗ nối.
// Âm lượng 0,11 ≈ thấp hơn giọng 22 dB (đo ở studio cũ, shared/assets/SOURCES.md).
const MUSIC = { from: 12 * FPS, len: 125 * FPS, step: 123 * FPS, fade: 2 * FPS, volume: 0.11 };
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

const Youtube = () => (
  <AbsoluteFill style={{ background: mau.bg }}>
    <Music />
    <Series>
      {blocks.map((b) => (
        <Series.Sequence key={b.id} durationInFrames={b.frames} name={b.id}>
          <Html5Audio src={AUDIO[b.id]} />
          <BlockShell frames={b.frames}>
            {b.beats.map(({ beat, n, from, len }) => (
              <Sequence key={n} from={from} durationInFrames={len} name={`${b.id} · ${n} · ${beat[2]}`}>
                <BeatFrame block={b.id} beat={beat} lines={b.lines} offset={from} />
              </Sequence>
            ))}
          </BlockShell>
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);

export const Video0001 = () => (
  <>
    <Still id="gia-tri-so-do-thumb" component={Thumb} width={1280} height={720} />
    <Composition id="gia-tri-so-do-youtube" component={Youtube} durationInFrames={total} fps={FPS} width={1920} height={1080} />
  </>
);
