// intro-coin-stacks · CoinStacks · 5s · 1080×1080
// Người giấy đứng giữa hai chồng xu: chồng lương cao dần từng nấc, vượt mốc chồng "mang về" thì đổi đỏ và người mờ đi.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { useCurrentFrame, useVideoConfig } from "remotion";
import { mau } from "../chung";
import { dur, usePop, useTween } from "../../motion";
import { box, collage, CollageBoard, CollageStage, CollageTitle } from "./collage";
import { PaperPerson } from "./paperPerson";

type Props = {
  readonly data?: {
    readonly title?: string;
    readonly earn?: number;
    readonly wages?: readonly number[];
    readonly earnLabel?: string;
    readonly wageLabel?: string;
  };
};

const gold = `color-mix(in srgb, ${mau.series[0]} 62%, ${collage.paper})`;
const IN_AT = dur.quick;
const STEP_AT = 1.6;
const STEP_GAP = 0.8;

const Coin = ({ fill, dashed = false, style }: { readonly fill: string; readonly dashed?: boolean; readonly style?: React.CSSProperties }) => (
  <div
    style={{
      width: 170,
      height: 40,
      marginTop: -14,
      borderRadius: "50%",
      boxSizing: "border-box",
      background: dashed ? "transparent" : fill,
      border: dashed ? `3px dashed ${collage.ivory}` : `3px solid ${collage.ink}`,
      opacity: dashed ? 0.55 : 1,
      ...style,
    }}
  />
);

const Label = ({ children }: { readonly children: string }) => (
  <div style={{ fontFamily: collage.serif, fontWeight: 700, fontSize: 40, lineHeight: 1.2, color: collage.ivory }}>{children}</div>
);

export const CoinStacks = ({ data = {} }: Props) => {
  const k = useTween();
  const pop = usePop();
  const t = useCurrentFrame() / useVideoConfig().fps;
  const earn = Math.max(1, Math.round(data.earn ?? 8));
  const wages = (data.wages ?? [6, 7, 9]).slice(0, 3).map((v) => Math.max(0, Math.round(v)));
  const at = wages.map((_, i) => (i ? STEP_AT + (i - 1) * STEP_GAP : 0));
  const idx = at.filter((a, i) => i > 0 && t >= a).length;
  const wage = wages[idx];
  const over = wages.findIndex((v) => v > earn);
  const overAt = over > 0 ? at[over] + dur.base : 99;
  const fade = k(overAt, overAt + dur.slow);
  const hold = Math.max(at[at.length - 1] + dur.base, over > 0 ? overAt + dur.slow : 0);
  const slots = Math.max(earn, ...wages);

  return (
    <CollageStage len={hold} primary={collage.blue}>
      <CollageBoard name="Hai chồng xu" primary={collage.blue}>
        {data.title === "" ? null : <CollageTitle>{data.title ?? "Thuê thêm người có lời không?"}</CollageTitle>}
        <div style={{ ...box(60, data.title === "" ? 100 : 300, 960, 700), display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 70, paddingBottom: 40, boxSizing: "border-box" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column-reverse", alignItems: "center", paddingTop: 14 }}>
              {Array.from({ length: earn }, (_, i) => {
                const a = IN_AT + i * 0.04;
                return <Coin key={i} fill={gold} style={{ opacity: k(a, a + dur.quick), transform: `translateY(${k(a, a + dur.base, -50, 0)}px)` }} />;
              })}
            </div>
            <Label>{data.earnLabel ?? "Mang về"}</Label>
          </div>
          <div style={{ paddingBottom: 72, opacity: 1 - 0.65 * fade, transform: `translateY(${40 * fade}px) scale(${over > 0 && idx >= over ? 1 : pop(at[idx] || 99, 1.06)})` }}>
            <PaperPerson height={300} color={collage.red} seed={3} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column-reverse", alignItems: "center", paddingTop: 14 }}>
              {Array.from({ length: slots }, (_, i) => {
                if (i >= wage) return <Coin key={i} fill={gold} dashed style={{ visibility: i < earn ? "visible" : "hidden" }} />;
                const first = i < wages[0];
                const a = first ? 0.6 + i * 0.04 : (at.find((x, j) => j > 0 && wages[j] > i) ?? 0) + (i - wages[0]) * 0.03;
                const red = i >= earn ? fade : 0;
                return (
                  <Coin
                    key={i}
                    fill={`color-mix(in srgb, ${collage.red} ${100 * red}%, ${gold})`}
                    style={{ opacity: k(a, a + dur.quick), transform: `translateY(${k(a, a + dur.base, -50, 0)}px)` }}
                  />
                );
              })}
            </div>
            <Label>{data.wageLabel ?? "Lương"}</Label>
          </div>
        </div>
      </CollageBoard>
    </CollageStage>
  );
};
