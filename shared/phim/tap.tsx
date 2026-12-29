// Đồ nghề chung cho một tập phim gấu dựng theo vo.json: mốc theo chữ đang đọc, nhịp trong cảnh, đặt người, diễn mặt, nền, đá rơi, ghép cảnh.
// Mẫu dùng: videos/phim-gau/0002-qua-trinh-lam-phim/Video.tsx. (Video 0001 đã chốt, giữ bản riêng trong Video.tsx của nó.)
import { createContext, useContext } from "react";
import { AbsoluteFill, Html5Audio, Img, random, Sequence, useCurrentFrame } from "remotion";
import { FONT } from "../font";
import { ease, useTween } from "../motion";
import { type Hinh, SoDo, hinhBang, hinhDo, hinhGau, hinhVai, useKhai } from "./bo-cuc";
import { FPS, PhuDe, rung } from "./canh";
import { Gau } from "./Gau";
import { anhDo, type TenDo } from "./Kho";
import { anhMieng, vongNoi } from "./mat";
import { Vai } from "./Vai";

export type Cau = { ai?: string; start: number; dur: number; words: { w: string; s: number; e: number }[]; dong: { chu: string; s: number; e: number }[] };
export const khung = (s: number) => Math.round(s * FPS);
const tron = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, "");

export const mocTu = (vo: Cau[]) => ({
  // Giây mà cụm chữ bắt đầu được đọc trong câu i. Lời đổi làm mất cụm chữ thì báo lỗi ngay.
  M: (i: number, cum: string) => {
    const { words } = vo[i - 1];
    const can = tron(cum).split(" ");
    const k = words.findIndex((_, j) => can.every((c, n) => words[j + n] && tron(words[j + n].w) === c));
    if (k < 0) throw new Error(`Câu ${i} không có chữ "${cum}"`);
    return words[k].s;
  },
  dau: (i: number) => vo[i - 1].start,
  het: (i: number) => vo[i - 1].start + vo[i - 1].dur,
});

const TuCanh = createContext(0); // giây bắt đầu của cảnh đang chiếu
const Noi = createContext<{ s: number; e: number; ai?: string }[]>([]); // chữ của các câu nhân vật tự nói

// Mọi mốc là giây của cả phim: hien(t) chạy 0 → 1 từ giây t, nay(t) như vậy nhưng nảy, sau(t) là đã tới giây t chưa, rungTu(t, px) là độ rung
export const useNhip = () => {
  const tu = useContext(TuCanh);
  const k = useTween();
  const f = useCurrentFrame();
  return {
    f,
    t: tu + f / FPS,
    hien: (t: number, len = 0.3, e = ease.out) => k(t - tu, t - tu + len, 0, 1, e),
    nay: (t: number) => k(t - tu, t - tu + 0.35, 0, 1, ease.pop),
    sau: (t: number) => f >= khung(t) - khung(tu),
    rungTu: (t: number, px: number) => rung(f, khung(t) - khung(tu), px),
  };
};

