// intro-city-pop-up · CityPopUp · 5s · 1080×1080
// Nắp phong thư mở, ba lớp nhà cắt giấy bật lên từ các nếp gấp.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import type { ReactNode } from "react";
import { dur, ease, stagger, useTween } from "../../motion";
import {
  box,
  collage,
  CollageBoard,
  CollageStage,
  paperSurface,
} from "./collage";

const OPEN_AT = stagger;
const RISE_AT = 3 * stagger;
const HOLD_AT = 3.5;
const ENVELOPE_WIDTH = 724;
const ENVELOPE_HEIGHT = 300;
const POCKET_OVERLAP = 4;
const CREASE = `color-mix(in srgb, ${collage.paper} 84%, ${collage.ink})`;
const FLAP = "polygon(0 0, 100% 0, 52% 98%, 48% 100%)";

const SKYLINE = [
  {
    width: 584,
    height: 316,
    hinge: 81,
    color: collage.paleBlue,
    cut: "polygon(0 100%, 0 62%, 7% 61%, 7% 40%, 19% 35%, 19% 58%, 29% 57%, 29% 25%, 35% 25%, 35% 15%, 45% 14%, 45% 24%, 51% 24%, 51% 57%, 62% 56%, 62% 37%, 74% 36%, 74% 63%, 82% 63%, 82% 47%, 94% 42%, 94% 59%, 100% 59%, 100% 100%)",
    windows: [
      [64, 158],
      [84, 158],
      [193, 96],
      [215, 96],
      [237, 96],
      [193, 125],
      [237, 125],
      [380, 139],
      [403, 139],
      [503, 162],
    ],
  },
  {
    width: 641,
    height: 254,
    hinge: 112,
    color: collage.blue,
    cut: "polygon(0 100%, 0 48%, 8% 47%, 8% 28%, 14% 7%, 21% 27%, 21% 48%, 34% 48%, 34% 61%, 44% 61%, 44% 32%, 56% 32%, 56% 44%, 67% 43%, 67% 21%, 74% 20%, 74% 11%, 87% 12%, 87% 61%, 94% 61%, 94% 53%, 100% 52%, 100% 100%)",
    windows: [
      [79, 83],
      [99, 83],
      [79, 113],
      [99, 113],
      [299, 102],
      [322, 102],
      [299, 132],
      [476, 68],
      [500, 68],
      [524, 68],
      [476, 99],
      [524, 99],
    ],
  },
  {
    width: 590,
    height: 172,
    hinge: 163,
    color: collage.red,
    cut: "polygon(0 100%, 0 52%, 10% 49%, 10% 34%, 16% 16%, 23% 35%, 23% 50%, 34% 49%, 34% 32%, 44% 30%, 44% 39%, 51% 39%, 51% 62%, 60% 62%, 60% 32%, 69% 9%, 79% 31%, 79% 51%, 90% 51%, 90% 61%, 100% 60%, 100% 100%)",
    windows: [
      [84, 73],
      [104, 73],
      [216, 81],
      [239, 81],
      [382, 68],
      [405, 68],
      [428, 68],
      [405, 97],
    ],
  },
] as const;

export const CityEnvelope = ({
  flapAngle,
  sealOpacity,
  layerPose,
  skylineOffset,
  children,
}: {
  readonly flapAngle: number;
  readonly sealOpacity: number;
  readonly layerPose?: (index: number) => { angle: number; opacity: number };
  readonly skylineOffset?: number;
  readonly children?: ReactNode;
}) => (
  <div
    style={{
      ...box(178, 485, ENVELOPE_WIDTH, ENVELOPE_HEIGHT),
      transform: "rotate(-6deg)",
      isolation: "isolate",
    }}
  >
    <div
      style={{
        ...box(0, 0, ENVELOPE_WIDTH, ENVELOPE_HEIGHT),
        ...paperSurface(CREASE),
        borderRadius: 5,
        filter: collage.shadow,
      }}
    />
    <div
      style={{
        ...box(0, 0, ENVELOPE_WIDTH, 180),
        transformOrigin: "center top",
        transform: `perspective(900px) rotateX(${flapAngle}deg)`,
        filter: collage.shadow,
        zIndex: flapAngle > -90 ? 3 : 0,
      }}
    >
      <div
        style={{
          ...box(0, 0, ENVELOPE_WIDTH, 180),
          ...paperSurface(collage.paper),
          clipPath: FLAP,
        }}
      />
      <div
        style={{
          ...box(339, 126, 46, 46),
          ...paperSurface(collage.red),
          clipPath:
            "polygon(17% 9%, 56% 0, 87% 11%, 100% 44%, 91% 79%, 67% 100%, 29% 93%, 5% 74%, 0 38%)",
          opacity: sealOpacity,
        }}
      />
    </div>
    {SKYLINE.map(({ width, height, hinge, color, cut, windows }, index) => {
      const { angle, opacity } = layerPose?.(index) ?? { angle: 0, opacity: 1 };
      const bottom = hinge + (skylineOffset ?? 0);

      return (
        <div
          key={hinge}
          style={{
            ...box(
              (ENVELOPE_WIDTH - width) / 2,
              bottom - height,
              width,
              height,
            ),
            transformOrigin: "center bottom",
            transform: `perspective(1000px) rotateX(${angle}deg)`,
            clipPath:
              skylineOffset === undefined
                ? undefined
                : `inset(-24px -24px ${bottom - ENVELOPE_HEIGHT + POCKET_OVERLAP}px)`,
            opacity,
            filter: collage.shadow,
            zIndex: 1,
          }}
        >
          <div
            style={{
              ...box(0, 0, width, height),
              ...paperSurface(color),
              clipPath: cut,
            }}
          >
            {windows.map(([x, y]) => (
              <div
                key={`${x}-${y}`}
                style={{
                  ...box(x, y, 11, 17),
                  ...paperSurface(collage.ivory),
                  clipPath: "polygon(4% 3%, 100% 0, 94% 100%, 0 96%)",
                  opacity: 0.8,
                }}
              />
            ))}
          </div>
        </div>
      );
    })}
    <div
      style={{
        ...box(0, 0, ENVELOPE_WIDTH, ENVELOPE_HEIGHT),
        ...paperSurface(collage.paper),
        clipPath: "polygon(0 0, 50% 50%, 100% 0, 100% 100%, 0 100%)",
        zIndex: 2,
      }}
    >
      <div
        style={{
          ...box(0, 0, ENVELOPE_WIDTH, ENVELOPE_HEIGHT),
          ...paperSurface(CREASE),
          clipPath: "polygon(0 100%, 49.8% 44%, 100% 100%, 49.8% 46%)",
        }}
      />
    </div>
    {children}
  </div>
);

export const CityPopUp = () => {
  const k = useTween();
  return (
    <CollageStage primary={collage.ivory} len={HOLD_AT}>
      <CollageBoard name="Thành phố bật ra" primary={collage.ivory}>
        <CityEnvelope
          flapAngle={k(OPEN_AT, OPEN_AT + dur.base, 0, -157)}
          sealOpacity={k(OPEN_AT, OPEN_AT + 2 * stagger, 1, 0)}
          layerPose={(index) => {
            const at = RISE_AT + index * stagger;
            const upright = at + dur.base;
            return {
              angle:
                k(at, upright, -88, 8) +
                k(upright, upright + dur.quick, 0, -8, ease.inOut),
              opacity: k(at, at + stagger),
            };
          }}
        />
      </CollageBoard>
    </CollageStage>
  );
};
