// Video 0004 "Chưa ai muốn về": video nhạc thủy mặc. B01 tên bài trên nước, B02 cảnh chiều, còn lại theo canh.ts. Lời đề ở góc theo loi.ts.
import {
  AbsoluteFill,
  Composition,
  Html5Audio,
  Sequence,
  useCurrentFrame,
} from "remotion";
import nhac from "./assets/nhac.wav";
import { CanhChieu } from "./CanhChieu";
import { CanhTranh } from "./CanhTranh";
import { doan } from "./gio";
import { LoiDe } from "./LoiDe";
import { SongNuoc } from "./SongNuoc";
import { TenBaiTrenNuoc } from "./TenBaiTrenNuoc";
import { TenHan } from "./TenHan";

const FPS = 30;
const DAI = 190.4; // giây, bằng bản nhạc
const GIONG_VAO = 15.4; // câu hát đầu tiên
const TAN_NEN = 21.2; // mặt nước mở đầu còn lay động tới lúc núi lướt vào
const HET_CHIEU = 28.6;
const kh = (giay: number) => Math.round(giay * FPS);

const TanDi: React.FC<{
  tu: number;
  den: number;
  children: React.ReactNode;
}> = ({ tu, den, children }) => (
  <AbsoluteFill style={{ opacity: 1 - doan(useCurrentFrame() / FPS, tu, den) }}>
    {children}
  </AbsoluteFill>
);

const ChuaAiMuonVe: React.FC = () => (
  <AbsoluteFill>
    <Sequence name="B02 Chiều" durationInFrames={kh(HET_CHIEU)}>
      <CanhChieu het={HET_CHIEU} />
    </Sequence>
    <Sequence name="B01 Tên bài" durationInFrames={kh(TAN_NEN)}>
      <TanDi tu={GIONG_VAO + 1} den={TAN_NEN}>
        <TenBaiTrenNuoc tanTu={12} tanDen={GIONG_VAO} />
      </TanDi>
    </Sequence>
    <CanhTranh het={DAI} />
    <Sequence name="Sóng nước">
      <SongNuoc tu={TAN_NEN - 1} />
    </Sequence>
    <Sequence name="Lời đề">
      <LoiDe />
    </Sequence>
    <Sequence name="Tên Hán">
      <TenHan />
    </Sequence>
    <Html5Audio src={nhac} />
  </AbsoluteFill>
);

export const VideoChuaAiMuonVe: React.FC = () => (
  <Composition
    id="chua-ai-muon-ve-facebook"
    component={ChuaAiMuonVe}
    durationInFrames={kh(DAI)}
    fps={FPS}
    width={1920}
    height={1080}
  />
);
