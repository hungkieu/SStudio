// Video 0007 "Mộc Diệp Phi Vũ", bản short giới thiệu: lời đoạn rap chạy trên clip phố đêm phủ tối, đèn và lá vàng động theo phách 88 BPM.
import { AbsoluteFill, Composition, Html5Audio, interpolate, interpolateColors, OffthreadVideo, random, useCurrentFrame } from "remotion";
import { FONT } from "../../../shared/font";
import { ease } from "../../../shared/motion";
import nen from "./assets/footage/nen.mp4";
import nhac from "./assets/nhac.wav";
import { FONT_HAN } from "./font";
import { LOI } from "./loi";
import nhip from "./nhip.json"; // [giây trong bài, độ mạnh của trống 0–1], mỗi phách một mục

const FPS = 30;
const TU = 86.11; // giây trong bài, đúng một phách
const DEN = 117.7;
const TAT_NHAC = 117.35; // trước tiếng "Một" của câu sau
const TO = 1.16; // +1,3 dB: đoạn này −15,3 LUFS, đỉnh −3,6 dBTP
const VANG = "#ffc94a";

const RONG = 860; // cột chữ: lề trái 80, chừa 140 bên phải
const O_CAO = 250; // một câu, hai hàng
const O_CACH = 40;

const kep = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Phách gần nhất đã qua. */
const phach = (t: number) => Math.max(0, nhip.filter(([p]) => p <= t).length - 1);

/** Đập theo trống: bật lên đúng phách rồi tắt dần. */
const dap = (t: number) => {
  const [p, manh] = nhip[phach(t)];
  return manh * Math.exp(-Math.max(0, t - p) / 0.17);
};

/** Đồng hồ của lá, đơn vị phách: mỗi phách lao tới rồi chậm lại, không đứng hẳn. */
const gio = (t: number) => {
  const k = phach(t);
  const tu = nhip[k][0];
  const den = k + 1 < nhip.length ? nhip[k + 1][0] : tu + 60 / 88; // video dài hơn phách cuối 0,1 giây
  const p = interpolate(t, [tu, den], [0, 1], kep);
  return k + 0.35 * p + 0.65 * ease.out(p);
};

const mod = (a: number, b: number) => ((a % b) + b) % b;

const La: React.FC<{ i: number; g: number }> = ({ i, g }) => {
  const r = (ten: string, a: number, b: number) => a + (b - a) * random(`${ten}-${i}`);
  const gan = i >= 26; // vài lá sát ống kính: to, nhòe
  const co = gan ? r("co", 2.2, 3) : r("co", 0.45, 1.15);
  const x = mod(r("x", 0, 1400) + g * r("vx", 14, 40), 1400) - 160 + 50 * Math.sin(g * 0.8 + r("pha", 0, 6));
  const y = mod(r("y", 0, 2300) + g * r("vy", 60, 110) * (gan ? 1.8 : 1), 2300) - 190;
  return (
    <svg
      viewBox="-30 -50 60 100"
      width={60}
      height={100}
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        opacity: gan ? 0.5 : r("mo", 0.6, 0.95),
        filter: gan ? "blur(7px)" : undefined,
        transform: `translate(${x}px, ${y}px) scale(${co}) rotate(${r("z", 0, 360) + g * r("vz", -28, 28)}deg) rotate3d(1, ${r("truc", -0.6, 0.6)}, 0, ${r("lat", 0, 360) + g * r("vl", 35, 75)}deg)`,
      }}
    >
      <path d="M0 -46 C22 -26 25 8 0 36 C-25 8 -22 -26 0 -46 Z" fill={["#f2a51f", "#e0791c", "#ffc94a", "#c9561a"][i % 4]} />
      <path d="M0 -40 L0 48 M0 -16 L12 -26 M0 -16 L-12 -26 M0 2 L15 -9 M0 2 L-15 -9 M0 18 L11 9 M0 18 L-11 9" stroke="#7a3510" strokeWidth={1.8} fill="none" />
    </svg>
  );
};

/** Chia câu thành hai hàng dài gần bằng nhau. */
const haiHang = (cau: string) => {
  const tieng = cau.split(" ");
  const lech = (k: number) => Math.abs(tieng.slice(0, k).join(" ").length - tieng.slice(k).join(" ").length);
  const cat = tieng.reduce((a, _, k) => (k && lech(k) < lech(a) ? k : a), 1);
  return [tieng.slice(0, cat), tieng.slice(cat)];
};

const Cau: React.FC<{ cau: string; moc: readonly number[]; t: number }> = ({ cau, moc, t }) => {
  const hang = haiHang(cau);
  const co = Math.min(104, RONG / (0.54 * Math.max(...hang.map((h) => h.join(" ").length))));
  return hang.map((h, j) => (
    <div key={j} style={{ display: "flex", gap: co * 0.25, fontSize: co, lineHeight: 1.2, whiteSpace: "nowrap" }}>
      {h.map((tieng, k) => {
        const m = moc[k + (j ? hang[0].length : 0)];
        const vao = interpolate(t, [m - 0.1, m + 0.14], [0, 1], { ...kep, easing: ease.out });
        return (
          <span
            key={k}
            style={{
              opacity: vao,
              color: interpolateColors(t, [m + 0.1, m + 0.5], [VANG, "#ffffff"]),
              transform: `translateX(${(1 - vao) * 260}px) skewX(${(1 - vao) * -14}deg)`,
            }}
          >
            {tieng}
          </span>
        );
      })}
    </div>
  ));
};

