// Giờ của bài hát. Trong Sequence, useCurrentFrame chạy lại từ 0, nên cảnh bọc GocGio để mọi mốc vẫn là giây của bài.
import { createContext, useContext } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import nhip from "./nhip.json";

export const GocGio = createContext(0);
export const useGiay = () => {
  const { fps } = useVideoConfig();
  return useCurrentFrame() / fps + useContext(GocGio);
};
/** Phách gần giây `t` nhất (nhip.json đo bằng librosa). */
export const phach = (t: number) =>
  nhip.reduce((a, b) => (Math.abs(b - t) < Math.abs(a - t) ? b : a));
/** 0 → 1 từ giây a tới giây b, có kẹp. */
export const doan = (t: number, a: number, b: number) =>
  interpolate(t, [a, b], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
