// Cảnh dựng sẵn cho phim gấu, tách từ các tập đã làm: gọi tên là có, đổi mốc giây và mặt là dùng lại được.
// Chọn cảnh bằng sổ tra: python -X utf8 shared/phim/tra-canh.py tim "phi chu". Xem trong Studio: thư mục canh-san, id phim-san-<tên>.
// Mốc (tu, luc, soc…) là giây của cả phim, như useNhip() trong tap.tsx. Thêm cảnh: viết ở đây, thêm vào SAN cuối file, thêm dòng trong tinh-huong.csv.
import { AbsoluteFill, Composition, Img, random, Sequence, useVideoConfig } from "remotion";
import { FONT } from "../font";
import { ease } from "../motion";
import { CHU_SACH, FONT_BANG, FONT_HAN } from "./font";
import { DuongMay, type Hinh, hinhBang, SoDo, useGiuTrong, vuaChu } from "./bo-cuc";
import { FPS, May } from "./canh";
import bienMay from "./canh/tu-tien/bien-may.jpg";
import danPhong from "./canh/tu-tien/dan-phong.jpg";
import duongNui from "./canh/tu-tien/duong-nui.jpg";
import kiemTong from "./canh/tu-tien/kiem-tong.jpg";
import luyenNguc from "./canh/tu-tien/luyen-nguc.jpg";
import nhaNgay from "./canh/tu-tien/nha-ngay.jpg";
import nhaNgheo from "./canh/tu-tien/nha-ngheo.jpg";
import phiChu from "./canh/tu-tien/phi-chu.png";
import phoCho from "./canh/tu-tien/pho-cho.jpg";
import { anhDo } from "./Kho";
import { BangHT, Dat, type DienMat, Do, Giua, HaNhan, NenAnh, Nguoi, Roi, Toi, useNhip } from "./tap";

type TenVai = React.ComponentProps<typeof Nguoi>["ten"];
export type Nen = React.FC<{ mo?: number; sang?: number }>;

// ---------- Nền ----------
export const Nha: Nen = (p) => <NenAnh src={nhaNgheo} dat={0.64} {...p} />;
export const Pho: Nen = (p) => <NenAnh src={phoCho} dat={0.62} {...p} />;
export const Tong: Nen = (p) => <NenAnh src={kiemTong} dat={0.66} {...p} />;

export const NhaNgay: Nen = (p) => <NenAnh src={nhaNgay} dat={0.64} {...p} />;
export const Duong: Nen = (p) => <NenAnh src={duongNui} dat={0.66} {...p} />;
export const DanPhong: Nen = (p) => <NenAnh src={danPhong} dat={0.66} {...p} />;
export const LuyenNguc: Nen = (p) => <NenAnh src={luyenNguc} dat={0.66} {...p} />;
export const BienMay: Nen = ({ sang = 1.35, ...p }) => <NenAnh src={bienMay} dat={0.62} sang={sang} {...p} />;
// Cổng Kinh Hồng Kiếm Tông, biển đề chữ Trung
export const KinhHong: Nen = (p) => (
  <>
    <Tong {...p} />
    <Giua x={965 * 1.5 - 192} y={308 * 1.5 + 860 - 0.66 * 1536}>
      <div style={{ fontFamily: FONT_HAN, fontWeight: 700, fontSize: 48, lineHeight: 1.18, letterSpacing: 2, whiteSpace: "nowrap", color: "#33201a", filter: `blur(${p.mo ?? 0}px)` }}>驚鴻劍宗</div>
    </Giua>
  </>
);

// ---------- Khuôn một cảnh ----------
// Nền trôi nhẹ, người đứng trước. troi: hướng và tốc độ trôi, gan: đẩy máy vào (âm là lùi), nen: phóng nền (cận mặt thì 1,4 tới 1,8)
export const S: React.FC<{ Nen?: Nen; mo?: number; sang?: number; nen?: number; tamNen?: string; troi?: number; gan?: number; co?: number; y?: number; children?: React.ReactNode }> = ({ Nen: N, mo, sang, nen = 1, tamNen = "50% 60%", troi = 1, gan = 0, co = 1.03, y = 0, children }) => {
  const { f } = useNhip();
  const { durationInFrames: dai } = useVideoConfig();
  return (
    <May x={troi * Math.max(-26, 10 - 0.5 * f)} y={y} co={co + 0.001 * gan * f}>
      {N ? <div style={{ position: "absolute", inset: 0, transform: `scale(${nen})`, transformOrigin: tamNen }}><N mo={mo} sang={sang} /></div> : null}
      <DuongMay.Provider value={{ troi, gan, co, y, dai }}>{children}</DuongMay.Provider>
    </May>
  );
};
// Cảnh ngắn khỏi đặt tên component: <N>{({ f, hien }) => ...}</N>
export const N: React.FC<{ children: (n: ReturnType<typeof useNhip>) => React.ReactNode }> = ({ children }) => <>{children(useNhip())}</>;
// Cỡ người theo góc máy: [chân ở y, chiều cao khung]
export type Co = "xa" | "toan" | "vua" | "trung" | "gan" | "can" | "dac";
export const CO_GAU: Record<Co, [number, number]> = { xa: [930, 420], toan: [1000, 830], vua: [1090, 1010], trung: [1240, 1180], gan: [1640, 1560], can: [1900, 2050], dac: [2270, 2700] };
export const CO_VAI: Record<Co, [number, number]> = { xa: [925, 370], toan: [985, 730], vua: [1110, 930], trung: [1390, 1130], gan: [1740, 1520], can: [2060, 1900], dac: [2500, 2400] };
const VIEN = "drop-shadow(0 0 10px #ffe9a0) drop-shadow(0 0 34px #ffc13a)"; // người phát sáng vàng
export const HN: React.FC<{ co?: Co; x?: number; y?: number; cao?: number; lat?: boolean; xoay?: number; vien?: boolean; run?: number } & Omit<React.ComponentProps<typeof HaNhan>, "cao">> = ({ co = "trung", x = 960, y, cao, lat, xoay, vien, run = 0, ...g }) => {
  const { f } = useNhip();
  return (
    <div style={{ position: "absolute", inset: 0, filter: vien ? VIEN : undefined }}>
      <Dat x={x + run * RUN[Math.floor(f / 3) % 6]} y={y ?? CO_GAU[co][0]} lat={lat} xoay={xoay}><HaNhan cao={cao ?? CO_GAU[co][1]} noi="V01" {...g} /></Dat>
    </div>
  );
};
export const VP: React.FC<{ co?: Co; x?: number; y?: number; cao?: number; lat?: boolean; xoay?: number; loc?: string } & Omit<React.ComponentProps<typeof Nguoi>, "cao" | "lat">> = ({ co = "trung", x = 960, y, cao, lat, xoay, loc, ...g }) => (
  <div style={{ position: "absolute", inset: 0, filter: loc }}><Dat x={x} y={y ?? CO_VAI[co][0]} vai lat={lat} xoay={xoay}><Nguoi cao={cao ?? CO_VAI[co][1]} {...g} /></Dat></div>
);
// Chạy bộ: hai dáng đổi nhau mỗi 4 khung, bụi bay sau gót. Mặc định chạy sang trái, lat là sang phải. x theo thời gian do cảnh quyết
export const Chay: React.FC<{ x: number; y?: number; cao?: number; lat?: boolean; mat?: DienMat; noi?: string; vien?: boolean; bui?: boolean }> = ({ x, y = 1000, cao = 830, lat, mat = "m-lanh-lung", noi, vien, bui = true }) => {
  const { f } = useNhip();
  const n = Math.floor(f / 4) % 2;
  const h = lat ? -1 : 1;
  return (
    <>
      {bui ? [0, 1, 2, 3].map((i) => {
        const s = ((f / 14 + i / 4) % 1);
        return <Giua key={i} x={x + h * cao * (0.28 + 0.5 * s)} y={y - cao * (0.02 + 0.1 * s)} co={0.4 + s} mo={0.75 * (1 - s)}><div style={{ width: cao * 0.17, height: cao * 0.11, borderRadius: "50%", background: "#efe3cd", border: "4px solid rgba(80,60,40,.5)" }} /></Giua>;
      }) : null}
      <HN x={x} y={y - (n ? 0.035 * cao : 0)} cao={cao} lat={lat} than={n ? "ron-ren" : "chay"} mat={mat} noi={noi} gocDau={n ? 2 : -3} vien={vien} />
    </>
  );
};
// Lá bay ngang khung
export const LaBay: React.FC<{ so?: number; mau?: string }> = ({ so = 9, mau = "#6f8a5a" }) => {
  const { f } = useNhip();
  return (
    <>
      {[...Array(so)].map((_, i) => (
        <Giua key={i} x={2000 - ((random(`lx${i}`) * 2200 + f * (9 + 5 * random(`lv${i}`))) % 2200)} y={random(`ly${i}`) * 860 + 60 * Math.sin(f * 0.06 + i)} xoay={f * 5 + i * 40}>
          <svg width={38} height={20} viewBox="0 0 34 18"><path d="M1 9C9 -2 25 -2 33 9C25 20 9 20 1 9z" fill={mau} stroke="#24301f" strokeWidth={2} /></svg>
        </Giua>
      ))}
    </>
  );
};
// Vạch đếm khắc trên vách: n vạch, năm vạch một cụm
export const Vach: React.FC<{ n: number; x?: number; y?: number; co?: number; sangTu?: number }> = ({ n, x = 1010, y = 215, co = 1, sangTu = 1e9 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 760, transformOrigin: "0 0", transform: `scale(${co})`, display: "flex", flexWrap: "wrap", gap: 34 }}>
    {[...Array(Math.ceil(n / 5))].map((_, c) => (
      <svg key={c} width={112} height={120} viewBox="0 0 112 120" stroke={c * 5 >= sangTu ? "#ffd84a" : "#f3ecd9"} strokeWidth={9} strokeLinecap="round" fill="none" style={{ filter: "drop-shadow(0 3px 0 rgba(40,25,15,.55))" }}>
        {[0, 1, 2, 3].map((i) => (c * 5 + i < n ? <path key={i} d={`M${16 + i * 24} ${14 + (i % 2) * 5}L${12 + i * 24} ${104 - (i % 3) * 4}`} /> : null))}
        {c * 5 + 4 < n ? <path d="M2 92L106 24" /> : null}
      </svg>
    ))}
  </div>
);
// Linh khí quanh người ngồi thiền: vòng xoáy dưới đất, đốm sáng bốc lên. manh 0..1
export const LinhKhi: React.FC<{ x: number; y: number; manh?: number; mau?: string }> = ({ x, y, manh = 1, mau = "#7de8ff" }) => {
  const { f } = useNhip();
  return (
    <>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: 0.85 * manh, filter: `drop-shadow(0 0 14px ${mau})` }}>
        {[0, 1, 2, 3].map((i) => {
          const s = (f / 60 + i / 4) % 1;
          return <ellipse key={i} cx={x} cy={y - 460 * s} rx={420 - 90 * s} ry={80 - 20 * s} fill="none" stroke={mau} strokeWidth={13 * (1 - s) + 2} strokeDasharray="340 210" strokeDashoffset={f * 17 * (i % 2 ? 1 : -1)} opacity={Math.sin(Math.PI * s)} />;
        })}
      </svg>
      {[...Array(Math.round(26 * manh))].map((_, i) => {
        const s = (f / (40 + 30 * random(`kt${i}`)) + random(`kp${i}`)) % 1;
        return <Giua key={i} x={x + (random(`kx${i}`) - 0.5) * 900 * (1 - 0.3 * s)} y={y - 760 * s} mo={Math.sin(Math.PI * s)}><div style={{ width: 8 + 14 * random(`kc${i}`), aspectRatio: "1", borderRadius: "50%", background: "#eafcff", boxShadow: `0 0 18px 5px ${mau}` }} /></Giua>;
      })}
    </>
  );
};
// Trang sách mở, chữ Trung chép dọc từ phải sang (Đạo Đức Kinh, hết bản quyền). sang: độ sáng 0..1 của từng cột
export const Trang: React.FC<{ rong: number; sang?: number[]; mon?: number }> = ({ rong, sang = [], mon }) => (
  <div style={{ position: "relative", width: rong, height: rong * 0.668 }}>
    <Do ten="sach-mo" rong={rong} />
    <div style={{ position: "absolute", left: "11%", right: "11%", top: "13%", bottom: "17%", display: "flex", flexDirection: "row-reverse", justifyContent: "space-between", gap: 0 }}>
      {CHU_SACH.map((c, i) => (
        <div key={i} style={{ width: rong * 0.062, marginLeft: i === 5 ? rong * 0.07 : 0, writingMode: "vertical-rl", fontFamily: FONT_HAN, fontWeight: 700, fontSize: rong * 0.052, lineHeight: 1.1, whiteSpace: "nowrap", color: sang[i] ? "#9c2f12" : "#2b241f", opacity: i === mon ? 0.4 : 1, background: sang[i] ? `rgba(255,205,60,${0.6 * sang[i]})` : undefined, boxShadow: sang[i] ? `0 0 ${rong * 0.03}px rgba(255,190,40,${sang[i]})` : undefined, borderRadius: 8 }}>{c}</div>
      ))}
    </div>
  </div>
);

