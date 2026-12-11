// intro-floor-bunching · FloorBunching · 5s · 1080×1080
// Thanh sàn quét ngang qua các cột việc làm theo mức lương: khối dưới sàn bay lên đáp vào cột ngay trên sàn, hai bộ đếm gần bằng nhau.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { useCurrentFrame, useVideoConfig } from "remotion";
import { mau, tab } from "../chung";
import { dur, ease, useTween } from "../../motion";
import { box, collage, CollageBoard, CollageStage, CollageTitle, paperSurface } from "./collage";

type Props = {
  readonly data?: {
    readonly title?: string;
    readonly bins?: readonly number[];
    readonly floor?: number;
    readonly lostLabel?: string;
    readonly gainLabel?: string;
  };
};

const gold = `color-mix(in srgb, ${mau.series[0]} 62%, ${collage.paper})`;
const W = 924;
const GAP = 14;
const BH = 32;
const BGAP = 4;
const IN_AT = dur.quick;
const SWEEP_AT = 0.9;
const FLY_AT = SWEEP_AT + dur.slow + 0.2;
const STAGGER = 0.05;
const FLY = 0.6;

export const FloorBunching = ({ data = {} }: Props) => {
  const k = useTween();
  const t = useCurrentFrame() / useVideoConfig().fps;
  const bins = (data.bins ?? [3, 4, 5, 6, 5, 4, 3, 2]).map((v) => Math.max(0, Math.round(v)));
  const n = bins.length;
  const floor = Math.min(Math.max(1, data.floor ?? 3), n - 2);
  const col = (W - GAP * (n - 1)) / n;
  const moved = bins.slice(0, floor).reduce((a, b) => a + b, 0);
  const half = Math.ceil(moved / 2);
  const end = FLY_AT + moved * STAGGER + FLY;
  const hold = end + dur.base;
  const sweep = k(SWEEP_AT, SWEEP_AT + dur.slow, 0, floor * (col + GAP) - GAP / 2, ease.inOut);
  const landed = Array.from({ length: moved }, (_, g) => t >= FLY_AT + g * STAGGER + FLY).filter(Boolean).length;
  const count = (label: string, sign: string, flex: number) => (
    <div style={{ flex, textAlign: "center", fontFamily: collage.serif, fontWeight: 700, fontSize: 44, lineHeight: 1.2, color: collage.ivory, opacity: k(FLY_AT, FLY_AT + dur.base), ...tab }}>
      {label} {sign}
      {landed}
    </div>
  );
  let g = 0;

  return (
    <CollageStage len={hold} primary={collage.blue}>
      <CollageBoard name="Thanh sàn dồn việc làm" primary={collage.blue}>
        {data.title === "" ? null : <CollageTitle>{data.title ?? "Việc dưới sàn đi đâu?"}</CollageTitle>}
        <div style={{ ...box(78, data.title === "" ? 190 : 300, W, 700), display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", gap: GAP }}>
            {count(data.lostLabel ?? "Mất", "−", floor)}
            {count(data.gainLabel ?? "Thêm", "+", n - floor)}
          </div>
          <div style={{ position: "relative", flex: 1, display: "flex", alignItems: "flex-end", gap: GAP }}>
            {bins.map((b, c) => (
              <div key={c} style={{ flex: 1, display: "flex", flexDirection: "column-reverse", gap: BGAP }}>
                {Array.from({ length: b }, (_, j) => {
                  const a = IN_AT + (c + j) * 0.03;
                  let x = 0;
                  let y = 0;
                  let tint = 0;
                  if (c < floor) {
                    const id = g++;
                    const d = id < half ? floor : floor + 1;
                    const slot = bins[d] + (id < half ? id : id - half);
                    const p = k(FLY_AT + id * STAGGER, FLY_AT + id * STAGGER + FLY, 0, 1, ease.inOut);
                    x = (d - c) * (col + GAP) * p;
                    y = -(slot - j) * (BH + BGAP) * p - 80 * Math.sin(Math.PI * p);
                    tint = p;
                  }
                  return (
                    <div
                      key={j}
                      style={{
                        ...paperSurface(`color-mix(in srgb, ${gold} ${100 * tint}%, ${collage.paper})`),
                        height: BH,
                        opacity: k(a, a + dur.quick),
                        transform: `translate(${x}px, ${y}px)`,
                        filter: collage.shadow,
                      }}
                    />
                  );
                })}
              </div>
            ))}
            <div style={{ position: "absolute", left: sweep - 5, top: 0, bottom: 0, width: 10, background: collage.red, opacity: k(SWEEP_AT, SWEEP_AT + dur.quick) }} />
          </div>
        </div>
      </CollageBoard>
    </CollageStage>
  );
};
