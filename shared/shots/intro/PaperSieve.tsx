// intro-paper-sieve · PaperSieve · 5s · 1080×1080
// Bốn thẻ trượt vào khuôn, thẻ đạt lọt qua và thẻ còn lại mắc trên mép.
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
import site from "./assets/cong-truong.jpg";
import landmark from "./assets/landmark-81.jpg";
import manhattan from "./assets/manhattan.jpg";

type Item = {
  readonly label: string;
  readonly pass: boolean;
  readonly photo?: string;
};
type Props = {
  readonly data?: {
    readonly title?: string;
    readonly criterion?: string;
    readonly items?: readonly [Item, Item, Item, Item];
  };
};

const ITEMS: readonly [Item, Item, Item, Item] = [
  { label: "Lô A", pass: false, photo: site },
  { label: "Lô B", pass: true, photo: house },
  { label: "Lô C", pass: false, photo: landmark },
  { label: "Lô D", pass: true, photo: manhattan },
];
const LANES = [208, 429, 651, 872];
const SIEVE = { x: 65, y: 566, width: 950, height: 169 };
const CUTOUTS = LANES.map((center) => {
  const x = center - SIEVE.x;
  return `M${x - 83} 17 L${x + 85} 14 L${x + 81} 151 L${x - 85} 154Z`;
}).join(" ");
const SIEVE_EDGE = `path(evenodd, "M0 8 L946 0 L950 163 L3 169Z ${CUTOUTS}")`;
const SORT_AT = dur.quick + dur.slow + dur.base;
const FILTER_AT = SORT_AT + dur.base;
const CRITERION_AT = FILTER_AT + 3 * dur.quick + dur.base;
const HOLD_AT = CRITERION_AT + dur.slow;

export const PaperSieve = ({ data = {} }: Props) => {
  const k = useTween();
  const criterion = k(CRITERION_AT, HOLD_AT);

  return (
    <CollageStage len={HOLD_AT} primary={collage.blue}>
      <CollageBoard name="Khuôn giấy lọc thẻ" primary={collage.blue}>
        <CollageTitle>{data.title ?? "Hồ sơ nào được đi tiếp?"}</CollageTitle>
        {(data.items ?? ITEMS).map((item, i) => {
          const at = dur.quick * (1 + i / 2);
          const deal = k(at, at + dur.slow);
          const approach = k(SORT_AT, FILTER_AT + dur.quick, 0, 1, ease.inOut);
          const passAt = FILTER_AT + i * dur.quick;
          const pass = item.pass
            ? k(passAt, passAt + dur.slow, 0, 1, ease.inOut)
            : 0;
          const tilt =
            (i % 2 ? 1 : -1) * (8 * (1 - deal) + 8 * (approach - pass));
          return (
            <div
              key={i}
              style={{
                ...box(
                  LANES[i] - 95,
                  316 - 53 * (1 - deal) + 118 * approach + 326 * pass,
                  190,
                  159,
                ),
                opacity: deal,
                filter: collage.shadow,
                transform: `rotate(${tilt}deg) scale(${1 - (item.pass ? 0.17 * approach : 0)})`,
              }}
            >
              <div
                style={{
                  ...box(0, 0, 190, 159),
                  ...paperSurface(),
                  boxSizing: "border-box",
                  clipPath: "polygon(0 2%, 99.6% 0, 98.5% 98%, 0.5% 100%)",
                  padding: "11px 12px 0",
                }}
              >
                <div style={{ height: 94, ...paperSurface(collage.paper) }}>
                  {item.photo ? (
                    <CollagePhoto src={item.photo} />
                  ) : (
                    <svg viewBox="0 0 166 94" width="100%" height="100%">
                      <path
                        d="M53 25 H113 V72 H53Z M65 39 H101 M65 49 H95 M65 59 H101"
                        fill="none"
                        stroke={collage.blue}
                        strokeWidth={3}
                      />
                    </svg>
                  )}
                </div>
                <div
                  style={{
                    ...lineClamp(1),
                    fontFamily: collage.serif,
                    fontWeight: 700,
                    fontSize: 30,
                    lineHeight: 1.24,
                    color: collage.blue,
                    textAlign: "center",
                    marginTop: 3,
                  }}
                >
                  {item.label}
                </div>
              </div>
            </div>
          );
        })}
        <div
          style={{
            ...box(SIEVE.x, SIEVE.y, SIEVE.width, SIEVE.height),
            filter: collage.shadow,
          }}
        >
          <div
            style={{
              ...box(0, 0, SIEVE.width, SIEVE.height),
              ...paperSurface(collage.paper),
              clipPath: SIEVE_EDGE,
            }}
          >
            <div
              style={{
                ...box(10, 12, 929, 143),
                boxSizing: "border-box",
                border: "2px dashed " + collage.blue,
                opacity: 0.48,
              }}
            />
          </div>
        </div>
        <div
          style={{
            ...box(193, 914 + 24 * (1 - criterion), 694, 74),
            opacity: criterion,
            textAlign: "center",
            color: collage.ivory,
            fontFamily: collage.serif,
            fontWeight: 700,
            fontSize: 47,
            ...lineClamp(1),
          }}
        >
          {data.criterion ?? "Có giấy tờ"}
        </div>
      </CollageBoard>
    </CollageStage>
  );
};
