// intro-paper-breakdown · PaperBreakdown · 5s · 1080×1080
// Bóc ba lớp nhãn giấy để lộ từng khoản, giữ tổng tiền ở trên.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { dur, ease, useTween } from "../../motion";
import { so, tab } from "../chung";
import {
  box,
  collage,
  CollageBoard,
  CollageStage,
  CollageTitle,
  lineClamp,
  paperSurface,
} from "./collage";

type Item = { readonly label: string; readonly value: number };
type Props = {
  readonly data?: {
    readonly title?: string;
    readonly unit?: string;
    readonly items?: readonly [Item, Item, Item];
  };
};

const ITEMS: readonly [Item, Item, Item] = [
  { label: "Tiền gốc", value: 120 },
  { label: "Tiền lãi", value: 22 },
  { label: "Phí", value: 8 },
];
const TAG_EDGE =
  "polygon(0 4%, 87% 0, 100% 26%, 99% 83%, 89% 98%, 0.6% 100%, 1% 62%)";
const LAYERS_AT = dur.slow + dur.base;
const HOLD_AT = LAYERS_AT + 2 * dur.base + dur.slow + dur.quick;
const format = (value: number) => so(value, Number.isInteger(value) ? 0 : 2);

export const PaperBreakdown = ({ data = {} }: Props) => {
  const k = useTween();
  const items = data.items ?? ITEMS;
  const total = items.reduce((sum, { value }) => sum + value, 0);
  const unit = data.unit ?? "triệu đồng";
  const reveal = k(dur.quick, dur.quick + dur.slow);

  return (
    <CollageStage len={HOLD_AT} primary={collage.blue}>
      <CollageBoard name="Nhãn tổng và ba lớp chi phí" primary={collage.blue}>
        <CollageTitle>{data.title ?? "Tổng tiền gồm những gì?"}</CollageTitle>
        {[2, 1, 0].map((i) => {
          const item = items[i];
          const at = LAYERS_AT + i * dur.base;
          const split = k(at, at + dur.slow, 0, 1, ease.inOut);
          return (
            <div
              key={i}
              style={{
                ...box(
                  141 + 16 * i * split,
                  346 + (183 + 137 * i) * split,
                  778,
                  121,
                ),
                opacity: reveal,
                transform: `rotate(${(-2 + i * 2) * split}deg)`,
                filter: collage.shadow,
              }}
            >
              <div
                style={{
                  ...box(0, 0, 778, 121),
                  ...paperSurface(i === 1 ? collage.paper : collage.ivory),
                  clipPath: TAG_EDGE,
                }}
              >
                <div
                  style={{
                    ...box(29, 46, 16, 29),
                    background: collage.blue,
                    transform: "rotate(4deg)",
                  }}
                />
                <div
                  style={{
                    ...box(64, 25, 371, 72),
                    ...lineClamp(2),
                    fontFamily: collage.serif,
                    fontWeight: 700,
                    fontSize: 36,
                    lineHeight: 0.98,
                    alignContent: "center",
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    ...box(471, 18, 2, 85),
                    borderLeft: "2px dashed " + collage.blue,
                    opacity: 0.56,
                  }}
                />
                <div
                  style={{
                    ...box(478, 29, 216, 60),
                    ...lineClamp(1),
                    ...tab,
                    textAlign: "right",
                    fontFamily: collage.serif,
                    fontWeight: 700,
                    fontSize: 51,
                    color: collage.blue,
                  }}
                >
                  {format(item.value)}
                </div>
              </div>
            </div>
          );
        })}
        <div
          style={{
            ...box(127, 305 - (1 - reveal) * 46, 799, 166),
            opacity: reveal,
            transform: "rotate(-2deg)",
            filter: collage.shadow,
          }}
        >
          <div
            style={{
              ...box(0, 0, 799, 166),
              ...paperSurface(),
              clipPath: TAG_EDGE,
            }}
          >
            <div
              style={{
                ...box(64, 55, 300, 75),
                fontFamily: collage.serif,
                fontWeight: 700,
                fontSize: 44,
              }}
            >
              Tổng
            </div>
            <div
              style={{
                ...box(315, 21, 376, 109),
                textAlign: "right",
                color: collage.blue,
                fontFamily: collage.serif,
                fontWeight: 700,
                lineHeight: 0.97,
              }}
            >
              <div style={{ ...lineClamp(1), ...tab, fontSize: 86 }}>
                {format(total)}
              </div>
              <div style={{ ...lineClamp(1), fontSize: 26 }}>{unit}</div>
            </div>
            <div
              style={{
                ...box(739, 69, 20, 20),
                borderRadius: "50%",
                backgroundColor: collage.blue,
              }}
            />
          </div>
        </div>
      </CollageBoard>
    </CollageStage>
  );
};
