// Khuôn một block: mốc theo chữ đang đọc, cảnh và tiếng khai bằng [số cảnh, chữ bắt đầu, hình]
import dinh from "../assets/audio/sfx-dinh.wav";
import { FPS } from "./canh";
import { type CanhTap, type Cau, GhepTap, khung, mocTu, type Tieng } from "./tap";

// tatCa: vo.json của tập. Mỗi tập có khoi.ts nhỏ gắn sẵn vo.json của mình
export const locKhoi = (ma: string, tatCa: (Cau & { block: string; text: string })[]) => {
  const vo = tatCa.filter((c) => c.block === ma);
  return { ma, vo, ...mocTu(vo) };
};
export type Khoi = { ma: string; vo: Cau[]; canh: CanhTap[]; giong: string; tieng: Tieng[]; dai: number };
// canh: số cảnh "2.04b" là câu 4; cảnh vào sớm hơn chữ 0,12 giây. tieng: [câu, chữ, tiếng, to, lệch giây]. giu: giữ cảnh cuối thêm mấy giây
export const dongKhoi = ({ ma, vo, M, het }: ReturnType<typeof locKhoi>, giong: string, canh: [string, string, React.FC][], tieng: [number, string, string, number, number?][] = [], giu = 0.7): Khoi => ({
  ma,
  vo,
  giong,
  dai: khung(het(vo.length) + giu),
  canh: canh.map(([so, chu, Hinh], i) => ({ ten: so, Hinh, tu: i ? Math.max(0, M(Number(so.slice(2, 4)), chu) - 0.12) : 0 })),
  tieng: [
    ...vo.flatMap((c, i) => (/^Đinh/.test(c.text) ? [{ t: Math.max(0, M(i + 1, "Đinh") - 0.1), am: dinh, to: 0.4 }] : [])),
    ...tieng.map(([cau, chu, am, to, lech = 0]) => ({ am, to, t: Math.max(0, M(cau, chu) + lech) })),
  ].map((a) => ({ ...a, t: Math.round(a.t * FPS) / FPS })),
});
// Chiếu một block, đặt trong Sequence dài k.dai khung
export const ChieuKhoi: React.FC<{ k: Khoi }> = ({ k }) => <GhepTap canh={k.canh} vo={k.vo} noi={k.vo.map((_, i) => i + 1)} giong={k.giong} tieng={k.tieng} dai={k.dai} />;
