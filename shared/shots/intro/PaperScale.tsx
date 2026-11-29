// intro-paper-scale · PaperScale · 5s · 1080×1080
// Hai thẻ giấy rơi lên đĩa cân, cán cân lắc rồi nghiêng về phía có giá trị lớn hơn.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { dur, ease, useTween } from "../../motion";
import { so, tab } from "../chung";
import {
  box,
  collage,
  CollageBoard,
  CollagePhoto,
  CollageStage,
  CollageTitle,
  lineClamp,
  paperSurface,
} from "./collage";

type Item = {
  readonly label: string;
  readonly value: number;
  readonly photo?: string;
  readonly photoPosition?: string;
};

type Props = {
  readonly data?: {
    readonly title?: string;
    readonly unit?: string;
    readonly items?: readonly [Item, Item];
  };
};

const DEMO = [
  { label: "Phương án A", value: 24 },
  { label: "Phương án B", value: 36 },
] as const;
const DROP_AT = dur.base + dur.quick;
const GAP = dur.base;
const TILT_AT = DROP_AT + GAP + dur.slow;
const HOLD_AT = TILT_AT + dur.slow + 2 * dur.base;
const CENTER = { x: 540, y: 506 };
const ARM = 270;
const ROPE = 246;
const compact = new Intl.NumberFormat("vi-VN", {
  notation: "compact",
  maximumSignificantDigits: 4,
});

export const PaperScale = ({ data = {} }: Props) => {
  const k = useTween();
  const items: readonly [Item, Item] = data.items ?? DEMO;
  const values = items.map(({ value }) => (Number.isFinite(value) ? value : 0));
  const largest = Math.max(...values.map(Math.abs), 1);
  const difference = values[1] / largest - values[0] / largest;
  const tilt =
    Math.sign(difference) * (9 + 6 * Math.min(Math.abs(difference), 1));
  const swing = k(TILT_AT, TILT_AT + dur.slow + dur.base, 0, 1, ease.out);
  const angle =
    ((tilt * swing + 9 * Math.sin(swing * 2 * Math.PI) * (1 - swing)) *
      Math.PI) /
    180;
  const anchors = [-1, 1].map((sign) => ({
    x: CENTER.x + sign * ARM * Math.cos(angle),
    y: CENTER.y + sign * ARM * Math.sin(angle),
  }));

  return (
    <CollageStage len={HOLD_AT}>
      <CollageBoard name="Bàn cân giấy">
        <CollageTitle>{data.title ?? "So hai phương án"}</CollageTitle>
        <div
          style={{
            ...box(419, 489, 242, 340),
            ...paperSurface(collage.paper),
            clipPath: "polygon(48% 0, 54% 3%, 98% 97%, 71% 100%, 0 98%)",
          }}
        />
        <div
          style={{
            ...box(405, 805, 270, 51),
            ...paperSurface(),
            clipPath: "polygon(1% 0, 100% 8%, 98% 98%, 1% 100%)",
          }}
        />
        <svg
          width={1080}
          height={1080}
          style={{ position: "absolute", inset: 0 }}
        >
          <line
            x1={anchors[0].x}
            y1={anchors[0].y}
            x2={anchors[1].x}
            y2={anchors[1].y}
            stroke={collage.ivory}
            strokeWidth={26}
            strokeLinecap="square"
          />
          <circle
            cx={CENTER.x}
            cy={CENTER.y}
            r={13}
            fill={collage.red}
            stroke={collage.ivory}
            strokeWidth={5}
          />
          {anchors.map(({ x, y }, i) => (
            <path
              key={i}
              d={`M${x - 121},${y + ROPE} L${x},${y} L${x + 121},${y + ROPE}`}
              stroke={collage.paper}
              strokeWidth={4}
              fill="none"
            />
          ))}
        </svg>
        {items.map((item, i) => {
          const { x, y } = anchors[i];
          const at = DROP_AT + i * GAP;
          const land = k(at, at + dur.slow, 0, 1, ease.inOut);
          const cardHeight = item.photo ? 169 : 145;
          const value = values[i];
          const formatted =
            Number.isInteger(value) && Math.abs(value) < 1_000_000
              ? so(value, 0)
              : compact.format(value);

          return (
            <div key={i}>
              <div
                style={{
                  ...box(
                    x - 110,
                    y + ROPE - cardHeight - (1 - land) * 610,
                    220,
                    cardHeight,
                  ),
                  rotate: `${(i === 0 ? -5 : 5) * land}deg`,
                  filter: collage.shadow,
                  opacity: k(at, at + dur.quick),
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    ...paperSurface(),
                    clipPath:
                      "polygon(0 8%, 31% 1%, 55% 4%, 94% 0%, 100% 84%, 94% 99%, 67% 96%, 1% 100%)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {item.photo ? (
                    <div
                      style={{
                        width: 183,
                        height: 86,
                        overflow: "hidden",
                        marginBottom: 5,
                      }}
                    >
                      <CollagePhoto
                        src={item.photo}
                        position={item.photoPosition}
                      />
                    </div>
                  ) : null}
                  <div
                    style={{
                      ...tab,
                      fontFamily: collage.serif,
                      fontWeight: 700,
                      color: collage.red,
                      maxWidth: 193,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      fontSize: Math.min(
                        item.photo ? 46 : 76,
                        290 / Math.max(4, formatted.length),
                      ),
                      letterSpacing: -1.5,
                    }}
                  >
                    {formatted}
                  </div>
                  <div style={{ fontSize: 19, ...lineClamp(1), maxWidth: 177 }}>
                    {data.unit ?? "điểm"}
                  </div>
                </div>
              </div>
              <div
                style={{
                  ...box(x - 132, y + ROPE - 1, 264, 55),
                  ...paperSurface(collage.paper),
                  clipPath:
                    "polygon(0 0, 34% 4%, 73% 0, 100% 2%, 90% 84%, 71% 100%, 21% 98%, 9% 78%)",
                  filter: collage.shadow,
                }}
              />
              <div
                style={{
                  ...box(i === 0 ? 92 : 674, 927, 314, 83),
                  color: collage.ivory,
                  textAlign: "center",
                  fontFamily: collage.serif,
                  fontSize: 34,
                  fontWeight: 700,
                  lineHeight: 1.1,
                  ...lineClamp(2),
                }}
              >
                {item.label}
              </div>
            </div>
          );
        })}
      </CollageBoard>
    </CollageStage>
  );
};
