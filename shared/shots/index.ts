// Cửa vào duy nhất của thư viện shot: `import { CandleChart } from "<…>/shared/shots"`.
// Thêm shot: export component ở đây + thêm vào `components` + một mục trong catalog.json (xem README.md).
import catalog from "./catalog.json";
import { BarChart } from "./chart/BarChart";
import { CandleChart } from "./chart/CandleChart";
import { DonutChart } from "./chart/DonutChart";
import { LineChart } from "./chart/LineChart";
import { CabinetReveal } from "./intro/CabinetReveal";
import { CityFold } from "./intro/CityFold";
import { CityLights } from "./intro/CityLights";
import { CityPopUp } from "./intro/CityPopUp";
import { CityRain } from "./intro/CityRain";
import { CityTrain } from "./intro/CityTrain";
import { ClueAssembly } from "./intro/ClueAssembly";
import { FinePrint } from "./intro/FinePrint";
import { HouseShadow } from "./intro/HouseShadow";
import { MapPin } from "./intro/MapPin";
import { NewspaperTear } from "./intro/NewspaperTear";
import { PaperBreakdown } from "./intro/PaperBreakdown";
import { PaperScale } from "./intro/PaperScale";
import { PaperSieve } from "./intro/PaperSieve";
import { PullPin } from "./intro/PullPin";
import { TimelineFold } from "./intro/TimelineFold";
import { CoinStacks } from "./intro/CoinStacks";
import { ControlGhost } from "./intro/ControlGhost";
import { FloorBunching } from "./intro/FloorBunching";
import { MoneyPipes } from "./intro/MoneyPipes";
import { PaperCast } from "./intro/PaperCast";
import { PaperFloor } from "./intro/PaperFloor";
import { MapHatch, MapHatchChina } from "./map/MapHatch";
import { NeonCamFocus } from "./neon/NeonCamFocus";
import { NeonCamTrack } from "./neon/NeonCamTrack";
import { NeonCamZoom } from "./neon/NeonCamZoom";
import { NeonHeadlines } from "./neon/NeonHeadlines";
import { NeonHub } from "./neon/NeonHub";
import { NeonSpread } from "./neon/NeonSpread";

export { BarChart, CabinetReveal, CandleChart, DonutChart, LineChart, MapHatch, MapHatchChina };
export { CityPopUp, CityTrain, ClueAssembly, MapPin, NewspaperTear, PaperScale, TimelineFold };
export { CityFold, CityLights, CityRain };
export { FinePrint, HouseShadow, PaperBreakdown, PaperSieve, PullPin };
export { CoinStacks, ControlGhost, FloorBunching, MoneyPipes, PaperCast, PaperFloor };
export { NeonCamFocus, NeonCamTrack, NeonCamZoom, NeonHeadlines, NeonHub, NeonSpread };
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
  "intro-newspaper-tear": NewspaperTear,
  "intro-timeline-fold": TimelineFold,
  "intro-paper-scale": PaperScale,
  "intro-map-pin": MapPin,
  "intro-clue-assembly": ClueAssembly,
  "intro-house-shadow": HouseShadow,
  "intro-fine-print": FinePrint,
  "intro-pull-pin": PullPin,
  "intro-paper-breakdown": PaperBreakdown,
  "intro-paper-sieve": PaperSieve,
  "intro-city-pop-up": CityPopUp,
  "intro-city-train": CityTrain,
  "intro-city-rain": CityRain,
  "intro-city-lights": CityLights,
  "intro-city-fold": CityFold,
  "intro-paper-floor": PaperFloor,
  "intro-coin-stacks": CoinStacks,
  "intro-money-pipes": MoneyPipes,
  "intro-control-ghost": ControlGhost,
  "intro-floor-bunching": FloorBunching,
  "intro-paper-cast": PaperCast,
  "neon-spread": NeonSpread,
  "neon-hub": NeonHub,
  "neon-headlines": NeonHeadlines,
  "neon-cam-track": NeonCamTrack,
  "neon-cam-focus": NeonCamFocus,
  "neon-cam-zoom": NeonCamZoom,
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