const TenBai: React.FC = () => (
  <>
    <div style={{ fontSize: 98, lineHeight: 1.2, whiteSpace: "nowrap" }}>Mộc Diệp Phi Vũ</div>
    <div style={{ fontFamily: FONT_HAN, fontSize: 104, lineHeight: 1.2, letterSpacing: 28, color: VANG }}>木葉飛舞</div>
  </>
);

// Cột chữ cuộn: tên bài, các câu, tên bài. Câu mới đẩy câu trước lên trên.
const VAO = [TU - 9, ...LOI.map(([, moc]) => moc[0] - 0.24), 115.95];

const CotChu: React.FC<{ t: number }> = ({ t }) => {
  const vt = VAO.reduce((s, v, i) => (i ? s + interpolate(t, [v, v + 0.3], [0, 1], { ...kep, easing: ease.out }) : 0), 0);
  return (
    <div style={{ height: 2 * O_CAO + O_CACH, width: RONG }}>
      <div style={{ display: "flex", flexDirection: "column", gap: O_CACH, transform: `translateY(${(1 - vt) * (O_CAO + O_CACH)}px)` }}>
        {VAO.map((_, i) => (
          <div
            key={i}
            style={{
              height: O_CAO,
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              opacity: interpolate(i - vt, [-1.6, -1, 0], [0, 0.32, 1], kep),
              transform: `scale(${interpolate(i - vt, [-1, 0], [0.82, 1 + 0.035 * dap(t)], kep)})`,
              transformOrigin: "left center",
            }}
          >
            {i > 0 && i <= LOI.length ? <Cau cau={LOI[i - 1][0]} moc={LOI[i - 1][1]} t={t} /> : i === 0 || t >= VAO[i] ? <TenBai /> : null}
          </div>
        ))}
      </div>
    </div>
  );
};

// Tên kênh trôi chậm như video 0006, nhưng chỉ trong vùng dưới chữ (y 960–1460) để không đè lời hát.
const Watermark: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill>
    <div
      style={{
        width: 160,
        textAlign: "center",
        fontFamily: FONT,
        fontWeight: 700,
        fontSize: 36,
        lineHeight: 1.2,
        color: "#fff",
        opacity: 0.45,
        textShadow: "0 0 8px rgba(0,0,0,.8)",
        transform: `translate(${430 + 340 * Math.sin((t / 23) * 2 * Math.PI)}px, ${1210 + 230 * Math.cos((t / 31) * 2 * Math.PI)}px)`,
      }}
    >
      kikixii
    </div>
  </AbsoluteFill>
);

const LoiRap: React.FC = () => {
  const t = TU + useCurrentFrame() / FPS;
  const d = dap(t);
  const g = gio(t);
  return (
    <AbsoluteFill style={{ backgroundColor: "#07060a", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${1.03 + 0.025 * d})`, transformOrigin: "60% 70%", filter: `brightness(${0.5 + 0.38 * d}) saturate(1.1)` }}>
        <OffthreadVideo muted src={nen} />
      </AbsoluteFill>
      {/* Đèn quầy hàng tỏa sáng theo phách */}
      <AbsoluteFill style={{ mixBlendMode: "screen", opacity: 0.1 + 0.6 * d, background: "radial-gradient(circle at 58% 70%, rgba(255,170,60,.75), rgba(255,130,30,.2) 28%, transparent 52%)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(rgba(5,4,8,.72), rgba(5,4,8,.6) 42%, transparent 60%, rgba(5,4,8,.55))" }} />
      <AbsoluteFill>
        {Array.from({ length: 30 }, (_, i) => (
          <La key={i} i={i} g={g} />
        ))}
      </AbsoluteFill>
      <AbsoluteFill
        style={{ display: "flex", flexDirection: "column", gap: 20, padding: "350px 140px 400px 80px", fontFamily: FONT, fontWeight: 800, color: "#fff", textShadow: "0 4px 26px rgba(0,0,0,.85), 0 0 6px rgba(0,0,0,.6)" }}
      >
        <CotChu t={t} />
      </AbsoluteFill>
      <Watermark t={t} />
      <Html5Audio src={nhac} trimBefore={Math.round(TU * FPS)} volume={(f) => TO * interpolate(TU + f / FPS, [116.3, TAT_NHAC], [1, 0], kep)} />
    </AbsoluteFill>
  );
};

export const VideoMocDiepPhiVu: React.FC = () => (
  <Composition id="moc-diep-phi-vu-tiktok" component={LoiRap} durationInFrames={Math.round((DEN - TU) * FPS)} fps={FPS} width={1080} height={1920} />
);