// Trang sách nhìn gần: bốn cột, mỗi cột một câu trên một câu dưới. tren, duoi: độ sáng 0..1 của hai câu ở cột đang đọc; mon: câu trên mờ vì đọc mãi
export const TrangGan: React.FC<{ rong?: number; tren?: number; duoi?: number; mon?: number }> = ({ rong = 1500, tren = 0, duoi = 0, mon = 0 }) => (
  <div style={{ position: "relative", width: rong, height: rong * 0.668 }}>
    <Do ten="sach-mo" rong={rong} />
    <div style={{ position: "absolute", left: "11%", right: "11%", top: "13%", bottom: "17%", display: "flex", flexDirection: "row-reverse", justifyContent: "space-between", gap: 0 }}>
      {[["道可道", "非常道"], ["無名者", "天地始"], ["玄之又", "眾妙門"], ["名可名", "非常名"]].map((cau, c) => (
        <div key={c} style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 0 }}>
          {cau.map((chu, i) => {
            const s = c ? 0 : i ? duoi : tren;
            return <div key={chu} style={{ padding: "6px 10px", borderRadius: 14, writingMode: "vertical-rl", fontFamily: FONT_HAN, fontWeight: 700, fontSize: rong * 0.074, lineHeight: 1.1, whiteSpace: "nowrap", color: s > 0.5 ? "#9c2f12" : "#2b241f", opacity: c ? 0.5 : i ? 1 : 1 - 0.62 * mon, filter: !c && !i ? `blur(${2.5 * mon}px)` : undefined, background: `rgba(255,205,60,${0.65 * s})`, boxShadow: `0 0 50px rgba(255,190,40,${s})` }}>{chu}</div>;
          })}
        </div>
      ))}
    </div>
  </div>
);
// Cột sáng đứng yên, hơi rung. p: độ sáng
export const Cot: React.FC<{ x: number; chan: number; rong?: number; p?: number; mau?: string }> = ({ x, chan, rong = 300, p = 1, mau = "255,236,90" }) => {
  const { f } = useNhip();
  return <div style={{ position: "absolute", left: x - rong / 2, top: -40, width: rong, height: chan + 40, opacity: p, transform: `scaleX(${0.92 + 0.08 * Math.sin(f * 0.8)})`, borderRadius: "0 0 50% 50% / 0 0 60px 60px", background: `linear-gradient(90deg, transparent, rgba(${mau},.75) 22%, #fffdf0 50%, rgba(${mau},.75) 78%, transparent)`, boxShadow: `0 30px 90px 20px rgba(${mau},.5)` }} />;
};
// Đồ vật bay vòng quanh (x, y); món ở nửa sau nằm dưới children
export const QuayQuanh: React.FC<{ ten: React.ComponentProps<typeof Do>["ten"][]; x: number; y: number; rx?: number; ry?: number; rong?: number; nhanh?: number; children?: React.ReactNode }> = ({ ten, x, y, rx = 620, ry = 130, rong = 210, nhanh = 0.06, children }) => {
  const { f } = useNhip();
  const mon = ten.map((t, i) => {
    const a = f * nhanh + (i * 2 * Math.PI) / ten.length;
    return { sau: Math.sin(a) < 0, ve: <Giua key={i} x={x + rx * Math.cos(a)} y={y + ry * Math.sin(a) + 14 * Math.sin(f * 0.13 + i)} co={0.85 + 0.25 * Math.sin(a)} xoay={12 * Math.cos(a)}><div style={{ filter: "drop-shadow(0 0 16px #ffe08a)" }}><Do ten={t} rong={rong} /></div></Giua> };
  });
  return <>{mon.filter((m) => m.sau).map((m) => m.ve)}{children}{mon.filter((m) => !m.sau).map((m) => m.ve)}</>;
};
// Cười sau lưng: vai rung, bóng to trên vách rung theo
export const CuoiLung: React.FC<{ Nen?: Nen }> = ({ Nen: N1 = Nha }) => {
  const { f } = useNhip();
  const d = 16 * Math.abs(Math.sin(f * 0.75));
  return (
    <S Nen={N1} mo={1} gan={0.8}>
      <div style={{ position: "absolute", inset: 0, filter: "brightness(0) blur(5px)", opacity: 0.34 }}><HN co="gan" x={1290} y={1500 - 2 * d} than="quay-lung" gocDau={6} /></div>
      <HN x={760} y={1240 - d} than="quay-lung" gocDau={6} />
    </S>
  );
};
// Hắt sáng lên cả cảnh từ một phía
export const Hat: React.FC<{ mau?: string; phai?: boolean; p?: number }> = ({ mau = "60,190,255", phai, p = 0.5 }) => <AbsoluteFill style={{ background: `linear-gradient(${phai ? 270 : 90}deg, rgba(${mau},${p}), transparent 62%)` }} />;
// Giọt mồ hôi trượt xuống từ (x, y) kể từ giây tu
export const MoHoi: React.FC<{ x: number; y: number; tu: number; rong?: number }> = ({ x, y, tu, rong = 46 }) => {
  const { hien } = useNhip();
  const p = hien(tu, 1.4, ease.inOut);
  return <Giua x={x} y={y + 150 * p} mo={p > 0 && p < 1 ? 1 : 0}><svg width={rong} height={rong * 1.5} viewBox="0 0 40 60"><path d="M20 3C32 24 37 33 37 41A17 17 0 0 1 3 41C3 33 8 24 20 3z" fill="#9fd4ee" stroke="#1b1b1b" strokeWidth={4} /></svg></Giua>;
};
// Đốm sáng lóe trên đỉnh mũ: nảy ra ý
export const Loe: React.FC<{ x: number; y: number; tu: number; rong?: number }> = ({ x, y, tu, rong = 230 }) => {
  const { f, nay, hien } = useNhip();
  return <Giua x={x} y={y} co={nay(tu)} mo={1 - hien(tu + 0.9, 0.3)} xoay={f * 2}><svg width={rong} height={rong} viewBox="-100 -100 200 200"><path d="M0 -95L16 -16L95 0L16 16L0 95L-16 16L-95 0L-16 -16z" fill="#fff6c2" stroke="#e0a21c" strokeWidth={6} strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 16px #ffd84a)" }} /></svg></Giua>;
};
// Gương đồng soi mặt Hà Nhân
export const GuongSoi: React.FC<{ rong: number; mat: DienMat; sang?: number }> = ({ rong, mat, sang = 1 }) => (
  <div style={{ position: "relative", width: rong }}>
    <Do ten="guong" rong={rong} />
    <div style={{ position: "absolute", left: "13.5%", top: "15%", width: "73%", aspectRatio: "1", borderRadius: "50%", overflow: "hidden", filter: `brightness(${sang}) saturate(.9)` }}>
      <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%, -34%)` }}><HaNhan cao={rong * 1.75} mat={mat} latDau /></div>
    </div>
  </div>
);
// Bảng nhỏ báo cộng điểm: hình, thanh nhích một nấc ở giây tu
export const BaoCong: React.FC<{ x: number; y: number; tu: number; icon: "tay-dam" | "sach-mo" | "guong"; p: number }> = ({ x, y, tu, icon, p }) => (
  <N>{({ hien }) => <BangTreo x={x} y={y} tu={tu - 0.25}><Bang rong={820} cao={230}><HangChiSo icon={icon} so="+0,1" p={p} tang={0.1 * hien(tu, 0.35)} cao={118} dai={360} /></Bang></BangTreo>}</N>
);

// ---------- Bảng hệ thống ----------
// Chữ dài hơn bảng thì tự nhỏ lại cho vừa
export const Bang: React.FC<React.ComponentProps<typeof BangHT>> & { khung: typeof BangHT.khung } = ({ co = 80, ...p }) => <BangHT font={FONT_BANG} co={vuaChu(p.dong ?? [], p.rong, co)} {...p} />;
Bang.khung = BangHT.khung;
export const TEN_HT = ["VẠN BẢO", "HỆ THỐNG"];
// Bảng gật: nhún xuống một cái ở giây t rồi về
export const useGat = (t: number, cao = 46) => {
  const { hien } = useNhip();
  return cao * Math.sin(Math.PI * hien(t, 0.45, (x) => x));
};
const Trang_: React.FC<{ cao: number }> = ({ cao }) => (
  <svg width={cao} height={cao} viewBox="0 0 100 100"><path d="M62 8A44 44 0 1 0 92 66A36 36 0 0 1 62 8z" fill="#ffe58a" stroke="#1b1b1b" strokeWidth={5} strokeLinejoin="round" /></svg>
);
// Quả cầu kinh nghiệm
export const Cau: React.FC<{ rong: number }> = ({ rong }) => <div style={{ width: rong, height: rong, flex: "none", borderRadius: "50%", background: "radial-gradient(circle at 36% 32%, #fffbe0, #ffd84a 42%, #e08a1c 85%)", boxShadow: `0 0 ${rong * 0.45}px #ffcf4a`, border: `${rong * 0.035}px solid #7a4306`, boxSizing: "border-box" }} />;
// Tụ Tài Thiên Phú: ngôi sao vàng, cấp càng cao càng nhiều cánh
export const Sao: React.FC<{ rong: number; canh?: number }> = ({ rong, canh = 5 }) => (
  <svg width={rong} height={rong} viewBox="-100 -100 200 200" style={{ display: "block", overflow: "visible", filter: `drop-shadow(0 0 ${rong * 0.12}px #ffc93a)` }}>
    <path d={[...Array(canh * 2)].map((_, i) => { const a = (i * Math.PI) / canh - Math.PI / 2, r = i % 2 ? 48 : 92; return `${i ? "L" : "M"}${r * Math.cos(a)} ${r * Math.sin(a)}`; }).join("") + "z"} fill="#ffd84a" stroke="#1b1b1b" strokeWidth={7} strokeLinejoin="round" />
    <circle r={26} fill="#fff3b0" stroke="#a8650c" strokeWidth={6} />
    <rect x={-9} y={-9} width={18} height={18} fill="#a8650c" />
  </svg>
);
type Icon = "trang" | "kn" | React.ComponentProps<typeof Do>["ten"];
// Nắm đấm cắt từ tay-dam, đặt trong huy hiệu tròn: dùng khi không muốn thấy cánh tay rời
export const NamDam: React.FC<{ rong: number }> = ({ rong }) => (
  <div style={{ width: rong, height: rong, flex: "none", boxSizing: "border-box", borderRadius: "50%", overflow: "hidden", position: "relative", border: `${rong * 0.035}px solid #1b1b1b`, background: "radial-gradient(circle at 40% 35%, #fff3c4, #f0b93e 80%)" }}>
    <Img src={anhDo("tay-dam")} style={{ position: "absolute", left: rong * 0.13, top: rong * 0.12, width: rong * 2.7, maxWidth: "none" }} />
  </div>
);
const IconBang: React.FC<{ ten: Icon; cao: number }> = ({ ten, cao }) => (
  <div style={{ width: cao * 1.25, height: cao, flex: "none", display: "flex", gap: 0, alignItems: "center", justifyContent: "center" }}>
    {ten === "trang" ? <Trang_ cao={cao * 0.9} /> : ten === "kn" ? <Cau rong={cao * 0.8} /> : ten === "tay-dam" ? <NamDam rong={cao} /> : (
      <div style={{ width: cao, height: cao, boxSizing: "border-box", padding: cao * 0.09, borderRadius: "50%", background: "#d9f4ff", border: `${cao * 0.035}px solid #1b1b1b`, display: "flex", gap: 0, alignItems: "center", justifyContent: "center" }}><Img src={anhDo(ten)} style={{ maxWidth: "100%", maxHeight: "100%" }} /></div>
    )}
  </div>
);
// Một thuộc tính: hình, thanh, số. p: 0..1; tang: phần vừa được cộng, tô sáng
export const HangChiSo: React.FC<{ icon: Icon; so: string; p: number; tang?: number; cao?: number; dai?: number; mo?: number }> = ({ icon, so, p, tang = 0, cao = 120, dai = 420, mo = 1 }) => (
  <div style={{ display: "flex", gap: cao * 0.28, alignItems: "center", opacity: mo }}>
    <IconBang ten={icon} cao={cao} />
    <div style={{ width: dai, height: cao * 0.42, boxSizing: "border-box", border: "6px solid #58d8ff", borderRadius: cao, padding: 5, display: "flex", gap: 0, overflow: "hidden" }}>
      <div style={{ width: `${p * 100}%`, borderRadius: `${cao}px 0 0 ${cao}px`, background: "#58d8ff" }} />
      <div style={{ width: `${tang * 100}%`, background: "#ffd84a", boxShadow: "0 0 26px #ffd84a" }} />
    </div>
    <div style={{ width: cao * 1.35, fontFamily: FONT_BANG, fontSize: cao * 0.68, lineHeight: 1.15, color: "#ffd84a" }}>{so}</div>
  </div>
);
// Bảng nhiệm vụ hằng ngày: ba dòng và dòng thưởng thêm. hien, xong: giây từng dòng hiện ra, được đánh dấu; sang: dòng đang nói tới
const VIEC: [Icon, string][] = [["giay-buoc", "Chạy bộ 3 km"], ["sach-mo", "Đọc sách 1 canh giờ"], ["trang", "Nghỉ ngơi 4 canh giờ"], ["kn", "+50 kinh nghiệm"]];
export const BangNhiemVu: React.FC<{ rong?: number; hien?: number[]; xong?: (number | undefined)[]; sang?: number; dong?: number }> & { khung: (p: { rong?: number; dong?: number }) => Hinh } = ({ rong = 1180, hien = [], xong = [], sang: s, dong = 3 }) => {
  const { f, hien: h, nay } = useNhip();
  const k = rong / 1180;
  return (
    <Bang rong={rong} cao={(110 + dong * 172) * k} sang={0.9 + 0.1 * Math.sin(f * 0.3)}>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 * k }}>
        {VIEC.slice(0, dong).map(([icon, chu], i) => {
          const p = h(hien[i] ?? -9, 0.25);
          const x = xong[i];
          const v = x === undefined ? 0 : nay(x);
          return (
            <div key={chu} style={{ display: "flex", gap: 34 * k, alignItems: "center", width: 1060 * k, height: 150 * k, boxSizing: "border-box", padding: `0 ${26 * k}px`, borderRadius: 22 * k, opacity: p * (s === undefined || s === i ? 1 : 0.38), transform: `translateX(${60 * (1 - p)}px)`, background: s === i || i === 3 ? "rgba(255,216,74,.2)" : "rgba(110,215,255,.1)", outline: s === i || i === 3 ? "5px solid #ffd84a" : undefined }}>
              <IconBang ten={icon} cao={116 * k} />
              <div style={{ flex: 1, fontFamily: FONT_BANG, fontSize: 70 * k, lineHeight: 1.2, whiteSpace: "nowrap", color: i === 3 ? "#ffd84a" : "#eafaff" }}>{chu}</div>
              {i < 3 ? (
                <div style={{ position: "relative", width: 96 * k, height: 96 * k, flex: "none", border: `${7 * k}px solid #aef0ff`, borderRadius: 18 * k, boxSizing: "border-box" }}>
                  {v > 0 ? <svg viewBox="0 0 100 100" style={{ position: "absolute", left: -34 * k, top: -48 * k, width: 160 * k, height: 160 * k, overflow: "visible", transform: `scale(${2.4 - 1.4 * v})`, opacity: Math.min(1, v * 2) }}><path d="M16 54L42 80L92 18" fill="none" stroke="#1b1b1b" strokeWidth={27} strokeLinecap="round" strokeLinejoin="round" /><path d="M16 54L42 80L92 18" fill="none" stroke="#ffd84a" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" /></svg> : null}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </Bang>
  );
};
BangNhiemVu.khung = ({ rong = 1180, dong = 3 }) => hinhBang(rong, ((110 + dong * 172) * rong) / 1180);
// Một trăm viên phải tiêu: 20×5 ô linh thạch, n ô đã sáng
export const TramVien: React.FC<{ n: number; o?: number }> = ({ n, o = 62 }) => (
  <div style={{ width: 20 * (o + 8), display: "flex", flexWrap: "wrap", gap: 8 }}>
    {[...Array(100)].map((_, i) => <div key={i} style={{ width: o, height: o, opacity: i < n ? 1 : 0.17, filter: i < n ? undefined : "grayscale(1)", display: "flex", gap: 0, justifyContent: "center" }}><Img src={anhDo("linh-thach")} style={{ height: o }} /></div>)}
  </div>
);
// Vòng nấc: so nấc quanh một vật ở giữa, n nấc đã sáng (n lẻ thì nấc cuối sáng dở)
export const VongNac: React.FC<{ so: number; n: number; r?: number; mau?: string; children?: React.ReactNode }> = ({ so, n, r = 340, mau = "#ffd84a", children }) => (
  <div style={{ position: "relative", width: 2 * r, height: 2 * r, display: "flex", gap: 0, alignItems: "center", justifyContent: "center" }}>
    <svg viewBox={`${-r} ${-r} ${2 * r} ${2 * r}`} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      {[...Array(so)].map((_, i) => {
        const d = 360 / so, a = ((i * d - 90 + 2) * Math.PI) / 180, b = (((i + 1) * d - 90 - 2) * Math.PI) / 180, R = r * 0.93;
        const p = Math.max(0, Math.min(1, n - i));
        return <path key={i} d={`M${R * Math.cos(a)} ${R * Math.sin(a)}A${R} ${R} 0 0 1 ${R * Math.cos(b)} ${R * Math.sin(b)}`} fill="none" stroke={p > 0 ? mau : "#2d6f95"} strokeWidth={r * 0.13} opacity={p > 0 ? 0.4 + 0.6 * p : 0.6} style={{ filter: p > 0 ? `drop-shadow(0 0 12px ${mau})` : undefined }} />;
      })}
    </svg>
    {children}
  </div>
);
// Nền của riêng tấm bảng: khi bảng choán khung
export const NenBang: React.FC = () => <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(120,220,255,.06) 0 3px, transparent 3px 12px), radial-gradient(circle at 50% 42%, #17608c, #0a1c36 75%)" }} />;
// Bảng choán khung: nền xanh, tia chậm, nội dung ở giữa vùng trên phụ đề
export const BangKin: React.FC<{ tia?: boolean; children?: React.ReactNode }> = ({ tia, children }) => {
  const { f } = useNhip();
  return (
    <May co={1.01 + 0.0004 * f}>
      <NenBang />
      {tia ? <Tia x={960} y={450} mau="#5fd0ff" p={0.4} f={f} /> : null}
      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 30, paddingBottom: 150 }}>{children}</AbsoluteFill>
    </May>
  );
};
// Bảng lơ lửng ở (x, y), dập dềnh, hiện từ giây tu
export const BangTreo: React.FC<{ x: number; y: number; tu?: number; xoay?: number; uu?: number; children: React.ReactNode }> = ({ x, y, tu = -9, xoay = 0, uu, children }) => {
  const { f, hien } = useNhip();
  const p = hien(tu, 0.22);
  const [x1, y1] = useGiuTrong(children, { x, y, xoay }); // xin đặt lố mép thì tự kéo vào, đã tính phần máy phóng
  return <Giua uu={uu} x={x1} y={y1 + 10 * Math.sin(f * 0.12)} co={0.6 + 0.4 * p} mo={p} xoay={xoay}>{children}</Giua>;
};

// ---------- Mảnh ghép ----------
export const RUN = [0, 5, -4, 6, -6, 3]; // run lạnh, run giận: đọc theo nấc 3 khung
// Một bối cảnh, nhiều chỗ đặt máy: đặt người một lần, đổi may là ra cỡ cảnh khác. may = [x, y, phóng], điểm (x, y) của sân khấu vào giữa khung
export const SanKhau: React.FC<{ may?: [number, number, number]; children: React.ReactNode }> = ({ may: [x, y, co] = [960, 540, 1], children }) => (
  <div style={{ position: "absolute", inset: 0, transformOrigin: "0 0", transform: `translate(${960 - x * co}px, ${540 - y * co}px) scale(${co})` }}><SoDo.Provider value={null}>{children}</SoDo.Provider></div>
);
// Tia sáng quay chậm quanh (x, y)
export const Tia: React.FC<{ x: number; y: number; mau: string; p?: number; f: number }> = ({ x, y, mau, p = 1, f }) => (
  <AbsoluteFill style={{ opacity: p }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      {[...Array(14)].map((_, i) => (
        <path key={i} d="M0 0L-95 -1500H95z" fill={mau} opacity={0.34} transform={`translate(${x} ${y}) rotate(${(i * 360) / 14 + f * 0.4})`} />
      ))}
    </svg>
  </AbsoluteFill>
);
export const HaoQuang: React.FC<{ x: number; y: number; r: number; p: number }> = ({ x, y, r, p }) => (
  <Giua x={x} y={y} mo={p}>
    <div style={{ width: r * 2, aspectRatio: "1", borderRadius: "50%", border: "20px solid #ffe79a", boxShadow: "0 0 80px #ffd35c, inset 0 0 60px rgba(255,220,120,.8)", boxSizing: "border-box" }} />
  </Giua>
);
// Cột sáng giáng xuống chỗ (x, chan) mỗi lần được thưởng; tu: các giây giáng (mẫu 5-19)
export const CotSang: React.FC<{ x: number; chan: number; tu: number[]; rong?: number }> = ({ x, chan, tu, rong = 300 }) => {
  const { t } = useNhip();
  const s = t - Math.max(-9, ...tu.filter((m) => m <= t));
  if (s > 0.7) return null;
  const p = s < 0.1 ? s / 0.1 : 1 - (s - 0.1) / 0.6;
  return (
    <div style={{ position: "absolute", left: x - rong / 2, top: -20, width: rong, height: chan + 20, opacity: p, transform: `scaleX(${0.55 + 0.45 * p})`, borderRadius: "0 0 50% 50% / 0 0 60px 60px", background: "linear-gradient(90deg, transparent, rgba(255,236,90,.85) 25%, #fffde0 50%, rgba(255,236,90,.85) 75%, transparent)", boxShadow: "0 30px 90px 20px rgba(255,226,80,.55)" }} />
  );
};
// Bong bóng tưởng tượng: khung mây viền trắng, ba bóng nhỏ dẫn về người nghĩ
export const BongNghi: React.FC<{ x: number; y: number; r: [number, number]; p: number; ve: [number, number]; children: React.ReactNode }> = ({ x, y, r, p, ve, children }) => (
  <>
    {[0.62, 0.8, 0.93].map((k, i) => (
      <Giua key={k} x={x + (ve[0] - x) * k} y={y + (ve[1] - y) * k} co={p}>
        <div style={{ width: 90 - 24 * i, aspectRatio: "1", borderRadius: "50%", background: "#fffdf6", border: "7px solid #1b1b1b" }} />
      </Giua>
    ))}
    <Giua x={x} y={y} co={p}>
      <div style={{ width: r[0], height: r[1], borderRadius: "46% 54% 52% 48% / 52% 46% 54% 48%", overflow: "hidden", border: "9px solid #1b1b1b", outline: "16px solid #fffdf6", position: "relative" }}><SoDo.Provider value={null}>{children}</SoDo.Provider></div>
    </Giua>
  </>
);
// Bốn hình nộm ăn dưa hóng chuyện, hoặc cùng sốc
export const DamHong: React.FC<{ mieng?: "an" | "soc" }> = ({ mieng = "an" }) => {
  const { f } = useNhip();
  return (
    <>
      {[[960, 880, 0], [1190, 900, 5], [1420, 885, 9], [1650, 910, 3]].map(([x, y, l], i) => (
        <Giua key={x} x={x} y={y - (mieng === "soc" ? 26 * Math.max(0, 1 - f / 6) : 0) - 190} lat={i % 2 === 1}>
          <Do ten={mieng === "soc" ? "nom-soc" : Math.floor((f + l) / 8) % 2 ? "nom-an-dua" : "nom-cam-dua"} rong={mieng === "soc" ? 205 : 215} />
        </Giua>
      ))}
    </>
  );
};
// Lời trong đầu: bốn góc tối lại, sau lưng người hiện thêm một bản mờ của chính người đó (mẫu 5-273). Bọc quanh người đang nghĩ
export const NghiTham: React.FC<{ tu: number; x: number; y: number; lech?: number; children: React.ReactNode }> = ({ tu, x, y, lech = -330, children }) => {
  const { hien } = useNhip();
  const p = hien(tu, 0.25);
  return (
    <>
      <Toi x={x} y={y} r={1150} p={0.85 * p} />
      <div style={{ position: "absolute", inset: 0, opacity: 0.45 * p, transform: `translate(${lech * p}px, ${-70 * p}px)`, filter: "brightness(.8)" }}><SoDo.Provider value={null}>{children}</SoDo.Provider></div>
      <div style={{ position: "absolute", inset: 0 }}>{children}</div>
    </>
  );
};

// ---------- Phi chu ----------
// Điểm (px, py) trên ảnh 1536×1024 nằm ở (x, y) của khung, phóng co. Người và ghế (children) đứng sau lan can
export const PhiChu: React.FC<{ x: number; y: number; px: number; py: number; co: number; children?: React.ReactNode }> = ({ x, y, px, py, co, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024, transformOrigin: "0 0", transform: `translate(${x - px * co}px, ${y - py * co}px) scale(${co})` }}>
    <SoDo.Provider value={null}>{children}</SoDo.Provider>
    <Img src={phiChu} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />
  </div>
);
// Dải mây tiền cảnh trôi nhanh hơn nền
export const MayTruoc: React.FC<{ dx: number; y?: number }> = ({ dx, y = 0 }) => (
  <Img src={bienMay} style={{ position: "absolute", left: -500, top: -590 + y, width: 2900, height: 1933, maxWidth: "none", transform: `translateX(${dx}px)`, maskImage: "linear-gradient(transparent 70%, #000 80%)", filter: "blur(3px) brightness(1.12)" }} />
);
export const Ghe: React.FC<{ x: number; rong?: number }> = ({ x, rong = 330 }) => (
  <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${x - rong / 2}px, ${655 - rong * 1.04}px)` }}><Do ten="ghe-quy" rong={rong} /></div>
);
const TrenBoong: React.FC<{ ho: TenVai }> = ({ ho }) => (
  <>
    <Ghe x={560} rong={250} />
    <Dat x={556} y={705}><HaNhan cao={350} than="khoanh-tay" mat="m-anh-tuan" /></Dat>
    <Dat x={860} y={690} vai><Nguoi ten={ho} cao={330} gio={16} /></Dat>
  </>
);
// Mũi thuyền từ mép phải trượt vào, chưa thấy ai
export const PhiChuToi: React.FC<{ tu?: number; sang?: number }> = ({ tu = 0.1, sang }) => {
  const { f, hien } = useNhip();
  const p = hien(tu, 1.9, ease.out);
  return (
    <May>
      <NenAnh src={bienMay} dat={0.62} sang={sang} />
      <PhiChu x={2050 - 1500 * p} y={560 + 10 * Math.sin(f * 0.09)} px={11} py={560} co={1.75} />
      <MayTruoc dx={60 - 1.6 * f} />
    </May>
  );
};
// Chủ thuyền ngồi ghế quý, mắt giấu trong bóng, giây lo thì bóng rút bớt
export const PhiChuCongTu: React.FC<{ lo?: number; sang?: number }> = ({ lo: tu = 1.2, sang }) => {
  const { f, hien } = useNhip();
  const lo = hien(tu, 0.5, ease.inOut) * 0.12;
  return (
    <May co={1.02 + 0.0011 * f} tam={[960, 480]}>
      <NenAnh src={bienMay} dat={0.55} mo={3} sang={sang} />
      <PhiChu x={960} y={900} px={670} py={565} co={3.1}>
        <Ghe x={670} rong={345} />
        <Dat x={665} y={745}>
          <div style={{ position: "relative" }}>
            <HaNhan cao={440} than="khoanh-tay" mat="m-cuoi-gian" />
            <div style={{ position: "absolute", inset: 0, filter: "brightness(.1)", maskImage: `linear-gradient(#000 ${29 - 100 * lo * 0.3}%, transparent ${36 - 100 * lo * 0.3}%)` }}>
              <HaNhan cao={440} than="khoanh-tay" mat="m-cuoi-gian" />
            </div>
          </div>
        </Dat>
      </PhiChu>
      <Toi x={960} y={600} r={1050} p={0.75} />
    </May>
  );
};
// Hộ vệ choán tiền cảnh, chủ ngồi nhỏ phía sau
export const PhiChuHoVe: React.FC<{ vao?: number; ten?: TenVai; mat?: DienMat; sang?: number }> = ({ vao = 0.2, ten = "toc-bac", mat = "thuong", sang }) => {
  const { f, hien } = useNhip();
  return (
    <May x={14 - 0.9 * f} co={1.03}>
      <NenAnh src={bienMay} dat={0.6} mo={2} sang={sang} />
      <PhiChu x={1390} y={860} px={670} py={565} co={1.75}>
        <Ghe x={670} />
        <Dat x={665} y={735}><HaNhan cao={420} than="khoanh-tay" mat="m-lanh-lung" /></Dat>
      </PhiChu>
      <Dat x={520 - 260 * (1 - hien(vao, 0.4))} y={1950} vai>
        <Nguoi ten={ten} cao={1820} mat={mat} gio={14} lat />
      </Dat>
    </May>
  );
};
// Trọn con thuyền lướt ngang biển mây
export const PhiChuToan: React.FC<{ ho?: TenVai; sang?: number }> = ({ ho = "toc-bac", sang }) => {
  const { f } = useNhip();
  return (
    <May>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${2.2 * f}px)` }}>
        <NenAnh src={bienMay} dat={0.62} sang={sang} />
      </div>
      <PhiChu x={960 - 2.4 * f} y={600 + 9 * Math.sin(f * 0.13)} px={768} py={600} co={1.12}>
        <TrenBoong ho={ho} />
      </PhiChu>
      <MayTruoc dx={5 * f - 120} y={70} />
    </May>
  );
};
// Từ dưới phố nhìn lên: thuyền ngang trời, linh thạch rải thẳng vào máy
export const PhiChuRaiTien: React.FC<{ tu?: number; ho?: TenVai }> = ({ tu = 0.2, ho = "toc-bac" }) => {
  const { f, t, hien } = useNhip();
  return (
    <May y={6 * Math.sin(f * 0.1)}>
      <div style={{ position: "absolute", inset: 0, transform: "scale(1.45)", transformOrigin: "50% 8%" }}>
        <NenAnh src={phoCho} dat={0.62} />
      </div>
      <PhiChu x={960 - 1.6 * f} y={270} px={768} py={600} co={0.5}><TrenBoong ho={ho} /></PhiChu>
      {/* linh thạch rơi thẳng vào máy: nhỏ ở đáy tàu, to dần ra ngoài khung */}
      {[...Array(46)].map((_, i) => {
        const s = (t - tu - i * 0.036) / 0.95;
        if (s < 0 || s > 1) return null;
        const g = random(`rg${i}`) * Math.PI * 2;
        const d = 60 + 1250 * s ** 2.4;
        return (
          <Giua key={i} x={940 + Math.cos(g) * d} y={360 + 300 * s * s + Math.sin(g) * d * 0.75} co={0.16 + 2.3 * s ** 2.6} xoay={f * 9 + i * 50}>
            <Do ten="linh-thach" rong={190} />
          </Giua>
        );
      })}
      <Giua x={2060 - 390 * hien(tu, 0.25)} y={800 + 60 * (1 - hien(tu + 0.1, 0.3))} xoay={14 - 22 * hien(tu + 0.05, 0.2)}><Do ten="tay-vung" rong={900} /></Giua>
    </May>
  );
};
// Thuyền bay xa thành chấm nhỏ kéo vệt sáng: khép đoạn, trước màn đen tên phim (mẫu 5-31). Không người
export const PhiChuXa: React.FC<{ dai?: number }> = ({ dai = 3 }) => {
  const { f } = useNhip();
  const p = Math.min(1, f / (dai * FPS));
  const co = 0.5 * (1 - p) ** 1.6 + 0.035;
  const [x, y] = [700 + 760 * p, 610 - 330 * p];
  return (
    <May co={1.02}>
      <NenAnh src={bienMay} dat={0.62} sang={1.25} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, filter: "blur(4px)" }}>
        <defs><linearGradient id="vet" x1="0" x2="1"><stop offset="0" stopColor="#ffeebc" stopOpacity="0" /><stop offset="1" stopColor="#fff6d8" stopOpacity=".9" /></linearGradient></defs>
        <path d={`M${x - 620} ${y + 269}L${x} ${y - 5}V${y + 9}z`} fill="url(#vet)" opacity={Math.min(1, p * 3)} />
      </svg>
      <Giua x={x} y={y} lat><PhiChuNho co={co} /></Giua>
      <MayTruoc dx={-f} y={90} />
    </May>
  );
};
const PhiChuNho: React.FC<{ co: number }> = ({ co }) => <Img src={phiChu} style={{ width: 1536 * co, display: "block" }} />;

// ---------- Tin đồn, tưởng tượng ----------
// Một người kể cận trước, đám nộm ăn dưa phía sau
export const BanTan: React.FC<{ doan?: number; ke?: TenVai }> = ({ doan = 0.8, ke = "lao-nong" }) => {
  const { f, hien } = useNhip();
  return (
    <May x={-12 + 0.8 * f} co={1.03}>
      <Pho mo={1.5} />
      <DamHong />
      <Dat x={500} y={1700} vai>
        <Nguoi ten={ke} cao={1500} mat={[[0, "thuong"], [doan, "cuoi"]]} gocDau={-4 * hien(doan, 0.25)} lat />
      </Dat>
    </May>
  );
};
// "Đoán hắn là…": bóng nghĩ to giữa khung, người nghĩ ló ở góc dưới trái. children: hình trong bóng, khung 1480×770
export const DoanLa: React.FC<{ luc?: number; ke?: TenVai; children?: React.ReactNode }> = ({ luc = 0.3, ke = "lao-nong", children }) => {
  const { f, nay } = useNhip();
  return (
    <May co={1.01 + 0.0006 * f}>
      <Pho mo={7} sang={0.7} />
      <BongNghi x={1010} y={440} r={[1480, 770]} p={nay(luc)} ve={[190, 1020]}>
        {children ?? <CaoNhan tia={luc + 0.4} />}
      </BongNghi>
      <Dat x={150} y={1700} vai><Nguoi ten={ke} cao={1000} mat="cuoi" lat /></Dat>
    </May>
  );
};
// Cao nhân ẩn thế đứng khoanh tay trước sơn môn phủ sương, đặt trong bóng nghĩ của DoanLa
export const CaoNhan: React.FC<{ tia?: number }> = ({ tia = 0.7 }) => {
  const { f, hien } = useNhip();
  return (
    <>
      <Img src={kiemTong} style={{ position: "absolute", left: -140, top: -200, width: 1760, maxWidth: "none", filter: "brightness(1.05) saturate(1.1)" }} />
      <Tia x={740} y={470} mau="#ffe28a" p={hien(tia, 0.4)} f={f} />
      <Dat x={740} y={790}><HaNhan cao={600} than="khoanh-tay" mat="m-mat-ac" /></Dat>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: -40, height: 260, background: "linear-gradient(transparent, rgba(225,236,244,.95) 70%)" }} />
    </>
  );
};
// Kẻ kể ghé sát, mặt chìm trong bóng, tới giây soc thì cả đám cùng sốc
export const DamSoc: React.FC<{ keo?: number; soc?: number }> = ({ keo = 0.1, soc: t = 1.4 }) => {
  const { f, hien, sau, rungTu } = useNhip();
  return (
    <May x={12 - 0.7 * f + rungTu(t, 10)} co={1.03 + 0.05 * hien(t, 0.2)}>
      <Pho mo={1} />
      <DamHong mieng={sau(t) ? "soc" : "an"} />
      <Dat x={880} y={960} vai lat><Nguoi ten="thien-kieu" cao={600} mat={[[0, "thuong"], [t, "hoang"]]} /></Dat>
      <Dat x={1755} y={985} vai><Nguoi ten="tieu-su-muoi" cao={590} mat={[[0, "thuong"], [t, "hoang"]]} /></Dat>
      <Dat x={480} y={1750} vai>
        <Nguoi ten="lao-nong" cao={1560} mat={[[0, "thuong"], [t, "hoang"]]} bongMat={sau(t) ? 0 : 0.75 * hien(keo, 0.4)} gocDau={-6} lat />
      </Dat>
    </May>
  );
};
// Tiên nhân đạp mây hạ xuống giữa phố, dân quỳ quay lưng ở tiền cảnh
export const GiangTran: React.FC<{ tu?: number; mat?: DienMat }> = ({ tu = 0.1, mat = "m-anh-tuan" }) => {
  const { f, hien } = useNhip();
  const p = hien(tu, 1.3, ease.out);
  const y = -120 + 860 * p + 8 * Math.sin(f * 0.12);
  return (
    <May co={1.02}>
      <Pho sang={0.72} />
      <AbsoluteFill style={{ background: "linear-gradient(90deg, transparent 24%, rgba(255,232,160,.75) 42% 58%, transparent 76%)" }} />
      <Tia x={960} y={-40} mau="#fff0b8" p={0.5} f={f} />
      <HaoQuang x={960} y={y - 545} r={250} p={1} />
      <Dat x={960} y={y}><HaNhan cao={810} than="dang-tay" mat={mat} gocDau={3} /></Dat>
      {/* mây đỡ chân */}
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <path transform={`translate(960 ${y - 24})`} d="M-300 40C-350 -10 -270 -60 -220 -30C-190 -90 -80 -90 -55 -40C-20 -80 70 -80 95 -35C150 -80 240 -50 235 -10C300 -20 330 30 285 48C180 76 -200 78 -300 40z" fill="#fffaf0" stroke="#2a2522" strokeWidth={7} strokeLinejoin="round" />
      </svg>
      {[170, 480, 1440, 1750].map((x, i) => (
        <Giua key={x} x={x} y={890 + (i % 2) * 34 + 7 * (Math.floor(f / 3 + i) % 2)} xoay={x < 960 ? 6 : -6}><Do ten="nom-quay-lung" rong={300} /></Giua>
      ))}
    </May>
  );
};

// ---------- Tiền, cảm xúc ----------
// Mua một món: đồng linh thạch bay sang, tới giây hoan thì tiền đổ ngược về
export const MuaBan: React.FC<{ tieu?: number; hoan?: number; ban?: TenVai; children?: React.ReactNode }> = ({ tieu = 0.2, hoan = 1.1, ban = "ba-chu-quan", children }) => {
  const { f, hien } = useNhip();
  const b = hien(tieu, 0.45, (x) => x);
  return (
    <May x={12 - 0.7 * f} co={1.03}>
      <Pho />
      <Dat x={1390} y={1040} vai>
        <Nguoi ten={ban} cao={790} mat={[[0, "cuoi"], [hoan + 0.25, "hoang"]]} />
      </Dat>
      <Giua x={1170} y={650} xoay={-12}>
        <Do ten="ho-lo-duong" rong={250} />
      </Giua>
      <Dat x={610} y={1070} lat>
        <HaNhan cao={960} mat={[[0, "m-tu-dac"], [hoan + 0.2, "m-ngo-ngac"], [hoan + 0.75, "m-cuoi-tit"]]} />
      </Dat>
      {b < 1 ? (
        <Giua x={760 + 560 * b} y={760 - 300 * Math.sin(Math.PI * b)} xoay={b * 400}>
          <Do ten="linh-thach" rong={95} />
        </Giua>
      ) : null}
      <Roi so={26} tu={hoan} trong={1.0} x={[250, 990]} y={[890, 1040]} rong={95} giong="hoan" />
      {children}
    </May>
  );
};
// Vui là có thưởng: cứ mỗi giây trong cuoi lại cười ngửa, cột sáng giáng, linh thạch rơi. Không chữ (thay cảnh bảng "TÂM TRẠNG")
export const VuiCoThuong: React.FC<{ cuoi?: number[]; Nen?: Nen }> = ({ cuoi = [0.7, 1.9], Nen: N = Pho }) => {
  const { f, t, hien } = useNhip();
  const c = cuoi.filter((m) => m <= t).pop();
  const mat = cuoi.flatMap((m): [number, string][] => [[m, "m-ngua-mat-cuoi"], [m + 0.8, "m-cuoi-tit"]]);
  return (
    <May x={8 - 0.5 * f} co={1.03}>
      <N mo={2} />
      <Giua x={420} y={930}><Do ten="ruong-linh-thach" rong={400} /></Giua>
      <Dat x={960} y={1080}><HaNhan cao={960} than="dang-tay" mat={[[0, "m-tu-dac"], ...mat]} gocDau={c === undefined ? 0 : 6 * hien(c, 0.15)} /></Dat>
      <CotSang x={960} chan={1060} tu={cuoi} rong={420} />
      {cuoi.map((m, i) => <Roi key={m} so={14} tu={m} trong={0.5} x={[1130, 1800]} y={[900, 1040]} rong={105} giong={`v${i}`} />)}
    </May>
  );
};
// Lạnh cả nửa người: nửa trái đóng băng dần, run, tuyết rơi
export const LanhNua: React.FC<{ tu?: number; Nen?: Nen }> = ({ tu = 0.4, Nen: N = Nha }) => {
  const { f, hien } = useNhip();
  const p = hien(tu, 0.35);
  const dx = RUN[Math.floor(f / 3) % RUN.length] * p;
  const nguoi = <HaNhan cao={1500} than="khoanh-tay" mat="m-tron-mat" />;
  return (
    <May co={1.02 + 0.0008 * f}>
      <N sang={1 - 0.25 * p} />
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${dx}px)` }}>
        <Dat x={960} y={1420}>{nguoi}</Dat>
        <AbsoluteFill style={{ clipPath: `inset(${100 - 100 * p}% 50% 0 0)`, filter: "sepia(1) hue-rotate(165deg) saturate(3.4) brightness(1.02)" }}>
          <Dat x={960} y={1420}>{nguoi}</Dat>
        </AbsoluteFill>
        {/* băng nhũ dưới vành mũ, tay áo nửa bên lạnh */}
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: p }}>
          {[[650, 350, 70], [688, 362, 115], [728, 368, 76]].map(([x, y, h]) => (
            <path key={x} d={`M${x - 17} ${y}H${x + 17}L${x} ${y + h * p}z`} fill="#d3f1ff" stroke="#24506b" strokeWidth={5} strokeLinejoin="round" />
          ))}
        </svg>
      </div>
      {[...Array(26)].map((_, i) => (
        <Giua key={i} x={random(`tx${i}`) * 1000 + 14 * Math.sin(f * 0.1 + i)} y={(random(`ty${i}`) * 1080 + f * 7) % 1120} mo={p}>
          <div style={{ width: 9 + 9 * random(`c${i}`), aspectRatio: "1", borderRadius: "50%", background: "#e6f7ff" }} />
        </Giua>
      ))}
    </May>
  );
};
// Gào vào mặt máy: đầu choán khung, nghiêng, rung
export const GaoCanMat: React.FC<{ tu?: number; mat?: DienMat; Nen?: Nen }> = ({ tu: t = 0, mat = "m-gian-ngoac", Nen: N = Nha }) => {
  const { f, hien } = useNhip();
  return (
    <May x={f < 30 ? RUN[Math.floor(f / 2) % 6] * 1.6 : 0} co={1.03 + 0.1 * hien(t, 0.2)} tam={[960, 480]}>
      <div style={{ position: "absolute", inset: 0, transform: "scale(1.5) rotate(-5deg)", transformOrigin: "60% 0" }}>
        <N mo={3} />
      </div>
      <Dat x={960} y={2250} xoay={-5}>
        <HaNhan cao={2700} than="dang-tay" noi mat={mat} gocDau={-9} />
      </Dat>
      <Toi x={960} y={500} r={1150} p={0.8} />
    </May>
  );
};
// Sốc tới mức quên cả căn phòng: nền hóa trời sao có tuyết trôi, chỉ còn người (mẫu 5-8). children: vật cùng trôi, ví dụ bảng hệ thống
export const SocTroiSao: React.FC<{ mat?: DienMat; children?: React.ReactNode }> = ({ mat = "m-tron-mat", children }) => {
  const { f } = useNhip();
  return (
    <May co={1.02 + 0.001 * f}>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 82% 75%, #7a5aa8, transparent 48%), radial-gradient(circle at 10% 62%, #1f8a86, transparent 42%), #14225a" }} />
      {[...Array(70)].map((_, i) => {
        const g = random(`g${i}`); // gần thì to, mờ, trôi nhanh
        return (
          <Giua key={i} x={(random(`x${i}`) * 2000 + f * (0.4 + 2 * g)) % 2000} y={(random(`y${i}`) * 1140 + f * (0.8 + 4 * g)) % 1140} mo={0.35 + 0.5 * random(`m${i}`)}>
            <div style={{ width: 5 + 22 * g ** 3, aspectRatio: "1", borderRadius: "50%", background: "#eaf3ff", filter: `blur(${g > 0.75 ? 3 : 0.5}px)` }} />
          </Giua>
        );
      })}
      {children}
      <Dat x={780 + RUN[Math.floor(f / 3) % 6] * 0.6} y={1290 + 8 * Math.sin(f * 0.08)}><HaNhan cao={1260} noi than="dang-tay" mat={mat} gocDau={-6} latDau /></Dat>
    </May>
  );
};
// Bảng hệ thống bay vào cạnh người, nghiêng phối cảnh như mẫu 5-3. dong: tên trên bảng; quay: giây người quay ra nhìn; doi: giây đổi mặt
export const BangBayVao: React.FC<{ dong?: string[]; co?: number; vao?: number; quay?: number; doi?: number; mat?: [string, string]; Nen?: Nen }> = ({ dong = ["VẠN BẢO", "HỆ THỐNG"], co = 120, vao = 0.3, quay = 0.5, doi = 1.1, mat = ["m-vui-ve", "m-ngo-ngac"], Nen: N = Nha }) => {
  const { f, hien, sau } = useNhip();
  const p = hien(vao, 0.2);
  return (
    <May x={8 - 0.5 * f} co={1.03}>
      <N mo={1.5} />
      <div style={{ position: "absolute", left: 980, top: 130, opacity: p, filter: `blur(${22 * (1 - p)}px)`, transform: `translateX(${420 * (1 - p)}px) perspective(1500px) rotateY(-24deg) rotateZ(3deg)` }}>
        <Bang rong={860} cao={520} dong={dong} co={co} sang={0.85 + 0.15 * Math.sin(f * 0.4)} />
      </div>
      <Dat x={560} y={1200}><HaNhan cao={1080} latDau={sau(quay)} mat={[[0, "m-u-am"], [quay, mat[0]], [doi, mat[1]]]} /></Dat>
    </May>
  );
};

