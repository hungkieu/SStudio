// 0005 · Vingroup tạo ra bao nhiêu việc làm cho người Việt? · YouTube 16:9
// Có: video vingroup-tao-viec-lam-youtube dựng theo nhịp trong beats.ts (bước 5: footage thật, neon/giấy còn khung tạm). Thumbnail 1280×720 (vingroup-tao-viec-lam-thumb, chủ kênh chọn 4/12): title bên trái, chữ VIỆC LÀM trên nhãn đỏ; bên phải nhà máy giấy và kính lúp soi thấy đám đông.
// Bố cục flex + gap, không định vị tuyệt đối từng phần tử. Màu từ shared/shots. Không dùng logo công ty, chỉ chữ.
import type { ComponentType, CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Composition, Freeze, Html5Audio, Img, interpolate, Loop, OffthreadVideo, Sequence, Series, Still, useCurrentFrame, useVideoConfig } from "remotion";
import { ease } from "../../../shared/motion";
import { neon } from "../../../shared/shots/neon/neon";
import { BEATS, type Beat } from "./beats";
import { LogoKinhTe88 } from "../../../shared/brand/LogoKinhTe88";
import { BeatCtx, OVER, OverChip, SCENES, SHOTS } from "./scenes";
import nhac from "../../../shared/assets/audio/nhac-nen-moving-on-wayne-jones.mp3";
import { mau } from "../../../shared/shots/chung";
import { collage, paperSurface } from "../../../shared/shots/intro/collage";
import { PaperPerson } from "../../../shared/shots/intro/paperPerson";
import nhaMay from "../../../shared/assets/img/nha-may.png";
// Audio không vào git: thiếu file thì chạy `node scripts/vo-mcp.mjs videos/kinh-te-88/0005-vingroup-tao-viec-lam fe9b9e175f064fe3bc2a5eb0ab51dbac`.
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
import b15 from "./assets/vo/B15.m4a";

// Chữ một dòng, lineHeight 1.15 chừa chỗ dấu tiếng Việt.
const word = (size: number, color: string): CSSProperties => ({
  fontFamily: collage.serif,
  fontWeight: 700,
  fontSize: size,
  lineHeight: 1.15,
  letterSpacing: -size * 0.03,
  color,
  whiteSpace: "nowrap",
});

// Nhãn giấy màu, chữ ngà.
const Tag = ({ text, size, bg = collage.red, tilt = -2 }: { readonly text: string; readonly size: number; readonly bg?: string; readonly tilt?: number }) => (
  <div style={{ ...paperSurface(bg), padding: `${size * 0.12}px ${size * 0.35}px`, rotate: `${tilt}deg`, filter: collage.shadow, alignSelf: "flex-start" }}>
    <div style={word(size, collage.ivory)}>{text}</div>
  </div>
);

const COLORS = [collage.blue, collage.red, mau.series[0], mau.series[2], mau.series[3]];

// Đám đông: các hàng người giấy, hàng sau nhỏ hơn và chồng lên nhau một phần (margin âm), hàng trước lớn.
const Crowd = ({ rows, per, h, faded = false }: { readonly rows: number; readonly per: number; readonly h: number; readonly faded?: boolean }) => (
  // faded: làm mờ cả nhóm một lần để chỗ chồng nhau không thấy xuyên.
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0, opacity: faded ? 0.45 : 1, filter: faded ? "grayscale(1)" : undefined }}>
    {Array.from({ length: rows }, (_, r) => {
      const scale = 0.7 + (0.3 * r) / Math.max(1, rows - 1);
      return (
        <div key={r} style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: r ? -h * scale * 0.45 : 0 }}>
          {Array.from({ length: per - (r % 2) }, (_, i) => (
            <PaperPerson key={i} height={h * scale} color={COLORS[(i * 3 + r) % COLORS.length]} hat={(i + r) % 4 === 1} seed={i + r * 7} />
          ))}
        </div>
      );
    })}
  </div>
);

