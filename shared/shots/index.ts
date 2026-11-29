// Cửa vào duy nhất của thư viện shot: `import { CandleChart } from "<…>/shared/shots"`.
// Thêm shot: export component ở đây + thêm vào `components` + một mục trong catalog.json (xem README.md).
import catalog from "./catalog.json";
import { BarChart } from "./chart/BarChart";
import { CandleChart } from "./chart/CandleChart";
import { DonutChart } from "./chart/DonutChart";
import { LineChart } from "./chart/LineChart";
import { CabinetReveal } from "./intro/CabinetReveal";
import { MapHatch, MapHatchChina } from "./map/MapHatch";

export { BarChart, CabinetReveal, CandleChart, DonutChart, LineChart, MapHatch, MapHatchChina };
export type { Candle } from "./chart/CandleChart";
export type { MapHatchData } from "./map/MapHatch";

// id trong catalog.json → component. Root.tsx đăng ký composition từ đây.
export const components: Record<string, React.ComponentType> = {
  "chart-candle": CandleChart,
  "chart-line": LineChart,
  "chart-bar": BarChart,
  "chart-donut": DonutChart,
  "map-hatch": MapHatch,
  "map-hatch-china": MapHatchChina,
  "intro-cabinet": CabinetReveal,
};

export const shots = catalog.map((s) => {
  const component = components[s.id];
  if (!component)
    throw new Error(
      `catalog.json có "${s.id}" nhưng shared/shots/index.ts chưa có component`,
    );
  return { ...s, component };
});

// Mọi shot: 5s @30fps, 1080×1080.
export const SHOT = {
  durationInFrames: 150,
  fps: 30,
  width: 1080,
  height: 1080,
};
