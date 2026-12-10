// Nhân vật giấy cắt dùng chung (Collage 2D): đầu tròn, thân hình thang, tay hai đốt (vai + khuỷu), chân là dải giấy. Nhìn nghiêng 3/4 sang phải.
// Luôn có idle loop (thở, đầu nghiêng, tay đung đưa) lệch pha theo `seed`, nên nhiều người đứng cạnh nhau không nhún cùng nhịp.
// Dạng (`kind`): nam, nu (tóc dài, thân xoè), tre-em (nhỏ, đầu to), nguoi-gia (tóc bạc, khom, chống gậy khi đứng/đi),
//   cong-nhan (mũ bảo hộ, áo phản quang), dau-bep (mũ đầu bếp, tạp dề), nhan-vien (cà vạt, kính). `hat` = nón lá, đè lên đồ đội đầu của dạng.
// Tư thế: idle, point (chỉ sang phải), wave (vẫy), hold (hai tay đưa ra trước), walk (bước tại chỗ, nơi dùng tự dịch vị trí),
//   run (chạy tại chỗ, người đổ tới), cheer (giơ hai tay, nhảy), sad (cúi đầu, rũ vai), shrug (nhún vai, ngửa tay), think (tay chống cằm), nod (gật đầu).
// `blend` 0..1: trộn từ idle sang tư thế đích, nơi dùng tween để tay đưa lên mượt thay vì đổi tức thì.
import { useCurrentFrame, useVideoConfig } from "remotion";
import { mau } from "../chung";
import { collage } from "./collage";

export const POSES = ["idle", "point", "wave", "hold", "walk", "run", "cheer", "sad", "shrug", "think", "nod"] as const;
export const KINDS = ["nam", "nu", "tre-em", "nguoi-gia", "cong-nhan", "dau-bep", "nhan-vien"] as const;
export type Pose = (typeof POSES)[number];
export type Kind = (typeof KINDS)[number];

const SKIN = `color-mix(in srgb, ${collage.ivory} 78%, ${collage.red})`;
const GOLD = `color-mix(in srgb, ${mau.series[0]} 62%, ${collage.paper})`;
const edge = { stroke: collage.ivory, strokeWidth: 3, paintOrder: "stroke" } as const;
const line = { stroke: collage.ink, strokeWidth: 2 } as const;

// Tay: [vai, khuỷu] là độ xoay SVG; tay buông thẳng = [0, 0], âm = đưa ra trước (phía mặt).
type Arm = readonly [number, number];
type Shape = { f: Arm; b: Arm; head: number; lean: number; hop: number; step: number };

const shapeOf = (pose: Pose, t: number, sway: number, breath: number): Shape => {
  const s = (hz: number) => Math.sin(t * 2 * Math.PI * hz);
  const idle: Shape = { f: [6 + 4 * sway, 0], b: [6 + 4 * sway, 0], head: sway * 3, lean: 0, hop: 0, step: 0 };
  switch (pose) {
    case "point": return { ...idle, f: [-92 + 4 * breath, 0], b: [8, 0] };
    case "wave": return { ...idle, f: [-150, -20 + 22 * s(0.9)], b: [6, 0] };
    case "hold": return { ...idle, f: [-55 + 3 * breath, -30], b: [-55 + 3 * breath, -30] };
    case "walk": return { ...idle, f: [-22 * s(1.6), -15], b: [22 * s(1.6), -15], step: s(1.6) };
    case "run": return { ...idle, f: [-45 * s(2.6), -80], b: [45 * s(2.6), -80], step: 1.8 * s(2.6), lean: 8, hop: 6 * Math.abs(s(2.6)) };
    case "cheer": return { ...idle, f: [-160 + 10 * s(2.8), -10], b: [160 - 10 * s(2.8), 10], head: -6, hop: 16 * Math.abs(s(1.4)) };
    case "sad": return { ...idle, f: [3, -8], b: [-3, 8], head: 16, lean: 4, hop: -4 };
    case "shrug": return { ...idle, f: [-40, -75], b: [40, 75], head: 8 * s(0.5), hop: 2 * Math.abs(s(0.5)) };
    case "think": return { ...idle, f: [60, 148], b: [-30, -70], head: 6 + 2 * sway };
    case "nod": return { ...idle, head: 12 * Math.max(0, s(1.2)) };
    default: return idle;
  }
};

const mix = (a: number, b: number, k: number) => a + (b - a) * k;

// Tay áo đậm hơn thân một chút để tay vắt trước người vẫn thấy.
const ArmSvg = ({ x, a, color }: { readonly x: number; readonly a: Arm; readonly color: string }) => (
  <g fill={`color-mix(in srgb, ${color} 80%, ${collage.ink})`} transform={`rotate(${a[0]} ${x} 96)`}>
    <rect x={x - 5.5} y={92} width={11} height={36} rx={5} {...edge} />
    <g transform={`rotate(${a[1]} ${x} 124)`}>
      <rect x={x - 5.5} y={120} width={11} height={34} rx={5} {...edge} />
      <circle cx={x} cy={155} r={5.5} fill={SKIN} />
    </g>
  </g>
);

