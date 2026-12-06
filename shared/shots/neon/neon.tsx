// Phần dùng chung của bộ phong cách Neon trắng: token màu, sân khấu, thẻ, icon, chip, callout, nét đứt vẽ dần.
// Luật phong cách: shared/shots/neon/STYLE.md
import type { CSSProperties, ReactNode } from "react";
import { cancelRender, continueRender, delayRender, interpolateColors, useCurrentFrame, useVideoConfig } from "remotion";
import "@fontsource-variable/inter";
import { ease, useTween } from "../../motion";

// Inter đóng gói theo repo (OFL-1.1) để Mac và Windows ra chữ như nhau; máy Windows không có Inter/SF Pro
// nên trước đây dấu tiếng Việt bị lấy từ font khác. Chuỗi mẫu phủ đủ 3 subset: latin, latin-ext, vietnamese.
const fontWait = delayRender("Nạp font Inter");
document.fonts
  .load('700 40px "Inter Variable"', "Aa1 Đđ ườệẫ")
  .then(() => continueRender(fontWait))
  .catch((e) => cancelRender(e));

export const neon = {
  bg: "#FFFFFF",
  card: "#F2F4F7",
  panel: "#F7F8FA",
  line: "#E3E6EC",
  ink: "#0E1116",
  inkSoft: "#5B6472",
  ghost: "#C5CAD3",
  hot: "#FF1F5B",
  hotDeep: "#D80F4A",
  cool: "#0A9CFF",
  money: "#12B76A",
  gold: "#F5B301",
  font: "'Inter Variable', sans-serif",
};

const rgb = (hex: string) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(",");
export const neonA = (a: number, hex = neon.hot) => `rgba(${rgb(hex)},${a})`;
// Glow trên nền trắng: quầng hẹp, bão hoà, cùng màu nét. `on` 0–1 để bật dần.
export const neonGlow = (hex = neon.hot, on = 1) =>
  `drop-shadow(0 0 ${6 * on}px ${neonA(0.55 * on, hex)}) drop-shadow(0 0 ${22 * on}px ${neonA(0.35 * on, hex)})`;
export const softShadow = "0 10px 28px rgba(14,17,22,0.07), 0 2px 6px rgba(14,17,22,0.05)";

// Vùng thân dưới tiêu đề, toạ độ trong khung 1080×1080. Con của NeonStage đặt trong hộp này (position: relative).
export const BODY = { x: 80, y: 178, w: 920, h: 832 };
const SIDE = 1080;

// Nền trắng + tiêu đề + camera đẩy nhẹ. Video không vuông: thu khung vuông vào vùng an toàn, nền trắng phủ phần còn lại.
// ponytail: logic vùng an toàn chép từ CollageStage (intro/collage.tsx); nhóm thứ ba cần thì tách ra chung.tsx.
export const NeonStage = ({
  title = "",
  len = 5,
  children,
}: {
  readonly title?: string;
  readonly len?: number;
  readonly children: ReactNode;
}) => {
  const { width, height } = useVideoConfig();
  const k = useTween();
  const square = (
    <div
      style={{
        position: "absolute",
        inset: 0,
        width: SIDE,
        height: SIDE,
        background: neon.bg,
        color: neon.ink,
        fontFamily: neon.font,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          boxSizing: "border-box",
          padding: `70px ${BODY.x}px`,
          display: "flex",
          flexDirection: "column",
          gap: BODY.y - 70 - 72,
          transform: `scale(${k(0, len, 1, 1.03, ease.inOut)})`,
          transformOrigin: "50% 55%",
        }}
      >
        <div
          style={{
            height: 72,
            display: "flex",
            alignItems: "center",
            fontSize: 54,
            fontWeight: 800,
            letterSpacing: -1,
            lineHeight: 1.2,
            color: neon.hotDeep,
            whiteSpace: "nowrap",
            opacity: k(0, 0.45),
            transform: `translateY(${k(0, 0.45, 20, 0)}px)`,
          }}
        >
          {title}
        </div>
        <div style={{ position: "relative", width: BODY.w, height: BODY.h }}>
          {children}
        </div>
      </div>
    </div>
  );
  if (width === SIDE && height === SIDE) return square;

  const vertical = height > width;
  const left = width * (vertical ? 60 / SIDE : 0.05);
  const right = width * (vertical ? 140 / SIDE : 0.05);
  const top = height * (vertical ? 150 / 1920 : 0.05);
  const bottom = height * (vertical ? 400 / 1920 : 0.05);
  const safeW = width - left - right;
  const safeH = height - top - bottom;
  const size = Math.min(safeW, safeH);
  return (
    <div style={{ position: "absolute", inset: 0, background: neon.bg }}>
      <div
        style={{
          position: "absolute",
          left: left + (safeW - size) / 2,
          top: top + (safeH - size) / 2,
          width: SIDE,
          height: SIDE,
          transform: `scale(${size / SIDE})`,
          transformOrigin: "top left",
        }}
      >
        {square}
      </div>
    </div>
  );
};

