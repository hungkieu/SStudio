// Hình vẽ bằng code cho các cảnh: mặt trời, ghe, diều, mây, vạch tốc độ, giọt mồ hôi, dấu chân, vạch phấn.
import { AbsoluteFill } from "remotion";

const NET = { stroke: "#1c1c1e", strokeWidth: 5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const Ve = ({ children, mo = 1 }: { readonly children: React.ReactNode; readonly mo?: number }) => (
  <AbsoluteFill style={{ opacity: mo }}>
    <svg width={1080} height={1920} style={{ overflow: "visible" }}>
      {children}
    </svg>
  </AbsoluteFill>
);

export const MatTroi = ({ x, y, r }: { readonly x: number; readonly y: number; readonly r: number }) => (
  <Ve>
    <circle cx={x} cy={y} r={r * 1.45} fill="#ffd95e" opacity={0.25} />
    <circle cx={x} cy={y} r={r} fill="#ffd95e" {...NET} />
  </Ve>
);

export const Ghe = ({ x, y }: { readonly x: number; readonly y: number }) => (
  <Ve>
    <g transform={`translate(${x} ${y})`} {...NET} strokeWidth={4}>
      <path d="M -95 0 C -60 26 60 26 95 0 L 70 4 L -70 4 Z" fill="#a9745a" />
      <path d="M -34 3 C -34 -34 34 -34 34 3 Z" fill="#e0b98a" />
      <path d="M 58 2 L 112 30" fill="none" />
    </g>
  </Ve>
);

export const Dieu = ({ x, y, xoay, tayX, tayY }: { readonly x: number; readonly y: number; readonly xoay: number; readonly tayX: number; readonly tayY: number }) => (
  <Ve>
    <path d={`M ${tayX} ${tayY} Q ${(tayX + x) / 2 + 60} ${(tayY + y) / 2 + 90} ${x} ${y}`} fill="none" {...NET} strokeWidth={3} />
    <g transform={`translate(${x} ${y}) rotate(${xoay})`}>
      <path d="M 0 85 C 40 130 -30 170 10 220 C 40 255 -10 280 5 310" fill="none" {...NET} strokeWidth={4} />
      <path d="M 0 -110 L 80 0 L 0 90 L -80 0 Z" fill="#f4a261" {...NET} />
      <path d="M 0 -110 L 0 90 M -80 0 L 80 0" fill="none" {...NET} strokeWidth={3} />
    </g>
  </Ve>
);

export const May1 = ({ x, y, k = 1 }: { readonly x: number; readonly y: number; readonly k?: number }) => (
  <Ve>
    <path transform={`translate(${x} ${y}) scale(${k})`} d="M -120 40 C -170 40 -170 -20 -115 -20 C -105 -75 -25 -85 0 -40 C 30 -80 105 -60 100 -10 C 155 -15 160 40 110 40 Z" fill="#ffffff" {...NET} />
  </Ve>
);

export const BongMay = ({ x, y }: { readonly x: number; readonly y: number }) => (
  <Ve>
    <ellipse cx={x} cy={y} rx={130} ry={20} fill="#3a2c28" opacity={0.35} />
  </Ve>
);

export const VachTocDo = ({ x = 540, y = 850, mau = "#1c1c1e" }: { readonly x?: number; readonly y?: number; readonly mau?: string }) => (
  <Ve mo={0.8}>
    {Array.from({ length: 64 }, (_, i) => {
      const g = (i / 64) * 2 * Math.PI;
      const trong = 560 + 90 * Math.sin(i * 7.3);
      const d = 0.006 + 0.006 * Math.abs(Math.sin(i * 3.1));
      const p = (r: number, a: number) => `${x + r * Math.cos(a)},${y + r * Math.sin(a) * 1.25}`;
      return <polygon key={i} points={`${p(trong, g)} ${p(1500, g - d)} ${p(1500, g + d)}`} fill={mau} />;
    })}
  </Ve>
);

export const GiotMoHoi = ({ x, y }: { readonly x: number; readonly y: number }) => (
  <Ve>
    <path transform={`translate(${x} ${y})`} d="M 0 -48 C 14 -14 30 0 30 22 C 30 42 16 52 0 52 C -16 52 -30 42 -30 22 C -30 0 -14 -14 0 -48 Z" fill="#a5d8ff" {...NET} />
  </Ve>
);

// n nhóm năm vạch, hiện dần.
export const VachPhan = ({ n }: { readonly n: number }) => (
  <Ve>
    {Array.from({ length: n }, (_, i) => (
      <g key={i} transform={`translate(${110 + (i % 4) * 215} ${250 + Math.floor(i / 4) * 150})`} fill="none" stroke="#8a5a44" strokeWidth={9} strokeLinecap="round">
        <path d="M 0 4 L 3 96 M 34 0 L 32 98 M 68 5 L 70 94 M 102 1 L 100 97 M -18 78 L 122 20" />
      </g>
    ))}
  </Ve>
);

// Đường trên duong-ve.png (toạ độ của ảnh 1024×1536), tất cả dẫn về cửa nhà (520, 760).
const VE_NHA = [[495, 1100], [435, 1040], [500, 980], [445, 900], [522, 830], [520, 765]];
const DUONG = [
  [[205, 1530], [225, 1440], [285, 1405], [285, 1340], [190, 1260], [240, 1215], [350, 1210], [440, 1150], ...VE_NHA],
  [[690, 1530], [695, 1420], [580, 1360], [510, 1260], [530, 1180], [655, 1150], [640, 1095], ...VE_NHA],
  [[1000, 1525], [850, 1410], [870, 1290], [800, 1180], [885, 1060], [830, 960], [690, 965], ...VE_NHA.slice(2)],
  [[5, 905], [170, 895], [280, 855], [360, 875], ...VE_NHA.slice(3)],
];
const BUOC = DUONG.map((d) => {
  const ra: { x: number; y: number; g: number; k: number }[] = [];
  let du = 0;
  d.slice(1).forEach(([x, y], i) => {
    const [a, b] = d[i];
    const dai = Math.hypot(x - a, y - b);
    for (; du < dai; du += 34) ra.push({ x: a + ((x - a) * du) / dai, y: b + ((y - b) * du) / dai, g: Math.atan2(y - b, x - a), k: ra.length });
    du -= dai;
  });
  return ra;
});
// den: 0..1, bao nhiêu phần đường đã có dấu chân. Ảnh nền đặt ở y = 150.
export const DauChan = ({ den }: { readonly den: number }) => (
  <Ve>
    {BUOC.flatMap((d, j) =>
      d.slice(0, Math.ceil(d.length * den)).map((b) => (
        <g key={`${j}-${b.k}`} fill="#4a332b" transform={`translate(${(b.x * 1080) / 1024} ${(b.y * 1080) / 1024 + 150}) rotate(${(b.g * 180) / Math.PI + 90}) translate(${b.k % 2 ? 7 : -7} 0)`}>
          <ellipse cx={0} cy={4} rx={6} ry={5} />
          <circle cx={-6} cy={-5} r={2.6} />
          <circle cx={0} cy={-8} r={2.6} />
          <circle cx={6} cy={-5} r={2.6} />
        </g>
      )),
    )}
  </Ve>
);
