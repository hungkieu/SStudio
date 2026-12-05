// neon-hub · NeonHub · 5s · 1080×1080
// Thẻ trung tâm hiện trước, các thẻ quanh nảy vào, nét đứt neon vẽ từ tâm tới từng thẻ, chấm chạy về tâm, tâm bật glow.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md, phong cách: neon/STYLE.md
import { useCurrentFrame, useVideoConfig } from "remotion";
import { dur, ease, stagger, useTween } from "../../motion";
import { BODY, CardLabel, DashPath, NeonCard, NeonIcon, type NeonIconName, NeonStage, neon, neonGlow } from "./neon";

type Node = { readonly icon: NeonIconName; readonly label?: string };
type Props = {
  readonly data?: {
    readonly title?: string;
    readonly center?: Node;
    readonly nodes?: readonly Node[]; // 1–8 thẻ, xếp theo thứ tự ô SLOTS
  };
};

// Lưới 3×3 lấp kín vùng thân: 3·220 + 2·130 = 920, 3·220 + 2·86 = 832.
const CELL = 220;
const GX = 130;
const GY = 86;
const SLOTS: readonly (readonly [number, number])[] = [
  [1, 0], [0, 1], [2, 1], [0, 2], [2, 2], [0, 0], [2, 0], [1, 2],
];
const cx = (c: number) => c * (CELL + GX) + CELL / 2;
const cy = (r: number) => r * (CELL + GY) + CELL / 2;
const CENTER_SCALE = 1.12;

const T_NODE = 0.45; // thẻ quanh bắt đầu nảy
const T_LINE = 1.3; // nét đầu tiên bắt đầu vẽ
const LINE_GAP = 0.22;
const T_FLOW_END = 3.5;
const T_ON = 3.3; // tâm bật glow

const DEFAULT_NODES: readonly Node[] = Array.from({ length: 5 }, () => ({ icon: "person" as const }));

export const NeonHub = ({ data = {} }: Props) => {
  const k = useTween();
  const t = useCurrentFrame() / useVideoConfig().fps;
  const center = data.center ?? { icon: "flow", label: "Thanh khoản" };
  const nodes = (data.nodes ?? DEFAULT_NODES).slice(0, SLOTS.length);
  const on = k(T_ON, T_ON + 0.4);

  // Điểm nét chạm mép thẻ: đi từ tâm theo hướng nối, dừng ở mép hình vuông (+8px hở).
  const edge = (fx: number, fy: number, tx: number, ty: number, half: number) => {
    const dx = tx - fx;
    const dy = ty - fy;
    const m = (half + 8) / Math.max(Math.abs(dx), Math.abs(dy));
    return [fx + dx * m, fy + dy * m] as const;
  };

  return (
    <NeonStage title={data.title ?? "Dòng tiền đi qua đâu?"}>
      <svg width={BODY.w} height={BODY.h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {nodes.map((_, i) => {
          const [c, r] = SLOTS[i];
          const [x1, y1] = edge(cx(1), cy(1), cx(c), cy(r), (CELL / 2) * CENTER_SCALE);
          const [x2, y2] = edge(cx(c), cy(r), cx(1), cy(1), CELL / 2);
          const start = T_LINE + i * LINE_GAP;
          const p = k(start, start + dur.slow, 0, 1, ease.inOut);
          // Chấm chạy từ thẻ về tâm sau khi nét nối xong, tắt dần trước khi giữ yên.
          const flowOn = k(start + dur.slow, start + dur.slow + 0.2) * (1 - k(T_FLOW_END - 0.3, T_FLOW_END));
          return (
            <g key={i}>
              <DashPath id={`hub-${i}`} d={`M${x1} ${y1} L${x2} ${y2}`} p={p} color={neon.hot} width={4} dash="12 10" />
              {flowOn > 0
                ? [0, 1, 2].map((j) => {
                    const u = (((t - start - dur.slow) / 0.9 + j / 3) % 1 + 1) % 1;
                    return (
                      <circle
                        key={j}
                        cx={x2 + (x1 - x2) * u}
                        cy={y2 + (y1 - y2) * u}
                        r={7}
                        fill={neon.hot}
                        opacity={flowOn * Math.sin(Math.PI * u)}
                        style={{ filter: neonGlow() }}
                      />
                    );
                  })
                : null}
            </g>
          );
        })}
      </svg>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(3, ${CELL}px)`,
          gridTemplateRows: `repeat(3, ${CELL}px)`,
          columnGap: GX,
          rowGap: GY,
        }}
      >
        <div style={{ gridColumn: 2, gridRow: 2, opacity: k(0.1, 0.35), transform: `scale(${CENTER_SCALE * k(0.1, 0.1 + dur.base, 0.7, 1, ease.pop)})` }}>
          <NeonCard size={CELL} on={on}>
            <NeonIcon name={center.icon} size={center.label ? 112 : 130} />
            {center.label ? <CardLabel>{center.label}</CardLabel> : null}
          </NeonCard>
        </div>
        {nodes.map((node, i) => {
          const [c, r] = SLOTS[i];
          const at = T_NODE + i * stagger * 2;
          return (
            <div
              key={i}
              style={{
                gridColumn: c + 1,
                gridRow: r + 1,
                opacity: k(at, at + 0.2),
                transform: `scale(${k(at, at + dur.base, 0.6, 1, ease.pop)})`,
              }}
            >
              <NeonCard size={CELL}>
                <NeonIcon name={node.icon} size={node.label ? 104 : 120} />
                {node.label ? <CardLabel>{node.label}</CardLabel> : null}
              </NeonCard>
            </div>
          );
        })}
      </div>
    </NeonStage>
  );
};