// Thẻ vuông cho một khái niệm. `on` 0–1: nền sáng lên, viền + glow neon.
export const NeonCard = ({
  size = 220,
  on = 0,
  children,
  style,
}: {
  readonly size?: number;
  readonly on?: number;
  readonly children: ReactNode;
  readonly style?: CSSProperties;
}) => (
  <div
    style={{
      width: size,
      height: size,
      boxSizing: "border-box",
      borderRadius: 22,
      background: interpolateColors(on, [0, 1], [neon.card, neon.bg]),
      boxShadow: `0 0 0 ${3 * on}px ${neon.hot}, 0 0 ${40 * on}px ${neonA(0.4 * on)}, ${softShadow}`,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 14,
      ...style,
    }}
  >
    {children}
  </div>
);

// Nhãn dưới icon trong thẻ: tối đa 2 dòng.
export const CardLabel = ({ children }: { readonly children: ReactNode }) => (
  <div
    style={{
      fontSize: 26,
      fontWeight: 700,
      lineHeight: 1.2,
      textAlign: "center",
      color: neon.ink,
      maxWidth: "86%",
      textWrap: "balance",
    }}
  >
    {children}
  </div>
);

export type NeonIconName =
  | "person"
  | "people"
  | "bank"
  | "globe"
  | "alert"
  | "dollar"
  | "flow"
  | "shield"
  | "news"
  | "chart"
  | "house"
  | "cross"
  | "check";

const W = "#FFFFFF";
const person = (c: string, outline = false) => (
  <g stroke={outline ? W : "none"} strokeWidth={outline ? 5 : 0} paintOrder="stroke">
    <circle cx={50} cy={27} r={15} fill={c} />
    <path d="M18 88 C18 62 32 50 50 50 C68 50 82 62 82 88 Z" fill={c} />
    <path d="M47 51 L53 51 L54.5 70 L50 76 L45.5 70 Z" fill={W} stroke="none" />
  </g>
);

