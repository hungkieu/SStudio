// Nhân vật giấy: thân (tay vẽ liền) + đầu rời + mặt, tay rời khi cần. Mảnh và điểm neo do lap-thu.py xuất ra gau/.
// Hai bộ: áo công sở (lap-thu.py) và Hà Nhân (lap-ha-nhan.py, 16 dáng, lùn béo hơn, đầu đội mũ sẵn).
// Mặc định đứng yên. Các góc dưới đây chỉ khác 0 khi câu thoại có lý do (docs/PHIM-GAU.md mục 4).
import { Img } from "remotion";
import neoCongSo from "./gau/neo.json";
import neoHaNhan from "./gau/ha-nhan/neo.json";
import neoHN3 from "./gau/ha-nhan-3/neo.json";
import dauHN3 from "./gau/ha-nhan-3/dau.png";
import dungHN3 from "./gau/ha-nhan-3/dung.png";
import neoHN4 from "./gau/ha-nhan-4/neo.json";
import dauHN4 from "./gau/ha-nhan-4/dau.png";
import dauSauHN4 from "./gau/ha-nhan-4/dau-sau.png";
import dungHN4 from "./gau/ha-nhan-4/dung.png";
import khoanhTayHN4 from "./gau/ha-nhan-4/khoanh-tay.png";
import quayLungHN4 from "./gau/ha-nhan-4/quay-lung.png";
import dangTayHN4 from "./gau/ha-nhan-4/dang-tay.png";
import chayHN4 from "./gau/ha-nhan-4/chay.png";
import chiThangHN4 from "./gau/ha-nhan-4/chi-thang.png";
import docLichHN4 from "./gau/ha-nhan-4/doc-lich.png";
import namHN4 from "./gau/ha-nhan-4/nam.png";
import ngoiHN4 from "./gau/ha-nhan-4/ngoi.png";
import ronRenHN4 from "./gau/ha-nhan-4/ron-ren.png";
import chiTayHN4 from "./gau/ha-nhan-4/chi-tay.png";
import gioTayHN4 from "./gau/ha-nhan-4/gio-tay.png";
import tatHN4 from "./gau/ha-nhan-4/tat.png";
import chapTayHN4 from "./gau/ha-nhan-4/chap-tay.png";
import ngoiThienHN4 from "./gau/ha-nhan-4/ngoi-thien.png";
import quyHN4 from "./gau/ha-nhan-4/quy.png";
import boHN4 from "./gau/ha-nhan-4/bo.png";
import dau from "./gau/dau.png";
import dung from "./gau/dung.png";
import dungSep from "./gau/dung-sep.png";
import ngoi from "./gau/ngoi.png";
import thieuTay from "./gau/thieu-tay.png";
import tayChi from "./gau/tay-chi.png";
import tayXoe from "./gau/tay-xoe.png";
import tayDam from "./gau/tay-dam.png";

const RONG = 1024;
const CAO = 1536;
const DAT = 1472; // mặt đất trên khung nhân vật

type Diem = number[];
type Bo = {
  // dau.mat: góc trên trái của khung mặt, tính từ điểm cổ; Hà Nhân thấp hơn vì tai đội mũ cụp xuống
  than: Record<string, { anh: string; neo: Diem; co: Diem; dat: number; vai?: Diem; lung?: boolean; goc?: number; lat?: boolean; truoc?: string }>; // neo: điểm cổ trên ảnh; co, vai, dat: chỗ đặt trên khung; goc, lat: đầu theo thân; truoc: tay đè lên đầu
  dau: { anh: string; lung?: string; neo: Diem; neoLung?: Diem; co: number; mat: Diem };
  tay: Record<string, { anh: string; neo: Diem }>;
  coTay: number;
  gocTay: number;
};

const { than: tCS, tay: yCS } = neoCongSo;
const CONG_SO: Bo = {
  than: {
    dung: { anh: dung, neo: tCS.dung.co, ...tCS.dung },
    ngoi: { anh: ngoi, neo: tCS.ngoi.co, ...tCS.ngoi },
    "thieu-tay": { anh: thieuTay, neo: tCS["thieu-tay"].co, ...tCS["thieu-tay"] },
  },
  dau: { anh: dau, ...neoCongSo.dau, mat: [-173, -330] },
  tay: { chi: { anh: tayChi, neo: yCS.neo.chi }, xoe: { anh: tayXoe, neo: yCS.neo.xoe }, dam: { anh: tayDam, neo: yCS.neo.dam } },
  coTay: yCS.co,
  gocTay: yCS.goc,
};