// ---------- Nối đoạn ----------
// Màn đen, chữ to: tên phim sau đoạn khoe, nhảy thời gian, sang nơi mới (mẫu 5-33, 5-404, 5-461). Giữ khoảng 1,5 tới 2 giây
export const ManDen: React.FC<{ dong?: string[]; co?: number }> = ({ dong = ["TÊN PHIM", "TẬP 1"], co = 130 }) => {
  const { f } = useNhip();
  return (
    <AbsoluteFill style={{ background: "#000", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24 }}>
      {dong.map((d, i) => (
        <div key={d} style={{ fontFamily: FONT, fontWeight: 900, fontSize: i ? co * 0.75 : co, lineHeight: 1.2, color: "#fff", opacity: Math.min(1, Math.max(0, (f - 4 * i) / 8)) }}>{d}</div>
      ))}
    </AbsoluteFill>
  );
};

// ---------- Lời mời người xem ----------
// Bong bóng bình luận
export const BongChu: React.FC<{ rong: number; mau?: string }> = ({ rong, mau = "#fff" }) => (
  <svg viewBox="0 0 120 96" width={rong} height={rong * 0.8} style={{ display: "block" }}>
    <path d="M22 6h76a16 16 0 0 1 16 16v32a16 16 0 0 1-16 16H52L28 90l3-20h-9A16 16 0 0 1 6 54V22A16 16 0 0 1 22 6z" fill={mau} stroke="#1b1b1b" strokeWidth={6} strokeLinejoin="round" />
    {[36, 60, 84].map((x) => <circle key={x} cx={x} cy={38} r={7} fill="#1b1b1b" />)}
  </svg>
);
// Bình luận bay vào trang sách trống, bay tới đâu chữ hiện tới đó. tu: giây bắt đầu bay; viet: giây chữ bắt đầu hiện; trong: chữ hiện hết trong mấy giây
export const SachBinhLuan: React.FC<{ tu: number; viet: number; trong?: number; x?: number; y?: number; rong?: number }> = ({ tu, viet, trong = 1.1, x = 960, y = 520, rong = 1150 }) => {
  const { t, hien } = useNhip();
  const p = hien(viet, trong, (v) => v);
  return (
    <>
      <Giua x={x} y={y} uu={0}><Do ten="sach-mo" rong={rong} /></Giua>
      <Giua x={x} y={y}><div style={{ clipPath: `inset(0 0 0 ${100 - 100 * p}%)` }}><Trang rong={rong} /></div></Giua>
      {[...Array(9)].map((_, i) => {
        const s = (t - tu - i * 0.16) / 0.75;
        const [x0, y0] = [i % 2 ? 2050 : -130, 180 + random(`bl${i}`) * 700];
        const e = ease.inOut(Math.min(1, Math.max(0, s)));
        return s > 0 && s < 1 ? <Giua key={i} uu={0} x={x0 + (x + (4 - i) * rong * 0.09 - x0) * e} y={y0 + (y - y0) * e - 160 * Math.sin(Math.PI * e)} co={1 - 0.65 * e} xoay={(i % 2 ? 1 : -1) * 12 * (1 - e)}><BongChu rong={230} mau={["#fff", "#ffe48a", "#bfeaff"][i % 3]} /></Giua> : null;
      })}
    </>
  );
};
// Bảng ba việc nhờ người xem: thích, đăng ký, chia sẻ. xong: giây từng việc sáng lên. Hình biểu tượng: Material Icons (Apache-2.0)
const VIEC_NHO = ["M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z", "M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z", "M14 9V5l7 7-7 7v-4.1c-5 0-8.5 1.6-11 5.1 1-5 4-10 11-11z"];
export const BangNho: React.FC<{ xong: number[] }> = ({ xong }) => {
  const { sau, nay } = useNhip();
  return (
    <Bang rong={1080} cao={400}>
      <div style={{ display: "flex", gap: 60, alignItems: "center" }}>
        {VIEC_NHO.map((d, i) => (
          <div key={d} style={{ width: 230, height: 230, boxSizing: "border-box", borderRadius: "50%", border: "9px solid #1b1b1b", background: sau(xong[i]) ? "#ffd84a" : "#d9f4ff", boxShadow: sau(xong[i]) ? "0 0 44px #ffd84a" : "none", opacity: sau(xong[i]) ? 1 : 0.4, display: "flex", gap: 0, alignItems: "center", justifyContent: "center", transform: `scale(${0.85 + 0.2 * nay(xong[i])})` }}>
            <svg viewBox="0 0 24 24" width={130} height={130}><path d={d} fill="#1b1b1b" /></svg>
          </div>
        ))}
      </div>
    </Bang>
  );
};
BangNho.displayName = "BangNho";
// Tên cảnh giới viết dọc cạnh người, chữ Trung
export const CanhGioi: React.FC<{ x: number; y: number; tu: number; chu: string }> = ({ x, y, tu, chu }) => (
  <N>{({ nay, sau }) => <Giua x={x} y={y} co={2 - nay(tu)} mo={sau(tu) ? 1 : 0}><div style={{ writingMode: "vertical-rl", fontFamily: FONT_HAN, fontWeight: 700, fontSize: 190, lineHeight: 1.15, whiteSpace: "nowrap", color: "#ffd84a", WebkitTextStroke: "16px #1b1b1b", paintOrder: "stroke fill", filter: "drop-shadow(0 0 26px #ffb53a)" }}>{chu}</div></Giua>}</N>
);