// Icon hai màu tự vẽ (neon + mực), viewBox 100×100. Màu vật thật (tiền, vàng) đặt riêng ở shot.
export const NeonIcon = ({
  name,
  size = 110,
  hot = neon.hot,
  ink = neon.ink,
}: {
  readonly name: NeonIconName;
  readonly size?: number;
  readonly hot?: string;
  readonly ink?: string;
}) => {
  const icons: Record<NeonIconName, ReactNode> = {
    person: person(hot),
    people: (
      <>
        <g transform="translate(-20 14) scale(0.72)">{person(ink)}</g>
        <g transform="translate(48 14) scale(0.72)">{person(ink)}</g>
        <g transform="translate(9 4) scale(0.82)">{person(hot, true)}</g>
      </>
    ),
    bank: (
      <>
        <path d="M50 10 L90 33 L10 33 Z" fill={hot} />
        <rect x={20} y={41} width={12} height={34} rx={2} fill={ink} />
        <rect x={44} y={41} width={12} height={34} rx={2} fill={ink} />
        <rect x={68} y={41} width={12} height={34} rx={2} fill={ink} />
        <rect x={12} y={79} width={76} height={10} rx={3} fill={hot} />
      </>
    ),
    globe: (
      <>
        <circle cx={50} cy={50} r={29} fill={W} stroke={ink} strokeWidth={5} />
        <ellipse cx={50} cy={50} rx={12} ry={29} fill="none" stroke={ink} strokeWidth={4} />
        <path d="M21 50 H79 M25 36 H75 M25 64 H75" stroke={ink} strokeWidth={4} />
        <circle cx={50} cy={50} r={42} fill="none" stroke={hot} strokeWidth={6} strokeDasharray="62 26" strokeLinecap="round" transform="rotate(-30 50 50)" />
      </>
    ),
    alert: (
      <>
        <path d="M50 12 L90 84 H10 Z" fill={hot} stroke={hot} strokeWidth={10} strokeLinejoin="round" />
        <path d="M45.5 36 H54.5 L52.5 62 H47.5 Z" fill={W} />
        <circle cx={50} cy={72} r={5} fill={W} />
      </>
    ),
    dollar: (
      <>
        <circle cx={50} cy={50} r={38} fill={hot} />
        <text x={50} y={66} textAnchor="middle" fontSize={48} fontWeight={900} fill={W} fontFamily={neon.font}>$</text>
      </>
    ),
    flow: (
      <>
        <circle cx={50} cy={50} r={25} fill={W} stroke={ink} strokeWidth={5} />
        <text x={50} y={61} textAnchor="middle" fontSize={32} fontWeight={900} fill={ink} fontFamily={neon.font}>$</text>
        <path d="M50 10 A40 40 0 0 1 88.1 62" fill="none" stroke={hot} strokeWidth={5} strokeLinecap="round" />
        <path d="M85.4 70.6 L94.8 64.1 L81.4 59.9 Z" fill={hot} />
        <path d="M50 90 A40 40 0 0 1 11.9 38" fill="none" stroke={hot} strokeWidth={5} strokeLinecap="round" />
        <path d="M14.6 29.4 L5.2 35.9 L18.6 40.1 Z" fill={hot} />
      </>
    ),
    shield: (
      <>
        <path d="M50 8 L84 20 V46 C84 70 68 84 50 92 C32 84 16 70 16 46 V20 Z" fill={hot} />
        <path d="M50 8 L84 20 V46 C84 70 68 84 50 92 C32 84 16 70 16 46 V20 Z" fill="none" stroke={W} strokeWidth={9} transform="translate(50 50) scale(0.62) translate(-50 -50)" />
      </>
    ),
    news: (
      <>
        <rect x={8} y={30} width={14} height={56} rx={5} fill={hot} opacity={0.75} />
        <rect x={16} y={14} width={74} height={72} rx={6} fill={hot} />
        <rect x={26} y={24} width={54} height={13} rx={2} fill={W} />
        <rect x={26} y={46} width={22} height={5} rx={2} fill={W} />
        <rect x={26} y={57} width={22} height={5} rx={2} fill={W} />
        <rect x={26} y={68} width={22} height={5} rx={2} fill={W} />
        <rect x={55} y={46} width={25} height={27} rx={2} fill="none" stroke={W} strokeWidth={4} />
      </>
    ),
    chart: (
      <>
        <path d="M14 14 V86 H88" fill="none" stroke={ink} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="24 70 40 52 54 62 76 35" fill="none" stroke={hot} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M84.2 24.9 L83 40.7 L69 29.3 Z" fill={hot} />
      </>
    ),
    house: (
      <>
        <path d="M50 12 L90 46 H10 Z" fill={hot} />
        <rect x={20} y={46} width={60} height={40} fill={ink} />
        <rect x={43} y={62} width={14} height={24} rx={2} fill={W} />
      </>
    ),
    cross: (
      <>
        <circle cx={50} cy={50} r={38} fill={hot} />
        <path d="M36 36 L64 64 M64 36 L36 64" stroke={W} strokeWidth={9} strokeLinecap="round" />
      </>
    ),
    check: (
      <>
        <circle cx={50} cy={50} r={38} fill={hot} />
        <path d="M32 52 L45 64 L69 38" fill="none" stroke={W} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} style={{ flexShrink: 0, overflow: "visible" }}>
      {icons[name]}
    </svg>
  );
};

