// Nhân vật phụ có tóc: đầu trọc và tai dùng chung, tóc trước, tóc sau, thân là mảnh riêng nên từng thứ cử động được.
// Mảnh và điểm neo do lap-vo-luong-tong.py xuất ra gau/vo-luong-tong/. Khung nhân vật 1024x1536, quay trái, mặt đất y = 1472, giống Gau.tsx.
import { Fragment } from "react";
import { Img, useCurrentFrame } from "remotion";
import neoJson from "./gau/vo-luong-tong/neo.json";
import { anhMat } from "./mat";

type Manh = { neo: number[]; co: number; khung: number[]; tay?: number[] };
const neo: Record<string, Manh | undefined> = neoJson;
type Ctx = (id: string) => string | { default: string };
const ctx = (require as unknown as { context(d: string, sub: boolean, r: RegExp): Ctx }).context("./gau/vo-luong-tong", false, /\.png$/);
export const anhVai = (ten: string) => {
  const m = ctx(`./${ten}.png`);
  return typeof m === "string" ? m : m.default;
};
const lay = (ten: string) => {
  const m = neo[ten];
  if (!m) throw new Error(`Chưa có mảnh ${ten}: chạy shared/phim/lap-vo-luong-tong.py`);
  return m;
};

const X_CO = 521;
const DAT = 1472;
const THAN = [1.06, 0.84]; // thân béo và lùn theo Hà Nhân (1,22 x 0,74), kéo nhẹ hơn để tay áo và nắm tay không méo
const GOC_TOC: Record<string, number[]> = { "dai-su-huynh": [25, 150] }; // chỗ buộc đuôi ngựa trên ảnh tóc sau; vai khác đung đưa quanh giữa đầu

export const VaiPhu: React.FC<{
  vai: string;
  than: string; // tên dáng trong khung.json; bắt đầu bằng "lung-" là nhìn từ sau
  cao: number; // chiều cao khung nhân vật, px
  mat?: string; // ảnh mặt, khung vuông
  kiem?: number; // góc lưỡi kiếm: 180 sang trái, 270 lên. Bỏ trống là tay không
  gio?: number; // độ, tóc sau bay ra phía lưng
  bongMat?: number; // 0..1, bóng đen che nửa trên mặt
  gat?: number; // 0..1, đầu gật nhẹ theo miệng, lấy từ vongNoi()
  gocDau?: number; // độ, dương = ngửa ra sau
  loc?: string; // filter CSS đổi màu áo và tóc, mặt giữ nguyên
}> = ({ vai, than, cao, mat, kiem, gio = 0, bongMat = 0, gat = 0, gocDau = 0, loc }) => {
  const f = useCurrentFrame();
  const t = lay(`${vai}-${than}`);
  const [bx, by] = [t.co * THAN[0], t.co * THAN[1]];
  const co = [X_CO, DAT - (t.khung[1] - t.neo[1]) * by];
  const dat = ({ neo: [nx, ny] }: Manh, [x, y]: number[], transform: string): React.CSSProperties => ({ position: "absolute", left: x - nx, top: y - ny, maxWidth: "none", transformOrigin: `${nx}px ${ny}px`, transform });
  const lung = than.startsWith("lung-");
  const ve = (ten: string, xoay = 0, quanh?: number[], lat = 1) => {
    if (!neo[ten]) return null;
    const m = lay(ten);
    const s = { ...dat(m, co, `scale(${m.co * lat}, ${m.co})`), filter: ten.startsWith(vai) ? loc : undefined };
    return <Img src={anhVai(ten)} style={quanh ? { ...s, transform: `${s.transform} translate(${quanh[0] - m.neo[0]}px, ${quanh[1] - m.neo[1]}px) rotate(${xoay}deg) translate(${m.neo[0] - quanh[0]}px, ${m.neo[1] - quanh[1]}px)` } : s} />;
  };
  const dau = lay("mat");
  const doi = (ten: string) => [1, -1].map((lat) => <Fragment key={lat}>{ve(ten, 0, undefined, lat)}</Fragment>); // hai bên đầu
  const mSau = neo[`${vai}-sau`];
  const sau = mSau ? ve(`${vai}-sau`, -gio - (1.5 + gio * 0.12) * Math.sin(f * 0.14), GOC_TOC[vai] ?? [mSau.neo[0], mSau.neo[1] - 250]) : null;
  const nhomDau: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1024, height: 1536, transformOrigin: `${co[0]}px ${co[1]}px`, transform: `translateY(${gat * 9}px) rotate(${gocDau - gat * 1.2}deg)` };
  const toi = `linear-gradient(#0b0b0f 38%, transparent 72%)`;
  return (
    <div style={{ width: (cao * 1024) / 1536, height: cao, flex: "none" }}>
      <div style={{ position: "relative", width: 1024, height: 1536, transformOrigin: "0 0", transform: `scale(${cao / 1536})` }}>
        {lung ? null : (
          <div style={nhomDau}>
            {sau}
            {doi(`${vai}-duoi`)}
          </div>
        )}
        {kiem !== undefined && t.tay ? (
          <Img src={anhVai("kiem")} style={dat(lay("kiem"), [co[0] + (t.tay[0] - t.neo[0]) * bx, co[1] + (t.tay[1] - t.neo[1]) * by], `rotate(${kiem}deg) scale(${lay("kiem").co})`)} />
        ) : null}
        <Img src={anhVai(`${vai}-${than}`)} style={{ ...dat(t, co, `scale(${bx}, ${by})`), filter: loc }} />
        <div style={nhomDau}>
          {lung ? doi("tai") : null}
          {ve(lung ? "gay" : "mat")}
          {mat && !lung ? <Img src={mat} style={{ position: "absolute", left: co[0] - 180, top: co[1] - 325, width: 250, height: 250, objectFit: "contain" }} /> : null}
          {bongMat > 0 && !lung ? <div style={{ ...dat(dau, co, `scale(${dau.co})`), width: dau.khung[0], height: dau.khung[1], opacity: bongMat, background: toi, maskImage: `url(${anhVai("mat")})` }} /> : null}
          {doi(`${vai}-sung`)}
          {lung ? sau : ve(`${vai}-truoc`)}
          {lung ? null : ve(`${vai}-rau`)}
          {lung ? null : ve("tai")}
        </div>
      </div>
    </div>
  );
};

