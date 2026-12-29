// Tính bố cục bằng số, trước khi vẽ. Kích thước đo sẵn ở kich-thuoc.json (do-kich-thuoc.py).
// Mảnh nào có hình thì gắn `khung` (cách tính hộp từ props); Dat, Giua, PhuDe khai hộp trên màn hình cho kiem-bo-cuc.mjs. Lúc xem, lúc xuất thì không ai nghe, không tốn gì.
import { Children, createContext, isValidElement, useContext } from "react";
import kt from "./kich-thuoc.json";

export type Hop = [number, number, number, number]; // trái, trên, phải, dưới
// Độ ưu tiên: cao thì được che thấp. Vật cần che cả mặt (cú đấm, mây che) thì đặt uu={4}; vật trang trí ai che cũng được thì uu={0}
export const UU = { "phu-de": 4, mat: 3, bang: 2, do: 1, than: 0 } as const;
export type Hinh = { ten: string; loai: "nguoi" | "do" | "bang"; hop: Hop; mat?: Hop; sat?: boolean; luoi?: number[]; rong?: number; cao?: number }; // hộp so với điểm đặt; sat: món vẽ để sát mép khung; luoi: ô có hình của ảnh rong × cao
export type Vat = Omit<Hinh, "loai" | "luoi"> & { loai: Hinh["loai"] | "phu-de"; uu: number; trung?: (x: number, y: number) => boolean }; // trung: điểm này trên màn hình có hình không
type MayQuay = { x: number; y: number; co: number };
export const SoDo = createContext<((v: Vat) => void) | null>(null);
export const MayCtx = createContext<MayQuay>({ x: 0, y: 0, co: 1 });
// Đường máy của cả cảnh, S khai: phóng từ co, thêm gan phần nghìn mỗi khung, trôi ngang theo troi, dài mấy khung
export const DuongMay = createContext<{ troi: number; gan: number; co: number; y: number; dai: number } | null>(null);
export const DAY_CHU = 945; // mép trên của dòng phụ đề

// ---------- Hộp của từng loại hình ----------
export const giuaHop = (rong: number, cao: number): Hop => [-rong / 2, -cao / 2, rong / 2, cao / 2];
const nhan = (h: number[], k: number): Hop => [h[0] * k, h[1] * k, h[2] * k, h[3] * k];
export const hinhDo = (ten: string, rong: number): Hinh => {
  const [r, a, b, c, d, sat] = (kt.do as Record<string, number[]>)[ten];
  return { ten, loai: "do", hop: [(a - 0.5) * rong, (b - 0.5) * rong * r, (c - 0.5) * rong, (d - 0.5) * rong * r], sat: sat === 1, luoi: (kt.luoi as Record<string, number[]>)[ten], rong, cao: rong * r };
};
type Nguoi = Record<string, { nguoi: number[]; mat?: number[] }>;
export const hinhGau = (than: string, cao: number): Hinh => {
  const g = (kt.gau as Nguoi)[than];
  return { ten: "ha-nhan", loai: "nguoi", hop: nhan(g.nguoi, cao), mat: g.mat && nhan(g.mat, cao) };
};
export const hinhVai = (ten: string, cao: number): Hinh => {
  const v = (kt.vai as Nguoi)[ten];
  return { ten, loai: "nguoi", hop: nhan(v.nguoi, cao), mat: v.mat && nhan(v.mat, cao) };
};
export const hinhBang = (rong: number, cao: number): Hinh => ({ ten: "bang", loai: "bang", hop: giuaHop(rong + 14, cao + 14) }); // viền ngoài 7 px
// Cỡ chữ lớn nhất không quá `co` mà dòng dài nhất vẫn nằm trong bảng rộng `rong` (chừa viền, vạch góc)
const CHU = kt.chu as Record<string, number>;
export const vuaChu = (dong: string[], rong: number, co: number) => Math.min(co, ...dong.map((d) => (rong - 2 * 50) / [...d].reduce((s, c) => s + (CHU[c] ?? 0.7), 0)));

// Hình đầu tiên có `khung` trong children; mảnh lạ có `rong` thì coi là hình vuông
type CoKhung = { khung?: (p: never) => Hinh };
const timHinh = (con: React.ReactNode): Hinh | null => {
  for (const e of Children.toArray(con)) {
    if (!isValidElement<{ rong?: number; children?: React.ReactNode }>(e)) continue;
    const kieu = e.type as CoKhung;
    if (kieu.khung) return kieu.khung(e.props as never);
    if (typeof e.type === "function" && typeof e.props.rong === "number") return { ten: e.type.name, loai: "do", hop: giuaHop(e.props.rong, e.props.rong) };
    const h = timHinh(e.props.children);
    if (h) return h;
  }
  return null;
};

