// intro-city-fold · CityFold · 5s · 1080×1080
// Ba lớp nhà trượt xuống phong thư, nắp khép và tem giấy rơi xuống góc.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { dur, ease, stagger, useTween } from "../../motion";
import { CityEnvelope } from "./CityPopUp";
import {
  box,
  collage,
  CollageBoard,
  CollageStage,
  paperSurface,
} from "./collage";

const SINK_AT = 0.38;
const SINK_END = 1.74;
const SINK_DISTANCE = 380;
const CLOSE_AT = 1.88;
const STAMP_AT = 2.72;
const LAND_AT = STAMP_AT + dur.base;
const HOLD_AT = 4;

export const CityFold = () => {
  const k = useTween();
  const bounce = k(LAND_AT, LAND_AT + dur.quick, 0.9, 1, ease.pop);

  return (
    <CollageStage primary={collage.ivory} len={HOLD_AT}>
      <CollageBoard name="Gấp thành phố lại" primary={collage.ivory}>
        <CityEnvelope
          flapAngle={k(CLOSE_AT, CLOSE_AT + dur.slow, -157, 0, ease.inOut)}
          sealOpacity={k(CLOSE_AT + dur.base, CLOSE_AT + dur.slow)}
          skylineOffset={k(SINK_AT, SINK_END, 0, SINK_DISTANCE, ease.inOut)}
        >
          <div
            style={{
              ...box(575, 43, 100, 82),
              zIndex: 4,
              filter: `drop-shadow(4px ${k(STAMP_AT, LAND_AT, 24, 3)}px 4px ${collage.ink})`,
              opacity: k(STAMP_AT, STAMP_AT + stagger),
              transform: `translate(${k(STAMP_AT, LAND_AT, 48, 0)}px, ${k(STAMP_AT, LAND_AT, -260, 0, ease.in)}px) rotate(${k(STAMP_AT, LAND_AT, -24, 4)}deg) scale(${bounce})`,
            }}
          >
            <div
              style={{
                ...box(0, 0, 100, 82),
                ...paperSurface(collage.ivory),
                clipPath:
                  "polygon(0 0, 100% 1%, 98% 15%, 100% 28%, 98% 42%, 100% 56%, 98% 70%, 100% 84%, 99% 100%, 0 98%, 2% 82%, 0 66%, 2% 50%, 0 34%, 2% 16%)",
              }}
            />
            <div
              style={{ ...box(8, 8, 84, 66), ...paperSurface(collage.red) }}
            />
            <div
              style={{
                ...box(24, 26, 52, 32),
                ...paperSurface(collage.paper),
                clipPath:
                  "polygon(0 100%, 0 45%, 21% 45%, 21% 24%, 37% 0, 54% 24%, 54% 67%, 71% 67%, 71% 32%, 100% 28%, 100% 100%)",
              }}
            />
          </div>
        </CityEnvelope>
      </CollageBoard>
    </CollageStage>
  );
};
