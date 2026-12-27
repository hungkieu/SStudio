// Một lớp lướt nhanh vào khung: lao trước phách, tới phách thì gần dừng, rồi trôi rất chậm. Nhòe theo hướng lao.
import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, interpolate, useVideoConfig } from "remotion";
import { ease } from "../../../shared/motion";
import { doan, useGiay } from "./gio";

export const DOI = 0.3; // giây lao trước phách: tới phách thì đã đi hơn 9 phần 10 đường
const LAO = 0.85;

export type LopProps = {
  id: string;
  den: number; // giây (phách) lớp tới chỗ
  tu: readonly [number, number]; // px lệch lúc còn ngoài khung; [0, 0]: hiện dần tại chỗ
  troi?: readonly [number, number, number, number]; // trôi chậm: x, y lúc tới → x, y cuối cảnh
  het: number;
  muc?: boolean; // mực nhân lên nền
  them?: string;
  goc?: string;
  tan?: readonly [number, number]; // giây bắt đầu tan vào sương, giây tan hết
  vien?: boolean; // cảnh kín khung: mép đi trước mờ dần, hết mờ khi tới chỗ
  loc?: string;
};

export const Lop: React.FC<LopProps & { children: ReactNode }> = ({
  id,
  den,
  tu,
  troi = [0, 0, 0, 0],
  het,
  muc = false,
  them = "",
  goc,
  tan,
  vien,
  loc = "",
  children,
}) => {
  const { fps } = useVideoConfig();
  const t = useGiay();
  const dau = den - DOI;
  if (t < dau || (tan && t > tan[1])) return null;
  const con = (s: number) =>
    1 -
    interpolate(s, [dau, dau + LAO], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: ease.out,
    });
  const c = con(t);
  const q = doan(t, dau, het);
  const x = tu[0] * c + troi[0] + (troi[2] - troi[0]) * q;
  const y = tu[1] * c + troi[1] + (troi[3] - troi[1]) * q;
  const v = Math.abs(con(t - 0.5 / fps) - con(t + 0.5 / fps)) * 0.28; // theo quãng đi trong một khung
  const [nx, ny] = [Math.abs(tu[0]) * v, Math.abs(tu[1]) * v];
  const nhoe = nx + ny > 0.6;
  const hien = tu[0] === 0 && tu[1] === 0 ? doan(t, dau, den + 0.9) : 1;
  const di = tan ? doan(t, tan[0], tan[1]) : 0;
  const mep = vien ? Math.min(1, c * 5) * 22 : 0;
  const huong =
    tu[0] > 0 ? "right" : tu[0] < 0 ? "left" : tu[1] > 0 ? "bottom" : "top";
  const style: CSSProperties = {
    mixBlendMode: muc ? "multiply" : "normal",
    transform: `translate(${x}px, ${y}px) ${them}`,
    transformOrigin: goc,
    opacity: hien * (1 - di),
    filter:
      `${loc} ${nhoe ? `url(#${id})` : ""} ${di > 0 ? `blur(${di * 14}px)` : ""}`.trim() ||
      undefined,
    maskImage:
      mep > 0.2
        ? `linear-gradient(to ${huong}, transparent, #000 ${mep}%)`
        : undefined,
  };
  return (
    <>
      {nhoe ? (
        <svg width={0} height={0} style={{ position: "absolute" }}>
          <filter
            id={id}
            x="-15%"
            y="-15%"
            width="130%"
            height="130%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation={`${nx} ${ny}`} />
          </filter>
        </svg>
      ) : null}
      <AbsoluteFill style={style}>{children}</AbsoluteFill>
    </>
  );
};
