// Bộ dựng cảnh Collage 2D dùng chung cho cảnh riêng của video (bước 6): ảnh cắt giấy theo tên, vào cảnh, lơ lửng, đi ngang,
// mẩu chữ, mũi tên, sân khấu, mốc theo câu đang đọc. Rút từ scenes.tsx của 0001 (video đó giữ bản riêng, video mới import từ đây).
// Bố cục: khung flex + gap, chuyển động bằng transform (AGENTS.md).
import {
  createContext,
  useContext,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  AbsoluteFill,
  Freeze,
  Img,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { dur, ease, useTween } from "./motion";
import { collage, paperSurface } from "./shots/intro/collage";
import { PaperPerson } from "./shots/intro/paperPerson";

// ── Ảnh từ shared/assets/img (webpack tự quét thư mục; thêm file thì Studio nạp lại) ──
type Ctx = { keys(): string[]; (k: string): string | { default: string } };
const ctx = (
  require as unknown as {
    context: (d: string, sub: boolean, re: RegExp) => Ctx;
  }
).context("./assets/img", false, /\.png$/);
export const IMG: Record<string, string> = Object.fromEntries(
  ctx.keys().map((k) => {
    const m = ctx(k);
    return [
      k.replace(/^\.\//, "").replace(/\.png$/, ""),
      typeof m === "string" ? m : m.default,
    ];
  }),
);

// ── Mốc theo câu: Video.tsx bọc cảnh bằng BeatCtx (các câu của cụm, khung đầu nhịp trong cụm) ──
export const BeatCtx = createContext<{
  lines: readonly { i: number; start: number }[];
  offset: number;
}>({ lines: [], offset: 0 });
// cue(i, plus): giây (tính từ đầu nhịp) khi câu i bắt đầu, cộng thêm plus.
export const useCue = () => {
  const { lines, offset } = useContext(BeatCtx);
  const { fps } = useVideoConfig();
  return (i: number, plus = 0) =>
    Math.max(0, (lines.find((l) => l.i === i)?.start ?? 0) - offset / fps) +
    plus;
};
export const useSec = () => useCurrentFrame() / useVideoConfig().fps;

export const alpha = (c: string, p: number) =>
  `color-mix(in srgb, ${c} ${p}%, transparent)`;
export const TORN = "polygon(0 3%, 40% 0, 100% 2%, 98% 98%, 55% 100%, 2% 98%)";
const onDark = (c: string) =>
  c === collage.red || c === collage.blue || c === collage.ink;

// Sân khấu cả khung: nền giấy, nội dung giữa khung theo flex, chừa lề an toàn.
export const Stage = ({
  bg = collage.blue,
  dir = "row",
  gap = 70,
  children,
}: {
  readonly bg?: string;
  readonly dir?: "row" | "column";
  readonly gap?: number;
  readonly children: ReactNode;
}) => (
  <AbsoluteFill
    style={{
      ...paperSurface(bg),
      display: "flex",
      flexDirection: dir,
      alignItems: "center",
      justifyContent: "center",
      gap,
      padding: "96px 150px",
      boxSizing: "border-box",
    }}
  >
    {children}
  </AbsoluteFill>
);

type From = "up" | "down" | "left" | "right" | "pop" | "fade";
// Vào cảnh từ giây `at` (tính trong nhịp): trượt + nghiêng về chỗ, giảm tốc. `pop` nảy nhẹ cho điểm nhấn.
export const In = ({
  at = 0,
  from = "up",
  children,
  style,
}: {
  readonly at?: number;
  readonly from?: From;
  readonly children: ReactNode;
  readonly style?: CSSProperties;
}) => {
  const k = useTween();
  const p = k(at, at + dur.slow);
  const off = {
    up: [0, 140],
    down: [0, -140],
    left: [-260, 0],
    right: [260, 0],
    pop: [0, 0],
    fade: [0, 0],
  }[from];
  const s = from === "pop" ? k(at, at + dur.base, 0.55, 1, ease.pop) : 1;
  const r = from === "pop" || from === "fade" ? 0 : (1 - p) * 5;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        opacity: k(at, at + dur.quick),
        transform: `translate(${off[0] * (1 - p)}px, ${off[1] * (1 - p)}px) scale(${s}) rotate(${r}deg)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// Lơ lửng và lắc rất nhẹ, lệch pha theo seed.
export const Bob = ({
  seed = 0,
  amp = 6,
  children,
}: {
  readonly seed?: number;
  readonly amp?: number;
  readonly children: ReactNode;
}) => {
  const t = useSec() + seed;
  return (
    <div
      style={{
        display: "flex",
        transform: `translateY(${Math.sin(t * 2.2) * amp}px) rotate(${Math.sin(t * 1.4) * 1.2}deg)`,
      }}
    >
      {children}
    </div>
  );
};

// Đi ngang từ x0 tới x1 (px) trong [a, b] giây, có bước chân.
export const Walk = ({
  a,
  b,
  x0,
  x1,
  ...p
}: {
  readonly a: number;
  readonly b: number;
  readonly x0: number;
  readonly x1: number;
} & Parameters<typeof PaperPerson>[0]) => {
  const v = useTween()(a, b, 0, 1, ease.inOut);
  const moving = v > 0 && v < 1;
  return (
    <div
      style={{
        display: "flex",
        transform: `translateX(${x0 + (x1 - x0) * v}px)`,
      }}
    >
      <PaperPerson {...p} pose={moving ? "walk" : (p.pose ?? "idle")} />
    </div>
  );
};

// Vật: ảnh shared/assets/img/<n>.png nếu có, không thì `fb` (vẽ bằng code), không nữa thì mảnh giấy ghi tên.
export const Prop = ({
  n,
  w = 260,
  h,
  fb,
  dim = false,
  tilt = 0,
}: {
  readonly n: string;
  readonly w?: number;
  readonly h?: number;
  readonly fb?: ReactNode;
  readonly dim?: boolean;
  readonly tilt?: number;
}) => {
  const style: CSSProperties = {
    width: w,
    height: h,
    rotate: `${tilt}deg`,
    opacity: dim ? 0.35 : 1,
    flex: "none",
  };
  if (IMG[n])
    return (
      <Img
        src={IMG[n]}
        style={{
          ...style,
          height: h ?? "auto",
          objectFit: "contain",
          filter: collage.shadow,
        }}
      />
    );
  if (fb)
    return (
      <div
        style={{
          ...style,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
        }}
      >
        {fb}
      </div>
    );
  return (
    <div
      style={{
        ...style,
        height: h ?? w * 0.75,
        ...paperSurface(collage.paper),
        clipPath: TORN,
        filter: collage.shadow,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: collage.serif,
        fontSize: 26,
        lineHeight: 1.2,
        color: alpha(collage.ink, 60),
      }}
    >
      {n}
    </div>
  );
};

// Mẩu giấy chữ: số liệu, từ khoá. Ít chữ, serif đậm.
export const Tag = ({
  children,
  color = collage.ivory,
  size = 44,
  tilt = -3,
}: {
  readonly children: ReactNode;
  readonly color?: string;
  readonly size?: number;
  readonly tilt?: number;
}) => (
  <div
    style={{
      ...paperSurface(color),
      color: onDark(color) ? collage.ivory : collage.ink,
      fontFamily: collage.serif,
      fontWeight: 700,
      fontSize: size,
      lineHeight: 1.2,
      padding: `${size * 0.22}px ${size * 0.55}px`,
      rotate: `${tilt}deg`,
      filter: collage.shadow,
      whiteSpace: "nowrap",
      flex: "none",
    }}
  >
    {children}
  </div>
);

// Mũi tên giấy, vẽ dần từ giây `at`.
export const Arrow = ({
  at = 0,
  w = 160,
  color = collage.ivory,
}: {
  readonly at?: number;
  readonly w?: number;
  readonly color?: string;
}) => {
  const p = useTween()(at, at + dur.base);
  return (
    <svg
      width={w}
      height={60}
      viewBox={`0 0 ${w} 60`}
      style={{ flex: "none", filter: collage.shadow }}
    >
      <path
        d={`M8 30 L${8 + (w - 40) * p} 30`}
        stroke={color}
        strokeWidth={10}
        strokeLinecap="round"
      />
      {p > 0.9 && (
        <path d={`M${w - 44} 12 L${w - 10} 30 L${w - 44} 48 Z`} fill={color} />
      )}
    </svg>
  );
};

// Ảnh chụp in trên giấy, mép rách, nghiêng nhẹ: kiểu cắt ghép ảnh thật (shared/footage) vào cảnh giấy.
export const Photo = ({
  src,
  w = 480,
  h,
  pos = "center",
  tilt = -2,
}: {
  readonly src: string;
  readonly w?: number;
  readonly h?: number;
  readonly pos?: string;
  readonly tilt?: number;
}) => (
  <div
    style={{
      display: "flex",
      filter: collage.shadow,
      rotate: `${tilt}deg`,
      flex: "none",
    }}
  >
    <div
      style={{
        ...paperSurface(collage.ivory),
        padding: 14,
        clipPath: TORN,
        display: "flex",
      }}
    >
      <Img
        src={src}
        style={{
          width: w,
          height: h ?? w * 0.66,
          objectFit: "cover",
          objectPosition: pos,
        }}
      />
    </div>
  </div>
);

// ── Motion "5 phút đầu" (video 0007): máy quay trôi, nhịp stop-motion, xé trang chuyển cảnh, số lăn, chữ trồi theo từ, tia bật ──

// Máy quay trôi chậm suốt nhịp: đẩy vào nhẹ, trôi ngang, nghiêng rất ít. len = số khung của nhịp.
export const Cam = ({
  len,
  seed = 0,
  push = 0.07,
  children,
}: {
  readonly len: number;
  readonly seed?: number;
  readonly push?: number;
  readonly children: ReactNode;
}) => {
  const t = Math.min(1, useCurrentFrame() / Math.max(1, len));
  // Seed lẻ đẩy vào, seed chẵn lùi ra: hai nhịp liền nhau nối đúng vị trí máy quay, cảnh giống nhau không bị giật khi sang nhịp.
  const e = seed % 2 ? ease.inOut(t) : 1 - ease.inOut(t);
  return (
    <AbsoluteFill
      style={{
        transform: `scale(${1.02 + push * e}) translateX(${26 * (e - 0.5)}px) rotate(${0.5 * e}deg)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

// Stop-motion: nội dung nhảy 15 hình/giây (mỗi hình giữ 2 khung) như giấy cắt quay từng hình; máy quay bên ngoài vẫn mượt.
export const OnTwos = ({ children }: { readonly children: ReactNode }) => {
  const f = useCurrentFrame();
  return <Freeze frame={f - (f % 2)}>{children}</Freeze>;
};

// Chuyển cảnh xé giấy (0,5 s từ giây `at`), chỉ dùng khi nền đổi màu (góp ý 10/12: không dày đặc). Ba kiểu: 0 = tờ giấy bị giật rách sang trái, 1 = sáu dải giấy trượt so le, 2 = tờ giấy xé đôi bật sang hai bên.
const JAG =
  "polygon(0 0, 96% 0, 100% 6%, 95% 13%, 99% 21%, 94% 30%, 98% 39%, 93% 47%, 99% 56%, 95% 64%, 100% 73%, 94% 81%, 98% 90%, 95% 100%, 0 100%)";
export const Rip = ({
  kind,
  at = 0,
  children,
}: {
  readonly kind: number;
  readonly at?: number;
  readonly children: ReactNode;
}) => {
  const k = useTween();
  const t = useSec();
  if (t < at || t > at + 0.6) return <>{children}</>;
  const sheet = collage.paper;
  if (kind % 3 === 2) {
    // Tờ giấy xé đôi ở giữa, hai nửa bật sang hai bên.
    const p = k(at, at + 0.5, 0, 1, ease.in);
    const pts = [0, 9, 18, 27, 36, 45, 54, 63, 72, 81, 90, 100]
      .map((y, i) => `${i % 2 ? 46 : 54}% ${y}%`)
      .join(", ");
    const half = (clip: string, dir: number) => (
      <AbsoluteFill
        style={{
          filter: collage.shadow,
          transform: `translateX(${dir * p * 60}%) rotate(${dir * p * 5}deg)`,
        }}
      >
        <AbsoluteFill style={{ ...paperSurface(sheet), clipPath: clip }} />
      </AbsoluteFill>
    );
    return (
      <>
        {children}
        {p < 1 ? (
          <AbsoluteFill style={{ pointerEvents: "none" }}>
            {half(`polygon(0 0, ${pts}, 0 100%)`, -1)}
            {half(`polygon(100% 0, ${pts}, 100% 100%)`, 1)}
          </AbsoluteFill>
        ) : null}
      </>
    );
  }
  if (kind % 3 === 1) {
    return (
      <>
        {children}
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            pointerEvents: "none",
          }}
        >
          {Array.from({ length: 6 }, (_, i) => {
            const p = k(at + i * 0.04, at + 0.32 + i * 0.04, 0, 1, ease.in);
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  ...paperSurface(i % 2 ? sheet : collage.ivory),
                  filter: collage.shadow,
                  transform: `translateX(${(i % 2 ? 1 : -1) * p * 112}%)`,
                }}
              />
            );
          })}
        </AbsoluteFill>
      </>
    );
  }
  const p = k(at, at + 0.5, 0, 1, ease.in);
  return (
    <>
      {children}
      {p < 1 ? (
        <AbsoluteFill
          style={{
            filter: collage.shadow,
            transform: `translateX(${-p * 118}%) rotate(${-p * 7}deg)`,
            transformOrigin: "0 100%",
            pointerEvents: "none",
          }}
        >
          <AbsoluteFill style={{ ...paperSurface(sheet), clipPath: JAG }} />
        </AbsoluteFill>
      ) : null}
    </>
  );
};

