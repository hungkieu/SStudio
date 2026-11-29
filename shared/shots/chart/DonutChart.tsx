// chart-donut · DonutChart · 5s · 1080×1080
// Vòng donut vẽ liền theo chiều kim đồng hồ, chú thích hiện theo từng phần; cuối cùng phần đầu mảng dày lên, giữa vòng hiện tỷ trọng.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { ease, usePop, useTween } from "../../motion";
import { Khung, mau, so, tab } from "../chung";

type Item = { label: string; value: number };
type Props = { title?: string; sub?: string; data?: Item[] };

const CX = 330;
const CY = 590;
const R = 200;
const SW = 90;
const C = 2 * Math.PI * R;
const T0 = 0.5;
const T1 = 2.6; // vẽ xong vòng
const H = T1 + 0.2; // nhấn phần lớn nhất

export const DonutChart: React.FC<Props> = ({
  title = "Cơ cấu danh mục",
  sub = "tỷ trọng theo giá trị",
  data: items = [
    { label: "Vàng", value: 40 },
    { label: "Cổ phiếu", value: 30 },
    { label: "Tiền gửi", value: 20 },
    { label: "Crypto", value: 10 },
  ],
}) => {
  const k = useTween();
  const pop = usePop();
  const total = items.reduce((a, b) => a + b.value, 0);
  const frac = items.map((d) => d.value / total);
  const starts = frac.map((_, i) =>
    frac.slice(0, i).reduce((a, b) => a + b, 0),
  );
  const p = k(T0, T1, 0, 1, ease.inOut);
  const dim = k(H, H + 0.4);
  const gap = 6; // px giữa hai phần

  return (
    <Khung title={title} sub={sub}>
      <svg
        width={1080}
        height={1080}
        style={{ position: "absolute", inset: 0 }}
      >
        <circle
          cx={CX}
          cy={CY}
          r={R}
          fill="none"
          stroke={mau.muted}
          strokeOpacity={0.5}
          strokeWidth={SW}
          opacity={k(0.1, 0.5)}
        />
        {items.map((_, i) => {
          const shown = Math.min(frac[i], Math.max(0, p - starts[i])); // phần đã vẽ của mảnh này
          const len = Math.max(0, shown * C - gap);
          const main = i === 0;
          return (
            <circle
              key={i}
              cx={CX}
              cy={CY}
              r={R}
              fill="none"
              stroke={mau.series[i % mau.series.length]}
              strokeWidth={main ? SW + 26 * dim * pop(H, 1.3, 0.5) : SW}
              strokeDasharray={`${len} ${C}`}
              transform={`rotate(${-90 + starts[i] * 360} ${CX} ${CY})`}
              opacity={main ? 1 : 1 - dim * 0.55}
            />
          );
        })}
      </svg>

      {/* Giữa vòng: tỷ trọng phần được nhấn */}
      <div
        style={{
          position: "absolute",
          left: CX - 150,
          top: CY - 70,
          width: 300,
          textAlign: "center",
          opacity: dim,
          transform: `scale(${pop(H, 1.15, 0.45)})`,
        }}
      >
        <div
          style={{
            fontSize: 84,
            fontWeight: 800,
            lineHeight: 1,
            color: mau.series[0],
            ...tab,
          }}
        >
          {so(frac[0] * 100, 0)}%
        </div>
        <div style={{ fontSize: 34, opacity: 0.7, marginTop: 8 }}>
          {items[0].label}
        </div>
      </div>

      {/* Chú thích: mỗi dòng hiện khi nét vẽ tới mảnh của nó, % đếm theo phần đã vẽ */}
      {items.map((d, i) => {
        const at = T0 + starts[i] * (T1 - T0);
        const shown = Math.min(frac[i], Math.max(0, p - starts[i]));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 640,
              width: 360,
              top: CY - (items.length * 90) / 2 + i * 90,
              display: "flex",
              alignItems: "center",
              gap: 20,
              fontSize: 38,
              opacity: k(at, at + 0.3) * (i === 0 ? 1 : 1 - dim * 0.5),
              transform: `translateX(${k(at, at + 0.4, 30, 0)}px)`,
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: 8,
                background: mau.series[i % mau.series.length],
                flex: "none",
              }}
            />
            <div style={{ flex: 1 }}>{d.label}</div>
            <div style={{ fontWeight: 700, ...tab }}>{so(shown * 100, 0)}%</div>
          </div>
        );
      })}
    </Khung>
  );
};
