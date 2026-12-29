// Ảnh mặt và vòng lặp nói. Mặt meme ở tham-khao/ (không vào git, giấy phép chưa rõ, người dùng cho dùng trong video: docs/PHIM-GAU.md mục 6).
// Máy thiếu thư mục đó thì trả undefined, mặt để trống.
import khung2Mo from "./mieng.json"; // mặt có khung 2 mới là khung há miệng, do mieng.py ghi

type Ctx = { keys(): string[]; (id: string): string | { default: string } };
// Bundler chỉ nhận require.context viết thẳng, không qua biến
const ctx = (require as unknown as { context(d: string, sub: boolean, r: RegExp): Ctx }).context("./tham-khao", true, /(mat-nguoi|nam-phu|nu-mat-do)\/.*-[12]\.svg$/);
const ctxVe = (require as unknown as { context(d: string, sub: boolean, r: RegExp): Ctx }).context("./mat-ve", true, /-[12]\.png$/); // mặt tự vẽ, có trong git

export const anhMat = (ten: string, mo: boolean) => {
  // id không trùng giữa các bộ (kho.py chặn), nên chỉ cần tên
  const duoi = `/${ten}-${mo === khung2Mo.includes(ten) ? 2 : 1}`;
  const c = [ctx, ctxVe].find((x) => x.keys().some((k) => k.includes(`${duoi}.`)));
  const k = c?.keys().find((x) => x.includes(`${duoi}.`));
  if (!c || !k) return undefined;
  const m = c(k);
  return typeof m === "string" ? m : m.default;
};

// Bốn mặt bị ghi nhầm "ngậm" cho cả hai khung nên anhMat trả ngược. Video 001 đã chốt với anhMat, nên giữ nó; phim mới gọi anhMieng.
const SAI_NHAN = ["kinh-pixel-ngam-thuoc", "liec-lanh-moi-mim", "nam-cuoi-an-y", "nam-hoang-hon"];
export const anhMieng = (ten: string, mo: boolean) => anhMat(ten, SAI_NHAN.includes(ten) ? !mo : mo);

// Đang nói: miệng mở 3 khung, khép 5 khung, đầu gật trễ một nhịp theo miệng (docs/PHIM-GAU-HINH.md). Tính cho 30 khung/giây.
const GAT = [0.4, 1, 1, 0.6, 0.2, 0, 0, 0];
export const vongNoi = (khung: number, dangNoi: boolean) => {
  const p = ((khung % 8) + 8) % 8;
  return dangNoi ? { mo: p < 3, gat: GAT[p] } : { mo: false, gat: 0 };
};
