// Video 0006 "Hai con mèo bên cửa sổ": cả bài 189,1 giây. Cảnh ở B01.tsx (mở đầu) và Bai.tsx (B02–B17), giờ đổi cảnh ở CANH.
import { AbsoluteFill, Composition, Html5Audio, interpolate, Sequence, useCurrentFrame } from "remotion";
import nhac from "./assets/nhac.wav";
import { B01 } from "./B01";
import { CANH } from "./Bai";
import { kep, Loi } from "./Canh";
import { TuGiay } from "./Nhay";

const FPS = 30;
const DAI = Math.floor(189.1 * FPS);

// Vừa cắt sang thì hình giật nhẹ lại gần, bốn khung là yên.
const Giat = ({ children }: { readonly children: React.ReactNode }) => (
  <AbsoluteFill style={{ transform: `scale(${interpolate(useCurrentFrame(), [0, 4], [1.04, 1], kep)})` }}>{children}</AbsoluteFill>
);

const tatCa = [["B01 · mở đầu", 0, B01] as const, ...CANH].map(([ten, tu, C]) => ({ ten, tu: Math.round(tu * FPS), C }));

const HatHaiConMeo = () => (
  <AbsoluteFill style={{ background: "#fdfbfe" }}>
    {tatCa.map(({ ten, tu, C }, i) => (
      <Sequence key={ten} name={ten} from={tu} durationInFrames={(tatCa[i + 1]?.tu ?? DAI) - tu} premountFor={FPS}>
        <TuGiay.Provider value={tu / FPS}>
          <Giat>
            <C />
          </Giat>
        </TuGiay.Provider>
      </Sequence>
    ))}
    <Loi />
    <Html5Audio src={nhac} />
  </AbsoluteFill>
);

export const VideoHaiConMeo: React.FC = () => (
  <Composition id="hai-con-meo-tiktok" component={HatHaiConMeo} durationInFrames={DAI} fps={FPS} width={1080} height={1920} />
);
