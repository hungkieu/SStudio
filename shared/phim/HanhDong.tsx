// Cảnh hành động dựng sẵn: ai đánh, ai bị đánh là tham số, "ha-nhan" hoặc tên vai phụ đều được. Xem: `phim-hanh-dong`, từng cảnh `phim-hd-<tên>`.
// Học từ phim mẫu (soi 36 đoạn, 29/12/2026): gần như không vẽ dáng đánh. Người chỉ đứng, đổi chỗ, nghiêng, văng; phần "đánh" là vệt chém, bóng mực, chưởng, nổ, nền tốc độ, rồi đứng hình.
// luc: giây của phim mà đòn chạm, khớp vào chữ đang đọc. Mọi mốc khác tính từ đó. Thêm cảnh: thêm vào HANH_DONG cuối file và một dòng san: trong tinh-huong.csv.
import { AbsoluteFill, Composition, Html5Audio, Img, random, Sequence } from "remotion";
import kiemChem from "../assets/audio/sfx-kiem-chem.wav";
import noChuong from "../assets/audio/sfx-no-chuong.wav";
import vut from "../assets/audio/sfx-whoosh.wav";
import { FONT } from "../font";
import { ease } from "../motion";
import { FPS, May } from "./canh";
import { CO_GAU, CO_VAI, type Co, DanPhong, Duong, HN, KinhHong, Loe, LuyenNguc, MoHoi, type Nen, NhaNgay, RUN, S, VP } from "./CanhSan";
import khoi1 from "./gau/chum-dau/khoi-1.png";
import khoi2 from "./gau/chum-dau/khoi-2.png";
import neoVai from "./gau/vai/neo.json";
import kt from "./kich-thuoc.json";
import { LuongLuc, type MauLuc, SongXungKich, VongSet } from "./Luc";
import { Do, Giua, useNhip } from "./tap";
import { Nhoe } from "./ThuHaNhan";

// ---------- Người ----------
type Tam = "thuong" | "cuoi" | "gian" | "hoang";
const MAT_HN: Record<Tam, string> = { thuong: "m-lanh-lung", cuoi: "m-cuoi-nham-hiem", gian: "m-gian", hoang: "m-tron-mat" };
type Than = React.ComponentProps<typeof HN>["than"];
type AiP = { ten: string; mat?: Tam; than?: Than; co?: Co; x: number; y?: number; lat?: boolean; xoay?: number; gocDau?: number; bongMat?: number; gio?: number; loc?: string; run?: number };
const coNguoi = (ten: string, co: Co) => (ten === "ha-nhan" ? CO_GAU : CO_VAI)[co];
// Dáng gọi theo tên của Hà Nhân; vai phụ có dáng tương ứng (ve-dang-vai.py) thì dùng, chưa có thì đứng thường
const DANG_VAI: Record<string, string> = { tat: "ra-don", quy: "quy" };
const dangVai = (ten: string, than = "dung") => ((neoVai as Record<string, { dang?: object }>)[ten]?.dang ? DANG_VAI[than] : undefined);
const coDang = (ten: string, than: string) => ten === "ha-nhan" || dangVai(ten, than) !== undefined;
// Một người bất kỳ. than: vai phụ chỉ hiểu tat và quy, bongMat và gio chỉ với vai phụ
export const Ai: React.FC<AiP> = ({ ten, mat = "thuong", than = "dung", co = "toan", x, y, lat, xoay, gocDau, bongMat, gio, loc, run = 0 }) => {
  const { f } = useNhip();
  const cx = x + run * RUN[Math.floor(f / 3) % 6];
  const g = { co, y, lat, xoay, gocDau, x: cx };
  return ten === "ha-nhan" ? <div style={{ position: "absolute", inset: 0, filter: loc }}><HN {...g} than={than} mat={MAT_HN[mat]} /></div> : <VP {...g} ten={ten} dang={dangVai(ten, than)} mat={mat} bongMat={bongMat} gio={gio} loc={loc} />;
};
// Tâm khuôn mặt của người đứng thẳng tại (x, y)
const tamMat = (ten: string, co: Co, x: number, y = coNguoi(ten, co)[0], lat = false): [number, number] => {
  const o = (ten === "ha-nhan" ? kt.gau.dung : (kt.vai as unknown as Record<string, typeof kt.gau.dung>)[ten]).mat as number[];
  const c = coNguoi(ten, co)[1];
  return [x + ((lat ? -1 : 1) * c * (o[0] + o[2])) / 2, y + (c * (o[1] + o[3])) / 2];
};
// Bàn tay ở dáng "tat", nơi lực phóng ra: tỉ lệ bề cao tính từ chân, đo trên hình. Vai chưa có dáng ra đòn: trước ngực
const TAY: Record<string, [number, number]> = { "ha-nhan": [0.235, 0.42], "phan-dien": [0.425, 0.58], "dai-su-huynh": [0.37, 0.62], "soi-do": [0.32, 0.63] };
const noiTay = (ten: string, co: Co, x: number, lat = false): [number, number] => {
  const [y, c] = coNguoi(ten, co);
  const [dx, dy] = TAY[ten] ?? [0.25, 0.5];
  return [x + (lat ? 1 : -1) * dx * c, y - dy * c];
};
// Người xoay quanh giữa thân, để văng và lộn vòng: (x, y) là tâm người
const Vang: React.FC<Omit<AiP, "y" | "xoay"> & { y: number; xoay: number; nho?: number }> = ({ x, y, xoay, nho = 1, co = "toan", ...g }) => (
  <div style={{ position: "absolute", inset: 0, transformOrigin: `${x}px ${y}px`, transform: `rotate(${xoay}deg) scale(${nho})` }}><Ai {...g} co={co} x={x} y={y + coNguoi(g.ten, co)[1] * 0.46} /></div>
);

// Tiếng động bắt đầu ở giây `luc` của phim. Đặt cạnh cảnh, ngoài các nhánh cắt khung, kẻo cắt khung là tiếng phát lại
const Tieng: React.FC<{ src: string; luc: number; to?: number; nhanh?: number }> = ({ src, luc, to = 1, nhanh = 1 }) => {
  const { f, t } = useNhip();
  return <Sequence from={Math.round((luc - t) * FPS) + f} layout="none"><Html5Audio src={src} volume={to} playbackRate={nhanh} /></Sequence>;
};
const DA_NO = 1; // sfx-no-chuong.wav: tiếng dâng lên 1 giây rồi mới nổ

