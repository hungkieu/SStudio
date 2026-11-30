// Mặt tiền và ô cửa cắt giấy dùng chung cho cảnh tàu và cảnh mưa.
import type { ReactNode } from "react";
import { box, collage, paperSurface } from "./collage";

export const CITY_FACADE_LEFT = -184;
export const CITY_STREET_TILT = "rotate(-3deg)";
export const WINDOW_CUT = "polygon(1% 3%, 99% 0, 100% 98%, 0 100%)";
export const NEAR_BLUE = `color-mix(in srgb, ${collage.blue} 46%, ${collage.ink})`;

export const CityFacade = ({
  left,
  panes,
  children,
}: {
  readonly left: number;
  readonly panes?: ReactNode;
  readonly children?: ReactNode;
}) => (
  <div
    style={{
      ...box(left, -118, 1420, 1340),
      zIndex: 4,
      filter: collage.shadow,
    }}
  >
    <div
      style={{
        ...box(0, 0, 1420, 1340),
        ...paperSurface(NEAR_BLUE),
        clipPath: "polygon(2% 0, 100% 0, 100% 100%, 0 100%)",
      }}
    />
    <div
      style={{
        ...box(418, 338, 574, 624),
        ...paperSurface(collage.paper),
        filter: collage.shadow,
        transform: "rotate(1deg)",
      }}
    >
      <div
        style={{
          ...box(22, 22, 530, 580),
          ...paperSurface(collage.paleBlue),
          clipPath: WINDOW_CUT,
          overflow: "hidden",
        }}
      >
        {panes}
      </div>
      <div
        style={{ ...box(276, 16, 20, 592), ...paperSurface(collage.paper) }}
      />
      <div
        style={{ ...box(16, 287, 542, 19), ...paperSurface(collage.paper) }}
      />
      <div
        style={{ ...box(-22, 607, 618, 24), ...paperSurface(collage.ivory) }}
      />
    </div>
    {children}
  </div>
);
