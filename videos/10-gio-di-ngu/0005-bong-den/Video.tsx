// Video 0005 "Tôi là một cái bóng đèn": một cảnh, bóng đèn có mặt bật tắt theo phách, phụ đề chạy vào đúng nhịp rồi sáng dần từng tiếng.
import { AbsoluteFill, Composition, Html5Audio, interpolate, interpolateColors, useCurrentFrame } from "remotion";
import { FONT } from "../../../shared/font";
import nhac from "./assets/nhac.wav";
import { ease } from "../../../shared/motion";
import { DOAN, LOI, SANG_LAI, TAT, TAT_HAN } from "./loi";
import nhip from "./nhip.json"; // phách, đo bằng librosa

const FPS = 30;
const DAI = 143.65; // giây, bằng bản nhạc
const VANG = "#ffd34d";
const MUC = "#4a2a08";

const TEN = "Bóng đèn tư vấn tình cảm"; // giữ chỗ phụ đề lúc dạo đầu chưa có lời
const LAO = 0.22; // giây một câu chạy vào

const kep = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const BongDen: React.FC<{ t: number; sang: number; mieng: number }> = ({ t, sang, mieng }) => {
  const nhay = interpolate(t % 3.7, [0, 0.07, 0.14], [1, 0.08, 1], kep); // chớp mắt
  const ngoNgac = t >= SANG_LAI; // mắt to, miệng tròn
  const mat = ngoNgac ? 1.35 : 1;
  return (
    <svg width={580} height={754} viewBox="0 0 800 1040" style={{ overflow: "visible" }}>
      <g>
        <line x1={400} y1={-100} x2={400} y2={330} stroke="#15171c" strokeWidth={14} />
        <circle cx={400} cy={700} r={430} fill="url(#quang)" opacity={sang} />
        <rect x={325} y={320} width={150} height={150} rx={22} fill="#6d727d" />
        {[355, 392, 429].map((y) => (
          <rect key={y} x={315} y={y} width={170} height={16} rx={8} fill="#9aa0ac" />
        ))}
        <path
          d="M330 465 C330 540 190 570 190 730 A210 210 0 0 0 610 730 C610 570 470 540 470 465 Z"
          fill={interpolateColors(sang, [0, 1], ["#3b3f4a", VANG])}
          stroke={interpolateColors(sang, [0, 1], ["#5a5f6c", "#fff3c4"])}
          strokeWidth={10}
        />
        <g fill={MUC}>
          {[320, 480].map((x) => (
            <g key={x} transform={`translate(${x} 700) scale(${mat} ${mat * nhay})`}>
              <ellipse rx={34} ry={42} fill="#fff" />
              <circle cx={0} cy={4} r={19} />
            </g>
          ))}
          <ellipse cx={400} cy={815} rx={ngoNgac ? 24 : 46 - 10 * mieng} ry={ngoNgac ? 28 : 6 + 32 * mieng} />
        </g>
      </g>
      <defs>
        <radialGradient id="quang">
          <stop offset="0.3" stopColor={VANG} stopOpacity={0.55} />
          <stop offset="1" stopColor={VANG} stopOpacity={0} />
        </radialGradient>
      </defs>
    </svg>
  );
};

/** Vị trí mốc gần nhất đã qua trong dãy tăng dần, -1 nếu chưa tới mốc nào. */
const daQua = (moc: readonly number[], t: number) => moc.filter((m) => m <= t).length - 1;
const cuoi = (moc: readonly number[]) => moc[moc.length - 1];

// Mỗi câu dừng đúng nửa phách gần tiếng đầu nhất, nhưng không chen vào lúc câu trước còn đang hát.
const NUA = nhip.flatMap((p, i) => (i + 1 < nhip.length ? [p, (p + nhip[i + 1]) / 2] : [p]));
const DUNG = LOI.map(([, moc], i) => {
  const den = NUA.reduce((a, b) => (Math.abs(b - moc[0]) < Math.abs(a - moc[0]) ? b : a));
  return i ? Math.max(den, cuoi(LOI[i - 1][1]) + 0.1 + LAO) : den;
});

/** 0 → 1: đèn sáng một phách, tắt một phách. */
const doSang = (t: number) => {
  if (t >= TAT) return t >= SANG_LAI && t < TAT_HAN ? 1 : 0;
  const k = daQua(nhip, t);
  if (k < 1) return 1;
  const p = interpolate(t - nhip[k], [0, 0.07], [0, 1], kep);
  return k % 2 ? 1 - p : p;
};

const PhuDe: React.FC<{ t: number }> = ({ t }) => {
  const i = daQua(DUNG, t + LAO);
  if (i >= 0 && t > cuoi(LOI[i][1]) + 1.5) return null;
  const [chu, moc] = i < 0 ? [TEN, null] : LOI[i];
  const vao = i < 0 ? 0 : interpolate(t, [DUNG[i] - LAO, DUNG[i]], [i % 2 ? 800 : -800, 0], { ...kep, easing: ease.out });
  return (
    // balance: hai dòng dài gần bằng nhau, không rớt lẻ một chữ
    <div style={{ textAlign: "center", textWrap: "balance", transform: `translateX(${vao}px)` }}>
      {chu.split(" ").map((tieng, k) => (
        <span
          key={k}
          style={{
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 64,
            lineHeight: 1.3,
            color: !moc || t >= moc[k] - 0.05 ? VANG : "#fff",
            WebkitTextStroke: "11px #101218",
            paintOrder: "stroke fill",
          }}
        >
          {k ? " " : ""}
          {tieng}
        </span>
      ))}
    </div>
  );
};

const TIENG = LOI.flatMap(([, moc]) => moc);

const BongDenHat: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const sang = doSang(t);
  const tuong = DOAN[daQua(DOAN.map(([tu]) => tu), t)][1];
  // Miệng há theo tiếng hát gần nhất rồi khép dần.
  const tieng = TIENG[daQua(TIENG, t)] ?? -9;
  const mieng = interpolate(t - tieng, [0, 0.08, 0.35], [0.2, 1, 0], kep);
  return (
    <AbsoluteFill style={{ backgroundColor: tuong }}>
      {/* Gạch men nhà tắm */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.09) 4px, transparent 4px), linear-gradient(90deg, rgba(255,255,255,.09) 4px, transparent 4px)",
          backgroundSize: "130px 130px",
        }}
      />
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 36%, transparent 25%, rgba(0,0,0,.6) 85%)" }} />
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: 0.5 * (1 - sang) }} />
      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, padding: "0 60px 100px" }}>
        <BongDen t={t} sang={sang} mieng={mieng} />
        <div style={{ width: 680, height: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <PhuDe t={t} />
        </div>
      </AbsoluteFill>
      <Html5Audio src={nhac} />
    </AbsoluteFill>
  );
};

export const VideoBongDen: React.FC = () => (
  <Composition id="bong-den-tiktok" component={BongDenHat} durationInFrames={Math.floor(DAI * FPS)} fps={FPS} width={800} height={1200} />
);
