// chart-bar · BarChart · 5s · 1080×1080
// Cột mọc lần lượt từ đáy, số trên đỉnh đếm lên; sau đó các cột khác mờ, cột cao nhất đổi màu, nảy và hiện dòng "Cao nhất: …".
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { interpolateColors } from "remotion";
import { usePop, useTween } from "../../motion";
import { Khung, mau, so, tab, X0, Y0, Y1 } from "../chung";

type Props = {
  title?: string;
  sub?: string;
  data?: { label: string; value: number }[];
  unit?: string;
  color?: string;
  highlight?: string;
};

const XR = 1000; // không có cột giá bên phải nên cột dùng gần hết bề ngang
const T0 = 0.4;
const GAP = 0.12;
const GROW = 0.7;

export const BarChart: React.FC<Props> = ({
  title = "Lượng mua theo tháng",
  sub = "đơn vị: tấn",
  data = [42, 58, 35, 71, 64, 90, 77].map((value, i) => ({
    label: `T${i + 1}`,
    value,
  })),
  unit = "tấn",
  color = mau.series[1],
  highlight: hl = mau.series[0],
}) => {
  const labels = data.map((x) => x.label);
  const values = data.map((x) => x.value);
  const k = useTween();
  const pop = usePop();
  const n = values.length;
  const max = Math.max(...values);
  const top = values.indexOf(max);
  const h = (v: number) => (v / (max * 1.15)) * (Y1 - Y0);
  const slot = (XR - X0) / n;
  const bw = slot * 0.6;
  const H = T0 + (n - 1) * GAP + GROW + 0.2; // lúc nhấn cột cao nhất
  const dim = k(H, H + 0.4);

  return (
    <Khung title={title} sub={sub}>
      <svg
        width={1080}
        height={1080}
        style={{ position: "absolute", inset: 0 }}
      >
        <line
          x1={X0}
          x2={X0 + (XR - X0) * k(0, 0.5)}
          y1={Y1}
          y2={Y1}
          stroke={mau.ink}
          strokeOpacity={0.25}
          strokeWidth={2}
        />
        {values.map((v, i) => {
          const a = T0 + i * GAP;
          const g = k(a, a + GROW);
          const cx = X0 + slot * (i + 0.5);
          const isTop = i === top;
          const bh = Math.max(0, h(v) * g);
          const s = isTop ? pop(H, 1.08, 0.5) : 1;
          return (
            <g key={i} opacity={isTop ? 1 : 1 - dim * 0.6}>
              <g
                style={{
                  transformBox: "fill-box",
                  transformOrigin: "bottom",
                  transform: `scale(${s})`,
                }}
              >
                <rect
                  x={cx - bw / 2}
                  y={Y1 - bh}
                  width={bw}
                  height={bh}
                  rx={8}
                  fill={
                    isTop ? interpolateColors(dim, [0, 1], [color, hl]) : color
                  }
                />
              </g>
              <text
                x={cx}
                y={Y1 - bh - 18}
                textAnchor="middle"
                fill={mau.ink}
                fontSize={34}
                fontWeight={700}
                opacity={k(a + 0.1, a + 0.4)}
                style={tab}
              >
                {so(v * g, 0)}
              </text>
              <text
                x={cx}
                y={Y1 + 44}
                textAnchor="middle"
                fill={mau.ink}
                fillOpacity={0.55}
                fontSize={28}
                opacity={k(a, a + 0.3)}
              >
                {labels[i]}
              </text>
            </g>
          );
        })}
      </svg>

      <div
        style={{
          position: "absolute",
          left: X0,
          top: Y1 + 80,
          fontSize: 48,
          fontWeight: 800,
          color: hl,
          opacity: dim,
          transform: `scale(${pop(H, 1.12, 0.45)})`,
          transformOrigin: "left center",
          ...tab,
        }}
      >
        Cao nhất: {labels[top]} · {so(max, 0)} {unit}
      </div>
    </Khung>
  );
};