type ChoDat = { x: number; y: number; co?: number; xoay?: number; lat?: boolean };
const doiHop = ([a, b, c, d]: Hop, { x, y, co = 1, xoay = 0, lat }: ChoDat): Hop => {
  const g = (xoay * Math.PI) / 180;
  const q = [[a, b], [c, b], [a, d], [c, d]].map(([u, v]) => [(lat ? -u : u) * co, v * co]).map(([u, v]) => [x + u * Math.cos(g) - v * Math.sin(g), y + u * Math.sin(g) + v * Math.cos(g)]);
  return [Math.min(...q.map((p) => p[0])), Math.min(...q.map((p) => p[1])), Math.max(...q.map((p) => p[0])), Math.max(...q.map((p) => p[1]))];
};
export const quaMay = ([a, b, c, d]: Hop, { x, y, co }: MayQuay): Hop => [960 + x + (a - 960) * co, 540 + y + (b - 540) * co, 960 + x + (c - 960) * co, 540 + y + (d - 540) * co];

export const useKhai = (con: React.ReactNode, cho: ChoDat, mo = 1, uu?: number) => {
  const khai = useContext(SoDo);
  const may = useContext(MayCtx);
  if (!khai || mo < 0.3) return;
  const h = timHinh(con);
  if (!h) return;
  const ra = (o: Hop) => quaMay(doiHop(o, cho), may);
  const { luoi, rong = 1, cao = 1, ...con2 } = h;
  const trung = luoi && ((px: number, py: number) => {
    const { x, y, co = 1, xoay = 0, lat } = cho;
    const u = 960 + (px - 960 - may.x) / may.co - x, v = 540 + (py - 540 - may.y) / may.co - y;
    const g = (-xoay * Math.PI) / 180;
    const a = ((u * Math.cos(g) - v * Math.sin(g)) / co) * (lat ? -1 : 1), b = (u * Math.sin(g) + v * Math.cos(g)) / co;
    return Boolean((luoi[Math.floor((b / cao + 0.5) * 16)] ?? 0) & (1 << Math.floor((a / rong + 0.5) * 16))) && Math.abs(a) < rong / 2;
  });
  khai({ ...con2, trung, hop: ra(h.hop), mat: h.mat && ra(h.mat), uu: uu ?? (h.loai === "nguoi" ? UU.than : UU[h.loai]) });
};

// ---------- Chỗ đặt an toàn ----------
// Vùng của sân khấu mà suốt cảnh vẫn nằm trong khung hình và trên phụ đề, đã trừ phần máy phóng và trôi
export const vungAn = ({ troi, gan, co, y, dai }: NonNullable<React.ContextType<typeof DuongMay>>, le = 30): Hop => {
  const cos = [co, co + 0.001 * gan * dai];
  const xs = [10 * troi, troi * Math.max(-26, 10 - 0.5 * dai)];
  const moi = <T,>(f: (c: number, x: number) => T) => cos.flatMap((c) => xs.map((x) => f(c, x)));
  return [
    Math.max(...moi((c, x) => 960 + (le - 960 - x) / c)),
    Math.max(...moi((c) => 540 + (le - 540 - y) / c)),
    Math.min(...moi((c, x) => 960 + (1920 - le - 960 - x) / c)),
    Math.min(...moi((c) => 540 + (DAY_CHU - 10 - 540 - y) / c)),
  ];
};
// Dời ít nhất để hộp nằm trong vùng; hộp to hơn vùng thì đặt giữa
const vua = (a: number, b: number, lo: number, hi: number) => (b - a > hi - lo ? (lo + hi - a - b) / 2 : a < lo ? lo - a : b > hi ? hi - b : 0);
export const giuTrong = (d: Parameters<typeof vungAn>[0], hop: Hop, cho: ChoDat): [number, number] => {
  const o = doiHop(hop, cho), v = vungAn(d);
  return [cho.x + vua(o[0], o[2], v[0], v[2]), cho.y + vua(o[1], o[3], v[1], v[3])];
};
export const useGiuTrong = (con: React.ReactNode, cho: ChoDat): [number, number] => {
  const d = useContext(DuongMay);
  const h = d && timHinh(con);
  return d && h ? giuTrong(d, h.hop, cho) : [cho.x, cho.y];
};
