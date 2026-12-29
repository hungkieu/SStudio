// Hành động thương hiệu, bản thử nhịp: cả bọn ngồi xổm chụm đầu, Hà Nhân lẻn vào; dưới vành mũ thấy đôi giày đi tới; ngẩng lên, ba cọng cỏ trên mũ dựng đứng.
// Học nhịp ở videoexample_4 giây 978–990. Các lớp ngồi xổm, khói ở gau/chum-dau/ do lap-chum-dau.py cắt từ ảnh Gemini; gấu váy cắt từ thân nhị sư tỷ.
import { AbsoluteFill, Composition, Img, Sequence, useCurrentFrame } from "remotion";
import { ease, useTween } from "../motion";
import dauCheo from "./gau/ha-nhan/dau-cheo.png";
import dauLung from "./gau/ha-nhan/dau-lung.png";
import danDau from "./gau/chum-dau/dan-dau.png";
import danMong from "./gau/chum-dau/dan-mong.png";
import danThan from "./gau/chum-dau/dan-than.png";
import gauVay from "./khung/goc/gau-vay.png";
import haNhanThan from "./gau/chum-dau/ha-nhan-than.png";
import khoi1 from "./gau/chum-dau/khoi-1.png";
import khoi2 from "./gau/chum-dau/khoi-2.png";
import laoDau from "./gau/chum-dau/lao-dau.png";
import laoMong from "./gau/chum-dau/lao-mong.png";
import laoThan from "./gau/chum-dau/lao-than.png";
import xomChan from "./gau/chum-dau/xom-chan.png";
import xomMong from "./gau/chum-dau/xom-mong.png";
import xomThan from "./gau/chum-dau/xom-than.png";
import { FPS, PhuDe } from "./canh";
import { anhMat } from "./mat";
import { NenPho } from "./VoLuongTong";

const [CHUM, DUOI_MU, NGANG] = [105, 66, 75]; // độ dài ba nhịp, khung
const LOP = { xom: [xomThan, xomMong], dan: [danThan, danMong], lao: [laoThan, laoMong] };
const NHUN = [0, -16, -5, -20, -2, -11]; // nhấp nhổm theo nấc 3 khung như mẫu, không chuyển động mượt

// Nền dìm xuống cho người nổi lên
const Nen: React.FC = () => (
  <AbsoluteFill style={{ filter: "brightness(0.86) saturate(1.5)" }}>
    <NenPho />
  </AbsoluteFill>
);

const neo = (nx: number, ny: number, x: number, y: number, bien = ""): React.CSSProperties => ({ position: "absolute", left: x - nx, top: y - ny, maxWidth: "none", transformOrigin: `${nx}px ${ny}px`, transform: bien });

// Đầu Hà Nhân, gốc ở cằm. co: 1 là cỏ thường, lớn hơn là dựng lên
const Dau: React.FC<{ y: number; lung?: boolean; mat?: string; co?: number; lac?: number }> = ({ y, lung, mat, co = 1, lac = 0 }) => {
  const [anh, nx] = lung ? [dauLung, 362] : [dauCheo, 335];
  return (
    <>
      <Img src={anh} style={{ ...neo(nx, 741, 0, y), clipPath: "inset(100px 0 0 0)" }} />
      <div style={{ position: "absolute", left: 355 - nx, top: y - 741 + 106, transform: `rotate(${lac}deg) scaleY(${co})` }}>
        <Img src={anh} style={{ position: "absolute", left: -355, top: -106, maxWidth: "none", clipPath: "inset(0 0 641px 0)" }} />
      </div>
      {mat ? <Img src={mat} style={{ position: "absolute", left: -165, top: y - 302, width: 250, height: 250, objectFit: "contain" }} /> : null}
    </>
  );
};

