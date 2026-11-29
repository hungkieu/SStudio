// intro-pull-pin · PullPin · 5s · 1080×1080
// Rút chốt giấy khỏi đế, ba khối đổ lần lượt.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { dur, ease, useTween } from "../../motion";
import {
  box,
  collage,
  CollageBoard,
  CollageStage,
  CollageTitle,
  lineClamp,
  paperSurface,
} from "./collage";

type Props = {
  readonly data?: {
    readonly title?: string;
    readonly pinLabel?: string;
    readonly blocks?: readonly [string, string, string];
  };
};

const BLOCKS = ["Trả nợ", "Tiến độ", "Dự án"] as const;
const BLOCK_EDGE = "polygon(0 5%, 96% 0, 100% 97%, 1% 100%)";
const PULL_AT = dur.slow + dur.quick;
const FALL_AT = PULL_AT + dur.base;
const LABEL_AT = FALL_AT + 2 * dur.quick + dur.slow + dur.base;
const HOLD_AT = LABEL_AT + dur.base;

export const PullPin = ({ data = {} }: Props) => {
  const k = useTween();
  const pull = k(PULL_AT, FALL_AT + dur.quick, 0, 1, ease.inOut);
  const drop = k(FALL_AT, FALL_AT + dur.base, 0, 42, ease.in);
  const label = k(LABEL_AT, HOLD_AT);

  return (
    <CollageStage len={HOLD_AT} primary={collage.blue}>
      <CollageBoard name="Chốt và ba khối giấy" primary={collage.blue}>
        <CollageTitle>{data.title ?? "Khi dòng tiền đứt"}</CollageTitle>
        <div
          style={{
            ...box(56, 797, 949, 54),
            ...paperSurface(collage.paper),
            clipPath: "polygon(0 9%, 98% 0, 100% 98%, 0.6% 90%)",
          }}
        />
        <div
          style={{
            ...box(188 - pull * 120, 746, 163, 63),
            transform: `rotate(${-8 * pull}deg)`,
            transformOrigin: "20px center",
            filter: collage.shadow,
          }}
        >
          <div
            style={{
              ...box(34, 17, 125, 33),
              ...paperSurface(collage.paper),
              clipPath: "polygon(0 2%, 96% 0, 100% 42%, 96% 94%, 0 100%)",
            }}
          />
          <div
            style={{
              ...box(0, 3, 60, 60),
              boxSizing: "border-box",
              border: "15px solid " + collage.ivory,
              borderRadius: "44% 50% 49% 53%",
            }}
          />
        </div>
        {(data.blocks ?? BLOCKS).map((block, i) => {
          const at = FALL_AT + i * dur.quick;
          const fall = k(at, at + dur.slow + dur.base, 0, 1, ease.inOut);
          const settle = k(
            at + dur.slow + dur.base,
            at + dur.slow + dur.base + dur.quick,
          );
          const angle = (61 + 6 * i) * fall - 2 * settle;
          return (
            <div
              key={i}
              style={{
                ...box(237 + 176 * i, i === 0 ? 474 : 516, 130, 286),
                transformOrigin: "bottom right",
                transform: `translateY(${i === 0 ? drop : 0}px) rotate(${angle}deg)`,
                filter: collage.shadow,
              }}
            >
              <div
                style={{
                  ...box(8, 0, 139, 286),
                  ...paperSurface(collage.paper),
                  clipPath: BLOCK_EDGE,
                  opacity: 0.75,
                }}
              />
              <div
                style={{
                  ...box(0, 4, 128, 282),
                  ...paperSurface(i === 1 ? collage.paper : collage.ivory),
                  clipPath: BLOCK_EDGE,
                  borderBottom: "11px solid " + collage.blue,
                  boxSizing: "border-box",
                }}
              >
                <div
                  style={{
                    ...box(13, 148, 102, 58),
                    ...lineClamp(2),
                    textAlign: "center",
                    lineHeight: 0.94,
                    alignContent: "center",
                    transform: `rotate(${-0.85 * angle}deg)`,
                    fontFamily: collage.serif,
                    fontSize: 28,
                    fontWeight: 700,
                    color: collage.blue,
                  }}
                >
                  {block}
                </div>
              </div>
            </div>
          );
        })}
        <svg
          width={225}
          height={108}
          style={{ ...box(72, 802, 225, 108), opacity: label }}
        >
          <path
            d="M25 7 Q31 55 92 71 L132 71"
            fill="none"
            stroke={collage.ivory}
            strokeWidth={3}
            strokeDasharray="7 6"
          />
        </svg>
        <div
          style={{
            ...box(211, 845, 671, 94),
            ...lineClamp(1),
            opacity: label,
            color: collage.ivory,
            fontFamily: collage.serif,
            fontWeight: 700,
            fontSize: 48,
          }}
        >
          {data.pinLabel ?? "Dòng tiền"}
        </div>
      </CollageBoard>
    </CollageStage>
  );
};