// Khung ngoài chung: hàng ngang, lề 56/64.
const Frame = ({ bg, gap = 48, children }: { readonly bg: string; readonly gap?: number; readonly children: React.ReactNode }) => (
  <AbsoluteFill style={{ ...paperSurface(bg), overflow: "hidden" }}>
    <div style={{ display: "flex", alignItems: "center", gap, padding: "56px 64px", height: "100%", boxSizing: "border-box" }}>{children}</div>
  </AbsoluteFill>
);

// Thumbnail · Title bên trái, nhà máy và kính lúp soi thấy đám đông.
const Thumb = () => (
  <Frame bg={collage.paleBlue} gap={36}>
    <div style={{ flex: "none", width: 560, display: "flex", flexDirection: "column", gap: 8 }}>
      <Tag text="VINGROUP" size={62} bg={collage.ink} />
      <div style={word(104, collage.ink)}>tạo ra</div>
      <div style={word(132, collage.ink)}>bao nhiêu</div>
      <Tag text="VIỆC LÀM" size={104} tilt={-2} />
    </div>
    <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 0 }}>
      <Img src={nhaMay} style={{ width: 280, filter: collage.shadow, marginRight: -50 }} />
      {/* Kính lúp: vòng tròn có viền dày chứa đám đông, cán là dải giấy xoay 40°. */}
      <div style={{ display: "flex", alignItems: "flex-end", gap: 0 }}>
        <div
          style={{
            width: 320,
            height: 320,
            borderRadius: "50%",
            border: `18px solid ${collage.ink}`,
            ...paperSurface(collage.ivory),
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            filter: collage.shadow,
          }}
        >
          <Crowd rows={4} per={6} h={110} />
        </div>
        <div style={{ width: 40, height: 150, background: collage.ink, borderRadius: 12, transform: "translate(-56px, 30px) rotate(-40deg)" }} />
      </div>
    </div>
  </Frame>
);

// ── Video YouTube 1920×1080 ──────────────────────────────
// Bước 5: mỗi cụm một Series.Sequence (audio của cụm + các nhịp trong beats.ts), mỗi nhịp một Sequence tên "Bxx · n · loại".
// Thời điểm từ vo.json, không ghi cứng giây. Nhịp footage đã gắn clip/ảnh thật; nhịp neon, giấy, shot còn là khung tạm ghi mô tả (bước 6 thay).
const FPS = 30;
const GAP = 1; // giây lặng cuối mỗi cụm, chỗ cho chuyển cảnh
const AUDIO: Record<string, string> = { B01: b01, B02: b02, B03: b03, B04: b04, B05: b05, B06: b06, B07: b07, B08: b08, B09: b09, B10: b10, B11: b11, B12: b12, B13: b13, B14: b14, B15: b15 };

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
  return { id, frames, beats, lines: lines.map((l) => ({ i: l.i, start: l.start })) };
});
const total = blocks.reduce((s, b) => s + b.frames, 0);

// Footage trong shared/footage (webpack quét thư mục), tra theo id Pexels. Mã Fxx/Pxx khớp bảng footage trong TASKS.md.
type Ctx = { keys(): string[]; (k: string): string | { default: string } };
const ctx = (require as unknown as { context: (d: string, sub: boolean, re: RegExp) => Ctx }).context("../../../shared/footage", false, /\.(mp4|jpg)$/);
const FILES = ctx.keys().map((k) => { const m = ctx(k); return { k, src: typeof m === "string" ? m : m.default }; });
const file = (id: string) => FILES.find((f) => f.k.includes(`-pexels-${id}.`))!.src;
// Clip: [id Pexels, độ dài giây] để lặp khi nhịp dài hơn clip. Ảnh: id Pexels.
const CLIP: Record<string, readonly [string, number]> = { F02: ["10294764", 18.3], F03: ["35223023", 22.1], F04: ["6997690", 9.1], F05: ["11507519", 17.1], F06: ["4468754", 9], F07: ["6450803", 8.4], F08: ["40142784", 6.8], F11: ["5434223", 24] };
const PHOTO: Record<string, string> = { P01: "35094502", P02: "30726394", P03: "35886613", P04: "4858048", P05: "29278107", P06: "31090812", P07: "18882074", P08: "19895881", P09: "18703294" };