// Đặt người theo điểm giữa bàn chân. Mọi nhân vật vẽ quay trái, lat = quay phải
// uu: độ ưu tiên khi vật che nhau (bo-cuc.tsx), bỏ trống thì theo loại
export const Dat: React.FC<{ x: number; y: number; lat?: boolean; xoay?: number; vai?: boolean; ngang?: number; uu?: number; children: React.ReactNode }> = ({ x, y, lat, xoay = 0, vai, ngang = 1, uu, children }) => {
  useKhai(children, { x, y, xoay, lat }, 1, uu);
  return <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${x}px, ${y}px) rotate(${xoay}deg) scale(${lat ? -ngang : ngang}, 1) translate(-50%, ${vai ? -100 : -96}%)` }}>{children}</div>;
};
// Đặt vật theo tâm
export const Giua: React.FC<{ x: number; y: number; co?: number; xoay?: number; mo?: number; lat?: boolean; uu?: number; children: React.ReactNode }> = ({ x, y, co = 1, xoay = 0, mo = 1, lat, uu, children }) => {
  useKhai(children, { x, y, co: Math.max(0, co), xoay, lat }, co > 0 ? mo : 0, uu);
  return co > 0 && mo > 0 ? (
    <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", opacity: mo, transform: `translate(${x}px, ${y}px) rotate(${xoay}deg) scale(${lat ? -co : co}, ${co}) translate(-50%, -50%)` }}>{children}</div>
  ) : null;
};
export const Do: React.FC<{ ten: TenDo; rong: number; loc?: string }> & { khung: (p: { ten: string; rong: number }) => Hinh } = ({ ten, rong, loc }) => <Img src={anhDo(ten)} style={{ width: rong, display: "block", maxWidth: "none", filter: loc }} />;
Do.khung = (p) => hinhDo(p.ten, p.rong);

// ---------- Diễn mặt ----------
// Mặt là một tên, hoặc danh sách [từ giây nào của phim, mặt]. noi: miệng chạy theo giọng, chỉ khi đang đọc câu nhân vật tự nói; mã vai ("V26") thì chỉ chạy ở câu của vai đó.
export type DienMat = string | [number, string][];
const useMat = (mat: DienMat, noi: boolean | string) => {
  const f = useCurrentFrame() + khung(useContext(TuCanh));
  const t = f / FPS;
  const chu = useContext(Noi);
  const v = vongNoi(f, noi !== false && chu.some((c) => (noi === true || c.ai === noi) && t >= c.s && t < c.e + 0.08));
  return { ten: typeof mat === "string" ? mat : (mat.filter(([s]) => s <= t).pop() ?? mat[0])[1], ...v };
};
export const HaNhan: React.FC<Omit<React.ComponentProps<typeof Gau>, "mat" | "bo" | "gat" | "tay" | "sep"> & { mat?: DienMat; noi?: boolean | string }> & { khung: (p: { than?: string; cao: number }) => Hinh } = ({ mat = "m-tu-dac", noi = false, ...g }) => {
  const m = useMat(mat, noi);
  return <Gau bo="ha-nhan-4" mat={anhMieng(m.ten, m.mo)} gat={m.gat} {...g} />;
};
HaNhan.khung = (p) => hinhGau(p.than ?? "dung", p.cao);
export const Nguoi: React.FC<Omit<React.ComponentProps<typeof Vai>, "mat" | "gat"> & { mat?: DienMat; noi?: string }> & { khung: (p: { ten: string; cao: number }) => Hinh } = ({ mat = "thuong", noi, ...g }) => {
  const m = useMat(mat, noi ?? false);
  return <Vai mat={m.ten} mo={m.mo} gat={m.gat} {...g} />;
};
Nguoi.khung = (p) => hinhVai(p.ten, p.cao);

// ---------- Nền, vật bay ----------
// Ảnh nền 3:2 phủ khung và dư hai bên để máy trôi; dat: phần bề cao ảnh có dòng chân trời, đặt vào y = 860. mo: làm nhòe
export const NenAnh: React.FC<{ src: string; dat?: number; mo?: number; sang?: number }> = ({ src, dat = 0.66, mo = 0, sang = 1 }) => (
  <Img src={src} style={{ position: "absolute", left: -192, top: Math.min(0, Math.max(1080 - 1536, 860 - dat * 1536)), width: 2304, height: 1536, maxWidth: "none", filter: `blur(${mo}px) brightness(${sang})` }} />
);
// Vật rơi từ trên xuống rồi nảy một nhịp, nằm lại ở mặt đất. tu: giây của phim, trong: kéo dài mấy giây
export const Roi: React.FC<{ ten?: TenDo; so: number; tu: number; trong: number; x: [number, number]; y: [number, number]; rong?: number; giong?: string; tuY?: number }> = ({ ten = "linh-thach", so, tu, trong, x, y, rong = 90, giong = "", tuY = -120 }) => {
  const { t } = useNhip();
  return (
    <>
      {[...Array(so)].map((_, i) => {
        const r = (n: string) => random(`${giong}${i}${n}`);
        const s = t - tu - (i / so) * trong;
        if (s < 0) return null;
        const dat = y[0] + r("y") * (y[1] - y[0]);
        const g = 5200;
        const cham = Math.sqrt((2 * (dat - tuY)) / g);
        const n = s - cham;
        const cao = n < 0 ? dat - tuY - (g / 2) * s * s : n < 0.24 ? 70 * Math.sin((n / 0.24) * Math.PI) : 0;
        return (
          <Giua key={i} uu={0} x={x[0] + r("x") * (x[1] - x[0]) + Math.min(Math.max(n, 0), 0.24) * 160 * (r("d") - 0.5)} y={dat - cao} xoay={r("g") * 360 + Math.min(s, cham + 0.24) * 500 * (r("d") - 0.5)}>
            <Do ten={ten} rong={rong * (0.8 + 0.4 * r("c"))} />
          </Giua>
        );
      })}
    </>
  );
};
// Tối nền, chừa vùng sáng quanh (x, y)
export const Toi: React.FC<{ x: number; y: number; r: number; p?: number; mau?: string }> = ({ x, y, r, p = 1, mau = "6, 8, 14" }) => (
  <AbsoluteFill style={{ opacity: p, background: `radial-gradient(circle ${r}px at ${x}px ${y}px, transparent 45%, rgba(${mau}, .92) 100%)` }} />
);

// Bảng hệ thống: nền xanh phát sáng, chữ vàng, góc vuông có vạch (mẫu 3-60). dong: từng dòng chữ, hien: 0..1 cho mỗi dòng
export const BangHT: React.FC<{ rong: number; cao: number; dong?: string[]; hien?: number[]; co?: number; sang?: number; font?: string; children?: React.ReactNode }> & { khung: (p: { rong: number; cao: number }) => Hinh } = ({ rong, cao, dong = [], hien, co = 80, sang = 1, font = FONT, children }) => (
  <div
    style={{
      width: rong, height: cao, boxSizing: "border-box", padding: 30, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, borderRadius: 14, position: "relative",
      border: "6px solid #58d8ff", outline: "7px solid #0a1420", boxShadow: `0 0 ${70 * sang}px rgba(70,200,255,${0.75 * sang})`, filter: `brightness(${0.75 + 0.25 * sang})`,
      background: "repeating-linear-gradient(0deg, rgba(120,220,255,.07) 0 3px, transparent 3px 11px), linear-gradient(160deg, #0d3a5c, #0a1f3d 60%, #0d4a63)",
    }}
  >
    {["0 auto auto 0", "0 0 auto auto", "auto auto 0 0", "auto 0 0 auto"].map((inset, i) => (
      <div key={inset} style={{ position: "absolute", inset, margin: 12, width: 54, height: 54, [i < 2 ? "borderTop" : "borderBottom"]: "7px solid #aef0ff", [i % 2 ? "borderRight" : "borderLeft"]: "7px solid #aef0ff" }} />
    ))}
    {dong.map((d, i) => (
      <div key={d} style={{ fontFamily: font, fontWeight: 900, fontSize: co, lineHeight: 1.18, whiteSpace: "nowrap", color: "#ffd84a", textShadow: "0 0 22px rgba(255,190,40,.65), 0 4px 0 #6b3d00", opacity: hien?.[i] ?? 1, transform: `scale(${1.35 - 0.35 * (hien?.[i] ?? 1)})` }}>{d}</div>
    ))}
    <SoDo.Provider value={null}>{children}</SoDo.Provider>
  </div>
);
BangHT.khung = (p) => hinhBang(p.rong, p.cao);
// Phim mới dùng Bang trong CanhSan.tsx (font chuẩn của bảng). BangHT giữ Roboto cho phim 0002.
// Chữ to viền đen, dùng cho chữ nảy ra
export const Chu: React.FC<{ co: number; mau?: string; children: React.ReactNode }> = ({ co, mau = "#ffd84a", children }) => (
  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: co, lineHeight: 1.2, whiteSpace: "nowrap", color: mau, WebkitTextStroke: `${co * 0.2}px #111`, paintOrder: "stroke fill" }}>{children}</div>
);