// Chữ nhấn kiểu bút dạ quang: nền neon quét từ trái qua (cả khi xuống dòng), chữ đổi sang trắng theo đúng vệt quét.
export const Chip = ({
  children,
  p,
  color = neon.hot,
}: {
  readonly children: ReactNode;
  readonly p: number;
  readonly color?: string;
}) => {
  const at = `${(p * 100).toFixed(2)}%`;
  return (
    <span
      style={{
        backgroundImage: `linear-gradient(90deg, ${color} ${at}, transparent ${at})`,
        padding: "0 8px",
        boxShadow: p > 0 ? `0 6px 18px ${neonA(0.3 * Math.min(1, p * 2), color)}` : undefined,
      }}
    >
      <span
        style={{
          backgroundImage: `linear-gradient(90deg, ${neon.bg} ${at}, ${neon.ink} ${at})`,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        {children}
      </span>
    </span>
  );
};

// Callout: chấm → nét → viên trắng chứa chữ. Đặt bằng transform tại điểm neo (x, y) = tâm chấm. `p` 0–1 hiện dần.
export const Callout = ({
  x,
  y,
  text,
  p,
  len = 36,
  color = neon.hot,
}: {
  readonly x: number;
  readonly y: number;
  readonly text: string;
  readonly p: number;
  readonly len?: number;
  readonly color?: string;
}) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      top: 0,
      height: 60,
      display: "flex",
      alignItems: "center",
      transform: `translate(${x - 9}px, ${y - 30}px)`,
      opacity: Math.min(1, p * 3),
    }}
  >
    <div style={{ width: 18, height: 18, boxSizing: "border-box", borderRadius: 9, background: color, border: `4px solid ${neon.bg}`, boxShadow: `0 0 12px ${neonA(0.6, color)}` }} />
    <div style={{ width: len * p, height: 3, background: color }} />
    <div
      style={{
        height: 60,
        padding: "0 22px",
        borderRadius: 30,
        background: neon.bg,
        boxShadow: `0 0 0 2px ${neonA(0.25, color)}, 0 0 26px ${neonA(0.35, color)}, ${softShadow}`,
        display: "flex",
        alignItems: "center",
        fontSize: 30,
        fontWeight: 800,
        lineHeight: 1.2,
        color: neon.ink,
        whiteSpace: "nowrap",
        fontVariantNumeric: "tabular-nums",
        transform: `scale(${0.6 + 0.4 * p})`,
        transformOrigin: "left center",
      }}
    >
      {text}
    </div>
  </div>
);

// Path nét đứt vẽ dần từ đầu tới cuối theo `p` (0–1). `id` duy nhất trong shot (dùng cho mask).
export const DashPath = ({
  id,
  d,
  p,
  color = neon.inkSoft,
  width = 3,
  dash = "10 9",
  glow = 0,
}: {
  readonly id: string;
  readonly d: string;
  readonly p: number;
  readonly color?: string;
  readonly width?: number;
  readonly dash?: string;
  readonly glow?: number;
}) => (
  <g style={glow ? { filter: neonGlow(color, glow) } : undefined}>
    <mask id={id} maskUnits="userSpaceOnUse">
      <path d={d} pathLength={1} fill="none" stroke={W} strokeWidth={width + 8} strokeDasharray="1 2" strokeDashoffset={1 - p} />
    </mask>
    <path d={d} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dash} mask={`url(#${id})`} />
  </g>
);

// Camera trong một cảnh: keys = [giây, x, y, scale], (x, y) là điểm của thế giới đặt vào giữa khung nhìn.
// Hai key liền nhau trùng vị trí = giữ yên. Giữa hai key: ease.inOut, điểm nhìn chạy thẳng, scale chạy theo cấp số nhân (zoom đều mắt).
export type CamKey = readonly [t: number, x: number, y: number, s: number];
export type Cam = { readonly x: number; readonly y: number; readonly s: number };
export const useCamera = (keys: readonly CamKey[]): Cam => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const i = keys.findIndex((key) => key[0] > t);
  const [, x0, y0, s0] = keys[i <= 0 ? (i === 0 ? 0 : keys.length - 1) : i - 1];
  if (i <= 0) return { x: x0, y: y0, s: s0 };
  const [t1, x1, y1, s1] = keys[i];
  const u = ease.inOut((t - keys[i - 1][0]) / (t1 - keys[i - 1][0]));
  return { x: x0 + (x1 - x0) * u, y: y0 + (y1 - y0) * u, s: s0 * (s1 / s0) ** u };
};

// Khung nhìn bằng vùng thân, mép mờ 40px; con là "thế giới" toạ độ riêng, gốc trái trên.
// ponytail: chưa có motion blur khi lia nhanh; cần thì bọc @remotion/motion-blur quanh lớp thế giới.
const EDGE = "#000 40px, #000 calc(100% - 40px), transparent";
export const Camera = ({ cam, children }: { readonly cam: Cam; readonly children: ReactNode }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      overflow: "hidden",
      maskImage: `linear-gradient(90deg, transparent, ${EDGE}), linear-gradient(180deg, transparent, ${EDGE})`,
      maskComposite: "intersect",
      WebkitMaskComposite: "source-in",
    }}
  >
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        transformOrigin: "0 0",
        transform: `translate(${BODY.w / 2 - cam.x * cam.s}px, ${BODY.h / 2 - cam.y * cam.s}px) scale(${cam.s})`,
      }}
    >
      {children}
    </div>
  </div>
);
