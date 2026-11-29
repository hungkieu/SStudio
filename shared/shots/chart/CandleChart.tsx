// chart-candle · CandleChart · 5s · 1080×1080
// Nến mọc lần lượt trái → phải, thẻ giá bám theo thân nến đang mọc, nến cuối nảy nhấn và hiện % thay đổi.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { usePop, useTween } from "../../motion";
import { Khung, mau, so, tab, X0, X1, Y0, Y1 } from "../chung";

type Props = {
  title?: string;
  sub?: string;
  n?: number;
  start?: number;
  seed?: string;
  data?: Candle[];
};

export type Candle = { o: number; c: number; h: number; l: number };

const makeCandles = (n: number, start: number, seed: string): Candle[] => {
  let p = start;
  const step = start * 0.004;
  return Array.from({ length: n }, (_, i) => {
    const o = p;
    const c = o + (random(`${seed}-c${i}`) - 0.42) * step * 2; // hơi nghiêng lên
    const h = Math.max(o, c) + random(`${seed}-h${i}`) * step;
    const l = Math.min(o, c) - random(`${seed}-l${i}`) * step;
    p = c;
    return { o, c, h, l };
  });
};

// Cột giá bên phải: X1 + 10 … X1 + 170.
const T0 = 0.4; // giây nến đầu tiên mọc
const GAP = 0.11; // giữa hai nến; cố ý dài hơn `stagger` vì đây là một lượt quét, không phải dàn chữ
const GROW = 0.45; // mỗi nến mọc trong bao lâu

export const CandleChart: React.FC<Props> = ({
  title = "Giá vàng thế giới",
  sub = "XAU/USD · khung 1 giờ",
  n: count = 28,
  start = 2650,
  seed = "candle",
  data,
}) => {
  const { up, down, ink } = mau;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = useTween();
  const pop = usePop();
  const t = f / fps;

  const candles = data ?? makeCandles(count, start, seed);
  const n = candles.length;
  const base = candles[0].o;
  const hi = Math.max(...candles.map((d) => d.h));
  const lo = Math.min(...candles.map((d) => d.l));
  const pad = (hi - lo) * 0.08;
  const y = (v: number) =>
    Y1 - ((v - (lo - pad)) / (hi - lo + 2 * pad)) * (Y1 - Y0);
  const slot = (X1 - X0) / n;
  const bw = slot * 0.62;

  // Nến đang mọc và giá hiện tại (chạy theo đỉnh thân nến đó).
  const cur = Math.max(0, Math.min(n - 1, Math.floor((t - T0) / GAP)));
  const curK = k(T0 + cur * GAP, T0 + cur * GAP + GROW);
  const price = candles[cur].o + (candles[cur].c - candles[cur].o) * curK;
  const curColor = candles[cur].c >= candles[cur].o ? up : down;
  const lastAt = T0 + (n - 1) * GAP + GROW; // nến cuối mọc xong
  const change = ((price - base) / base) * 100;

  const ticks = Array.from(
    { length: 5 },
    (_, i) => lo - pad + ((hi - lo + 2 * pad) * (i + 0.5)) / 5,
  );

  return (
    <Khung title={title} sub={sub}>
      <svg
        width={1080}
        height={1080}
        style={{ position: "absolute", inset: 0 }}
      >
        {ticks.map((v, i) => (
          <g key={i} opacity={k(0.05 + i * 0.05, 0.5 + i * 0.05)}>
            <line
              x1={X0}
              x2={X0 + (X1 - X0) * k(0.05 + i * 0.05, 0.6 + i * 0.05)}
              y1={y(v)}
              y2={y(v)}
              stroke={ink}
              strokeOpacity={0.1}
              strokeWidth={2}
            />
            {/* Nhãn trục mờ đi khi thẻ giá đi ngang qua, để hai số không đè nhau */}
            <text
              x={X1 + 24}
              y={y(v) + 10}
              fill={ink}
              fillOpacity={
                0.45 *
                Math.min(1, Math.max(0, (Math.abs(y(v) - y(price)) - 46) / 24))
              }
              fontSize={28}
              style={tab}
            >
              {so(v)}
            </text>
          </g>
        ))}

        {candles.map((d, i) => {
          const a = T0 + i * GAP;
          const g = k(a, a + GROW);
          if (g <= 0) return null;
          const color = d.c >= d.o ? up : down;
          const cx = X0 + slot * (i + 0.5);
          const yo = y(d.o);
          const yc = yo + (y(d.c) - yo) * g;
          const w = k(a + 0.08, a + GROW); // bấc vẽ ra sau thân một nhịp
          const mid = (yo + y(d.c)) / 2;
          const isLast = i === n - 1;
          return (
            <g key={i} opacity={k(a, a + 0.15)}>
              <line
                x1={cx}
                x2={cx}
                y1={mid + (y(d.h) - mid) * w}
                y2={mid + (y(d.l) - mid) * w}
                stroke={color}
                strokeWidth={3}
              />
              <rect
                x={cx - bw / 2}
                y={Math.min(yo, yc)}
                width={bw}
                height={Math.max(2, Math.abs(yc - yo))}
                rx={3}
                fill={color}
                style={
                  isLast
                    ? {
                        transformBox: "fill-box",
                        transformOrigin: "center",
                        transform: `scale(${pop(lastAt, 1.25, 0.5)})`,
                      }
                    : undefined
                }
              />
            </g>
          );
        })}

        {/* Đường giá hiện tại + thẻ giá trên cột phải */}
        <g opacity={k(T0, T0 + 0.25)}>
          <line
            x1={X0}
            x2={X1}
            y1={y(price)}
            y2={y(price)}
            stroke={curColor}
            strokeWidth={2}
            strokeDasharray="10 10"
            strokeOpacity={0.7}
          />
          <g
            transform={`translate(${X1 + 10} ${y(price)}) scale(${pop(lastAt, 1.2, 0.5)})`}
          >
            <rect
              x={0}
              y={-26}
              width={160}
              height={52}
              rx={8}
              fill={curColor}
            />
            <text
              x={80}
              y={11}
              textAnchor="middle"
              fill="#fff"
              fontSize={30}
              fontWeight={700}
              style={tab}
            >
              {so(price)}
            </text>
          </g>
        </g>
      </svg>

      {/* Kết: % thay đổi hiện khi nến cuối mọc xong */}
      <div
        style={{
          position: "absolute",
          left: X0,
          top: Y1 + 40,
          fontSize: 68,
          fontWeight: 800,
          color: change >= 0 ? up : down,
          opacity: k(lastAt - 0.1, lastAt + 0.2),
          transform: `scale(${pop(lastAt, 1.15, 0.45)})`,
          transformOrigin: "left center",
          ...tab,
        }}
      >
        {change >= 0 ? "▲" : "▼"} {so(Math.abs(change), 2)}%
      </div>
    </Khung>
  );
};
