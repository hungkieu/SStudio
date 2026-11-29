// chart-line · LineChart · 5s · 1080×1080
// Đường vẽ dần trái → phải, vùng dưới tô mờ theo, nhãn giá chạy trên đầu nét; cuối nét chấm toả vòng và hiện % thay đổi.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { random } from "remotion";
import { ease, usePop, useTween } from "../../motion";
import { Khung, mau, so, tab, X0, X1, Y0, Y1 } from "../chung";

type Props = {
  title?: string;
  sub?: string;
  n?: number;
  start?: number;
  seed?: string;
  decimals?: number;
  data?: number[];
  color?: string;
};

const makeLine = (n: number, start: number, seed: string) => {
  let p = start;
  return Array.from({ length: n }, (_, i) => {
    if (i > 0) p += (random(`${seed}-${i}`) - 0.4) * start * 0.012; // hơi nghiêng lên
    return p;
  });
};

const T0 = 0.5; // bắt đầu vẽ
const T1 = 3.8; // vẽ xong

export const LineChart: React.FC<Props> = ({
  title = "Giá vàng 30 ngày",
  sub = "triệu đồng/lượng",
  n: count = 30,
  start = 84,
  seed = "line",
  decimals: d = 1,
  data,
  color = mau.series[0],
}) => {
  const k = useTween();
  const pop = usePop();
  const { ink, up, down } = mau;

  const pts = data ?? makeLine(count, start, seed);
  const n = pts.length;
  const base = pts[0];
  const hi = Math.max(...pts);
  const lo = Math.min(...pts);
  const pad = (hi - lo) * 0.15;
  const y = (v: number) =>
    Y1 - ((v - (lo - pad)) / (hi - lo + 2 * pad)) * (Y1 - Y0);
  const x = (i: number) => X0 + (i / (n - 1)) * (X1 - X0);

  // Đầu nét: chạy đều theo trục x, giá nội suy giữa hai điểm.
  const p = k(T0, T1, 0, 1, ease.inOut);
  const hx = p * (n - 1);
  const i0 = Math.floor(hx);
  const i1 = Math.min(n - 1, i0 + 1);
  const hv = pts[i0] + (pts[i1] - pts[i0]) * (hx - i0);
  const head = [X0 + p * (X1 - X0), y(hv)];
  const drawn = [...pts.slice(0, i0 + 1).map((v, i) => [x(i), y(v)]), head];
  const line = "M" + drawn.map(([a, b]) => `${a},${b}`).join(" L");
  const area = `${line} L${head[0]},${Y1} L${X0},${Y1} Z`;
  const change = ((hv - base) / base) * 100;
  const ticks = Array.from(
    { length: 5 },
    (_, i) => lo - pad + ((hi - lo + 2 * pad) * (i + 0.5)) / 5,
  );
  const fill = `line-fill-${seed}`;

  return (
    <Khung title={title} sub={sub}>
      <svg
        width={1080}
        height={1080}
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id={fill} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity={0.35} />
            <stop offset="1" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>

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
            <text
              x={X1 + 24}
              y={y(v) + 10}
              fill={ink}
              // Nhãn trục ẩn khi nhãn giá (trên đầu nét) tới gần cột phải và ngang hàng
              fillOpacity={
                head[0] > X1 - 200
                  ? 0.45 *
                    Math.min(
                      1,
                      Math.max(0, (Math.abs(y(v) - (head[1] - 52)) - 46) / 24),
                    )
                  : 0.45
              }
              fontSize={28}
              style={tab}
            >
              {so(v, d)}
            </text>
          </g>
        ))}

        <g opacity={k(T0, T0 + 0.2)}>
          <path d={area} fill={`url(#${fill})`} />
          <path
            d={line}
            fill="none"
            stroke={color}
            strokeWidth={6}
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Vòng toả khi vẽ xong */}
          <circle
            cx={head[0]}
            cy={head[1]}
            r={k(T1, T1 + 0.8, 10, 56)}
            fill="none"
            stroke={color}
            strokeWidth={4}
            opacity={k(T1, T1 + 0.8, 0.7, 0)}
          />
          <circle
            cx={head[0]}
            cy={head[1]}
            r={11}
            fill={color}
            stroke={mau.bg}
            strokeWidth={4}
          />

          {/* Nhãn giá trên đầu nét */}
          <g
            transform={`translate(${head[0]} ${head[1] - 52}) scale(${pop(T1, 1.2, 0.5)})`}
          >
            <rect
              x={-80}
              y={-28}
              width={160}
              height={52}
              rx={10}
              fill={color}
            />
            <text
              x={0}
              y={10}
              textAnchor="middle"
              fill={mau.bg}
              fontSize={30}
              fontWeight={800}
              style={tab}
            >
              {so(hv, d)}
            </text>
          </g>
        </g>
      </svg>

      <div
        style={{
          position: "absolute",
          left: X0,
          top: Y1 + 40,
          fontSize: 68,
          fontWeight: 800,
          color: change >= 0 ? up : down,
          opacity: k(T1 - 0.1, T1 + 0.2),
          transform: `scale(${pop(T1, 1.15, 0.45)})`,
          transformOrigin: "left center",
          ...tab,
        }}
      >
        {change >= 0 ? "▲" : "▼"} {so(Math.abs(change), 2)}%
      </div>
    </Khung>
  );
};
