// Đám nhảy theo nhịp: mèo meme (khung PNG do gom-gif.py xóa nền) và gà avatar của kênh (vẽ SVG).
// Mọi thứ tính theo phách đo từ nhạc (nhip.json), không theo BPM cố định: bài này trôi quanh 108 BPM, lệch tới 0,25 giây ở đầu và cuối.
import { createContext, useContext } from "react";
import { Img, useCurrentFrame, useVideoConfig } from "remotion";
import nhip from "./nhip.json";

export const TuGiay = createContext(0); // giây của bài nhạc ứng với khung 0 của composition
export const phachTai = (t: number) => {
  const i = Math.min(Math.max(nhip.filter((b) => b <= t).length - 1, 0), nhip.length - 2);
  return i + (t - nhip[i]) / (nhip[i + 1] - nhip[i]); // số nguyên = đúng phách
};
export const usePhach = () => phachTai(useContext(TuGiay) + useCurrentFrame() / useVideoConfig().fps);

type Ctx = (k: string) => string | { default: string };
const ctx = (require as unknown as { context: (d: string, sub: boolean, re: RegExp) => Ctx }).context("./assets/meo/gif", false, /\.png$/);
const anh = (ten: string, i: number) => {
  const m = ctx(`./${ten}-${i}.png`);
  return typeof m === "string" ? m : m.default;
};

// Tốc độ gần với GIF gốc; chậm hơn thì trông lệch nhịp (người dùng 27/12/2026).
// vong: số phách cho một vòng 6 khung; lech: dời pha (0..1 vòng) để cú nhấn rơi đúng phách.
const MEO = {
  happy: { vong: 0.5, lech: 0 }, // hai cú nhảy mỗi phách
  "vuong-mien": { vong: 1, lech: 0.5 }, // cúi thấp nhất đúng phách
  "lac-lu": { vong: 1, lech: 0.08 }, // nghiêng một bên đúng phách, bên kia đúng nửa phách
  "cap-doi": { vong: 1, lech: 0.33 },
} as const;
export type TenMeo = keyof typeof MEO;

export const MeoGif = ({ ten, size, treo = 0 }: { readonly ten: TenMeo; readonly size: number; readonly treo?: number }) => {
  const { vong, lech } = MEO[ten];
  const p = usePhach() / vong + lech + treo;
  const i = Math.floor((p - Math.floor(p)) * 6);
  return (
    <div style={{ display: "grid", width: size, height: size, flexShrink: 0 }}>
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <Img key={k} src={anh(ten, k)} style={{ gridArea: "1 / 1", width: size, height: size, opacity: k === i ? 1 : 0 }} />
      ))}
    </div>
  );
};

const NET = { stroke: "#6b5340", strokeWidth: 11, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const LONG = "#ecd59f";

// Gà avatar: hình theo assets/avatar/goc.png. Hai cú nhún mỗi phách, một phách một lượt lắc trái phải.
export const Ga = ({ size }: { readonly size: number }) => {
  const p = usePhach() * 2;
  const nhun = Math.abs(Math.sin(p * Math.PI)); // 0 đúng phách (chạm đất), 1 giữa phách (lên cao nhất)
  const lac = Math.cos(p * Math.PI);
  const nen = Math.max(0, 1 - nhun * 4); // bẹt xuống lúc chạm đất
  const buoc = (ben: number) => Math.max(0, lac * ben) * -26;
  return (
    <svg viewBox="150 -130 1200 1000" style={{ width: size, height: size / 1.2, flexShrink: 0, overflow: "visible" }}>
      <ellipse cx={510} cy={812 - 48 * nhun + buoc(-1)} rx={62} ry={18} fill="#d9a35c" {...NET} />
      <ellipse cx={850} cy={812 - 48 * nhun + buoc(1)} rx={62} ry={18} fill="#d9a35c" {...NET} />
      <g transform={`translate(0 ${-70 * nhun}) translate(675 805) rotate(${lac * 7}) scale(${1 + nen * 0.07} ${1 - nen * 0.1}) translate(-675 -805)`}>
        <path d="M 400 330 C 430 190 540 100 665 100 C 800 100 905 190 928 335 C 960 430 1022 560 1020 680 C 1018 760 1000 812 940 815 L 410 815 C 350 812 328 750 328 690 C 330 600 385 450 400 330 Z" fill={LONG} {...NET} />
        <circle cx={517} cy={377} r={15} fill="#3f3128" />
        <circle cx={705} cy={403} r={15} fill="#3f3128" />
        <ellipse cx={603} cy={400} rx={38} ry={20} transform="rotate(5 603 400)" fill="#e09a68" {...NET} strokeWidth={7} />
        <g transform={`rotate(${55 + lac * 28} 410 480)`}>
          <path d="M 418 415 C 350 410 298 460 300 520 C 305 590 370 620 422 565" fill={LONG} {...NET} />
        </g>
        <g transform={`rotate(${-4 + lac * 24} 925 480)`}>
          <path d="M 1010 370 L 1062 285" fill="none" {...NET} strokeWidth={30} />
          <path d="M 1010 370 L 1062 285" fill="none" stroke="#b9a090" strokeWidth={12} strokeLinecap="round" />
          <path d="M 1002 132 C 1070 105 1195 165 1226 250 C 1242 300 1212 328 1165 318 C 1075 300 975 225 985 158 C 987 145 992 137 1002 132 Z" fill="#a86c66" {...NET} />
          <path d="M 905 412 C 925 355 975 335 1012 352 C 1060 385 1055 500 1000 522 C 970 536 940 535 920 528" fill={LONG} {...NET} />
        </g>
      </g>
    </svg>
  );
};
