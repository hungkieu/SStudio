// intro-city-train · CityTrain · 5s · 1080×1080
// Tàu giấy chạy giữa các lớp nhà, rồi khuất sau một ô cửa sổ sát máy.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { Easing } from "remotion";
import { useTween } from "../../motion";
import {
  CITY_FACADE_LEFT,
  CITY_STREET_TILT,
  CityFacade,
  NEAR_BLUE,
  WINDOW_CUT,
} from "./cityFacade";
import {
  box,
  collage,
  CollageBoard,
  CollageStage,
  paperSurface,
} from "./collage";

const WIPE_AT = 3.1;
const HOLD_AT = 4;
const TRACK_Y = 653;
const CAR_WIDTH = 168;
const CAR_GAP = 12;

const STREETS = [
  {
    x: -195,
    y: 200,
    width: 1520,
    height: 486,
    travel: -118,
    color: collage.paleBlue,
    cut: "polygon(0 100%, 0 32%, 13% 30%, 13% 47%, 21% 47%, 21% 23%, 27% 22%, 27% 13%, 33% 12%, 33% 24%, 37% 24%, 37% 54%, 49% 54%, 49% 37%, 54% 28%, 59% 37%, 59% 52%, 64% 52%, 64% 20%, 75% 19%, 75% 48%, 84% 48%, 84% 30%, 100% 26%, 100% 100%)",
    windows: [
      [228, 250],
      [266, 250],
      [374, 159],
      [416, 159],
      [458, 159],
      [374, 207],
      [458, 207],
      [1013, 136],
      [1053, 136],
      [1093, 136],
      [1013, 183],
      [1093, 183],
    ],
  },
  {
    x: -150,
    y: 360,
    width: 1570,
    height: 321,
    travel: -265,
    color: collage.blue,
    cut: "polygon(0 100%, 0 48%, 8% 47%, 8% 29%, 14% 9%, 20% 29%, 20% 46%, 30% 46%, 30% 33%, 39% 31%, 39% 60%, 51% 60%, 51% 42%, 62% 44%, 62% 23%, 69% 23%, 69% 11%, 76% 11%, 76% 50%, 87% 50%, 87% 34%, 100% 32%, 100% 100%)",
    windows: [
      [175, 116],
      [222, 116],
      [175, 168],
      [222, 168],
      [506, 137],
      [548, 137],
      [590, 137],
      [848, 171],
      [892, 171],
      [1001, 106],
      [1048, 106],
      [1095, 106],
      [1142, 106],
      [1048, 151],
      [1142, 151],
    ],
  },
  {
    x: -155,
    y: 610,
    width: 1770,
    height: 570,
    travel: -502,
    color: NEAR_BLUE,
    cut: "polygon(0 100%, 0 4%, 18% 3%, 18% 30%, 35% 30%, 35% 24%, 41% 15%, 49% 25%, 49% 33%, 57% 33%, 57% 27%, 62% 18%, 68% 25%, 68% 41%, 81% 41%, 81% 31%, 90% 30%, 90% 23%, 100% 23%, 100% 100%)",
    windows: [
      [197, 60],
      [245, 60],
      [197, 118],
      [245, 118],
      [684, 178],
      [729, 178],
      [774, 178],
      [1052, 184],
      [1097, 184],
      [1142, 184],
      [1460, 229],
      [1505, 229],
      [1550, 229],
      [1650, 190],
      [1695, 190],
    ],
  },
] as const;

const CAR_CUTS = [
  "polygon(0 89%, 1% 16%, 10% 7%, 99% 7%, 100% 92%, 7% 94%)",
  "polygon(0 92%, 0 8%, 100% 6%, 99% 93%)",
  "polygon(0 92%, 0 8%, 76% 7%, 91% 22%, 100% 53%, 98% 79%, 92% 93%)",
];

export const CityTrain = () => {
  const k = useTween();
  const trainX = k(0, HOLD_AT, -518, 1035, Easing.linear);
  const wipeX = k(WIPE_AT, HOLD_AT, 1130, CITY_FACADE_LEFT, Easing.linear);

  return (
    <CollageStage primary={collage.ivory} len={HOLD_AT}>
      <CollageBoard name="Chuyến tàu qua phố" primary={collage.ivory}>
        <div style={{ ...box(0, 0, 1080, 1080), transform: CITY_STREET_TILT }}>
          {STREETS.map(
            ({ x, y, width, height, travel, color, cut, windows }, index) => (
              <div
                key={color}
                style={{
                  ...box(
                    x + k(0, HOLD_AT, 0, travel, Easing.linear),
                    y,
                    width,
                    height,
                  ),
                  zIndex: index === 2 ? 3 : 0,
                  filter: collage.shadow,
                }}
              >
                <div
                  style={{
                    ...box(0, 0, width, height),
                    ...paperSurface(color),
                    clipPath: cut,
                  }}
                >
                  {windows.map(([left, top]) => (
                    <div
                      key={`${left}-${top}`}
                      style={{
                        ...box(left, top, 24, 33),
                        ...paperSurface(collage.ivory),
                        clipPath: WINDOW_CUT,
                        opacity: 0.78,
                      }}
                    />
                  ))}
                </div>
              </div>
            ),
          )}
          <div
            style={{
              ...box(-70, TRACK_Y, 1220, 96),
              ...paperSurface(collage.paper),
              borderTop: `7px solid ${NEAR_BLUE}`,
              zIndex: 1,
              filter: collage.shadow,
            }}
          />
          <div
            style={{
              ...box(trainX, TRACK_Y - 130, 528, 130),
              zIndex: 2,
              filter: collage.shadow,
            }}
          >
            <div
              style={{ ...box(147, 78, 231, 13), ...paperSurface(NEAR_BLUE) }}
            />
            {CAR_CUTS.map((cut, car) => (
              <div
                key={cut}
                style={box(car * (CAR_WIDTH + CAR_GAP), 0, CAR_WIDTH, 130)}
              >
                {[28, 109].map((left) => (
                  <div
                    key={left}
                    style={{
                      ...box(left, 96, 34, 34),
                      ...paperSurface(collage.ink),
                      borderRadius: "49% 51% 47% 53%",
                    }}
                  />
                ))}
                <div
                  style={{
                    ...box(0, 0, CAR_WIDTH, 114),
                    ...paperSurface(collage.red),
                    clipPath: cut,
                  }}
                >
                  {[19, 65, 111].map((left) => (
                    <div
                      key={left}
                      style={{
                        ...box(left, 29, 34, 34),
                        ...paperSurface(collage.ivory),
                        clipPath: WINDOW_CUT,
                      }}
                    />
                  ))}
                  <div
                    style={{
                      ...box(0, 76, CAR_WIDTH, 7),
                      ...paperSurface(collage.paper),
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <CityFacade left={wipeX} />
        </div>
      </CollageBoard>
    </CollageStage>
  );
};
