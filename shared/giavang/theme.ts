// Nguồn sự thật duy nhất cho màu, font, vùng an toàn.
// Đổi cả kênh: sửa `brand`. Đổi riêng một video: spread `brand` trong Video.tsx của video đó.
import { createContext, useContext } from "react";
import { FONT } from "../font";

// Chép từ studio cũ (shared/theme.ts) cho khối short giá vàng. Font cố định Roboto (AGENTS.md).
const fontFamily = FONT;

export type Theme = {
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  highlight: string; // tô số, vùng đánh dấu (phụ đề, chart)
  up: string; // tăng giá
  down: string; // giảm giá
  font: string;
  radius: number;
};

export const brand: Theme = {
  bg: "#0E0F13",
  surface: "#1A1C23",
  text: "#F5F5F2",
  muted: "#A3A7B3",
  accent: "#FFC531",
  highlight: "#FFC531",
  up: "#22C55E",
  down: "#FF3B4E",
  font: fontFamily,
  radius: 28,
};

export const ThemeContext = createContext<Theme>(brand);
export const useTheme = () => useContext(ThemeContext);

// Vùng UI TikTok/Shorts che (AGENTS.md). Video ngang dùng lề chung.
export const safeArea = (width: number, height: number) =>
  height > width
    ? { top: 150, bottom: 400, left: 80, right: 140 }
    : { top: 100, bottom: 100, left: 120, right: 120 };

// Cỡ chữ tối thiểu theo remotion-create/video-layout.md, tính theo cạnh ngắn.
export const typeScale = (width: number, height: number) => {
  const k = Math.min(width, height) / 1080;
  return { headline: 96 * k, body: 48 * k, small: 36 * k };
};
