// map-hatch · MapHatch · 5s · 1080×1080
// Viền hiện dần, gạch chéo lấp vùng và thẻ địa điểm lần lượt hiện.
// Xem ../catalog.json và ../README.md.
import { useId } from "react";
import { AbsoluteFill, Img } from "remotion";
import { dur, ease, stagger, useTween } from "../../motion";
import { Khung, mau } from "../chung";
import hoaKy from "./assets/hoa-ky.json";
import alaska from "./assets/alaska.json";
import hawaii from "./assets/hawaii.json";
import trungQuoc from "./assets/trung-quoc.json";
import nenHoaKy from "./assets/nen-hoa-ky.jpg";
import nenAlaska from "./assets/nen-alaska.jpg";
import nenHawaii from "./assets/nen-hawaii.jpg";
import nenTrungQuoc from "./assets/nen-trung-quoc.jpg";
import factory from "./assets/factory.svg";
import hardHat from "./assets/hard-hat.svg";

const icons = { factory, worker: hardHat };

type MapMarker = {
  x: number;
  y: number;
  icon: keyof typeof icons;
  label?: string;
};

type MapLayer = {
  image: string;
  outline: string;
};

type MapInset = MapLayer & {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
};

export type MapHatchData = MapLayer & {
  credit: string;
  markers?: readonly MapMarker[];
  insets?: readonly MapInset[];
};

const KHUNG = 1080;
const VIEN_TU = 0.35;
const GACH_TU = 0.8;
const THE_TU = 1.75;
const GIU_TU = 3.7;
const CREDIT = "HÌNH VÀ ĐƯỜNG BIÊN · NATURAL EARTH";

const dataHoaKy: MapHatchData = {
  image: nenHoaKy,
  outline: hoaKy.outline,
  credit: CREDIT,
  markers: [
    { x: 395, y: 334, icon: "factory", label: "NHÀ MÁY" },
    { x: 510, y: 461, icon: "worker", label: "LAO ĐỘNG" },
  ],
  insets: [
    { ...alaska, image: nenAlaska, x: 65, y: 796, label: "ALASKA" },
    { ...hawaii, image: nenHawaii, x: 499, y: 796, label: "HAWAII" },
  ],
};

const dataTrungQuoc: MapHatchData = {
  image: nenTrungQuoc,
  outline: trungQuoc.outline,
  credit: CREDIT,
  markers: [
    { x: 683, y: 438, icon: "factory", label: "NHÀ MÁY" },
    { x: 608, y: 560, icon: "worker", label: "LAO ĐỘNG" },
  ],
};

const MapPanel = ({
  image,
  outline,
  x = 0,
  y = 0,
  width = KHUNG,
  height = KHUNG,
  label,
  vien,
  gach,
}: MapLayer &
  Partial<Omit<MapInset, keyof MapLayer>> & { vien: number; gach: number }) => {
  const id = useId();
  const ke = id + "-gach";
  const cat = id + "-vung";
  const ink = mau.mapInk;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        overflow: "hidden",
      }}
    >
      <Img
        src={image}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "fill",
          filter: "brightness(0.54)",
        }}
      />
      <svg
        width={width}
        height={height}
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <pattern
            id={ke}
            width={14}
            height={14}
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-43)"
          >
            <path
              d="M 0 7 H 14"
              stroke={ink}
              strokeWidth={2.35}
              opacity={0.84}
            />
          </pattern>
          <clipPath id={cat}>
            <path d={outline} clipRule="evenodd" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${cat})`}>
          <rect
            width={gach * width}
            height={height}
            fill={ink}
            opacity={0.07}
          />
          <rect width={gach * width} height={height} fill={`url(#${ke})`} />
        </g>
        <path
          d={outline}
          pathLength={1}
          fill="none"
          stroke={ink}
          strokeWidth={label ? 1.35 : 2.25}
          strokeLinejoin="round"
          strokeDasharray="1 1"
          strokeDashoffset={1 - vien}
        />
      </svg>
      {label ? (
        <AbsoluteFill
          style={{ border: `1px solid ${ink}99`, boxSizing: "border-box" }}
        >
          <span
            style={{
              position: "absolute",
              left: 10,
              top: 10,
              background: mau.bg,
              padding: "4px 6px",
              color: ink,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: 1.6,
            }}
          >
            {label}
          </span>
        </AbsoluteFill>
      ) : null}
    </div>
  );
};

export const MapHatch = ({
  data = dataHoaKy,
}: {
  readonly data?: MapHatchData;
}) => {
  const k = useTween();
  const vien = k(VIEN_TU, VIEN_TU + dur.slow * 1.5, 0, 1, ease.inOut);
  const gach = k(GACH_TU, THE_TU + dur.base * 1.3, 0, 1, ease.inOut);
  const ink = mau.mapInk;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Khung title="" len={GIU_TU}>
        <MapPanel
          image={data.image}
          outline={data.outline}
          vien={vien}
          gach={gach}
        />
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse at 52% 43%, transparent 40%, ${mau.bg}E3 100%)`,
          }}
        />
        {data.insets?.map((inset) => (
          <MapPanel key={inset.label} {...inset} vien={vien} gach={gach} />
        ))}
        <svg
          width={KHUNG}
          height={KHUNG}
          style={{ position: "absolute", inset: 0 }}
        >
          {data.markers?.map(({ x, y, icon, label }, i) => {
            const at = THE_TU + Math.min(i, 4) * stagger * 8;
            const hien = k(at, at + dur.quick, 0, 1);
            return (
              <g
                key={i}
                opacity={hien}
                transform={`translate(${x} ${y + 15 * (1 - hien)})`}
              >
                <rect
                  x={-34}
                  y={-34}
                  width={68}
                  height={68}
                  fill={mau.bg}
                  stroke={ink}
                  strokeWidth={2}
                />
                <foreignObject x={-22} y={-22} width={44} height={44}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      backgroundColor: ink,
                      maskImage: `url("${icons[icon]}")`,
                      maskSize: "contain",
                      maskRepeat: "no-repeat",
                    }}
                  />
                </foreignObject>
                {label ? (
                  <>
                    <rect
                      x={-61}
                      y={35}
                      width={122}
                      height={26}
                      fill={mau.bg}
                      stroke={ink}
                      strokeWidth={1.2}
                    />
                    <text
                      y={53}
                      fill={ink}
                      textAnchor="middle"
                      fontSize={13}
                      fontWeight={700}
                      letterSpacing={1.7}
                    >
                      {label}
                    </text>
                  </>
                ) : null}
              </g>
            );
          })}
        </svg>
        <div
          style={{
            position: "absolute",
            bottom: 61,
            right: 65,
            color: ink,
            opacity: 0.8,
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: 1.8,
          }}
        >
          {data.credit}
        </div>
      </Khung>
    </AbsoluteFill>
  );
};

export const MapHatchChina = () => <MapHatch data={dataTrungQuoc} />;
