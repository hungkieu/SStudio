// HÌNH NHÁP cho vai chưa có ảnh ChatGPT (quy trình: README.md): khung xương đủ khớp, đội đầu gấu có sẵn. Chỉ để duyệt nhịp.
// Xương, độ dài, cách ghi góc giống shared/phim/khung/ve-bo.py, nên dáng nào ưng thì chép góc sang đó để ra khung đính kèm ChatGPT.
import { Img } from "remotion";
import neo from "./gau/neo.json";
import dauGau from "./gau/dau.png";
import { anhMat } from "./mat";
import { NET } from "./VoLuongTong";

// ---------- Khung xương ----------
type Goc = number | [number, number]; // độ: 0 sang phải, 90 xuống, 180 sang trái, 270 lên. Số thứ hai rút ngắn xương
type Dang = { lung: number; xa: Goc[]; gan: Goc[]; chanXa: Goc[]; chanGan: Goc[] };
const CHAN = { chanXa: [93, 93, 156], chanGan: [82, 84, 152] };
export const DANG = {
  dung: { lung: 90, xa: [110, 80, 80], gan: [72, 100, 100], ...CHAN },
  "cam-kiem": { lung: 90, xa: [140, 200, 200], gan: [65, 130, 150], ...CHAN },
  chem: { lung: 76, xa: [176, 182, 182], gan: [35, 20, 20], chanXa: [135, 92, 165], chanGan: [62, 74, 155] },
  "khoanh-tay": { lung: 91, xa: [100, 0, -5], gan: [82, 185, 180], ...CHAN },
  "gio-tay": { lung: 94, xa: [188, 240, 240], gan: [-8, -60, -60], ...CHAN },
  "cui-nhat": { lung: 62, xa: [125, 110, 110], gan: [118, 125, 120], chanXa: [120, 60, 160], chanGan: [95, 60, 150] },
  "om-vat": { lung: 92, xa: [115, 10, 0], gan: [75, 172, 180], ...CHAN },
  "giat-lui": { lung: 102, xa: [150, 278, 270], gan: [30, 266, 270], chanXa: [112, 82, 168], chanGan: [68, 86, 160] },
  "duoi-tay": { lung: 84, xa: [165, 180, 180], gan: [80, 110, 110], ...CHAN },
} satisfies Record<string, Dang>;

const DAI = [190, 130, 62];
const DAI_CHAN = [198, 196, 100];
const CO_THAN = 0.8; // thân lùn như Hà Nhân đã chốt, vai phụ nhỉnh hơn một chút
const DAT = 1472; // mặt đất của khung nhân vật 1024x1536, giống Gau.tsx
type P = [number, number];
const di = (p: P, g: Goc, dai: number): P => {
  const [goc, k] = Array.isArray(g) ? g : [g, 1];
  const a = (goc * Math.PI) / 180;
  return [p[0] + dai * k * Math.cos(a), p[1] + dai * k * Math.sin(a)];
};
const chuoi = (goc: P, gs: Goc[], dai: number[]) => gs.reduce<P[]>((ds, g, i) => [...ds, di(ds[i], g, dai[i])], [goc]);

// Viền đầu gấu, gốc ở cổ: dùng cho đầu nhìn từ sau và bóng che mặt
const DAU = "M-100 -436C-190 -420 -232 -300 -232 -170C-232 -40 -150 0 -30 0C110 0 192 -40 190 -170C188 -300 150 -420 60 -436C10 -446 -50 -446 -100 -436z";