const Headgear = ({ kind, hat }: { readonly kind: Kind; readonly hat: boolean }) => {
  if (hat) return <path d="M18 50 L60 16 L102 50 Q60 58 18 50 Z" fill={collage.paper} {...edge} />;
  const hair = <path d="M38 52 Q40 34 60 34 Q80 34 82 52 Q70 42 60 44 Q48 42 38 52 Z" fill={collage.ink} />;
  switch (kind) {
    case "nguoi-gia": return <path d="M38 52 Q40 34 60 34 Q80 34 82 52 Q70 42 60 44 Q48 42 38 52 Z" fill={mau.ink} />;
    case "cong-nhan":
      return (
        <g {...edge}>
          <path d="M37 52 Q38 28 60 28 Q82 28 83 52 Z" fill={GOLD} />
          <rect x={30} y={49} width={62} height={6} rx={3} fill={GOLD} />
        </g>
      );
    case "dau-bep":
      return (
        <g>
          {hair}
          <g {...line} fill={collage.ivory}>
            <circle cx={47} cy={22} r={11} />
            <circle cx={73} cy={22} r={11} />
            <circle cx={60} cy={17} r={13} />
            <rect x={42} y={24} width={36} height={20} rx={3} />
          </g>
        </g>
      );
    case "nhan-vien":
      return (
        <g>
          {hair}
          <circle cx={68} cy={58} r={6} fill="none" {...line} />
          <path d="M62 57 L54 56" {...line} />
        </g>
      );
    default: return hair;
  }
};

export const PaperPerson = ({
  color = collage.blue,
  height = 280,
  pose = "idle",
  kind = "nam",
  hat = false,
  flip = false,
  seed = 0,
  blend = 1,
}: {
  readonly color?: string;
  readonly height?: number;
  readonly pose?: Pose;
  readonly kind?: Kind;
  readonly hat?: boolean;
  readonly flip?: boolean;
  readonly seed?: number;
  readonly blend?: number;
}) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps + seed * 0.73;
  const breath = Math.sin((t * 2 * Math.PI) / 2.6);
  const sway = Math.sin((t * 2 * Math.PI) / 3.4);
  const old = kind === "nguoi-gia";
  const cane = old && (pose === "idle" || pose === "walk" || pose === "nod" || pose === "sad");
  const rest = shapeOf("idle", t, sway, breath);
  const goal = shapeOf(pose, t, sway, breath);
  const target = cane ? { ...goal, f: [-25, 0] as Arm } : goal;
  const arm = (a: Arm, b: Arm): Arm => [mix(a[0], b[0], blend), mix(a[1], b[1], blend)];
  const f = arm(rest.f, target.f);
  const b = arm(rest.b, target.b);
  const head = mix(rest.head, target.head, blend);
  const lean = mix(0, target.lean, blend) + (old ? 6 : 0);
  const hop = mix(0, target.hop, blend);
  const step = target.step * blend;
  const kid = kind === "tre-em";
  const body = kind === "nu" ? "M38 86 L82 86 L98 168 L22 168 Z" : "M36 86 L84 86 L92 166 L28 166 Z";
  const band = (y: number) => {
    const d = (8 * (y - 86)) / 80;
    return <rect x={36 - d} y={y} width={48 + 2 * d} height={7} fill={GOLD} />;
  };

  return (
    <svg
      width={(height * 120) / 240}
      height={height}
      viewBox="0 0 120 240"
      overflow="visible"
      style={{ filter: collage.shadow, transform: `${flip ? "scaleX(-1) " : ""}translateY(${breath * 1.6 - hop}px)`, flex: "none" }}
    >
      <g transform={`${kid ? "translate(60 234) scale(.72) translate(-60 -234) " : ""}rotate(${lean} 60 234)`}>
        {/* Chân: xoay quanh hông khi đi, chạy */}
        {[44, 66].map((x, k) => (
          <rect key={x} x={x - 6} y={160} width={12} height={74} rx={4} fill={collage.ink} transform={`rotate(${(k ? -1 : 1) * 18 * step} ${x} 160)`} />
        ))}
        <ArmSvg x={35} a={b} color={color} />
        {/* Thân: hình thang giấy, phồng nhẹ theo nhịp thở */}
        <g transform={`translate(60 126) scale(${1 + breath * 0.012} ${1 - breath * 0.008}) translate(-60 -126)`}>
          <path d={body} fill={color} {...edge} />
          {kind === "cong-nhan" ? (<>{band(114)}{band(140)}</>) : null}
          {kind === "dau-bep" ? <path d="M44 104 L76 104 L82 162 L38 162 Z" fill={collage.ivory} {...line} /> : null}
          {kind === "nhan-vien" ? (
            <>
              <path d="M57 88 L63 88 L65 120 L60 128 L55 120 Z" fill={collage.ink} />
              <path d="M47 86 L57 96 M73 86 L63 96" stroke={collage.ivory} strokeWidth={3} />
            </>
          ) : null}
        </g>
        {/* Đầu + đồ đội đầu, nghiêng theo nhịp đung đưa hoặc tư thế */}
        <g transform={`rotate(${head} 60 80)${kid ? " translate(60 82) scale(1.3) translate(-60 -82)" : ""}`}>
          {kind === "nu" && !hat ? <path d="M38 56 Q36 32 60 33 Q80 33 82 50 Q62 44 50 58 L48 106 Q38 108 30 102 Z" fill={collage.ink} /> : null}
          <circle cx={60} cy={60} r={22} fill={SKIN} {...edge} />
          <circle cx={pose === "point" ? 70 : 67} cy={pose === "sad" ? 61 : 58} r={2.4} fill={collage.ink} />
          {pose === "cheer" ? <path d="M62 67 Q67 73 72 67" fill="none" {...line} /> : null}
          {pose === "sad" ? <path d="M62 72 Q67 67 72 72" fill="none" {...line} /> : null}
          <Headgear kind={kind} hat={hat} />
        </g>
        <ArmSvg x={84} a={f} color={color} />
        {cane ? <rect x={(84 + 62 * Math.sin((25 * Math.PI) / 180)) - 2.5} y={150} width={5} height={84} rx={2} fill={collage.ink} /> : null}
      </g>
    </svg>
  );
};