// Ngồi xổm nhìn từ sau, gốc ở giữa hai bàn chân. Lớp từ dưới lên: chân, đầu, thân kèm tay, mông (khung/ve-goc.py).
// Chân đứng im, thân và đầu nhấp nhổm, mông đi chậm một nấc và lắc ngang: chỗ gây cười.
export const Xom: React.FC<{ x: number; y: number; k: number; lech: number; lat?: boolean; vai: "xom" | "dan" | "lao"; dau: React.ReactNode }> = ({ x, y, k, lech, lat, vai, dau }) => {
  const n = Math.floor(useCurrentFrame() / 3) + lech + NHUN.length;
  const nhun = NHUN[n % NHUN.length];
  const mong = NHUN[(n - 1) % NHUN.length];
  const lop = (anh: string, bien = "") => <Img src={anh} style={neo(400, 1050, 0, 0, bien)} />;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${lat ? -k : k}, ${k})` }}>
      {lop(xomChan)}
      <div style={{ position: "absolute", left: 0, top: nhun * 1.6, transform: `rotate(${((n % 4) - 1.5) * 0.7}deg)` }}>{dau}</div>
      {lop(LOP[vai][0], `translateY(${nhun}px)`)}
      {lop(LOP[vai][1], `translateX(${n % 2 ? 7 : -7}px) rotate(${n % 2 ? 1.6 : -1.6}deg) scale(${1 - mong / 700}, ${1 + mong / 380})`)}
    </div>
  );
};

const Chum: React.FC = () => {
  const f = useCurrentFrame();
  const k = useTween();
  const vao = k(12 / FPS, 44 / FPS, 0, 1, ease.out);
  const nhay = f < 44 ? -46 * Math.abs(Math.sin((vao * 3 + 0.001) * Math.PI)) : 0;
  const n = Math.floor(f / 4);
  const dan = (x: number, y: number, co: number, lech: number, lat = false, lao = false) => (
    <Xom x={x} y={y} k={co} lech={lech} lat={lat} vai={lao ? "lao" : "dan"} dau={<Img src={lao ? laoDau : danDau} style={neo(400, 1050, 0, 0)} />} />
  );
  const cum = (x: number, y: number, kx: number, ky: number, i: number) => (
    <Img src={(n + i) % 2 ? khoi1 : khoi2} style={neo(480, 330, x, y, `scale(${kx * (1 + ((n + i) % 3) * 0.04)}, ${ky * (1 + ((n + i) % 2) * 0.05)}) rotate(${((n + i) % 3) - 1}deg)`)} />
  );
  return (
    <AbsoluteFill style={{ transform: `scale(${1.02 + f * 0.0006})` }}>
      <Nen />
      {/* khói: cụm to ở sau, hai cụm nhỏ chồng phía trước cho có lớp, vài cục văng ra */}
      {cum(980, 480, 1.3, 1.18, 0)}
      {cum(760, 640, 0.62, 0.6, 1)}
      {cum(1230, 610, 0.7, 0.66, 2)}
      {[0, 1, 2, 3, 4].map((i) => {
        const p = ((f + i * 9) % 30) / 30;
        const g = [-2.75, -2.2, -1.4, -0.85, -0.35][i];
        return <div key={i} style={{ opacity: p > 0.85 ? 0 : 1 }}>{cum(980 + Math.cos(g) * (560 + p * 260), 470 + Math.sin(g) * (300 + p * 170), 0.11 * (1 - p * 0.5), 0.13 * (1 - p * 0.5), i)}</div>;
      })}
      {dan(215, 790, 0.46, 0)}
      {dan(1745, 780, 0.46, 3, true)}
      {dan(505, 875, 0.48, 2)}
      {dan(1450, 885, 0.55, 5, true, true)}
      <Xom
        x={2150 - 1275 * vao}
        y={930 + nhay}
        k={0.6}
        lech={1}
        vai="xom"
        dau={
          <div style={{ position: "absolute", left: 190, top: -385, transform: "rotate(-4deg)" }}>
            <Dau y={0} lung lac={(n % 3) * 5 - 5} />
          </div>
        }
      />
      <PhuDe chu={f > 40 ? "Có gì vui mà chụm đầu cả thế?" : undefined} />
    </AbsoluteFill>
  );
};

const DuoiMu: React.FC = () => {
  const f = useCurrentFrame();
  const buoc = Math.min(3, Math.floor(f / 13)); // ba bước rồi đứng lại
  const p = Math.min(1, (f % 13) / 8);
  const xuong = buoc < 3 ? buoc + p : 3;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transformOrigin: "50% 100%", transform: "translateY(-120px) scale(2.6)" }}>
        <Nen />
      </AbsoluteFill>
      <Img src={gauVay} style={{ ...neo(134, 252, 960, 180 + xuong * 215, `scale(2.9) rotate(${buoc < 3 ? Math.sin(p * Math.PI) * (buoc % 2 ? 3 : -3) : 0}deg)`) }} />
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <path d={`M-40 -20 V${150 + buoc * 6} Q960 ${430 + buoc * 6} 1960 ${150 + buoc * 6} V-20z`} fill="#a86700" stroke="#1b1b1b" strokeWidth={12} />
        <path d={`M-40 ${120 + buoc * 6} Q960 ${395 + buoc * 6} 1960 ${120 + buoc * 6}`} fill="none" stroke="#c98a1c" strokeWidth={16} />
      </svg>
    </AbsoluteFill>
  );
};

const Ngang: React.FC = () => {
  const f = useCurrentFrame();
  const k = useTween();
  const ngang = k(3 / FPS, 9 / FPS, 0, 1, ease.out); // cúi 3 khung, ngẩng phắt lên trong 6 khung
  const co = f < 11 ? 1 : 1 + 0.75 * Math.min(1, (f - 11) / 3) + 0.3 * Math.exp(-(f - 14) / 5) * Math.cos((f - 14) * 1.6) * (f >= 14 ? 1 : 0);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${1.5 + f * 0.0007})` }}>
        <Nen />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 960, top: 1245, transform: "scale(0.98)" }}>
        <Img src={haNhanThan} style={neo(298, 50, 0, -410)} />
        <div style={{ position: "absolute", left: 0, top: -410, transform: `translateY(${110 * (1 - ngang)}px) rotate(${ngang * 5 + Math.max(0, f - 14) * 0.06 - 9 * (1 - ngang)}deg)` }}>
          <Dau y={0} mat={anhMat(f < 32 ? "soc-trang-mat" : "nam-cuoi-nguong-soc-den", false)} co={co} lac={f > 11 && f < 38 ? Math.sin(f * 1.9) * 6 : 0} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Canh: React.FC = () => (
  <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
    <Sequence durationInFrames={CHUM}>
      <Chum />
    </Sequence>
    <Sequence from={CHUM} durationInFrames={DUOI_MU}>
      <DuoiMu />
    </Sequence>
    <Sequence from={CHUM + DUOI_MU} durationInFrames={NGANG}>
      <Ngang />
    </Sequence>
  </AbsoluteFill>
);

export const ChumDau: React.FC = () => <Composition id="phim-chum-dau" component={Canh} width={1920} height={1080} fps={FPS} durationInFrames={CHUM + DUOI_MU + NGANG} />;