type Ctx = (id: string) => string | { default: string };
const ctx = (require as unknown as { context(d: string, sub: boolean, r: RegExp): Ctx }).context("./gau/ha-nhan", false, /\.png$/);
const anhHN = (ten: string) => {
  const m = ctx(`./${ten}.png`);
  return typeof m === "string" ? m : m.default;
};
const X_CO = tCS.dung.co[0];
const HA_NHAN: Bo = {
  than: Object.fromEntries(
    Object.entries(neoHaNhan.than).map(([ten, t]) => {
      const dich = [X_CO - t.co[0], DAT - t.dat]; // ảnh cắt sát hình: đáy hình đặt lên mặt đất
      const vai = "vai" in t ? [t.vai[0] + dich[0], t.vai[1] + dich[1]] : undefined;
      return [ten, { anh: anhHN(ten), neo: t.co, co: [X_CO, t.co[1] + dich[1]], dat: DAT, vai, lung: ten === "quay-lung", goc: "goc" in t ? t.goc : 0, lat: "lat" in t, truoc: "truoc" in t ? anhHN(`${ten}-truoc`) : undefined }];
    }),
  ),
  dau: { anh: anhHN("dau-cheo"), lung: anhHN("dau-lung"), neo: neoHaNhan.dau.cheo.neo, neoLung: neoHaNhan.dau.lung.neo, co: 1, mat: [-165, -302] },
  tay: Object.fromEntries(Object.entries(neoHaNhan.tay).map(([ten, t]) => [ten, { anh: anhHN(`tay-${ten}`), neo: t.neo }])),
  coTay: 1,
  gocTay: 0,
};
// Bản 3, đã bị loại, đừng dùng cho phim mới: lap-ha-nhan-3.py
const HA_NHAN_3: Bo = {
  than: { dung: { anh: dungHN3, neo: neoHN3.than.dung.co, co: [X_CO, neoHN3.than.dung.co[1] + DAT - neoHN3.than.dung.dat], dat: DAT } },
  dau: { anh: dauHN3, neo: neoHN3.dau.neo, co: 1, mat: [-190, -278] },
  tay: {},
  coTay: 1,
  gocTay: 0,
};
// Bản người dùng vẽ theo mẫu 3, áo đen, đã duyệt 29/12/2026: lap-ha-nhan-4.py
const ANH_HN4: Record<keyof typeof neoHN4.than, string> = { dung: dungHN4, "khoanh-tay": khoanhTayHN4, "quay-lung": quayLungHN4, "dang-tay": dangTayHN4, chay: chayHN4, "chi-thang": chiThangHN4, "doc-lich": docLichHN4, nam: namHN4, ngoi: ngoiHN4, "ron-ren": ronRenHN4, "chi-tay": chiTayHN4, "gio-tay": gioTayHN4, tat: tatHN4, "chap-tay": chapTayHN4, "ngoi-thien": ngoiThienHN4, quy: quyHN4, bo: boHN4 }; // chay tới ron-ren: mượn dáng bộ cũ, đổi áo bằng doi-ao-ha-nhan.py
const HA_NHAN_4: Bo = {
  than: Object.fromEntries(Object.entries(neoHN4.than).map(([ten, t]) => [ten, { anh: ANH_HN4[ten as keyof typeof ANH_HN4], neo: t.co, co: [X_CO, t.co[1] + DAT - t.dat], dat: DAT, lung: ten === "quay-lung", goc: "goc" in t ? t.goc : 0, lat: "lat" in t }])),
  dau: { anh: dauHN4, lung: dauSauHN4, neo: neoHN4.dau.dau, neoLung: neoHN4.dau["dau-sau"], co: 1, mat: [-181, -292] },
  tay: {},
  coTay: 1,
  gocTay: 0,
};
export const BO = { "ha-nhan": HA_NHAN, "ha-nhan-3": HA_NHAN_3, "ha-nhan-4": HA_NHAN_4 };
export type Dang = keyof typeof neoHaNhan.than | keyof typeof neoHN4.than; // áo công sở chỉ có dung, ngoi