// ---------- Ghép phim ----------
export type CanhTap = { ten: string; tu: number; Hinh: React.FC };
export type Tieng = { t: number; am: string; to: number; toi?: number }; // toi: giây tắt
// Nhạc nền lặp hết phim: hai lượt chồng nhau 2 giây, mờ vào mờ ra. dai: khung của phim, giay: độ dài bài
export const NhacNen: React.FC<{ src: string; giay: number; dai: number; to?: number }> = ({ src, giay, dai, to = 0.09 }) => {
  const mo = 2 * FPS;
  const luot = Math.floor(giay * FPS);
  const buoc = luot - mo;
  return Array.from({ length: Math.max(1, Math.ceil((dai - mo) / buoc)) }, (_, i) => {
    const con = Math.min(luot, dai - i * buoc);
    return (
      <Sequence key={i} name="nhạc nền" from={i * buoc} durationInFrames={con} layout="none">
        <Html5Audio src={src} volume={(f) => to * Math.max(0, Math.min(1, f / mo, (con - f) / mo))} />
      </Sequence>
    );
  });
};
export const GhepTap: React.FC<{ canh: CanhTap[]; vo: Cau[]; noi: number[]; giong: string; tieng: Tieng[]; dai: number; nhac?: { src: string; giay: number; to?: number } }> = ({ canh, vo, noi, giong, tieng, dai, nhac }) => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ background: "#111", overflow: "hidden" }}>
      <Noi.Provider value={noi.flatMap((i) => vo[i - 1].words.map((w) => ({ ...w, ai: vo[i - 1].ai })))}>
        {canh.map(({ ten, tu, Hinh }, i) => (
          <Sequence key={ten} name={`${i + 1} ${ten}`} from={khung(tu)} durationInFrames={(i + 1 < canh.length ? khung(canh[i + 1].tu) : dai) - khung(tu)} premountFor={FPS}>
            <TuCanh.Provider value={khung(tu) / FPS}>
              <Hinh />
            </TuCanh.Provider>
          </Sequence>
        ))}
      </Noi.Provider>
      <PhuDe chu={vo.flatMap((v) => v.dong).find((d) => t >= d.s && t < d.e)?.chu} />
      <Html5Audio src={giong} />
      {nhac ? <NhacNen {...nhac} dai={dai} /> : null}
      {tieng.map((a) => (
        <Sequence key={`${a.t}${a.am}`} name="tiếng" from={khung(a.t)} durationInFrames={a.toi ? khung(a.toi) - khung(a.t) : undefined} layout="none">
          <Html5Audio src={a.am} volume={a.to} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
