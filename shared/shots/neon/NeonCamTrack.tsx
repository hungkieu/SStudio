// neon-cam-track · NeonCamTrack · 5s · 1080×1080
// Camera lia: các thẻ nằm trên một mặt phẳng (rắn 2×2), camera bám đầu nét nối, dừng ở từng thẻ rồi lùi ra thấy cả chuỗi.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md, phong cách: neon/STYLE.md
import { ease, useTween } from "../../motion";
import { Camera, type CamKey, DashPath, NeonCard, NeonIcon, type NeonIconName, NeonStage, neon, useCamera } from "./neon";

type Step = { readonly icon: NeonIconName; readonly label: string };
type Props = {
  readonly data?: {
    readonly title?: string;
    readonly steps?: readonly Step[]; // 3–4 bước, đi theo chữ U: trái trên → phải trên → phải dưới → trái dưới
  };
};

const STEPS: readonly Step[] = [
  { icon: "bank", label: "Lãi suất tăng" },
  { icon: "dollar", label: "Vay đắt hơn" },
  { icon: "house", label: "Mua nhà chậm lại" },
  { icon: "chart", label: "Giá nhà đi ngang" },
];

// Thế giới 760×760: thẻ 300, khe 160. Lúc dừng zoom ZOOM, lúc lùi ra scale 1 thấy đủ 4 thẻ.
const CARD = 300;
const GAP = 160;
const WORLD = 2 * CARD + GAP;
const SLOTS: readonly (readonly [number, number])[] = [[0, 0], [1, 0], [1, 1], [0, 1]];
const center = (i: number) => SLOTS[i].map((c) => c * (CARD + GAP) + CARD / 2) as [number, number];
const ZOOM = 1.45;

const T_START = 0.25; // dừng ở thẻ đầu
const T_PULL = 3.55; // bắt đầu lùi ra
const T_OVER = 4.1; // đã thấy cả chuỗi, giữ tới hết
const MOVE = 0.45; // thời gian lia giữa hai thẻ

export const NeonCamTrack = ({ data = {} }: Props) => {
  const k = useTween();
  const steps = (data.steps ?? STEPS).slice(0, 4);
  const n = steps.length;
  const slot = (T_PULL - T_START) / n;
  const arrive = (i: number) => (i === 0 ? 0 : T_START + i * slot);

  const keys: CamKey[] = [];
  steps.forEach((_, i) => {
    const [x, y] = center(i);
    if (i > 0) keys.push([arrive(i) - MOVE, ...center(i - 1), ZOOM]);
    keys.push([arrive(i), x, y, ZOOM]);
  });
  keys.push([T_PULL, ...center(n - 1), ZOOM], [T_OVER, WORLD / 2, WORLD / 2, 1]);
  const cam = useCamera(keys);

  return (
    <NeonStage title={data.title ?? "Một chuỗi nguyên nhân"}>
      <Camera cam={cam}>
        <div style={{ position: "relative", width: WORLD, height: WORLD }}>
          <svg width={WORLD} height={WORLD} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            {steps.slice(1).map((_, j) => {
              const [ax, ay] = center(j);
              const [bx, by] = center(j + 1);
              const dx = Math.sign(bx - ax);
              const dy = Math.sign(by - ay);
              const off = CARD / 2 + 14;
              const [x1, y1, x2, y2] = [ax + dx * off, ay + dy * off, bx - dx * off, by - dy * off];
              // Nét vẽ đúng lúc camera lia, camera bám theo đầu nét.
              const p = k(arrive(j + 1) - MOVE, arrive(j + 1), 0, 1, ease.inOut);
              const tip = `${x2},${y2} ${x2 - dx * 18 - dy * 12},${y2 - dy * 18 - dx * 12} ${x2 - dx * 18 + dy * 12},${y2 - dy * 18 + dx * 12}`;
              return (
                <g key={j}>
                  <DashPath id={`track-${j}`} d={`M${x1} ${y1} L${x2} ${y2}`} p={p} color={neon.hot} width={5} dash="14 10" />
                  <polygon points={tip} fill={neon.hot} opacity={k(arrive(j + 1) - 0.08, arrive(j + 1))} />
                </g>
              );
            })}
          </svg>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(2, ${CARD}px)`, gridTemplateRows: `repeat(2, ${CARD}px)`, gap: GAP }}>
            {steps.map((st, i) => {
              const a = arrive(i);
              const leave = i < n - 1 ? arrive(i + 1) - MOVE : 99;
              const on = k(a - 0.15, a + 0.2) * (1 - 0.65 * k(leave, leave + 0.3));
              return (
                <div key={i} style={{ gridColumn: SLOTS[i][0] + 1, gridRow: SLOTS[i][1] + 1, opacity: i === 0 ? 1 : k(a - MOVE - 0.1, a - MOVE + 0.15) }}>
                  <NeonCard size={CARD} on={on} style={{ gap: 12 }}>
                    <div style={{ fontSize: 26, fontWeight: 800, lineHeight: 1.2, color: neon.hotDeep, letterSpacing: 2 }}>
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <NeonIcon name={st.icon} size={112} />
                    <div style={{ fontSize: 32, fontWeight: 800, lineHeight: 1.2, textAlign: "center", maxWidth: 260, textWrap: "balance", color: neon.ink }}>
                      {st.label}
                    </div>
                  </NeonCard>
                </div>
              );
            })}
          </div>
        </div>
      </Camera>
    </NeonStage>
  );
};