// ---------- Các vai của Vô Lượng Tông ----------
type Vai<D extends string> = { cao: number; dang?: D; mat?: string; mo?: boolean; gat?: number; gocDau?: number; bongMat?: number; gio?: number };
const GOC_KIEM = { "cam-kiem": 250, chem: 184, "khoanh-tay": undefined };
export const DaiSuHuynh: React.FC<Vai<keyof typeof GOC_KIEM>> = ({ mat = "nam-cau-may-cuoi", dang = "cam-kiem", mo = false, ...g }) => <VaiPhu vai="dai-su-huynh" than={dang} mat={anhMat(mat, mo)} kiem={GOC_KIEM[dang]} {...g} />;
export const NhiSuTy: React.FC<Vai<"chap-truoc">> = ({ mat = "nhin-len-suy-nghi", dang = "chap-truoc", mo = false, ...g }) => <VaiPhu vai="nhi-su-ty" than={dang} mat={anhMat(mat, mo)} {...g} />;
export const TieuSuMuoi: React.FC<Vai<"buong-tay" | "cui-nhat" | "om-vat" | "chia-tay">> = ({ mat = "tuoi-tan-mac-dinh", dang = "buong-tay", mo = false, ...g }) => <VaiPhu vai="tieu-su-muoi" than={dang} mat={anhMat(mat, mo)} {...g} />;
export const NguyenAnh: React.FC<Vai<"khoanh-tay" | "lung-khoanh">> = ({ mat = "nam-mat-thuong", dang = "khoanh-tay", mo = false, ...g }) => <VaiPhu vai="nguyen-anh" than={dang} mat={anhMat(mat, mo)} {...g} />;
export const PhanDien: React.FC<Vai<"giau-tay" | "lung-khoanh">> = ({ mat = "nam-mat-ac-quy-do", dang = "giau-tay", mo = false, ...g }) => <VaiPhu vai="phan-dien" than={dang} mat={anhMat(mat, mo)} {...g} />;
export const ThienKieu: React.FC<Vai<"gio-tay" | "lung-gio"> & { mau?: number }> = ({ mat = "nam-mat-tim", dang = "gio-tay", mau = 0, mo = false, ...g }) => ( // mau: độ xoay màu, 0 là áo xanh dương
  <VaiPhu vai="thien-kieu" than={dang} mat={anhMat(mat, mo)} loc={mau ? `hue-rotate(${mau}deg)` : undefined} {...g} />
);
