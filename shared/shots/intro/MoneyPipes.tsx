// intro-money-pipes · MoneyPipes · 5s · 1080×1080
// Túi tiền mọc ra 2–5 ống giấy, tiền chảy dày mỏng theo trọng số, có thể làm sáng một ống.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { Img, useCurrentFrame, useVideoConfig } from "remotion";
import { mau } from "../chung";
import { dur, ease, usePop, useTween } from "../../motion";
import { box, collage, CollageBoard, CollageStage, CollageTitle, paperSurface } from "./collage";
import bag from "../../assets/img/tui-tien.png";
import price from "../../assets/img/bang-gia.png";
import bank from "../../assets/img/quay-ngan-hang.png";
import clock from "../../assets/img/dong-ho.png";
import lock from "../../assets/img/khoa.png";
import ledger from "../../assets/img/so-ghi-chep.png";

type Item = { readonly label: string; readonly weight: number; readonly icon?: string };
type Props = {
  readonly data?: {
    readonly title?: string;
    readonly items?: readonly Item[];
    readonly focus?: number;
    readonly source?: string;
  };
};

const ITEMS: readonly Item[] = [
  { label: "Giá", weight: 1, icon: price },
  { label: "Lãi", weight: 0.8, icon: bank },
  { label: "Giờ làm", weight: 0.8, icon: clock },
  { label: "Cho nghỉ", weight: 0.3, icon: lock },
  { label: "Phi chính thức", weight: 0.3, icon: ledger },
];
const gold = `color-mix(in srgb, ${mau.series[0]} 62%, ${collage.paper})`;
const W = 960;
const GAP = 20;
const H = 300;
const BAG_AT = dur.quick;
const PIPE_AT = BAG_AT + dur.base;
const FLOW_AT = PIPE_AT + dur.slow + 0.3;
const FOCUS_AT = FLOW_AT + dur.slow + dur.base;
const HOLD_AT = FOCUS_AT + dur.base;

export const MoneyPipes = ({ data = {} }: Props) => {
  const k = useTween();
  const pop = usePop();
  const t = useCurrentFrame() / useVideoConfig().fps;
  const items = (data.items ?? ITEMS).slice(0, 5);
  const n = items.length;
  const col = (W - GAP * (n - 1)) / n;
  const flow = k(FLOW_AT, FLOW_AT + dur.base);
  const focus = data.focus;
  const dim = focus === undefined ? 0 : k(FOCUS_AT, FOCUS_AT + dur.base);
  const alpha = (i: number) => (i === focus ? 1 : 1 - 0.7 * dim);

  return (
    <CollageStage len={HOLD_AT}>
      <CollageBoard name="Túi tiền chia ống">
        {data.title === "" ? null : <CollageTitle>{data.title ?? "Tiền tăng lương đi đâu?"}</CollageTitle>}
        <div style={{ ...box(60, data.title === "" ? 160 : 270, W, 760), display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Img
            src={data.source ?? bag}
            style={{ width: 170, height: 170, objectFit: "contain", filter: collage.shadow, opacity: k(BAG_AT, BAG_AT + dur.base), transform: `scale(${k(BAG_AT, BAG_AT + dur.base, 0.7, 1)})` }}
          />
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ marginTop: -20 }}>
            {items.map((it, i) => {
              const cx = i * (col + GAP) + col / 2;
              const d = `M${W / 2} 0 C${W / 2} ${H / 2}, ${cx} ${H / 2}, ${cx} ${H}`;
              const a = PIPE_AT + i * 0.08;
              const wgt = Math.max(0, Math.min(1, it.weight));
              const grow = k(a, a + dur.slow, 0, 1, ease.inOut);
              // grow = 0 thì không vẽ: nét độ dài 0 với đầu tròn vẫn để lại chấm ở cuối ống.
              return grow <= 0 ? null : (
                <g key={i} opacity={alpha(i)}>
                  <path d={d} pathLength={1} fill="none" stroke={collage.paper} strokeWidth={18 + 30 * wgt} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - grow} />
                  <path d={d} pathLength={1} fill="none" stroke={gold} strokeWidth={4 + 22 * wgt} strokeLinecap="round" strokeDasharray="0.05 0.07" strokeDashoffset={-t * 0.35} opacity={flow} />
                </g>
              );
            })}
          </svg>
          <div style={{ display: "flex", gap: GAP, width: W }}>
            {items.map((it, i) => {
              const a = PIPE_AT + dur.slow + i * 0.08;
              return (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: k(a, a + dur.base) * alpha(i), transform: `scale(${i === focus ? pop(FOCUS_AT, 1.18) : 1})` }}>
                  <div style={{ ...paperSurface(), width: 130, height: 130, display: "flex", alignItems: "center", justifyContent: "center", filter: collage.shadow }}>
                    {it.icon ? <Img src={it.icon} style={{ width: 104, height: 104, objectFit: "contain" }} /> : null}
                  </div>
                  <div style={{ fontFamily: collage.serif, fontWeight: 700, fontSize: 44, lineHeight: 1.15, color: collage.ivory, textAlign: "center" }}>{it.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </CollageBoard>
    </CollageStage>
  );
};