// Số lăn kiểu đồng hồ cơ: từng chữ số quay từ 0 tới đích, lệch nhau chút; ký tự khác (+ . , %) đứng yên.
export const Count = ({
  text,
  at = 0,
  size = 96,
  color = collage.ivory,
  spin = 1.1,
}: {
  readonly text: string;
  readonly at?: number;
  readonly size?: number;
  readonly color?: string;
  readonly spin?: number;
}) => {
  const k = useTween();
  const h = size * 1.2;
  let n = 0;
  return (
    <div
      style={{
        display: "flex",
        fontFamily: collage.serif,
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1.2,
        color,
        fontVariantNumeric: "tabular-nums",
        filter: collage.shadow,
        flex: "none",
      }}
    >
      {[...text].map((ch, i) => {
        if (!/\d/.test(ch))
          return (
            <div key={i} style={{ opacity: k(at, at + 0.2) }}>
              {ch === " " ? " " : ch}
            </div>
          );
        const d = Number(ch);
        const a = at + 0.06 * n++;
        const pos = k(a, a + spin, 0, 10 + d, ease.out);
        return (
          <div
            key={i}
            style={{ height: h, overflow: "hidden", opacity: k(a, a + 0.15) }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                transform: `translateY(${-pos * h}px)`,
              }}
            >
              {Array.from({ length: 20 }, (_, j) => (
                <div key={j} style={{ height: h }}>
                  {j % 10}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Chữ trồi lên theo từng từ sau một mép cắt (chỉ cắt phía dưới để giữ dấu tiếng Việt).
export const Words = ({
  text,
  at = 0,
  size = 72,
  color = collage.ivory,
  gap = 0.07,
}: {
  readonly text: string;
  readonly at?: number;
  readonly size?: number;
  readonly color?: string;
  readonly gap?: number;
}) => {
  const k = useTween();
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: size * 0.28,
        fontFamily: collage.serif,
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1.2,
        color,
        maxWidth: 1500,
      }}
    >
      {text.split(" ").map((w, i) => {
        const p = k(at + i * gap, at + i * gap + dur.base, 0, 1, ease.out);
        return (
          <div key={i} style={{ clipPath: "inset(-40% -10% 0 -10%)" }}>
            <div
              style={{
                transform: `translateY(${(1 - p) * 110}%) rotate(${(1 - p) * 6}deg)`,
              }}
            >
              {w}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Tia giấy bật ra quanh điểm nhấn (đồng xu chạm đất, huy chương rơi): 10 tia, 0,45 s.
export const Burst = ({
  at,
  s = 220,
  color = collage.ivory,
}: {
  readonly at: number;
  readonly s?: number;
  readonly color?: string;
}) => {
  const p = useTween()(at, at + 0.45, 0, 1, ease.out);
  if (p <= 0 || p >= 1)
    return <div style={{ width: s, height: s, flex: "none" }} />;
  return (
    <svg
      width={s}
      height={s}
      viewBox="-50 -50 100 100"
      style={{ flex: "none", opacity: 1 - p }}
    >
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        const r0 = 14 + 22 * p,
          r1 = r0 + 14 * (1 - p) + 4;
        return (
          <line
            key={i}
            x1={Math.cos(a) * r0}
            y1={Math.sin(a) * r0}
            x2={Math.cos(a) * r1}
            y2={Math.sin(a) * r1}
            stroke={color}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
};
