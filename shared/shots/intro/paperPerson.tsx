// Nhân vật giấy cắt dùng chung (Collage 2D): đầu tròn, nón lá tùy chọn, thân hình thang, tay chân là dải giấy.
// Luôn có idle loop (thở, đầu nghiêng, tay đung đưa) lệch pha theo `seed`, nên nhiều người đứng cạnh nhau không nhún cùng nhịp.
// Tư thế: idle, point (chỉ sang phải), wave (vẫy), hold (hai tay đưa ra trước), walk (bước tại chỗ, nơi dùng tự dịch vị trí).
// `blend` 0..1: trộn từ idle sang tư thế đích, nơi dùng tween để tay đưa lên mượt thay vì đổi tức thì.
import { useCurrentFrame, useVideoConfig } from "remotion";
import { collage } from "./collage";

export type Pose = "idle" | "point" | "wave" | "hold" | "walk";

const SKIN = `color-mix(in srgb, ${collage.ivory} 78%, ${collage.red})`;

export const PaperPerson = ({
  color = collage.blue,
  height = 280,
  pose = "idle",
  hat = false,
  flip = false,
  seed = 0,
  blend = 1,
}: {
  readonly color?: string;
  readonly height?: number;
  readonly pose?: Pose;
  readonly hat?: boolean;
  readonly flip?: boolean;
  readonly seed?: number;
  readonly blend?: number;
}) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps + seed * 0.73;
  const breath = Math.sin((t * 2 * Math.PI) / 2.6);
  const sway = Math.sin((t * 2 * Math.PI) / 3.4);
  const step = pose === "walk" ? Math.sin(t * 2 * Math.PI * 1.6) : 0;
  const idleR = 6 + 4 * sway;
  const idleL = -6 - 4 * sway;
  const right0 = { idle: 6 + 4 * sway, point: -92 + 4 * breath, wave: -150 + 14 * Math.sin(t * 2 * Math.PI * 0.9), hold: -55 + 3 * breath, walk: -22 * step }[pose];
  const left0 = { idle: -6 - 4 * sway, point: -8, wave: -6, hold: 55 - 3 * breath, walk: -22 * step }[pose];
  const right = idleR + (right0 - idleR) * blend;
  const left = idleL + (left0 - idleL) * blend;
  const edge = { stroke: collage.ivory, strokeWidth: 3, paintOrder: "stroke" } as const;

  return (
    <svg
      width={(height * 120) / 240}
      height={height}
      viewBox="0 0 120 240"
      overflow="visible"
      style={{ filter: collage.shadow, transform: `${flip ? "scaleX(-1) " : ""}translateY(${breath * 1.6}px)`, flex: "none" }}
    >
      {/* Chân: xoay quanh hông khi đi */}
      {[44, 66].map((x, k) => (
        <rect key={x} x={x - 6} y={160} width={12} height={74} rx={4} fill={collage.ink} transform={`rotate(${(k ? -1 : 1) * 18 * step} ${x} 160)`} />
      ))}
      {/* Tay trái (sau thân) */}
      <rect x={30} y={92} width={11} height={62} rx={5} fill={color} {...edge} transform={`rotate(${-left} 35 96)`} />
      {/* Thân: hình thang giấy, phồng nhẹ theo nhịp thở */}
      <path d="M36 86 L84 86 L92 166 L28 166 Z" fill={color} {...edge} transform={`translate(60 126) scale(${1 + breath * 0.012} ${1 - breath * 0.008}) translate(-60 -126)`} />
      {/* Đầu + nón, nghiêng theo nhịp đung đưa */}
      <g transform={`rotate(${sway * 3} 60 80)`}>
        <circle cx={60} cy={60} r={22} fill={SKIN} {...edge} />
        <circle cx={pose === "point" ? 70 : 67} cy={58} r={2.4} fill={collage.ink} />
        {hat ? (
          <path d="M18 50 L60 16 L102 50 Q60 58 18 50 Z" fill={collage.paper} {...edge} />
        ) : (
          <path d="M38 52 Q40 34 60 34 Q80 34 82 52 Q70 42 60 44 Q48 42 38 52 Z" fill={collage.ink} />
        )}
      </g>
      {/* Tay phải (trước thân) */}
      <rect x={79} y={92} width={11} height={62} rx={5} fill={color} {...edge} transform={`rotate(${right} 84 96)`} />
    </svg>
  );
};
