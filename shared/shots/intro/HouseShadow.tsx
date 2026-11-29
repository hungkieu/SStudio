// intro-house-shadow · HouseShadow · 5s · 1080×1080
// Căn nhà đáp xuống, ánh sáng kéo bóng ra để lộ ba mẩu hóa đơn.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { dur, ease, useTween } from "../../motion";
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
import house from "./assets/american-gothic-house.jpg";

type Props = {
  readonly data?: {
    readonly title?: string;
    readonly fees?: readonly [string, string, string];
  };
};

const FEES = ["Phí sang tên", "Sửa chữa", "Lãi vay"] as const;
const HOUSE_EDGE =
  "polygon(0 54%, 27% 46%, 51% 3%, 63% 19%, 63% 8%, 67% 6%, 68% 26%, 98% 53%, 98% 88%, 74% 99%, 3% 98%, 5% 91%, 6% 56%)";
const RECEIPT_EDGE =
  "polygon(0 3%, 13% 0, 24% 3%, 34% 0, 46% 3%, 58% 0, 71% 3%, 84% 0, 100% 3%, 99% 97%, 87% 100%, 75% 97%, 62% 100%, 48% 97%, 34% 100%, 22% 97%, 10% 100%, 1% 97%)";
const HOUSE_AT = dur.quick;
const LIGHT_AT = HOUSE_AT + dur.slow + dur.base;
const FEES_AT = LIGHT_AT + dur.quick;
const HOLD_AT = FEES_AT + 2 * dur.base + dur.slow;

export const HouseShadow = ({ data = {} }: Props) => {
  const k = useTween();
  const houseDrop = k(HOUSE_AT, HOUSE_AT + dur.slow);
  const light = k(LIGHT_AT, LIGHT_AT + dur.slow + dur.base, 0, 1, ease.inOut);
  const fadeShadow = k(FEES_AT + dur.base, HOLD_AT, 0.56, 0.26);

  return (
    <CollageStage len={HOLD_AT} primary={collage.blue}>
      <CollageBoard name="Bóng nhà và hóa đơn" primary={collage.blue}>
        <CollageTitle>
          {data.title ?? "Giá nhà chưa phải\ntoàn bộ chi phí"}
        </CollageTitle>
        <div
          style={{
            ...box(30, 493, 1020, 393),
            ...paperSurface(collage.paper),
            clipPath: "polygon(0 56%, 100% 0, 98% 56%, 0 100%)",
          }}
        />
        <svg
          width={1080}
          height={1080}
          style={{ position: "absolute", inset: 0 }}
        >
          <path
            d={`M82 678 L${433 + 564 * light} ${676 - 143 * light} L${398 + 557 * light} ${704 - 254 * light} L135 698Z`}
            fill={collage.ink}
            opacity={light * fadeShadow}
          />
          <path
            d={`M-50 340 L${440 + light * 640} ${690 - light * 190} L${431 + light * 630} ${710 - light * 128}Z`}
            fill={collage.ivory}
            opacity={0.17 * Math.sin(Math.PI * light)}
          />
        </svg>
        {(data.fees ?? FEES).map((fee, i) => {
          const at = FEES_AT + i * dur.base;
          const show = k(at, at + dur.slow);
          return (
            <div
              key={i}
              style={{
                ...box(461 + i * 180, 635 - i * 66, 178, 169),
                opacity: k(at, at + dur.base),
                transform: `translate(${-52 * (1 - show)}px, ${18 * (1 - show)}px) rotate(${-9 + i * 4}deg)`,
                filter: collage.shadow,
              }}
            >
              <div
                style={{
                  ...box(0, 0, 178, 169),
                  ...paperSurface(i % 2 ? collage.paper : collage.ivory),
                  clipPath: RECEIPT_EDGE,
                  boxSizing: "border-box",
                  padding: "20px 13px",
                }}
              >
                <div
                  style={{
                    width: 30,
                    borderTop: "5px solid " + collage.blue,
                    marginBottom: 11,
                  }}
                />
                <div
                  style={{
                    ...lineClamp(2),
                    fontFamily: collage.serif,
                    fontWeight: 700,
                    fontSize: 33,
                    lineHeight: 0.95,
                    height: 66,
                  }}
                >
                  {fee}
                </div>
                <div
                  style={{
                    marginTop: 8,
                    borderTop: "2px dashed " + collage.blue,
                    opacity: 0.58,
                  }}
                />
              </div>
            </div>
          );
        })}
        <div
          style={{
            ...box(66, 448, 394, 259),
            transform: `translateY(${-84 * (1 - houseDrop)}px) rotate(${-5 * (1 - houseDrop)}deg)`,
            opacity: k(HOUSE_AT, HOUSE_AT + dur.quick),
            filter: collage.shadow,
          }}
        >
          <div
            style={{
              ...box(0, 0, 394, 259),
              ...paperSurface(),
              clipPath: HOUSE_EDGE,
              transform: "scale(1.04)",
            }}
          />
          <div style={{ ...box(0, 0, 394, 259), clipPath: HOUSE_EDGE }}>
            <CollagePhoto
              src={house}
              style={{
                position: "absolute",
                width: "225.35%",
                height: "257.14%",
                left: "-69.01%",
                top: "-84.29%",
              }}
            />
          </div>
        </div>
      </CollageBoard>
    </CollageStage>
  );
};