// ---------- Bảng cảnh ----------
const HoiNghiTham: React.FC = () => (
  <May co={1.03}>
    <Pho mo={2} />
    <NghiTham tu={0.6} x={1050} y={520}><Dat x={1050} y={1330} vai><Nguoi ten="hong-y" cao={1130} mat={[[0, "thuong"], [0.6, "khinh"]]} /></Dat></NghiTham>
  </May>
);
// Rút từ tập 0003: gọi thẳng, hoặc chép rồi đổi mốc
export const TuLuyen: React.FC<{ Nen?: Nen; tu?: number }> = ({ Nen: N1 = Nha, tu = 0.3 }) => (
  <N>
    {({ f, hien }) => (
      <S Nen={N1} mo={1.5}>
        <LinhKhi x={960} y={960} manh={hien(tu, 1.2)} />
        <Giua x={960} y={985}><Do ten="bo-doan" rong={640} /></Giua>
        <HN co="vua" y={1010} than="ngoi" mat={[[0, "m-lanh-lung"], [tu, "m-nham"]]} gocDau={1.5 * Math.sin(f * 0.08)} />
      </S>
    )}
  </N>
);
export const VachNam: React.FC<{ so?: number }> = ({ so = 19 }) => (
  <N>{({ hien }) => <S Nen={Nha} mo={1}><HN x={560} y={1240} than="quay-lung" /><Vach n={Math.max(1, Math.round(so * hien(0.2, 1.4)))} x={900} y={215} /></S>}</N>
);
export const NhiemVu: React.FC = () => <BangKin><BangNhiemVu hien={[0.2, 0.6, 1]} xong={[1.6, 1.9, 2.2]} /></BangKin>;
export const ChiSo: React.FC = () => (
  <N>
    {({ hien }) => (
      <BangKin>
        <Bang rong={1180} cao={760}>
          <div style={{ display: "flex", flexDirection: "column", gap: 44 }}>
            <HangChiSo icon="tay-dam" so="1,9" p={0.19 * hien(0.2, 0.4)} />
            <HangChiSo icon="sach-mo" so="1,0" p={0.1 * hien(0.6, 0.4)} />
            <HangChiSo icon="guong" so="0,9" p={0.09 * hien(1, 0.4)} />
          </div>
        </Bang>
      </BangKin>
    )}
  </N>
);
export const ChayBo: React.FC = () => <N>{({ f }) => <S Nen={Duong} mo={1}><Chay x={300 + f * 14} lat /></S>}</N>;
export const TienTrinh: React.FC<{ so?: number }> = ({ so = 20 }) => (
  <N>{({ hien }) => <BangKin><VongNac so={so} n={so * hien(0.3, 2, (x) => x)} r={400}><Do ten="linh-can" rong={420} /></VongNac></BangKin>}</N>
);
// Tên gọi trong tinh-huong.csv (san:<tên>) -> cảnh, số giây xem thử
export const SAN: Record<string, [React.FC, number]> = {
  "phi-chu-toi": [PhiChuToi, 2.5],
  "phi-chu-cong-tu": [PhiChuCongTu, 2.5],
  "phi-chu-ho-ve": [PhiChuHoVe, 2],
  "phi-chu-toan": [PhiChuToan, 2.5],
  "phi-chu-rai-tien": [PhiChuRaiTien, 3],
  "phi-chu-xa": [PhiChuXa, 3],
  "ban-tan": [BanTan, 2],
  "doan-la": [DoanLa, 2.5],
  "dam-soc": [DamSoc, 2.5],
  "giang-tran": [GiangTran, 2.5],
  "mua-ban": [MuaBan, 3],
  "vui-co-thuong": [VuiCoThuong, 3.5],
  "lanh-nua": [LanhNua, 2],
  "gao-can-mat": [GaoCanMat, 1.5],
  "soc-troi-sao": [SocTroiSao, 3],
  "bang-bay-vao": [BangBayVao, 2.5],
  "nghi-tham": [HoiNghiTham, 3],
  "man-den": [ManDen, 2],
  "tu-luyen": [TuLuyen, 3],
  "vach-nam": [VachNam, 2.5],
  "nhiem-vu": [NhiemVu, 3],
  "chi-so": [ChiSo, 2.5],
  "cuoi-lung": [CuoiLung, 2],
  "chay-bo": [ChayBo, 2.5],
  "tien-trinh": [TienTrinh, 3],
  "binh-luan": [() => <S Nen={NhaNgay} mo={5} nen={1.4} troi={0} gan={0.7}><SachBinhLuan tu={0} viet={0.9} /></S>, 2.8],
  "nho-ba-viec": [() => <S Nen={NhaNgay} mo={2.5} troi={0} gan={0.4}><HN x={360} lat mat="m-cuoi-tit" gocDau={4} /><BangTreo x={1270} y={430}><BangNho xong={[0.6, 1.2, 1.8]} /></BangTreo></S>, 3],
};
const DAI = Object.values(SAN).map(([, giay]) => Math.round(giay * FPS));
// Chiếu lần lượt mọi cảnh kèm tên, để chọn bằng mắt
const TatCa: React.FC = () => (
  <AbsoluteFill style={{ background: "#111" }}>
    {Object.entries(SAN).map(([ten, [Hinh]], i) => (
      <Sequence key={ten} name={ten} from={DAI.slice(0, i).reduce((a, b) => a + b, 0)} durationInFrames={DAI[i]}>
        <Hinh />
        <div style={{ position: "absolute", left: 30, top: 24, background: "#111", color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 48, lineHeight: 1.2, padding: "6px 20px" }}>{ten}</div>
      </Sequence>
    ))}
  </AbsoluteFill>
);
export const CanhSan: React.FC = () => (
  <>
    <Composition id="phim-canh-san" component={TatCa} durationInFrames={DAI.reduce((a, b) => a + b, 0)} fps={FPS} width={1920} height={1080} />
    {Object.entries(SAN).map(([ten, [Hinh, giay]]) => (
      <Composition key={ten} id={`phim-san-${ten}`} component={Hinh} durationInFrames={Math.round(giay * FPS)} fps={FPS} width={1920} height={1080} />
    ))}
  </>
);