// Đặt ảnh sao cho điểm neo (px trên ảnh gốc) trùng điểm (x, y) của khung, phóng co, xoay quanh chính điểm neo.
const taiNeo = ([nx, ny]: number[], [x, y]: number[], co: number, goc: number): React.CSSProperties => ({
  position: "absolute",
  left: x - nx,
  top: y - ny,
  maxWidth: "none",
  transformOrigin: `${nx}px ${ny}px`,
  transform: `rotate(${goc}deg) scale(${co})`,
});

export const Gau: React.FC<{
  cao: number; // chiều cao khung nhân vật, px
  than?: Dang;
  tay?: "chi" | "xoe" | "dam"; // có tay thì tự dùng thân thiếu tay
  mat?: string; // ảnh mặt, khung vuông
  nghieng?: number; // độ skew của thân: dương = rướn về phía nhìn (trái), âm = lùi
  gocDau?: number; // độ, thêm vào độ nghiêng theo thân
  gocTay?: number; // độ, dương = tay giơ lên
  gat?: number; // 0..1, đầu gật nhẹ theo miệng, lấy từ vongNoi()
  latDau?: boolean; // quay đầu sang phía kia, thân giữ nguyên
  bo?: keyof typeof BO; // tên vai có bộ ảnh riêng; bỏ trống là áo công sở
  sep?: boolean; // bộ áo của sếp, chỉ có ở dáng đứng
}> = ({ cao, than = "dung", tay, mat, nghieng = 0, gocDau = 0, gocTay = 0, gat = 0, latDau = false, sep = false, bo }) => {
  const b = bo ? BO[bo] : CONG_SO;
  const ten = tay ? "thieu-tay" : than;
  const t = b.than[ten];
  if (!t) throw new Error(`Bộ ${bo ?? "áo công sở"} không có dáng ${ten}`);
  // Skew chỉ áp lên thân, bàn chân đứng im. Đầu và tay dời theo cổ, vai nhưng không bị méo.
  const doi = (y: number) => -Math.tan((nghieng * Math.PI) / 180) * (t.dat - y);
  const styleThan: React.CSSProperties = { position: "absolute", left: t.co[0] - t.neo[0], top: t.co[1] - t.neo[1], maxWidth: "none", transformOrigin: `${t.neo[0]}px ${t.dat - t.co[1] + t.neo[1]}px`, transform: `skewX(${nghieng}deg)` };
  const styleTay =
    tay && t.vai ? taiNeo(b.tay[tay].neo, [t.vai[0] + doi(t.vai[1]), t.vai[1]], b.coTay, b.gocTay + gocTay - nghieng * 0.5) : undefined;
  return (
    <div style={{ width: (cao * RONG) / CAO, height: cao, flex: "none" }}>
      <div style={{ position: "relative", width: RONG, height: CAO, transformOrigin: "0 0", transform: `scale(${cao / CAO})` }}>
        {styleTay && tay ? <Img src={b.tay[tay].anh} style={styleTay} /> : null}
        <Img src={sep && ten === "dung" ? dungSep : t.anh} style={styleThan} />
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: RONG,
            height: CAO,
            transformOrigin: `${t.co[0]}px ${t.co[1]}px`,
            transform: `translate(${doi(t.co[1])}px, ${gat * 9}px) rotate(${gocDau + (t.goc ?? 0) - nghieng * 0.5}deg) scaleX(${latDau !== Boolean(t.lat) ? -1 : 1}) rotate(${-gat * 1.2}deg)`,
          }}
        >
          <Img src={(t.lung && b.dau.lung) || b.dau.anh} style={taiNeo((t.lung && b.dau.neoLung) || b.dau.neo, t.co, b.dau.co, 0)} />
          {mat && !t.lung ? (
            <Img src={mat} style={{ position: "absolute", left: t.co[0] + b.dau.mat[0], top: t.co[1] + b.dau.mat[1], width: 250, height: 250, objectFit: "contain" }} />
          ) : null}
        </div>
        {t.truoc ? <Img src={t.truoc} style={styleThan} /> : null}
      </div>
    </div>
  );
};
