// Cảnh tượng trưng "hai bên sông" (B04, B07): hai mảng đất giấy, dòng sông chéo khung uốn mềm, phình ở giữa,
// vẽ theo nét phác của chủ kênh (10/12). Pennsylvania bên trái, New Jersey bên phải như bản đồ thật.
import type { ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import { useSec } from "../../../shared/collageKit";
import { collage, paperSurface } from "../../../shared/shots/intro/collage";

type Pt = readonly [number, number];
// Toạ độ lấy từ nét phác 2000×947, đổi sang khung 1920×1080; điểm đầu/cuối kéo ra ngoài khung.
const fromSketch = (pts: readonly Pt[]) =>
  pts.map(([x, y]) => [x * 0.96, y * 1.14] as const);
const LEFT_BANK = fromSketch([
  [1170, -40],
  [1150, 12],
  [1110, 100],
  [1090, 140],
  [1040, 200],
  [1020, 240],
  [960, 300],
  [930, 325],
  [912, 360],
  [908, 410],
  [935, 445],
  [948, 490],
  [946, 530],
  [935, 560],
  [918, 620],
  [900, 710],
  [885, 760],
  [850, 795],
  [842, 825],
  [812, 860],
  [795, 890],
  [772, 922],
  [730, 1000],
]);
const RIGHT_BANK = fromSketch([
  [1255, -40],
  [1233, 22],
  [1200, 90],
  [1180, 150],
  [1160, 200],
  [1152, 250],
  [1150, 300],
  [1158, 340],
  [1162, 385],
  [1150, 420],
  [1110, 465],
  [1095, 500],
  [1060, 575],
  [1030, 630],
  [1010, 680],
  [990, 730],
  [975, 800],
  [955, 860],
  [940, 870],
  [905, 880],
  [875, 900],
  [828, 928],
  [770, 980],
]);

// Catmull-Rom → Bézier cho nét bờ mềm như vẽ tay.
const smooth = (p: readonly Pt[]) => {
  let d = "";
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(0, i - 1)],
      b = p[i],
      c = p[i + 1],
      e = p[Math.min(p.length - 1, i + 2)];
    d += ` C${b[0] + (c[0] - a[0]) / 6},${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6},${c[1] - (e[1] - b[1]) / 6} ${c[0]},${c[1]}`;
  }
  return d;
};
const [l0, r0] = [LEFT_BANK[0], RIGHT_BANK[0]];
const [lN, rN] = [
  LEFT_BANK[LEFT_BANK.length - 1],
  RIGHT_BANK[RIGHT_BANK.length - 1],
];
// Mảng đất rộng hơn khung OFF px mỗi bên để khi khép lại (trượt vào giữa) không lộ mép khung.
const OFF = 300;
const sh = (p: readonly Pt[]) => p.map(([x, y]) => [x + OFF, y] as const);
const LEFT_D = `M0,-300 L${l0[0] + OFF},-300 L${l0[0] + OFF},${l0[1]}${smooth(sh(LEFT_BANK))} L${lN[0] + OFF},1400 L0,1400 Z`;
const RIGHT_D = `M${1920 + 2 * OFF},-300 L${r0[0] + OFF},-300 L${r0[0] + OFF},${r0[1]}${smooth(sh(RIGHT_BANK))} L${rN[0] + OFF},1400 L${1920 + 2 * OFF},1400 Z`;

// Gợn nước: các đường chạy giữa hai bờ (nội suy theo y), nét đứt trôi xuôi dòng.
const xAt = (bank: readonly Pt[], y: number) => {
  for (let i = 0; i < bank.length - 1; i++) {
    const [x1, y1] = bank[i],
      [x2, y2] = bank[i + 1];
    if (y >= y1 && y <= y2) return x1 + ((x2 - x1) * (y - y1)) / (y2 - y1);
  }
  return bank[y < bank[0][1] ? 0 : bank.length - 1][0];
};
const RIPPLES = [0.28, 0.5, 0.72].map((f) => {
  const pts: Pt[] = [];
  for (let y = -40; y <= 1120; y += 40) {
    const xl = xAt(LEFT_BANK, y),
      xr = xAt(RIGHT_BANK, y);
    pts.push([xl + f * (xr - xl), y]);
  }
  return `M${pts[0][0]},${pts[0][1]}${smooth(pts)}`;
});
const NJ_RED = `color-mix(in srgb, ${collage.red} 40%, ${collage.ivory})`;

// split 0..1: hai mảng đất tách ra để lộ sông; nj 0..1: bờ New Jersey ngả đỏ; label 0..1: chữ "sông Delaware".
// top: hàng trên (số, mây); left/right: nội dung đứng trên mỗi bờ, trôi theo mảng đất khi tách.
export const RiverStage = ({
  split = 1,
  nj = 0,
  label = 0,
  top,
  left,
  right,
}: {
  readonly split?: number;
  readonly nj?: number;
  readonly label?: number;
  readonly top?: ReactNode;
  readonly left: ReactNode;
  readonly right: ReactNode;
}) => {
  const t = useSec();
  const shut = (1 - split) * 150;
  const land = (d: string, bg: string, dx: number) => (
    <AbsoluteFill
      style={{
        ...paperSurface(bg),
        clipPath: `path("${d}")`,
        left: -OFF,
        width: 1920 + 2 * OFF,
        transform: `translateX(${dx}px)`,
      }}
    />
  );
  const side = (dx: number, children: ReactNode) => (
    <div
      style={{
        width: 600,
        display: "flex",
        justifyContent: "center",
        transform: `translateX(${dx}px)`,
      }}
    >
      {children}
    </div>
  );
  return (
    <AbsoluteFill style={paperSurface(collage.blue)}>
      <svg
        width={1920}
        height={1080}
        style={{ position: "absolute", inset: 0 }}
        fill="none"
        stroke={collage.paleBlue}
        strokeLinecap="round"
      >
        {RIPPLES.map((d, i) => (
          <path
            key={i}
            d={d}
            strokeWidth={5}
            strokeDasharray="50 130"
            strokeDashoffset={-(t * 70 + i * 60)}
            opacity={0.55}
          />
        ))}
        <text
          transform="translate(992 470) rotate(-76)"
          textAnchor="middle"
          fontFamily={collage.serif}
          fontStyle="italic"
          fontWeight={700}
          fontSize={34}
          fill={collage.ivory}
          stroke="none"
          opacity={label}
        >
          sông Delaware
        </text>
      </svg>
      <AbsoluteFill style={{ filter: collage.shadow }}>
        {land(LEFT_D, collage.paper, shut)}
        {land(
          RIGHT_D,
          `color-mix(in srgb, ${NJ_RED} ${Math.round(100 * nj)}%, ${collage.ivory})`,
          -shut,
        )}
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 30,
          padding: "96px 150px",
        }}
      >
        {top}
        <div
          style={{
            flex: 1,
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {side(shut, left)}
          {side(-shut, right)}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
