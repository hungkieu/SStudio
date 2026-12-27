// Cảnh chiều (B02): từng lớp mực lướt nhanh vào khung, hãm lại đúng phách rồi trôi rất chậm, không đứng khựng.
// Lớp do tach-lop.py tách từ chieu.png. Mốc là giây của bài hát, đo bằng librosa.
import {
  AbsoluteFill,
  Img,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import giay from "./assets/lop/giay.jpg";
import lau from "./assets/lop/lau.png";
import matTroi from "./assets/lop/mat-troi.png";
import nuiGan from "./assets/lop/nui-gan.png";
import nuiPhai from "./assets/lop/nui-phai.png";
import nuiTrai from "./assets/lop/nui-trai.png";
import nuoc from "./assets/lop/nuoc.png";
import thuyen from "./assets/lop/thuyen.png";
import vetNang from "./assets/lop/vet-nang.png";
import { Lop, type LopProps } from "./Lop";

const PHACH = {
  nuiTrai: 21.0, // tiếng đàn tranh đầu, "Cứ mỗi độ"
  nuiPhai: 21.39,
  nuiGan: 21.73, // "chiều"
  matTroi: 22.16, // "buông": mặt trời hạ xuống
  vetNang: 23.02,
  thuyen: 24.38, // "một con thuyền nhỏ"
  lau: 26.45, // "Chuyện trò"
};
const LopAnh: React.FC<Omit<LopProps, "id"> & { src: string }> = ({
  src,
  muc = true,
  ...p
}) => (
  <Lop id={`chieu-${p.den}`} muc={muc} {...p}>
    <Img src={src} style={{ width: "100%", height: "100%" }} />
  </Lop>
);

/** `het`: giây cảnh kết thúc, các lớp trôi chậm tới đó. */
export const CanhChieu: React.FC<{ het: number }> = ({ het }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const mo = (a: number, b: number) =>
    interpolate(t, [a, b], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const lac = (den: number, bien: number, nhip: number, tat: number) =>
    t < den
      ? 0
      : bien * Math.exp(-(t - den) * tat) * Math.sin((t - den) * nhip);
  const P = PHACH;
  return (
    <AbsoluteFill
      style={{
        transform: `scale(${interpolate(t, [P.nuiTrai, het], [1, 1.06], { extrapolateLeft: "clamp" })})`,
        transformOrigin: "62% 60%",
        isolation: "isolate",
      }}
    >
      <AbsoluteFill>
        <Img src={giay} style={{ width: "100%", height: "100%" }} />
      </AbsoluteFill>
      <LopAnh
        src={matTroi}
        den={P.matTroi}
        tu={[0, -560]}
        troi={[0, -10, 0, 26]}
        het={het}
        muc={false}
      />
      <AbsoluteFill
        style={{
          opacity:
            mo(P.vetNang - 0.15, P.vetNang + 0.5) *
            (0.88 + 0.12 * Math.sin(t * 2.1)),
        }}
      >
        <Img src={vetNang} style={{ width: "100%", height: "100%" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ mixBlendMode: "multiply", opacity: mo(16.5, 20) }}>
        <Img src={nuoc} style={{ width: "100%", height: "100%" }} />
      </AbsoluteFill>
      <LopAnh
        src={nuiTrai}
        den={P.nuiTrai}
        tu={[-1050, 0]}
        troi={[-46, 0, 0, 0]}
        het={het}
      />
      <LopAnh
        src={nuiPhai}
        den={P.nuiPhai}
        tu={[1250, 0]}
        troi={[34, 0, 0, 0]}
        het={het}
      />
      <LopAnh
        src={nuiGan}
        den={P.nuiGan}
        tu={[800, 0]}
        troi={[70, 0, 0, 0]}
        het={het}
      />
      <LopAnh
        src={thuyen}
        den={P.thuyen}
        tu={[1000, 0]}
        troi={[60, 0, -70, 0]}
        het={het}
        goc="66% 62%"
        them={`translateY(${1.6 * Math.sin(t * 1.5)}px) rotate(${lac(P.thuyen - 0.1, 1.5, 4.2, 1.1) + 0.25 * Math.sin(t * 1.1)}deg)`}
      />
      <LopAnh
        src={lau}
        den={P.lau}
        tu={[-760, 120]}
        troi={[-16, 0, -16, 0]}
        het={het}
        goc="0% 100%"
        them={`scale(1.04) skewX(${-lac(P.lau - 0.1, 5, 6.5, 1.6) - 0.7 * Math.sin(t * 1.2)}deg)`}
      />
    </AbsoluteFill>
  );
};