// Lớp phủ footage: tối dần ở trên và dưới (cho chip, chữ "Ảnh minh họa" dễ đọc), logo kênh góc trên phải.
const Shade = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.6) 100%)", alignItems: "flex-end", padding: "44px 56px" }}>
    <div style={{ opacity: 0.9 }}><LogoKinhTe88 h={52} /></div>
  </AbsoluteFill>
);

const Minh = () => (
  <AbsoluteFill style={{ justifyContent: "flex-end", padding: 36 }}>
    <div style={{ fontFamily: neon.font, fontSize: 22, color: "white", opacity: 0.8, textShadow: "0 1px 4px #0008" }}>Ảnh minh họa</div>
  </AbsoluteFill>
);

const Clip = ({ code }: { readonly code: string }) => {
  const [id, dur] = CLIP[code];
  return (
    <AbsoluteFill style={{ background: "black" }}>
      <Loop durationInFrames={Math.floor(dur * FPS)}>
        <OffthreadVideo src={file(id)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </Loop>
    </AbsoluteFill>
  );
};

// Ảnh: camera đẩy chậm 1 → 1,08 trong cả nhịp, tâm phóng đổi theo nhịp để hai ảnh liền nhau không giống nhau.
const Photo = ({ code, len, n }: { readonly code: string; readonly len: number; readonly n: number }) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, len], [1, 1.08], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "black", overflow: "hidden" }}>
      <Img src={file(PHOTO[code])} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${z})`, transformOrigin: ["30% 40%", "70% 50%", "50% 30%"][n % 3] }} />
    </AbsoluteFill>
  );
};

// Shot có sẵn dài 5 s (150 khung): kéo chậm cho chiếm ~75% nhịp (tối đa chậm 2 lần) rồi giữ khung cuối.
const ShotBeat = ({ Shot, len }: { readonly Shot: ComponentType; readonly len: number }) => {
  const f = useCurrentFrame();
  const play = Math.min(300, Math.max(150, Math.round(len * 0.75)));
  return (
    <Freeze frame={Math.min(149, Math.floor((f * 150) / play))}>
      <Shot />
    </Freeze>
  );
};

type Line = { readonly i: number; readonly start: number };
const BeatFrame = ({ beat, n, len, from: offset, lines }: { readonly beat: Beat; readonly n: number; readonly len: number; readonly from: number; readonly lines: readonly Line[] }) => {
  const [block, from, kind] = beat;
  const key = `${block}-${from}`;
  const over = OVER[key] && <OverChip t={OVER[key].t} at={OVER[key].at} />;
  if (kind.startsWith("clip:")) {
    const codes = kind.slice(5).split("+");
    return (
      <AbsoluteFill style={{ display: "flex", flexDirection: "row", gap: 8, background: "black" }}>
        {codes.map((c) => (
          <div key={c} style={{ flex: 1, position: "relative" }}><Clip code={c} /></div>
        ))}
        <Shade />
        <Minh />
        {over}
      </AbsoluteFill>
    );
  }
  if (kind.startsWith("anh:")) return (<><Photo code={kind.slice(4)} len={len} n={n} /><Shade /><Minh />{over}</>);
  const Shot = SHOTS[key];
  if (Shot) return <ShotBeat Shot={Shot} len={len} />;
  return <BeatCtx.Provider value={{ lines, offset, len: len / FPS }}>{SCENES[key] ?? <AbsoluteFill style={{ background: neon.bg }} />}</BeatCtx.Provider>;
};

// Chuyển cảnh giữa hai nhịp trong cụm: nhịp trước chạy thêm TR khung bên dưới, nhịp sau hiện lên trên.
// Đổi lớp (footage / neon / giấy): quét từ trái qua, mép quét là vạch neon. Footage nối footage: hoà mờ. Neon nối neon, giấy nối giấy: cảnh mới đẩy vào từ phải (nền đặc che cảnh cũ).
const TR = 15;
const layer = (kind: string) => (/^(clip|anh):/.test(kind) ? "foot" : kind === "neon" || kind.startsWith("shot:neon") ? "neon" : "giay");
const BeatIn = ({ mode, children }: { readonly mode: "wipe" | "fade" | "push"; readonly children: ReactNode }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, mode === "fade" ? 10 : mode === "push" ? 12 : TR], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.inOut });
  if (mode === "fade") return <AbsoluteFill style={{ opacity: p }}>{children}</AbsoluteFill>;
  if (mode === "push") return <AbsoluteFill style={{ transform: `translateX(${(1 - p) * 100}%)`, boxShadow: p < 1 ? "-30px 0 60px rgba(0,0,0,0.12)" : undefined }}>{children}</AbsoluteFill>;
  return (
    <>
      <AbsoluteFill style={{ clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }}>{children}</AbsoluteFill>
      {p < 1 && <AbsoluteFill style={{ left: `calc(${p * 100}% - 6px)`, width: 12, background: neon.hot, boxShadow: `0 0 30px ${neon.hot}` }} />}
    </>
  );
};

// ponytail: Music chép từ 0001 (lặp đoạn 12–137 s, chồng 2 s, volume 0,11 ≈ thấp hơn giọng 22 dB); video thứ ba dùng thì đưa vào shared.
const MUSIC = { from: 12 * FPS, len: 125 * FPS, step: 123 * FPS, fade: 2 * FPS, volume: 0.11 };
const Music = () => (
  <>
    {Array.from({ length: Math.ceil(total / MUSIC.step) }, (_, k) => (
      <Sequence key={k} from={k * MUSIC.step} durationInFrames={MUSIC.len} name={`Nhạc ${k + 1}`}>
        <Html5Audio src={nhac} trimBefore={MUSIC.from} volume={(f) => MUSIC.volume * Math.min(1, f / MUSIC.fade, (MUSIC.len - f) / MUSIC.fade, (total - k * MUSIC.step - f) / MUSIC.fade)} />
      </Sequence>
    ))}
  </>
);

// Chuyển cảnh giữa các cụm: cụm mới rõ dần (ease.out), cụm cũ mờ đi trong giây lặng cuối (ease.in, ngắn hơn lúc vào).
const BlockShell = ({ frames, children }: { readonly frames: number; readonly children: ReactNode }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const vin = interpolate(f, [0, 0.6 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.out });
  const vout = interpolate(f, [frames - 0.45 * fps, frames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.in });
  return <AbsoluteFill style={{ opacity: Math.min(vin, vout) }}>{children}</AbsoluteFill>;
};

const Youtube = () => (
  <AbsoluteFill style={{ background: "black" }}>
    <Music />
    <Series>
      {blocks.map((b) => (
        <Series.Sequence
          key={b.id}
          durationInFrames={b.frames}
          name={b.id}
          style={{
            translate: "1px 0px"
          }}
        >
          <Html5Audio src={AUDIO[b.id]} />
          <BlockShell frames={b.frames}>
            {b.beats.map(({ beat, n, from, len }, k) => {
              const frame = <BeatFrame beat={beat} n={n} len={len} from={from} lines={b.lines} />;
              const prev = b.beats[k - 1]?.beat[2];
              return (
                <Sequence key={n} from={from} durationInFrames={len + (k + 1 < b.beats.length ? TR : 0)} name={`${b.id} · ${n} · ${beat[2]}`}>
                  {prev ? <BeatIn mode={layer(prev) !== layer(beat[2]) ? "wipe" : layer(prev) === "foot" ? "fade" : "push"}>{frame}</BeatIn> : frame}
                </Sequence>
              );
            })}
          </BlockShell>
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);

export const VideoVingroupViecLam = () => (
  <>
    <Still id="vingroup-tao-viec-lam-thumb" component={Thumb} width={1280} height={720} />
    <Composition id="vingroup-tao-viec-lam-youtube" component={Youtube} durationInFrames={total} fps={FPS} width={1920} height={1080} />
  </>
);
