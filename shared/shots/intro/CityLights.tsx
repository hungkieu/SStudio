// intro-city-lights · CityLights · 5s · 1080×1080
// Thành phố chuyển sang đêm, đèn lên từng ô và ô cửa cuối hé bóng mèo.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { dur, ease, useTween } from "../../motion";
import { mau } from "../chung";
import { NEAR_BLUE, WINDOW_CUT } from "./cityFacade";
import {
  box,
  collage,
  CollageBoard,
  CollageStage,
  paperSurface,
} from "./collage";

const DARK = `color-mix(in srgb, ${NEAR_BLUE} 39%, ${collage.ink})`;
const BACK_ROW = `color-mix(in srgb, ${NEAR_BLUE} 79%, ${collage.paleBlue})`;
const WARM_PAPER = `color-mix(in srgb, ${mau.series[0]} 38%, ${collage.ivory})`;
const FIRST_LIGHT = 0.55;
const LIGHT_GAP = 0.14;
const LAST_LIGHT = 2.26;
const OPEN_AT = 2.56;
const HOLD_AT = 4;
const WINDOWS = [
  [84, 568],
  [141, 561],
  [84, 642],
  [292, 531],
  [347, 528],
  [418, 638],
  [501, 618],
  [292, 622],
  [142, 634],
  [861, 657],
  [929, 601],
  [981, 595],
] as const;

export const CityLights = () => {
  const k = useTween();
  const night = k(0.05, 0.98, 0, 1, ease.inOut);
  const shutter = k(OPEN_AT, OPEN_AT + dur.slow, 0, 101, ease.inOut);

  return (
    <CollageStage primary={DARK} len={HOLD_AT}>
      <CollageBoard name="Đèn lên từng ô" primary={DARK}>
        <div
          style={{
            ...box(0, 0, 1080, 1080),
            ...paperSurface(collage.paleBlue),
            opacity: 0.27 * (1 - night),
          }}
        />
        <div
          style={{
            ...box(201, 159, 73, 73),
            ...paperSurface(collage.paper),
            clipPath:
              "polygon(33% 4%, 62% 0, 84% 12%, 98% 36%, 100% 60%, 84% 84%, 64% 98%, 40% 100%, 18% 86%, 3% 62%, 0 39%, 13% 17%)",
            opacity: 0.69 * night,
          }}
        />
        <div style={{ ...box(0, 0, 1080, 1080), transform: "rotate(-3deg)" }}>
          <div
            style={{
              ...box(-50, 215, 1180, 772),
              ...paperSurface(BACK_ROW),
              clipPath:
                "polygon(0 100%, 0 34%, 11% 33%, 11% 44%, 19% 44%, 19% 31%, 31% 31%, 31% 39%, 40% 38%, 40% 17%, 46% 17%, 46% 10%, 54% 10%, 54% 19%, 59% 19%, 59% 40%, 66% 40%, 66% 28%, 78% 26%, 78% 43%, 86% 43%, 86% 36%, 92% 27%, 98% 36%, 100% 36%, 100% 100%)",
            }}
          />
          <div style={{ ...box(-25, 285, 1130, 795), filter: collage.shadow }}>
            <div
              style={{
                ...box(0, 0, 1130, 795),
                ...paperSurface(NEAR_BLUE),
                clipPath:
                  "polygon(0 100%, 0 37%, 6% 37%, 6% 31%, 17% 30%, 17% 46%, 24% 46%, 24% 26%, 31% 13%, 38% 27%, 38% 43%, 47% 43%, 47% 36%, 54% 36%, 54% 13%, 60% 12%, 60% 4%, 72% 4%, 72% 12%, 78% 12%, 78% 42%, 85% 42%, 85% 34%, 100% 32%, 100% 100%)",
              }}
            />
          </div>
          {WINDOWS.map(([x, y], index) => {
            const at = FIRST_LIGHT + index * LIGHT_GAP;
            return (
              <div
                key={index}
                style={{
                  ...box(x, y, 31, 47),
                  ...paperSurface(DARK),
                  clipPath: WINDOW_CUT,
                }}
              >
                <div
                  style={{
                    ...box(0, 0, 31, 47),
                    ...paperSurface(
                      index % 4 === 0 ? collage.ivory : WARM_PAPER,
                    ),
                    opacity: k(at, at + dur.quick),
                  }}
                />
              </div>
            );
          })}
          <div style={{ ...box(643, 462, 172, 190), filter: collage.shadow }}>
            <div
              style={{
                ...box(0, 0, 172, 190),
                ...paperSurface(DARK),
                clipPath: WINDOW_CUT,
              }}
            />
            <div
              style={{
                ...box(8, 8, 156, 175),
                ...paperSurface(WARM_PAPER),
                opacity: k(LAST_LIGHT, LAST_LIGHT + dur.base),
              }}
            />
            <div
              style={{
                ...box(33, 63, 105, 121),
                opacity: k(OPEN_AT + dur.quick, OPEN_AT + dur.base),
              }}
            >
              <div
                style={{
                  ...box(63, 68, 51, 40),
                  border: `10px solid ${DARK}`,
                  borderTopColor: "transparent",
                  borderLeftColor: "transparent",
                  borderRadius: "50%",
                  transform: "rotate(14deg)",
                }}
              />
              <div
                style={{
                  ...box(23, 42, 62, 83),
                  ...paperSurface(DARK),
                  borderRadius: "51% 49% 22% 23%",
                }}
              />
              <div
                style={{
                  ...box(17, 2, 59, 60),
                  ...paperSurface(DARK),
                  clipPath:
                    "polygon(0 6%, 31% 29%, 67% 26%, 94% 0, 100% 69%, 90% 88%, 68% 100%, 32% 100%, 7% 83%)",
                }}
              />
            </div>
            {[-1, 1].map((side) => (
              <div
                key={side}
                style={{
                  ...box(side < 0 ? 6 : 86, 6, 80, 178),
                  ...paperSurface(BACK_ROW),
                  transform: `perspective(450px) rotateY(${side * shutter}deg)`,
                  transformOrigin: side < 0 ? "left center" : "right center",
                  clipPath: WINDOW_CUT,
                }}
              />
            ))}
            <div
              style={{
                ...box(-10, 181, 192, 13),
                ...paperSurface(collage.paleBlue),
                clipPath: WINDOW_CUT,
              }}
            />
          </div>
          <div
            style={{
              ...box(-75, 754, 1220, 390),
              ...paperSurface(DARK),
              clipPath:
                "polygon(0 100%, 0 25%, 9% 25%, 9% 12%, 18% 5%, 27% 12%, 27% 26%, 38% 26%, 38% 32%, 54% 32%, 54% 26%, 65% 26%, 65% 35%, 78% 35%, 78% 24%, 89% 11%, 100% 25%, 100% 100%)",
              filter: collage.shadow,
            }}
          />
        </div>
      </CollageBoard>
    </CollageStage>
  );
};