export const Nhap: React.FC<{
  cao: number;
  dang?: keyof typeof DANG;
  mat: string;
  ao: string; // màu khối thân, để phân biệt vai
  cam?: React.ReactNode; // đồ cầm ở tay xa, gốc tọa độ ở bàn tay, trục x theo hướng cẳng tay
  sau?: React.ReactNode; // tóc, áo choàng sau lưng, gốc tọa độ ở cổ
  truoc?: React.ReactNode; // tóc mái, râu, mũ, nằm trên đầu
  lung?: boolean; // nhìn từ sau lưng: không mặt, tóc phủ lên đầu
  bongMat?: number; // 0..1, bóng đen che nửa trên mặt
}> = ({ cao, dang = "dung", mat, ao, cam, sau, truoc, lung, bongMat = 0 }) => {
  const d: Dang = DANG[dang];
  const a = ((d.lung - 90) * Math.PI) / 180;
  const xoay = (x: number, y: number): P => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
  const hong = xoay(3, 378);
  const tayXa = chuoi(xoay(-118, 78), d.xa, DAI);
  const tayGan = chuoi(xoay(122, 78), d.gan, DAI);
  const chanXa = chuoi(xoay(-62, 378), d.chanXa, DAI_CHAN);
  const chanGan = chuoi(xoay(68, 378), d.chanGan, DAI_CHAN);
  const day = Math.max(...[...chanXa, ...chanGan].map((p) => p[1])) + 34;
  const co: P = [521, DAT - day * CO_THAN];
  const ds = (ps: P[]) => ps.map((p) => p.join(",")).join(" ");
  const khoi = (ps: P[], day: number) => [day, day - 12].map((w, i) => <polyline key={w} points={ds(ps)} fill="none" stroke={i ? ao : "#1b1b1b"} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />);
  const xuong = (ps: P[], mau: string) => (
    <>
      <polyline points={ds(ps)} fill="none" stroke={mau} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
      {ps.map((p) => (
        <circle key={p.join()} cx={p[0]} cy={p[1]} r={13} fill="#fff" stroke={mau} strokeWidth={6} />
      ))}
    </>
  );
  const giua = (t: number): P => [hong[0] * t, hong[1] * t];
  const cuoi = tayXa[3];
  const huong = (Math.atan2(cuoi[1] - tayXa[2][1], cuoi[0] - tayXa[2][0]) * 180) / Math.PI;
  const { neo: nd, co: kd } = neo.dau;
  return (
    <div style={{ width: (cao * 1024) / 1536, height: cao, flex: "none" }}>
      <div style={{ position: "relative", width: 1024, height: 1536, transformOrigin: "0 0", transform: `scale(${cao / 1536})` }}>
        <svg width={1024} height={1536} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <g transform={`translate(${co[0]} ${co[1]})`}>
            {lung ? null : sau}
            <g transform={`scale(${CO_THAN})`}>
              {khoi(chanXa, 88)}
              {khoi(chanGan, 88)}
              {khoi([[0, 0], giua(0.25)], 104)}
              {khoi([giua(0.42), giua(0.8)], 270)}
              {khoi(tayXa, 74)}
              {khoi(tayGan, 74)}
              {xuong(chanXa, "#1560e0")}
              {xuong(chanGan, "#e07b00")}
              {xuong([[0, 0], hong], "#d62828")}
              {xuong([tayXa[0], [0, 0], tayGan[0]], "#d62828")}
              {xuong(tayXa, "#1560e0")}
              {xuong(tayGan, "#e07b00")}
              {cam ? <g transform={`translate(${cuoi[0]} ${cuoi[1]}) rotate(${huong})`}>{cam}</g> : null}
            </g>
          </g>
        </svg>
        {lung ? null : <Img src={dauGau} style={{ position: "absolute", left: co[0] - nd[0], top: co[1] - nd[1], maxWidth: "none", transformOrigin: `${nd[0]}px ${nd[1]}px`, transform: `scale(${kd})` }} />}
        {lung ? null : <Img src={anhMat(mat, false) ?? ""} style={{ position: "absolute", left: co[0] - 173, top: co[1] - 330, width: 250, height: 250, objectFit: "contain" }} />}
        <svg width={1024} height={1536} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <defs>
            <linearGradient id="bong-mat" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0.35" stopColor="#0b0b0f" />
              <stop offset="0.72" stopColor="#0b0b0f" stopOpacity={0} />
            </linearGradient>
          </defs>
          <g transform={`translate(${co[0]} ${co[1]})`}>
            {bongMat > 0 ? <path d={DAU} fill="url(#bong-mat)" opacity={bongMat} /> : null}
            {lung ? (
              <g {...NET}>
                <circle cx={-170} cy={-395} r={64} fill="#2b2b2b" />
                <circle cx={135} cy={-395} r={64} fill="#2b2b2b" />
                <path d={DAU} fill="#fff" />
                {sau}
              </g>
            ) : null}
            {truoc}
          </g>
        </svg>
      </div>
    </div>
  );
};
