// Nền và đồ vật của Vô Lượng Tông, ảnh ChatGPT cắt bằng lap-vo-luong-tong.py ra canh/vo-luong-tong/.
// Đồ vật dùng trong <svg>. Gốc của từng món ghi ở chú thích.
import { Img } from "remotion";
import { FONT } from "../font";
import coJson from "./canh/vo-luong-tong/co.json";

type Ctx = (id: string) => string | { default: string };
const ctx = (require as unknown as { context(d: string, sub: boolean, r: RegExp): Ctx }).context("./canh/vo-luong-tong", false, /\.(png|jpg)$/);
const anh = (ten: string) => {
  const m = ctx(`./${ten}`);
  return typeof m === "string" ? m : m.default;
};
export const NET = { stroke: "#1b1b1b", strokeWidth: 6, strokeLinejoin: "round", strokeLinecap: "round" } as const;
export const chuNen = { fontFamily: FONT, fontWeight: 800, textAnchor: "middle", fill: "#3a342a" } as const;

// goc: điểm trên ảnh gốc nằm ở (0, 0); bỏ trống là giữa ảnh
const Do: React.FC<{ ten: keyof typeof coJson; co: number; goc?: [number, number]; loc?: string }> = ({ ten, co, goc, loc }) => {
  const [w, h] = coJson[ten];
  const [x, y] = goc ?? [w / 2, h / 2];
  return (
    <foreignObject x={-x} y={-y} width={w} height={h} transform={`scale(${co})`}>
      <Img src={anh(`${ten}.png`)} style={{ width: w, height: h, display: "block", filter: loc }} />
    </foreignObject>
  );
};

// ---------- Nền ----------
// Phóng 1,5 lần, rộng hơn khung hình 190px mỗi bên để máy trôi và rung không hở mép; dat: dòng chân trời trên ảnh gốc, đặt vào y = 860
const Nen: React.FC<{ ten: string; dat: number; children?: React.ReactNode }> = ({ ten, dat, children }) => (
  <div style={{ position: "absolute", left: -195, top: 860 - dat * 1.5, width: 2304, height: 1536 }}>
    <Img src={anh(`${ten}.jpg`)} style={{ width: 2304, height: 1536, display: "block" }} />
    {children}
  </div>
);
export const NenTong: React.FC = () => (
  <Nen ten="N1" dat={749}>
    <svg viewBox="0 0 1536 1024" width={2304} height={1536} style={{ position: "absolute", left: 0, top: 0 }}>
      <text x={770} y={496} fontSize={35} {...chuNen}>
        VÔ LƯỢNG TÔNG
      </text>
    </svg>
  </Nen>
);
export const NenTroi: React.FC = () => <Nen ten="N2" dat={778} />;
export const NenRung: React.FC = () => <Nen ten="N3" dat={718} />;
export const NenPho: React.FC = () => <Nen ten="N4" dat={741} />;
export const NenTruyen: React.FC = () => <Nen ten="N5" dat={767} />;

// Tiền cảnh che ở mép khung: tối, nhòe, trôi nhanh hơn nền 1,35 lần (docs/PHIM-GAU-HINH.md)
const CHE = {
  la: [["la", -120, -60, 0.95, 1], ["la", 2080, -60, 0.95, -1]],
  co: [["lau", -280, 700, 1.05, 1], ["lau", 2200, 740, 1, -1]],
  hoa: [["dao", 1420, -70, 1.2, 1]],
} as const;
export const TienCanh: React.FC<{ kieu: keyof typeof CHE; dx?: number }> = ({ kieu, dx = 0 }) => (
  <div style={{ position: "absolute", inset: 0, filter: "blur(5px) brightness(0.62)", transform: `translateX(${dx * 1.35}px)` }}>
    {CHE[kieu].map(([ten, x, y, co, lat]) => (
      <Img key={x} src={anh(`${ten}.png`)} style={{ position: "absolute", left: 0, top: 0, maxWidth: "none", transformOrigin: "0 0", transform: `translate(${x}px, ${y}px) scale(${co * lat}, ${co})` }} />
    ))}
  </div>
);

// ---------- Đồ vật ----------
export const Kiem = <Do ten="kiem" co={0.75} goc={[134, 74]} />; // giữa chuôi, lưỡi sang phải
export const MaiRua: React.FC<{ nut?: number }> = ({ nut = 0 }) => ( // tâm mai
  <g>
    <Do ten="mai-rua" co={0.68} goc={[244, 176]} />
    <path d="M8 -116L30 -70L-2 -34L38 2L10 36L34 70" fill="none" stroke="#1b1b1b" strokeWidth={17} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - nut} opacity={nut > 0 ? 1 : 0} />
    <path d="M8 -116L30 -70L-2 -34L38 2L10 36L34 70" fill="none" stroke="#fff" strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - nut} opacity={nut > 0 ? 1 : 0} />
  </g>
);
export const YeuThu: React.FC<{ vuong?: boolean }> = ({ vuong }) => ( // giữa bàn chân
  <g>
    <Do ten="yeu-thu" co={0.34} goc={[270, 972]} />
    {vuong ? (
      <g transform="translate(18 -276) rotate(4)">
        <Do ten="vuong-mien" co={0.42} goc={[138, 170]} />
      </g>
    ) : null}
  </g>
);
// Sách bìa trống: loc đổi màu bìa, dong là tên sách trên nhãn. Gốc ở giữa bìa
export const Sach: React.FC<{ dong: string[]; loc?: string }> = ({ dong, loc }) => (
  <g>
    <Do ten="sach" co={1.05} loc={loc} />
    <rect x={-92} y={-178} width={226} height={250} rx={8} fill="#fffaf0" stroke="#1b1b1b" strokeWidth={5} />
    {dong.map((d, i) => (
      <text key={d} x={21} y={-36 + (i - (dong.length - 1) / 2) * 62} fontSize={46} {...chuNen} fill="#1b1b1b">
        {d}
      </text>
    ))}
  </g>
);
export const SaoDo = <Do ten="sao-do" co={0.56} />;
export const LaBan = <Do ten="la-ban" co={0.58} goc={[324, 332]} />; // chốt giữa, kim vẽ riêng để quay
export const LoDan = <Do ten="lo-dan" co={0.41} />;
export const DeBua = <Do ten="de-bua" co={0.5} />;
export const Bua = <Do ten="bua" co={0.46} />;
export const HoLo = <Do ten="ho-lo" co={0.44} />;
export const Ban = <Do ten="ban" co={0.7} goc={[452, 0]} />; // giữa mép trên mặt bàn
export const Co = <Do ten="co" co={0.84} goc={[56, 934]} />; // chân cột, vải trống ở bên phải
