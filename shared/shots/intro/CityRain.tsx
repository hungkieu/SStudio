// intro-city-rain · CityRain · 5s · 1080×1080
// Mưa giấy rơi chéo và một giọt lớn vỡ trên bậu cửa.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { Easing, Freeze, useCurrentFrame, useVideoConfig } from "remotion";
import { dur, ease, useTween } from "../../motion";
import { CITY_FACADE_LEFT, CITY_STREET_TILT, CityFacade } from "./cityFacade";
import {
  box,
  collage,
  CollageBoard,
  CollageStage,
  paperSurface,
} from "./collage";

const DROP_AT = 2.58;
const HIT_AT = 3.14;
const HOLD_AT = 4;
const RAIN_X = [
  18, 56, 87, 116, 147, 188, 210, 246, 279, 306, 343, 367, 397, 430, 463, 494,
  528, 561, 601,
];
const DROP =
  "polygon(59% 0, 76% 33%, 94% 64%, 87% 90%, 59% 100%, 28% 95%, 8% 77%, 15% 52%)";

export const CityRain = () => {
  const k = useTween();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seconds = Math.min(frame / fps, HOLD_AT);
  const rainOpacity = k(0.1, 0.52) * k(3.34, 3.94, 1, 0);

  return (
    <Freeze frame={HOLD_AT * fps}>
      <CollageStage primary={collage.ivory} len={HOLD_AT}>
        <CollageBoard name="Mưa sau cửa sổ" primary={collage.ivory}>
          <div
            style={{ ...box(0, 0, 1080, 1080), transform: CITY_STREET_TILT }}
          >
            <CityFacade
              left={CITY_FACADE_LEFT}
              panes={RAIN_X.map((x, index) => {
                const progress =
                  (seconds * (0.75 + (index % 3) * 0.15) + index * 0.371) % 1;
                return (
                  <div
                    key={x}
                    style={{
                      ...box(
                        x - progress * 164,
                        -85 + progress * 735,
                        6 + (index % 3) * 2,
                        61 + (index % 4) * 13,
                      ),
                      ...paperSurface(index % 3 ? collage.paper : collage.blue),
                      opacity: rainOpacity * (index % 3 ? 0.84 : 0.5),
                      transform: "rotate(15deg)",
                      clipPath: "polygon(35% 0, 100% 8%, 58% 100%, 0 92%)",
                    }}
                  />
                );
              })}
            >
              <div
                style={{
                  ...box(
                    k(DROP_AT, HIT_AT, 769, 690, Easing.linear),
                    k(DROP_AT, HIT_AT, 512, 899, ease.in),
                    39,
                    57,
                  ),
                  ...paperSurface(collage.blue),
                  clipPath: DROP,
                  opacity:
                    k(DROP_AT, DROP_AT + 0.08) * k(HIT_AT, HIT_AT + 0.05, 1, 0),
                  transform: "rotate(15deg)",
                }}
              />
              {[-1, 1].map((side) => (
                <div
                  key={side}
                  style={{
                    ...box(
                      705 + side * k(HIT_AT, HIT_AT + dur.base, 9, 76),
                      k(HIT_AT, HIT_AT + 0.19, 941, 896) +
                        k(HIT_AT + 0.19, HIT_AT + dur.base, 0, 45, ease.in),
                      13,
                      24,
                    ),
                    ...paperSurface(collage.blue),
                    clipPath: DROP,
                    transform: `rotate(${side * 52}deg)`,
                    opacity:
                      k(HIT_AT, HIT_AT + 0.06) *
                      k(HIT_AT + 0.18, HIT_AT + dur.base, 1, 0),
                  }}
                />
              ))}
              <div
                style={{
                  ...box(665, 950, 91, 11),
                  ...paperSurface(collage.paleBlue),
                  clipPath:
                    "polygon(0 53%, 17% 13%, 48% 0, 80% 18%, 100% 64%, 78% 94%, 37% 100%, 9% 88%)",
                  opacity: k(HIT_AT, HIT_AT + dur.base),
                  transform: `scaleX(${k(HIT_AT, HIT_AT + dur.base, 0.2, 1)})`,
                }}
              />
            </CityFacade>
          </div>
        </CollageBoard>
      </CollageStage>
    </Freeze>
  );
};