// ---------- Hiệu ứng ----------
const Svg: React.FC<{ loc?: string; mo?: number; children: React.ReactNode }> = ({ loc, mo = 1, children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: loc, opacity: mo }}>{children}</svg>
);
const kep = (v: number) => Math.min(1, Math.max(0, v));
// Vệt chém lưỡi liềm quét từ góc tu, dài span độ. p 0..1: nửa đầu vệt dài ra, nửa sau đuôi đuổi theo rồi tan (mẫu 4-6251)
export const VetChem: React.FC<{ x: number; y: number; r: number; tu: number; span: number; p: number; rong?: number; ep?: number; xoay?: number; mau?: string }> = ({ x, y, r, tu, span, p, rong = 90, ep = 0.5, xoay = 0, mau = "#bfe9ff" }) => {
  if (p <= 0 || p >= 1) return null;
  const dau = ease.out(kep(p / 0.55));
  const duoi = kep((p - 0.35) / 0.65) ** 2;
  const diem = (rr: (u: number) => number) => [...Array(33)].map((_, i) => {
    const u = i / 32;
    const a = ((tu + span * (duoi + (dau - duoi) * u)) * Math.PI) / 180;
    return `${(rr(u) * Math.cos(a)).toFixed(1)} ${(rr(u) * Math.sin(a)).toFixed(1)}`;
  });
  const ve = (w: number) => `M${diem(() => r).join("L")}L${diem((u) => r - w * Math.sin(Math.PI * u ** 1.6)).reverse().join("L")}z`;
  return (
    <Svg loc={`drop-shadow(0 0 22px ${mau})`}>
      <g transform={`translate(${x} ${y}) rotate(${xoay}) scale(1 ${ep})`}>
        <path d={ve(rong * 1.5)} fill={mau} opacity={0.55} />
        <path d={ve(rong)} fill="#fff" />
      </g>
    </Svg>
  );
};
// Khung mực: nền trắng, người thành bóng đen, một vệt mực rách ngang người (mẫu 3-1908, 4-8502). p 0..1: vệt mực và giọt bắn
export const NenMuc: React.FC<{ p: number; x: number; y: number; xoay?: number; children: React.ReactNode }> = ({ p, x, y, xoay = -14, children }) => {
  const e = ease.out(kep(p * 2.2));
  const dai = (j: number) => {
    const L = 560 + 520 * random(`ml${j}`);
    const lech = (random(`mx${j}`) - 0.5) * 420;
    const day = 20 + 60 * random(`md${j}`);
    const canh = (d: number) => [...Array(30)].map((_, i) => {
      const u = i / 29;
      return `${(lech - L + 2 * L * u).toFixed(0)} ${(d * day * Math.sin(Math.PI * u) ** 0.7 * (0.35 + 0.9 * random(`mc${j}${d}${i}`))).toFixed(0)}`;
    });
    return <path key={j} d={`M${canh(-1).join("L")}L${canh(1).reverse().join("L")}z`} transform={`translate(0 ${(j - 3) * 34}) rotate(${(random(`mg${j}`) - 0.5) * 13})`} fill="#050505" />;
  };
  return (
    <AbsoluteFill style={{ background: "#f7f7f4" }}>
      <div style={{ position: "absolute", inset: 0, filter: "brightness(0)" }}>{children}</div>
      <Svg>
        <g transform={`translate(${x} ${y}) rotate(${xoay}) scale(${e} 1)`}>
          {[0, 1, 2, 3, 4, 5, 6].map(dai)}
          <path d="M-900 -3L760 -8L900 0L-800 6z" fill="#f7f7f4" />
        </g>
        {[...Array(38)].map((_, i) => {
          const d = (120 + 760 * random(`gd${i}`)) * e;
          const g = (random(`gg${i}`) - 0.5) * 1.5 - 0.35;
          return <ellipse key={i} cx={x + d * Math.cos(g)} cy={y + d * Math.sin(g) + 160 * p * p} rx={(6 + 26 * random(`gr${i}`) ** 3) * (1 - 0.4 * p)} ry={5 + 12 * random(`gs${i}`) ** 2} fill="#050505" transform={`rotate(${(g * 180) / Math.PI} ${x + d * Math.cos(g)} ${y + d * Math.sin(g)})`} />;
        })}
      </Svg>
    </AbsoluteFill>
  );
};
// Quả nổ hoạt hình: mây lửa bốn lớp phồng lên rồi hóa khói nâu (mẫu 3-3150, 3-3681). p 0..1
export const No: React.FC<{ x: number; y: number; r: number; p: number }> = ({ x, y, r, p }) => {
  if (p <= 0 || p >= 1) return null;
  const to = ease.out(kep(p / 0.4));
  const nguoi = kep((p - 0.45) / 0.3);
  return (
    <Svg mo={1 - kep((p - 0.55) / 0.2)}>
      {([["#3a2018", 1], ["#d23a1a", 0.84], ["#ff8f1f", 0.62], ["#ffe765", 0.36]] as const).map(([mau, k], l) => (
        <g key={mau} fill={mau} opacity={l ? 1 - nguoi : 1}>
          <circle cx={x} cy={y} r={r * k * to * 0.62} />
          {[...Array(15)].map((_, i) => {
            const a = (i / 15) * Math.PI * 2 + random(`na${l}${i}`) * 0.5;
            const d = r * k * to * (0.52 + 0.34 * random(`nd${l}${i}`)) * (1 + 0.25 * p);
            return <circle key={i} cx={x + d * Math.cos(a)} cy={y + d * Math.sin(a) * 0.86 - 90 * p * p} r={r * k * to * (0.2 + 0.18 * random(`nr${l}${i}`))} />;
          })}
        </g>
      ))}
    </Svg>
  );
};
// Khói bung hai bên từ (x, y): hai hình đổi nhau mỗi 4 khung. p 0..1
export const KhoiBung: React.FC<{ x: number; y: number; p: number; to?: number; loc?: string }> = ({ x, y, p, to = 1, loc }) => {
  const { f } = useNhip();
  if (p <= 0 || p >= 1) return null;
  const e = ease.out(p);
  return (
    <>
      {[...Array(9)].map((_, i) => {
        const h = i % 2 ? 1 : -1;
        const r = random(`kb${i}`);
        return <Giua key={i} uu={0} x={x + h * to * e * (90 + 520 * r)} y={y - to * e * (20 + 150 * random(`kc${i}`))} co={to * (0.35 + 0.75 * e) * (0.55 + 0.6 * (1 - r))} mo={1 - p ** 2.2} lat={h > 0}><Img src={(Math.floor(f / 4) + i) % 2 ? khoi1 : khoi2} style={{ width: 300, display: "block", filter: loc }} /></Giua>;
      })}
    </>
  );
};
// Khí bốc quanh người: vỏ lửa ôm dáng, ruột trắng mờ, mép màu gắt (mẫu 4-6284). Lớp truoc phủ mỏng lên người cho ăn màu. Đổi hình mỗi 3 khung
export const Khi: React.FC<{ x: number; y: number; cao: number; mau?: string; manh?: number; truoc?: boolean }> = ({ x, y, cao, mau = "#ff3a2a", manh = 1, truoc }) => {
  const { f } = useNhip();
  const n = Math.floor(f / 3);
  // Mỗi bên bốn lưỡi lửa cong ra ngoài rồi vót lên, trôi dần lên trên; đáy để hở
  const vo = (k: number, lop: number) => {
    const canh = (h: number) => {
      let d = "";
      for (let i = 0; i < 4; i++) {
        const r = random(`kv${lop}${h}${i}${n}`);
        const u = (i + ((n % 4) / 4) * 0.5) / 4;
        const w = (v: number) => cao * k * (0.4 - 0.27 * v ** 2.4);
        const [x0, y0] = [x + h * w(u) * 0.88, y - cao * k * manh * 1.05 * u];
        const [x1, y1] = [x + h * (w(u + 0.3) + cao * (0.05 + 0.07 * r)), y - cao * k * manh * (1.05 * u + 0.36 + 0.1 * r)];
        d += `${i ? "L" : ""}${x0} ${y0}C${x0 + h * cao * 0.11} ${y0 - cao * 0.1} ${x1 - h * cao * 0.03} ${y1 + cao * 0.14} ${x1} ${y1}`;
      }
      return d;
    };
    const dao = canh(1);
    return { d: `M${canh(-1)}M${dao}`, ruot: `M${x - cao * 0.33} ${y}C${x - cao * 0.5} ${y - cao * 0.5} ${x - cao * 0.25} ${y - cao * k * manh} ${x} ${y - cao * 1.2 * k * manh}C${x + cao * 0.25} ${y - cao * k * manh} ${x + cao * 0.5} ${y - cao * 0.5} ${x + cao * 0.33} ${y}z` };
  };
  const v = vo(1, truoc ? 2 : 1);
  return truoc ? (
    <Svg loc={`blur(${cao * 0.04}px)`} mo={0.22 * manh}><path d={v.ruot} fill={mau} /></Svg>
  ) : (
    <Svg mo={manh}>
      <path d={v.ruot} fill={mau} opacity={0.5} style={{ filter: "blur(38px)" }} />
      <path d={v.d} fill="#fff" fillOpacity={0.4} stroke={mau} strokeWidth={cao * 0.034} strokeLinejoin="round" strokeLinecap="round" style={{ filter: "blur(4px)" }} />
      <path d={vo(0.84, 3).d} fill="none" stroke="#fff" strokeWidth={cao * 0.012} opacity={0.75} strokeLinecap="round" style={{ filter: "blur(3px)" }} />
    </Svg>
  );
};
// Bàn tay phẳng xòe, nhìn vào lòng: chưởng lửa (mẫu 4-3229) hoặc dấu tát
const NGON = ["M-46 6L-66 -58", "M-20 -14L-28 -92", "M12 -14L16 -96", "M40 0L58 -72", "M44 46L92 6"];
const banTay = (w: number) => <>{NGON.map((d) => <path key={d} d={d} strokeWidth={w} />)}<ellipse cy={34} rx={33 + w / 2} ry={36 + w / 2} stroke="none" fill="currentColor" /></>;
export const Chuong: React.FC<{ x: number; y: number; rong: number; xoay?: number; lat?: boolean; mo?: number }> = ({ x, y, rong, xoay = 0, lat, mo = 1 }) => (
  <Giua x={x} y={y} xoay={xoay} mo={mo} lat={lat}>
    <svg width={rong} height={rong} viewBox="-115 -115 230 230" fill="none" strokeLinecap="round" style={{ display: "block", overflow: "visible" }}>
      <g stroke="#ff6a00" color="#ff6a00" style={{ filter: "blur(11px)" }}>{banTay(44)}</g>
      <g stroke="#ff9a10" color="#ff9a10" style={{ filter: "blur(2px)" }}>{banTay(33)}</g>
      <g stroke="#fff27a" color="#fff27a" style={{ filter: "blur(1.2px)" }}>{banTay(26)}</g>
      <g stroke="#ff9d14" color="#ff7a10" style={{ filter: "blur(3px)" }}>{banTay(11)}</g>
      <g style={{ filter: "blur(2.5px)" }}>
        <path d="M-30 22Q-6 8 34 20Q20 40 -4 36Q-24 34 -30 22z M-32 42Q-10 44 6 62Q4 78 -10 80Q-32 70 -32 42z M22 44Q38 36 42 40Q40 66 20 74Q14 58 22 44z" fill="#ee2a08" />
        {NGON.slice(0, 4).map((d) => <path key={d} d={d} stroke="#f0400a" strokeWidth={12} strokeDasharray="7 20" strokeDashoffset={-14} strokeLinecap="butt" />)}
      </g>
    </svg>
  </Giua>
);
const DauTay: React.FC<{ x: number; y: number; rong: number }> = ({ x, y, rong }) => (
  <Giua x={x} y={y} xoay={-24} mo={0.8}><svg width={rong} height={rong} viewBox="-115 -115 230 230" fill="none" stroke="#d8352c" color="#d8352c" strokeLinecap="round" style={{ display: "block" }}>{banTay(26)}</svg></Giua>
);
// Sao vàng ở điểm chạm: bật to, giữ, rồi vỡ. s: giây kể từ lúc chạm
export const SaoCham: React.FC<{ x: number; y: number; s: number; rong?: number }> = ({ x, y, s, rong = 420 }) => {
  if (s < 0 || s > 0.5) return null;
  const vo = kep((s - 0.17) / 0.33);
  const canh = (R: number, r: number) => [...Array(22)].map((_, i) => { const a = (i * Math.PI) / 11; const d = i % 2 ? r : R * (0.75 + 0.25 * random(`sc${i}`)); return `${d * Math.cos(a)} ${d * Math.sin(a)}`; }).join("L");
  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${rong / 200})`}>
        {vo ? [...Array(9)].map((_, i) => { const a = i * 0.7; const d = 60 + 170 * ease.out(vo); return <path key={i} d="M-14 -10L18 0L-8 14z" fill="#ffe14a" stroke="#1b1b1b" strokeWidth={3} opacity={1 - vo} transform={`translate(${d * Math.cos(a)} ${d * Math.sin(a)}) rotate(${i * 50 + vo * 200})`} />; }) : (
          <><path d={`M${canh(105, 52)}z`} fill="#ffd21f" stroke="#1b1b1b" strokeWidth={5} strokeLinejoin="round" /><path d={`M${canh(58, 28)}z`} fill="#fffbe0" /></>
        )}
      </g>
    </Svg>
  );
};
// Nền vạch tốc độ chạy ngang (mẫu 3-5024). mau: từ tối tới sáng
export const NenTocDo: React.FC<{ mau?: string[]; phai?: boolean }> = ({ mau = ["#7d1420", "#c22a1e", "#ee5a1f", "#ff9a2e", "#ffe2a0"], phai }) => {
  const { f } = useNhip();
  return (
    <AbsoluteFill style={{ background: `linear-gradient(${mau[0]}, ${mau[2]} 45%, ${mau[3]} 60%, ${mau[1]})`, overflow: "hidden" }}>
      {[...Array(46)].map((_, i) => {
        const w = 700 + 1500 * random(`tw${i}`);
        const di = (random(`tx${i}`) * 4400 + f * (90 + 130 * random(`tv${i}`))) % 4400;
        return <div key={i} style={{ position: "absolute", left: phai ? di - 2300 : 2000 - di, top: random(`ty${i}`) * 1080, width: w, height: 4 + 26 * random(`th${i}`) ** 2, borderRadius: 20, background: mau[1 + Math.floor(random(`tm${i}`) * 4)], opacity: 0.75, filter: "blur(2px)" }} />;
      })}
    </AbsoluteFill>
  );
};
// Khung trắng nứt rồi vỡ thành mảnh đen (mẫu 4-732). nut, vo: 0..1
export const NutVo: React.FC<{ nut: number; vo: number; x?: number; y?: number }> = ({ nut, vo, x = 960, y = 540 }) => (
  <AbsoluteFill style={{ background: vo > 0 ? `rgba(250,250,248,${1 - kep((vo - 0.35) / 0.4)})` : "#fafaf8" }}>
    <Svg>
      {vo <= 0 ? [...Array(11)].map((_, i) => {
        const g = (i / 11) * Math.PI * 2 + 0.4 * random(`ng${i}`);
        const diem = [...Array(7)].map((_, j) => { const d = j * (120 + 50 * random(`nx${i}${j}`)); const a = g + (j ? (random(`ny${i}${j}`) - 0.5) * 0.7 : 0); return `${x + d * Math.cos(a)} ${y + d * Math.sin(a)}`; });
        return <path key={i} d={`M${diem.join("L")}`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - nut} fill="none" stroke="#111" strokeWidth={4 + 12 * nut * random(`nw${i}`)} strokeLinejoin="round" />;
      }) : [...Array(34)].map((_, i) => {
        const g = random(`vg${i}`) * Math.PI * 2;
        const d = 80 + 620 * random(`vd${i}`) + 1500 * vo * (0.5 + random(`vv${i}`));
        const c = 50 + 120 * random(`vc${i}`);
        const goc = [0, 1, 2, 3].map((j) => { const a = ((j + 0.7 * random(`va${i}${j}`)) / 4) * Math.PI * 2; const k = c * (j % 2 ? 0.45 : 1.5) * (0.5 + 0.8 * random(`vk${i}${j}`)); return `${k * Math.cos(a)} ${k * Math.sin(a)}`; });
        return <path key={i} d={`M${goc.join("L")}z`} fill="#17171a" opacity={1 - kep((vo - 0.6) / 0.4)} transform={`translate(${x + d * Math.cos(g)} ${y + d * Math.sin(g) * 0.7}) rotate(${vo * 400 * (random(`vq${i}`) - 0.5)}) scale(${1 + vo})`} />;
      })}
    </Svg>
  </AbsoluteFill>
);
const Chop: React.FC<{ p: number; mau?: string }> = ({ p, mau = "#fff" }) => (p > 0 ? <AbsoluteFill style={{ background: mau, opacity: p }} /> : null);
// Nền trôi vô tận: ảnh nền và ảnh lật gương nối đuôi nhau
const NenChay: React.FC<{ Nen: Nen; nhanh: number }> = ({ Nen: N, nhanh }) => {
  const { f } = useNhip();
  const di = (f * nhanh) % 3840;
  return (
    <>
      {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: i * 1920 - di, top: 0, width: 1920, height: 1080, overflow: "hidden", transform: i % 2 ? "scaleX(-1)" : undefined }}><N mo={3} /></div>)}
    </>
  );
};
const NAM_DAT = 940; // người nằm: thân trên mặt đất
// Nằm ngửa trượt vào khung, khói bung hai bên. s: giây từ lúc chạm đất
const NgaDat: React.FC<{ ten: string; s: number; x?: number; dauTay?: boolean; loc?: string }> = ({ ten, s, x = 560, dauTay, loc }) => {
  const e = ease.out(kep(s / 0.4));
  const y = NAM_DAT;
  const [mx, my] = tamMat(ten, "vua", 0, 0);
  const cx = x - 260 * (1 - e);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, transformOrigin: `${cx}px ${y}px`, transform: "rotate(84deg)" }}>
        <Ai ten={ten} co="vua" x={cx} y={y} mat="hoang" loc={loc} />
        {dauTay ? <DauTay x={cx + mx + 26} y={y + my + 26} rong={110} /> : null}
      </div>
      <KhoiBung x={cx + 480} y={y + 70} p={kep(s / 0.9)} to={1.25} />
    </>
  );
};

// ---------- Cảnh ----------
type Cap = { danh?: string; bi?: string; luc?: number; Nen?: Nen };
// Cái tát: biến mất, hiện ra sát mặt, tát, kẻ kia văng khỏi khung rồi nằm đo đất với dấu tay (mẫu 3-178)
export const CaiTat: React.FC<Cap> = ({ danh = "ha-nhan", bi = "phan-dien", luc = 1.5, Nen = KinhHong }) => {
  const { t, hien, rungTu } = useNhip();
  const s = t - luc;
  if (s < -0.7) {
    const p = hien(luc - 1.05, 0.28, ease.in);
    return (
      <S Nen={Nen} troi={0} gan={0.4}>
        <Nhoe phu manh={p} mo={1 - p * p}><Ai ten={danh} than="khoanh-tay" x={430} lat /></Nhoe>
        <Ai ten={bi} x={1430} mat="cuoi" />
      </S>
    );
  }
  if (s < -0.1) {
    const m = 1 - kep((s + 0.66) / 0.28);
    return (
      <S Nen={Nen} mo={5} nen={1.5} troi={1.5}>
        <Ai ten={bi} co="gan" x={1480} mat={s < -0.3 ? "cuoi" : "hoang"} />
        <Nhoe phu manh={m} mo={1 - 0.5 * m}><Ai ten={danh} co="gan" x={730} lat than={s < -0.3 ? "khoanh-tay" : "gio-tay"} mat={s < -0.3 ? "thuong" : "gian"} bongMat={0.6} /></Nhoe>
      </S>
    );
  }
  if (s < 0.95) {
    const bay = ease.in(kep((s - 0.14) / 0.3));
    const thap = danh === "ha-nhan" ? 130 : 0; // kẻ bị tát thấp xuống, người tát vươn lên: tay ngang vai mới chạm má
    const [mx, my] = tamMat(bi, "gan", 1230, CO_VAI.gan[0] + thap);
    const tay = kep((s + 0.1) / 0.12);
    return (
      <May x={rungTu(luc, 30)} y={rungTu(luc, 14)}>
        <Nen mo={5} />
        {bay < 1 ? <Vang ten={bi} co="gan" mat="hoang" x={1230 + 1500 * bay} y={CO_VAI.gan[0] - 0.46 * CO_VAI.gan[1] + thap - 200 * bay} xoay={8 * kep(s / 0.05) + 300 * bay} /> : null}
        <Ai ten={danh} co="gan" x={coDang(danh, "tat") ? 690 + 60 * tay : 420 + 40 * tay} y={danh === "ha-nhan" ? CO_GAU.gan[0] - 60 - 100 * tay : undefined} lat than="tat" xoay={(coDang(danh, "tat") ? -3 : 6) * tay} />
        <VetChem x={520} y={my + 120} r={720} tu={80} span={-120} p={(s + 0.1) / 0.45} rong={70} ep={0.55} mau="#fff1b0" />
        <SaoCham x={mx - 110} y={my + 40} s={s} rong={520} />
      </May>
    );
  }
  return <S Nen={Nen} nen={1.25} troi={0} gan={0.3}><NgaDat ten={bi} s={s - 0.95} dauTay /></S>;
};
// Một chiêu: gườm, vệt chém, khung mực, rồi cả hai đứng im quay lưng; một nhịp sau kẻ kia mới đổ (mẫu 4-6251, 3-1908)
export const MotChieu: React.FC<Cap> = ({ luc = 1.4, ...p }) => <><MotChieuHinh luc={luc} {...p} /><Tieng src={kiemChem} luc={luc - 0.35} /></>;
const MotChieuHinh: React.FC<Cap> = ({ danh = "dai-su-huynh", bi = "dau-linh", luc = 1.4, Nen = Duong }) => {
  const { t, rungTu } = useNhip();
  const s = t - luc;
  if (s < -0.35) return <May co={1.02 + 0.03 * t}><NenTocDo mau={["#141c33", "#22365c", "#3d6394", "#7fb0d8", "#e8f6ff"]} /><Ai ten={danh} co="can" x={900} lat mat="gian" than="khoanh-tay" bongMat={0.75 * kep((s + 1.2) / 0.4)} gocDau={-5} gio={16} /></May>;
  if (s < 0.05) return (
    <S Nen={Nen} mo={4} nen={1.3} troi={0}>
      <Ai ten={danh} co="trung" x={760 + 260 * kep((s + 0.35) / 0.2)} lat mat="gian" than="tat" xoay={7} gio={24} />
      <VetChem x={960} y={545} r={900} tu={-200} span={250} p={(s + 0.35) / 0.44} rong={150} ep={0.5} xoay={-14} />
      <Chop p={kep((s + 0.07) / 0.12)} />
    </S>
  );
  if (s < 0.85) return <NenMuc p={s / 0.8} x={1010} y={560}><Ai ten={bi} co="trung" x={960} xoay={4 + 3 * s} mat="hoang" /></NenMuc>;
  const nga = ease.in(kep((s - 1.7) / 0.35));
  return (
    <S Nen={Nen} troi={0} gan={0.35}>
      <Ai ten={bi} x={1330 - 380 * nga} mat="hoang" lat xoay={86 * nga} run={nga ? 0 : 0.35} />
      <KhoiBung x={1340} y={1010} p={(s - 2.03) / 0.7} />
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${rungTu(luc + 2.05, 10)}px)` }}><Ai ten={danh} co="vua" x={500} mat={s < 1.6 ? "thuong" : "cuoi"} than="khoanh-tay" gio={10} /></div>
    </S>
  );
};
// Chưởng lực dựng theo mẫu: đánh từ xa, hai người KHÔNG chung khung. Người ra chưởng một mình trong cảnh rộng, lực lao về phía ống kính (4-3228);
// cắt sang chỗ khác, lực từ ngoài mép khung ập vào người bị đánh (3-3728); lúc va chạm lực phủ kín khung (4-3258, 3-4963).
// Một người ra chưởng: 0..tha tụ lực, từ tha khối lực lao về phía ống kính trong 0,4 giây, che kín khung thì cắt cảnh. trai: đứng bên trái, đánh sang phải
const RaChuong: React.FC<{ ten: string; s: number; tha: number; mau: MauLuc; Nen: Nen; trai?: boolean }> = ({ ten, s, tha, mau, Nen: N, trai = true }) => {
  const tu = ease.out(kep(s / (tha * 0.8)));
  const p = kep((s - tha) / 0.4);
  const x = trai ? 520 : 1400;
  const tay = noiTay(ten, "toan", x, trai);
  const bay = 0.12 * p + 0.88 * p ** 3; // càng gần ống kính càng phình nhanh
  return (
    <May co={1.02 + 0.05 * tu + 0.1 * p} x={6 * RUN[Math.floor(s * 15) % 6] * p}>
      <N mo={3} sang={1 - 0.45 * tu} />
      <Ai ten={ten} x={x} lat={trai} mat="gian" than={tu < 0.12 ? "gio-tay" : "tat"} gio={24 * tu} />
      <LuongLuc a={[tay[0] + (960 - tay[0]) * bay, tay[1] + (560 - tay[1]) * bay]} b={[960, 5000]} tu={tu} di={0} mau={mau} cau={85 + 1000 * bay} />
    </May>
  );
};
type TungChuongP = Cap & { mau?: MauLuc; NenBi?: Nen };
export const TungChuong: React.FC<TungChuongP> = ({ luc = 2, ...p }) => (
  <>
    <TungChuongHinh luc={luc} {...p} />
    <Tieng src={vut} luc={luc - 0.95} to={0.6} />
    <Tieng src={noChuong} luc={luc - DA_NO} to={0.85} />
  </>
);
const TungChuongHinh: React.FC<TungChuongP> = ({ danh = "ha-nhan", bi = "thien-kieu", luc = 2, mau = "vang", Nen = KinhHong, NenBi = Duong }) => {
  const { t, rungTu } = useNhip();
  const s = t - luc;
  if (s < -0.6) return <RaChuong ten={danh} s={s + 2} tha={1} mau={mau} Nen={Nen} />;
  if (s >= 1.05) return (
    <S Nen={Nen} troi={0} gan={0.25}>
      <Ai ten={danh} co="trung" x={960} lat mat="cuoi" than="khoanh-tay" gio={8} />
    </S>
  );
  const vang = ease.out(kep(s / 0.9));
  const sang = kep((s + 0.55) / 0.4);
  return (
    <May x={rungTu(luc, 44)} y={rungTu(luc, 26)} co={1.03}>
      <NenBi mo={2} sang={1 - 0.45 * sang * (1 - kep((s - 0.6) / 0.4))} />
      {s < 0.02 ? <Ai ten={bi} x={1230} mat={s < -0.42 ? "cuoi" : "hoang"} run={1.4 * sang} xoay={5 * sang} /> : vang < 1 ? <Vang ten={bi} mat="hoang" x={1230 + 420 * vang} y={600 - 360 * vang} xoay={560 * vang} nho={1 - 0.86 * vang} /> : null}
      <LuongLuc a={[-420, 60]} b={[1190, 610]} tu={1} di={kep((s + 0.2) / 0.2)} mo={1 - kep((s - 0.3) / 0.35)} mau={mau} day={330} goc={0.8} cau={0} />
      <SongXungKich x={1190} y={610} s={s} dat={985} to={1.7} mau={mau} />
      <Chop p={s >= 0 ? 0.95 * (1 - kep(s / 0.14)) : 0} mau="#fff4c8" />
    </May>
  );
};
// Đấu khí: mỗi người một khung tung chưởng, hai luồng lực đâm nhau kín khung không có người, nổ, khung trắng đá bay, rồi hai kẻ đen thui, người đứng giữa vẫn sạch (mẫu 4-3258, 3-3680)
type DauKhiP = Cap & { xem?: string };
export const DauKhi: React.FC<DauKhiP> = ({ luc = 2.8, ...p }) => (
  <>
    <DauKhiHinh luc={luc} {...p} />
    <Tieng src={vut} luc={luc - 2.2} to={0.6} />
    <Tieng src={vut} luc={luc - 1.2} to={0.6} />
    <Tieng src={noChuong} luc={luc - DA_NO} to={0.85} />
  </>
);
const DauKhiHinh: React.FC<DauKhiP> = ({ danh = "dai-su-huynh", bi = "phan-dien", xem = "ha-nhan", luc = 2.8, Nen = LuyenNguc }) => {
  const { f, t, rungTu } = useNhip();
  const s = t - luc;
  if (s < -1.8) return <RaChuong ten={danh} s={s + 2.8} tha={0.55} mau="vang" Nen={Nen} />;
  if (s < -0.8) return <RaChuong ten={bi} s={s + 1.8} tha={0.55} mau="xanh" Nen={Nen} trai={false} />;
  if (s < 0.45) {
    const g = 960 + 60 * Math.sin(f * 0.23) + 24 * Math.sin(f * 0.9);
    const vao = kep((s + 0.8) / 0.2);
    return (
      <May x={5 * RUN[f % 6] * vao} y={4 * RUN[(f + 2) % 6] * vao} co={1.06}>
        <Nen mo={6} sang={0.45} />
        <LuongLuc a={[-300, 40]} b={[g + 40, 560]} tu={1} di={vao} day={360} goc={0.75} cau={0} />
        <LuongLuc a={[2220, 1060]} b={[g - 40, 560]} tu={1} di={vao} day={360} goc={0.75} cau={0} mau="xanh" />
        {vao === 1 ? (["vang", "xanh"] as const).map((mau, i) => (
          <div key={mau} style={{ position: "absolute", inset: 0, clipPath: i ? `polygon(${g + 160}px 0, 100% 0, 100% 100%, ${g - 160}px 100%)` : `polygon(0 0, ${g + 160}px 0, ${g - 160}px 100%, 0 100%)` }}>
            <SongXungKich x={g} y={560} s={s < 0 ? 0.08 + 0.05 * random(`dk${Math.floor(f / 2)}`) : 0.1 + s} to={s < 0 ? 1.5 : 2.6} mau={mau} />
          </div>
        )) : null}
        <Chop p={kep((s - 0.25) / 0.2)} />
      </May>
    );
  }
  if (s < 1) return <NutVo nut={1} vo={(s - 0.45) / 0.9} />;
  const kq = s - 1;
  return (
    <S Nen={Nen} troi={0} gan={0.4}>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${rungTu(luc + 1, 12)}px)` }}>
        <Ai ten={danh} x={430} lat mat="hoang" loc="brightness(.3) saturate(.5)" xoay={-4} />
        <Ai ten={bi} x={1490} mat="hoang" loc="brightness(.3) saturate(.5)" xoay={4} />
        <Ai ten={xem} x={960} mat="thuong" than="khoanh-tay" />
      </div>
      {[430, 1490].map((x) => <KhoiBung key={x} x={x} y={330} p={0.25 + (kq % 1.4) / 1.9} to={0.4} loc="brightness(.45)" />)}
      <Chop p={1 - kep(kq / 0.25)} />
    </S>
  );
};
// Bộc phát khí thế: khí đỏ bùng, đá nhấc khỏi đất, máy đẩy vào mặt (mẫu 4-6284)
export const KhiThe: React.FC<{ ten?: string; luc?: number; mau?: string; Nen?: Nen }> = ({ ten = "soi-do", luc = 0.7, mau = "#ff3322", Nen = Duong }) => {
  const { f, t, hien, rungTu } = useNhip();
  const s = t - luc;
  const p = hien(luc, 0.25);
  const x = 960;
  return (
    <May co={1.02 + 0.16 * ease.inOut(kep(s / 1.6))} tam={[960, 380]} x={rungTu(luc, 26) + (s > 0 ? RUN[Math.floor(f / 2) % 6] * 0.6 : 0)}>
      <Nen mo={3} sang={1 - 0.55 * p} />
      <Khi x={x} y={1060} cao={1080} mau={mau} manh={p} />
      {s > 0 ? [...Array(16)].map((_, i) => { const u = (s * (0.35 + 0.4 * random(`dn${i}`)) + random(`dp${i}`)) % 1; const c = 24 + 60 * random(`dc${i}`); return <Giua key={i} x={120 + 1680 * random(`dx${i}`)} y={1060 - 720 * u} xoay={i * 40 + s * 60} mo={p * Math.sin(Math.PI * u)}><svg width={c} height={c * 0.8} viewBox="0 0 50 40"><path d="M6 30L2 14L18 2L40 6L48 24L32 38z" fill="#5c5452" stroke="#1b1b1b" strokeWidth={4} /></svg></Giua>; }) : null}
      <Ai ten={ten} co="trung" x={x} mat={s < 0 ? "thuong" : "gian"} than="khoanh-tay" gio={26 * p} bongMat={s < 0 ? 0.7 : 0} gocDau={-4 * (1 - p)} />
      <Khi x={x} y={1100} cao={1000} mau={mau} manh={p} truoc />
      <Chop p={s > 0 ? 0.8 * (1 - kep(s / 0.15)) : 0} />
    </May>
  );
};
// Liên kích: chỉ thấy vệt và bóng lướt, kẻ đứng giữa giật từng cú, người đánh hiện ra quay lưng rồi kẻ kia mới gục (mẫu 2-845)
export const LienKich: React.FC<Cap & { so?: number }> = ({ danh = "toc-bac", bi = "tuong-quan", luc = 0.6, so = 7, Nen = LuyenNguc }) => {
  const { t } = useNhip();
  const s = t - luc;
  const NHIP = 0.17;
  const i = Math.floor(s / NHIP);
  const u = (s - i * NHIP) / NHIP;
  const trong = s >= 0 && i < so;
  const cuoi = s - so * NHIP;
  const h = i % 2 ? -1 : 1;
  const nga = ease.in(kep((cuoi - 0.75) / 0.35));
  return (
    <May x={trong ? h * 16 * (1 - u) : 0} co={1.03 + (trong ? 0.03 : 0)}>
      <Nen mo={3} sang={trong ? 0.45 : 0.9} />
      {s < 0 ? <Nhoe phu manh={kep((s + 0.25) / 0.25)} mo={1 - kep((s + 0.25) / 0.25) ** 2}><Ai ten={danh} x={420} lat mat="gian" than="khoanh-tay" /></Nhoe> : null}
      <Ai ten={bi} co="vua" y={coNguoi(bi, "vua")[0] - 110 * nga} x={1080 - 230 * nga + (trong ? h * 34 * (1 - u) : 0)} mat={s < 0 ? "gian" : "hoang"} xoay={trong ? h * 9 * (1 - u) : 86 * nga} />
      {trong ? (
        <>
          <Nhoe phu manh={0.25} mo={0.8}><Ai ten={danh} co="vua" x={1080 + h * (900 - 1800 * u)} lat={h < 0} mat="gian" than="chay" xoay={h * -14} loc="brightness(1.5)" /></Nhoe>
          <VetChem x={1080} y={560} r={620} tu={h > 0 ? -40 : 220} span={h * 210} p={0.12 + 0.8 * u} rong={110} ep={0.35 + 0.5 * random(`le${i}`)} xoay={-50 + 100 * random(`lx${i}`)} mau={i % 3 ? "#9fe0ff" : "#ffe08a"} />
          <SaoCham x={1080 + (random(`sx${i}`) - 0.5) * 260} y={420 + 320 * random(`sy${i}`)} s={u * 0.16} rong={230} />
        </>
      ) : null}
      {cuoi >= 0 ? <Nhoe phu manh={1 - kep(cuoi / 0.2)} mo={kep(cuoi / 0.1)}><Ai ten={danh} co="vua" x={440} mat="thuong" than="khoanh-tay" gio={14} /></Nhoe> : null}
      <KhoiBung x={1330} y={1040} p={(cuoi - 1.08) / 0.7} />
      {[...Array(so)].map((_, k) => <Tieng key={k} src={kiemChem} luc={luc + k * NHIP - 0.08} to={k % 2 ? 0.6 : 0.8} nhanh={0.88 + 0.3 * random(`lt${k}`)} />)}
    </May>
  );
};
// Đấm vỡ khung hình: gào cận mặt, chớp trắng, khung nứt rồi vỡ vụn, lộ cảnh sau (mẫu 4-732)
export const VoKhung: React.FC<{ danh?: string; luc?: number; Nen?: Nen; children?: React.ReactNode }> = ({ danh = "phan-dien", luc = 0.8, Nen = KinhHong, children }) => {
  const { f, t } = useNhip();
  const s = t - luc;
  if (s < 0) return <May co={1.02 + 0.25 * ease.in(kep((s + 0.4) / 0.4))} x={3 * RUN[f % 6]}><NenTocDo phai /><Ai ten={danh} co="can" x={900} lat mat="gian" than="dung" gio={22} /></May>;
  return (
    <>
      {s > 0.7 ? children ?? <S Nen={Nen} troi={0} gan={0.5}><Ai ten={danh} x={960} mat="cuoi" than="khoanh-tay" /></S> : null}
      <NutVo nut={ease.out(kep(s / 0.5))} vo={kep((s - 0.62) / 0.9)} />
    </>
  );
};
// Hũ đan nổ: hũ phồng, rung, nổ, khói nâu tan ra người đen thui (mẫu 3-3150)
export const NoLo: React.FC<{ ten?: string; luc?: number; Nen?: Nen }> = ({ ten = "ha-nhan", luc = 1.3, Nen = DanPhong }) => {
  const { f, t, rungTu } = useNhip();
  const s = t - luc;
  const cang = kep((s + 1.1) / 1.1);
  const den = s > 0.12;
  const x = 1210;
  return (
    <May x={rungTu(luc, 44)} y={rungTu(luc, 26)}>
      <Nen mo={2} />
      <Ai ten={ten} co="vua" x={620} lat mat={s < -0.5 ? "cuoi" : "hoang"} than="dung" loc={den ? "brightness(.32) saturate(.4)" : undefined} gocDau={s < -0.5 ? 0 : 5} />
      {den ? null : <div style={{ position: "absolute", inset: 0, filter: `brightness(${1 + 0.5 * cang}) sepia(${0.6 * cang}) hue-rotate(${-25 * cang}deg) saturate(${1 + 1.5 * cang})` }}><Giua x={x + 7 * cang * RUN[Math.floor(f / 2) % 6] * 0.5} y={800} co={1 + 0.3 * cang * cang} xoay={cang * RUN[f % 6]}><Do ten="lo-dan" rong={470} /></Giua></div>}
      {s < 0 ? <KhoiBung x={x} y={560} p={0.2 + ((t * 1.6) % 0.75)} to={0.35 + 0.3 * cang} /> : null}
      <No x={x - 120} y={680} r={860} p={s / 1.25} />
      <KhoiBung x={960} y={980} p={(s - 0.35) / 1.6} to={1.7} loc="brightness(.5)" />
      <Chop p={s >= 0 ? 1 - kep(s / 0.14) : 0} mau="#fff6cf" />
      {s > 1.3 ? <KhoiBung x={620} y={260} p={0.2 + (((s - 1.3) * 0.8) % 0.75)} to={0.32} loc="brightness(.4)" /> : null}
    </May>
  );
};
// Rượt đuổi: một người chạy trước, cả đám nhảy lóc cóc theo sau, nền trôi (mẫu 5-207, 5-213)
export const RuotDuoi: React.FC<{ chay?: string; duoi?: string[]; Nen?: Nen }> = ({ chay = "ha-nhan", duoi = ["tuong-quan", "ba-chu-quan", "dau-linh"], Nen = Duong }) => {
  const { f } = useNhip();
  const nhay = (i: number) => { const u = ((f + i * 3) % 10) / 10; return { y: -70 * Math.sin(Math.PI * u), xoay: 6 + 5 * Math.sin(Math.PI * 2 * u) }; };
  const bui = (x: number, i: number) => [0, 1, 2].map((j) => { const u = (f / 14 + j / 3 + i * 0.2) % 1; return <Giua key={`${i}${j}`} uu={0} x={x - 60 - 260 * u} y={985 - 60 * u} co={0.25 + 0.45 * u} mo={0.85 * (1 - u)}><Img src={j % 2 ? khoi1 : khoi2} style={{ width: 300, display: "block" }} /></Giua>; });
  const Mot = (ten: string, x: number, i: number, mat: Tam) => {
    const n = nhay(i);
    return <div key={ten}>{bui(x, i)}<Ai ten={ten} x={x} y={(ten === "ha-nhan" ? 1000 : 985) + n.y} lat mat={mat} xoay={ten === "ha-nhan" ? 0 : n.xoay} than={ten === "ha-nhan" ? (Math.floor(f / 4) % 2 ? "ron-ren" : "chay") : undefined} gio={24} /></div>;
  };
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <NenChay Nen={Nen} nhanh={30} />
      {duoi.map((d, i) => Mot(d, 180 + i * 330 + 24 * Math.sin(f * 0.13 + i * 2), i + 1, "gian"))}
      {Mot(chay, 1500 + 30 * Math.sin(f * 0.1), 0, "hoang")}
    </AbsoluteFill>
  );
};
// Đánh bay lên trời: xoay tít, nhỏ dần thành chấm rồi lóe sao
export const HatBay: React.FC<Cap> = ({ danh = "ha-nhan", bi = "di-nhan", luc = 0.8, Nen = KinhHong }) => {
  const { t, rungTu } = useNhip();
  const s = t - luc;
  const p = kep(s / 0.95);
  const e = ease.out(p);
  const [mx, my] = tamMat(bi, "toan", 1120);
  return (
    <May x={rungTu(luc, 30)} y={rungTu(luc, 20)}>
      <Nen />
      {s < 0 ? <Ai ten={bi} x={1120} mat={s < -0.35 ? "cuoi" : "hoang"} /> : p < 1 ? <Vang ten={bi} mat="hoang" x={1120 + 480 * e} y={650 - 500 * e} xoay={1100 * p} nho={1 - 0.96 * p} /> : null}
      <Ai ten={danh} x={620 + 130 * kep((s + 0.12) / 0.12) - 130 * kep((s - 0.5) / 0.2)} lat mat={s < 0.6 ? "gian" : "cuoi"} than={s > -0.12 && s < 0.5 ? "tat" : s > -0.4 && s < 0 ? "gio-tay" : "khoanh-tay"} xoay={s > -0.12 && s < 0.5 ? 8 : 0} gocDau={s > 0.6 ? 8 : 0} />
      <SaoCham x={mx} y={my + 170} s={s} rong={520} />
      <KhoiBung x={1120} y={985} p={s / 0.8} to={0.9} />
      <Loe x={1600} y={150} tu={luc + 0.93} />
    </May>
  );
};
// Kẻ thua quỳ thấp, người thắng chỉ thấy từ cổ xuống: chênh cao thấp nói hết (mẫu 3-4890)
export const QuyThua: React.FC<{ thang?: string; thua?: string; Nen?: Nen }> = ({ thang = "ha-nhan", thua = "soi-do", Nen = KinhHong }) => (
  <S Nen={Nen} mo={4} nen={1.4} troi={0.6} gan={0.3}>
    <Ai ten={thua} co="trung" x={1270} y={coDang(thua, "quy") ? 1040 : 1500} than="quy" mat="hoang" gocDau={8} run={0.7} />
    <MoHoi x={1040} y={560} tu={0.5} />
    <div style={{ position: "absolute", inset: 0, transformOrigin: "470px 0", transform: "scale(1.45)" }}><Ai ten={thang} co="can" x={470} y={thang === "ha-nhan" ? 1020 : 1250} lat than="khoanh-tay" /></div>
  </S>
);
// Đỡ hết: bên kia chém loạn, người này khoanh tay, mọi vệt bật ra tia lửa; đánh xong kẻ đánh thở dốc
export const DungIm: React.FC<Cap & { dai?: number }> = ({ danh = "phan-dien", bi = "ha-nhan", luc = 0.5, dai = 1.5, Nen = KinhHong }) => {
  const { f, t } = useNhip();
  const s = t - luc;
  const danhDo = s >= 0 && s < dai;
  const i = Math.floor(f / 5);
  const u = (f % 5) / 5;
  const met = s >= dai;
  return (
    <May co={1.03} x={danhDo ? RUN[f % 6] : 0}>
      <Nen mo={2} sang={danhDo ? 0.7 : 1} />
      <Ai ten={bi} co="vua" x={640} lat mat={met ? "cuoi" : "thuong"} than="khoanh-tay" />
      <Ai ten={danh} co="vua" x={danhDo ? 1180 + 150 * random(`dx${i}`) : 1400} mat={met ? "hoang" : "gian"} xoay={danhDo ? -12 + 10 * random(`dr${i}`) : met ? -9 + 2 * Math.sin(f * 0.5) : 0} gio={danhDo ? 26 : 4} />
      {danhDo ? (
        <>
          {[0, 1].map((j) => <VetChem key={j} x={760} y={560} r={420 + 90 * j} tu={-60 + 200 * random(`da${i}${j}`)} span={(j ? -1 : 1) * 170} p={0.15 + 0.7 * u} rong={64} ep={0.4 + 0.5 * random(`de${i}${j}`)} xoay={180 * random(`do${i}${j}`)} mau="#ff9ab0" />)}
          <Loe x={700 + 240 * random(`tx${i}`)} y={330 + 460 * random(`ty${i}`)} tu={t - u * 0.16 - 0.03} rong={170} />
        </>
      ) : null}
      {met ? <><MoHoi x={1205} y={430} tu={luc + dai + 0.15} /><MoHoi x={1500} y={330} tu={luc + dai + 0.5} /></> : null}
    </May>
  );
};
// Cả bọn vụt chạy khỏi khung, để lại khói và một người đứng ngơ (mẫu 5-213)
export const VutChay: React.FC<{ bon?: string[]; o?: string; luc?: number; Nen?: Nen }> = ({ bon = ["nam-thuong", "de-tu", "nguoi-ban"], o = "ha-nhan", luc = 0.8, Nen = NhaNgay }) => {
  const { t } = useNhip();
  const s = t - luc;
  return (
    <S Nen={Nen} troi={0} gan={0.3}>
      <Ai ten={o} x={430} lat mat={s < 0.6 ? "cuoi" : "thuong"} than="dung" />
      {bon.map((b, i) => { const p = kep((s - i * 0.09) / 0.22); return p < 1 ? <Ai key={b} ten={b} x={900 + i * 330 - 30 * kep((s - i * 0.09 + 0.18) / 0.15) + 1500 * ease.in(p)} lat={p > 0} xoay={12 * p} mat="hoang" gio={30 * p} /> : null; })}
      {bon.map((b, i) => <KhoiBung key={b} x={980 + i * 330} y={980} p={(s - 0.08 - i * 0.09) / 1.1} to={0.8} />)}
    </S>
  );
};

// Cao nhân ra mắt: tối nền, vòng sét bùng quanh người rồi giữ đó cho người ấy nói (mẫu 3-2608, 3-5632)
export const RaMat: React.FC<{ ten?: string; luc?: number; mau?: MauLuc; mat?: Tam; Nen?: Nen }> = ({ ten = "nguyen-anh", luc = 0.6, mau = "xanh", mat = "thuong", Nen = KinhHong }) => {
  const { t, rungTu } = useNhip();
  const s = t - luc;
  const bung = ease.out(kep(s / 0.3));
  const [, y] = tamMat(ten, "trung", 960);
  return (
    <May co={1.02 + 0.02 * t} y={rungTu(luc, 14)}>
      <Nen mo={5} sang={1 - 0.68 * bung} />
      <VongSet x={960} y={y + 40} r={330 + 80 * bung} mo={bung} mau={mau} />
      <Ai ten={ten} co="trung" x={960} mat={mat} gio={14 * bung} bongMat={0.6 * (1 - bung)} />
      <Chop p={s >= 0 ? 0.8 * (1 - kep(s / 0.15)) : 0} mau="#dff0ff" />
    </May>
  );
};

// Tên gọi trong tinh-huong.csv (san:<tên>) -> cảnh, số giây xem thử
export const HANH_DONG: Record<string, [React.FC, number]> = {
  "cai-tat": [CaiTat, 4],
  "mot-chieu": [MotChieu, 4.4],
  "tung-chuong": [TungChuong, 4],
  "dau-khi": [DauKhi, 5.3],
  "ra-mat": [RaMat, 3],
  "khi-the": [KhiThe, 2.8],
  "lien-kich": [LienKich, 3.8],
  "vo-khung": [VoKhung, 2.8],
  "no-lo": [NoLo, 3.6],
  "ruot-duoi": [RuotDuoi, 3],
  "hat-bay": [HatBay, 3],
  "quy-thua": [QuyThua, 2.5],
  "dung-im": [DungIm, 3.4],
  "vut-chay": [VutChay, 2.6],
};
const DAI = Object.values(HANH_DONG).map(([, giay]) => Math.round(giay * FPS));
const TatCa: React.FC = () => (
  <AbsoluteFill style={{ background: "#111" }}>
    {Object.entries(HANH_DONG).map(([ten, [Hinh]], i) => (
      <Sequence key={ten} name={ten} from={DAI.slice(0, i).reduce((a, b) => a + b, 0)} durationInFrames={DAI[i]}>
        <Hinh />
        <div style={{ position: "absolute", left: 30, top: 24, background: "#111", color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 48, lineHeight: 1.2, padding: "6px 20px" }}>{ten}</div>
      </Sequence>
    ))}
  </AbsoluteFill>
);
export const HanhDong: React.FC = () => (
  <>
    <Composition id="phim-hanh-dong" component={TatCa} durationInFrames={DAI.reduce((a, b) => a + b, 0)} fps={FPS} width={1920} height={1080} />
    {Object.entries(HANH_DONG).map(([ten, [Hinh, giay]]) => (
      <Composition key={ten} id={`phim-hd-${ten}`} component={Hinh} durationInFrames={Math.round(giay * FPS)} fps={FPS} width={1920} height={1080} />
    ))}
  </>
);
