// Khung, màu và vật liệu giấy dùng chung cho nhóm Collage.
import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Img, useVideoConfig } from "remotion";
import { Khung, mau } from "../chung";
import grain from "./assets/van-giay.png";
import { FONT } from "../../font";

const SIDE = 1080;
const blue = `color-mix(in srgb, ${mau.series[1]} 69%, ${mau.bg})`;
const paper = `color-mix(in srgb, ${mau.mapInk} 84%, ${mau.ink})`;
export const collage = {
  ink: `color-mix(in srgb, ${mau.bg} 88%, ${mau.mapInk})`,
  red: `color-mix(in srgb, ${mau.down} 69%, ${mau.bg})`,
  blue,
  paleBlue: `color-mix(in srgb, ${blue} 46%, ${paper})`,
  paper,
  ivory: `color-mix(in srgb, ${mau.mapInk} 52%, white)`,
  serif: FONT, // ponytail: giữ tên khoá cũ cho 55 chỗ dùng; từ 12/12/2026 mọi chữ là Roboto (shared/font.ts)
  texture: `url("${grain}")`,
  shadow: `drop-shadow(4px 13px 10px ${mau.bg}77)`,
};

export const box = (
  left: number,
  top: number,
  width: number,
  height: number,
): CSSProperties => ({ position: "absolute", left, top, width, height });

export const lineClamp = (lines: number): CSSProperties => ({
  display: "-webkit-box",
  WebkitBoxOrient: "vertical",
  WebkitLineClamp: lines,
  overflow: "hidden",
  overflowWrap: "anywhere",
});

export const paperSurface = (
  backgroundColor = collage.ivory,
): CSSProperties => ({
  backgroundColor,
  backgroundImage: collage.texture,
  color: collage.ink,
});

export const CollageStage = ({
  children,
  len = 3.85,
  primary = collage.red,
}: {
  readonly children: ReactNode;
  readonly len?: number;
  readonly primary?: string;
}) => {
  const { width, height } = useVideoConfig();
  const content = (
    <Khung title="" len={len} background={primary}>
      {children}
    </Khung>
  );
  if (width === SIDE && height === SIDE) return content;

  const vertical = height > width;
  const square = width === height;
  const left = square ? 0 : width * (vertical ? 60 / SIDE : 0.05);
  const right = square ? 0 : width * (vertical ? 140 / SIDE : 0.05);
  const top = square ? 0 : height * (vertical ? 150 / 1920 : 0.05);
  const bottom = square ? 0 : height * (vertical ? 400 / 1920 : 0.05);
  const safeWidth = width - left - right;
  const safeHeight = height - top - bottom;
  const size = Math.min(safeWidth, safeHeight);

  return (
    <AbsoluteFill name="Nền Collage" style={paperSurface(primary)}>
      <div
        style={{
          ...box(
            left + (safeWidth - size) / 2,
            top + (safeHeight - size) / 2,
            SIDE,
            SIDE,
          ),
          transform: `scale(${size / SIDE})`,
          transformOrigin: "top left",
          overflow: "hidden",
        }}
      >
        {content}
      </div>
    </AbsoluteFill>
  );
};

export const CollageBoard = ({
  children,
  name,
  primary = collage.red,
}: {
  readonly children: ReactNode;
  readonly name: string;
  readonly primary?: string;
}) => (
  <AbsoluteFill
    name={name}
    style={{ ...paperSurface(primary), overflow: "hidden" }}
  >
    {children}
  </AbsoluteFill>
);

export const CollageTitle = ({ children, center = false }: { readonly children: string; readonly center?: boolean }) => (
  <div
    style={{
      ...box(78, 90, 925, 175),
      textAlign: center ? "center" : undefined,
      ...lineClamp(2),
      color: collage.ivory,
      fontFamily: collage.serif,
      fontWeight: 700,
      fontSize: 78,
      lineHeight: 0.99,
      letterSpacing: -3.6,
      whiteSpace: "pre-line",
    }}
  >
    {children}
  </div>
);

export const CollagePhoto = ({
  src,
  position = "center",
  style,
}: {
  readonly src: string;
  readonly position?: string;
  readonly style?: CSSProperties;
}) => (
  <Img
    src={src}
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
      objectPosition: position,
      filter: "grayscale(1) sepia(.17) contrast(1.12)",
      display: "block",
      ...style,
    }}
  />
);
