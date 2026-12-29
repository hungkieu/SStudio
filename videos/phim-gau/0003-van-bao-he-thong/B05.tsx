// B05: chạy bộ. Đường núi buổi sáng, hai đồng môn đứng nói mãi một chỗ. Mỗi cảnh dựng đúng cách [x] trong dung-canh.md
import { AbsoluteFill, random } from "remotion";
import impact from "../../../shared/assets/audio/sfx-impact.wav";
import whoosh from "../../../shared/assets/audio/sfx-whoosh.wav";
import { ease } from "../../../shared/motion";
import { BangNhiemVu, BangTreo, BaoCong, BongNghi, Chay, CotSang, Duong, Hat, HN, KinhHong, LaBay, LuyenNguc, N, NghiTham, RUN, S, Tia, VP } from "../../../shared/phim/CanhSan";
import { FONT_HAN } from "../../../shared/phim/font";
import { Do, Giua } from "../../../shared/phim/tap";
import giong from "./assets/vo/B05.m4a";
import { dongKhoi, locKhoi } from "./khoi";

const K = locKhoi("B05");
const { M, dau } = K;

// Hạ Nhân chạy ngang phía sau hai người, từ giây tu, hết dai giây. trai: chạy sang trái
const ChayQua: React.FC<{ tu: number; dai?: number; y?: number; cao?: number; trai?: boolean }> = ({ tu, dai = 2.4, y = 850, cao = 330, trai }) => (
  <N>{({ t }) => { const p = (t - tu) / dai; return p > 0 && p < 1 ? <Chay x={trai ? 2150 - 2400 * p : -230 + 2400 * p} y={y} cao={cao} lat={!trai} /> : null; }}</N>
);
type MatHai = React.ComponentProps<typeof VP>["mat"];
// Hai người luôn đứng đúng chỗ này: V26 trái quay phải, V27 phải quay trái
const HaiNguoi: React.FC<{ co?: React.ComponentProps<typeof VP>["co"]; x?: [number, number]; a?: MatHai; b?: MatHai; la?: number }> = ({ co = "vua", x = [720, 1220], a = "thuong", b = "thuong", la = 0 }) => (
  <>
    <VP ten="de-tu" x={x[0]} co={co} lat mat={a} noi="V26" /><VP ten="nam-thuong" x={x[1]} co={co} mat={b} noi="V27" />
    {[...Array(la)].map((_, i) => <Giua key={i} x={(i % 2 ? x[0] : x[1]) + (random(`hx${i}`) - 0.5) * 260} y={(i % 4 < 2 ? 330 : 440) + random(`hy${i}`) * 60} xoay={random(`hg${i}`) * 360}><svg width={46} height={24} viewBox="0 0 34 18"><path d="M1 9C9 -2 25 -2 33 9C25 20 9 20 1 9z" fill={i % 3 ? "#7c9a5e" : "#c99a45"} stroke="#24301f" strokeWidth={2} /></svg></Giua>)}
  </>
);

const AiKia: React.FC = () => (
  <S Nen={Duong} mo={1}><ChayQua tu={dau(1) - 0.7} dai={2.6} y={900} cao={430} /><VP ten="de-tu" x={270} co="gan" lat mat={[[0, "thuong"], [M(1, "ai"), "hoang"]]} noi="V26" /><VP ten="nam-thuong" x={1690} co="gan" /></S>
);
const ChayBo: React.FC = () => <N>{({ t }) => <S Nen={Duong} troi={0}><Chay x={150 + 860 * (t - dau(2) + 0.2)} y={1000} cao={830} lat /></S>}</N>;
const HoaRo: React.FC = () => <S Nen={Duong} mo={1.5}><VP ten="nam-thuong" x={1540} mat="thuong" /><VP ten="de-tu" x={700} lat mat={[[0, "thuong"], [M(3, "Rảnh"), "cuoi"]]} noi="V26" /></S>;
const SapHet: React.FC = () => <S Nen={Duong} troi={-1}><ChayQua tu={dau(4) + 0.2} dai={2.8} y={850} cao={360} trai /><HaiNguoi co="toan" x={[740, 1180]} a="gian" /></S>;
const SoTapDich: React.FC = () => <S Nen={Duong} mo={1}><ChayQua tu={M(4, "lo tu")} dai={2.6} y={900} cao={430} /><VP ten="de-tu" x={400} co="can" lat mat={[[0, "gian"], [M(4, "tạp dịch"), "thuong"]]} noi="V26" /></S>;
const BietHan: React.FC = () => <S Nen={Duong} mo={1.5} troi={-1}><VP ten="de-tu" x={400} lat mat={[[0, "thuong"], [M(5, "tên là"), "hoang"]]} /><VP ten="nam-thuong" x={1220} mat="thuong" noi="V27" /></S>;
const NhapMon: React.FC = () => (
  <N>
    {({ f, hien }) => {
      const p = hien(M(5, "trung phẩm"), 0.4);
      return (
        <S Nen={KinhHong} gan={0.7} troi={0}>
          <LaBay so={6} /><HN x={900} y={1080} cao={930} than="quay-lung" gocDau={4} />
          <Giua x={890} y={145 + 6 * Math.sin(f * 0.14)} co={p}><div style={{ filter: "drop-shadow(0 0 30px #7de8ff)" }}><Do ten="linh-can" rong={200} /></div></Giua>
          <AbsoluteFill style={{ boxShadow: "inset 0 0 220px 90px rgba(255,244,214,.8)" }} />
        </S>
      );
    }}
  </N>
);
const ThuongThoi: React.FC = () => <S Nen={Duong} mo={4} nen={1.4} troi={-0.6}><VP ten="de-tu" co="can" lat mat={[[0, "thuong"], [M(6, "ngộ tính"), "cuoi"]]} noi="V26" gocDau={3} /></S>;
const KhongNgo: React.FC = () => (
  <N>
    {({ f, nay }) => (
      <S Nen={Duong} mo={2}>
        <VP ten="de-tu" x={560} lat noi="V26" gocDau={3 * Math.sin(f * 0.2)} />
        <BongNghi x={1330} y={400} r={[980, 650]} p={nay(M(6, "không lĩnh") + 0.1)} ve={[720, 420]}>
          <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #f3e3bb, #b98f55 95%)" }} />
          <HN x={490} y={640} cao={800} than="doc-lich" mat="m-cau-co" />
          {["道", "玄", "名", "無", "妙", "天"].map((c, i) => { const s = (f / 48 + i / 6) % 1; return <Giua key={c} x={250 + 95 * i + 40 * Math.sin(i * 2 + f * 0.05)} y={60 + 560 * s} xoay={f * 2 + i * 50} mo={1 - s}><div style={{ fontFamily: FONT_HAN, fontWeight: 700, fontSize: 74, lineHeight: 1.1, color: "#5b2a14" }}>{c}</div></Giua>; })}
        </BongNghi>
      </S>
    )}
  </N>
);
const BoCuoc: React.FC = () => <S Nen={Duong} mo={1} troi={-1}><ChayQua tu={dau(7) + 0.1} dai={2.6} y={900} cao={430} trai /><VP ten="nam-thuong" x={1530} co="can" noi="V27" mat="thuong" /></S>;
const MacKe: React.FC = () => (
  <N>
    {({ t, hien }) => {
      const p = hien(M(8, "mau"), 0.9, (x) => x);
      const buoc = p > 0 && p < 1 ? 14 * Math.abs(Math.sin(t * 13)) : 0;
      return <S Nen={Duong}><VP ten="de-tu" x={720 + 130 * p} y={985 - buoc} co="toan" lat noi="V26" /><VP ten="nam-thuong" x={1180 + 130 * p} y={985 - buoc} co="toan" lat={p > 0} /></S>;
    }}
  </N>
);
const TuBaoGio: React.FC = () => <S Nen={Duong} mo={4} nen={1.4} troi={0} gan={1}><VP ten="de-tu" co="can" lat mat={[[0, "thuong"], [M(9, "bắt đầu"), "hoang"]]} noi="V26" gocDau={-4} /></S>;
const DaChayRoi: React.FC = () => <S Nen={Duong} troi={-1}><ChayQua tu={dau(10) + 0.2} dai={2.8} y={850} cao={360} /><HaiNguoi co="toan" x={[640, 1290]} b={[[0, "thuong"], [M(10, "đã chạy"), "hoang"]]} /></S>;
const BaoLau: React.FC = () => (
  <N>
    {({ hien }) => {
      const p = hien(dau(11) + 0.2, 2.2, ease.inOut);
      return (
        <S Nen={Duong} troi={0} gan={-0.3}>
          <AbsoluteFill style={{ opacity: 0.75 * p, background: "linear-gradient(#f2a45c, rgba(240,140,80,.55) 45%, rgba(120,60,70,.45))", mixBlendMode: "multiply" }} />
          <Giua x={300 + 1250 * p} y={420 - 300 * Math.sin(Math.PI * (0.25 + 0.7 * p))}><div style={{ width: 150, height: 150, borderRadius: "50%", background: p > 0.6 ? "#ffb04f" : "#fff3b8", boxShadow: "0 0 90px 30px rgba(255,214,120,.8)" }} /></Giua>
          <HaiNguoi co="toan" x={[740, 1180]} a={[[0, "thuong"], [M(11, "bao lâu"), "hoang"]]} b={[[0, "thuong"], [M(11, "bao lâu") + 0.3, "hoang"]]} la={Math.round(14 * p)} />
        </S>
      );
    }}
  </N>
);

const XongViec1: React.FC = () => (
  <S Nen={Duong} mo={1.5}><Hat phai p={0.2} /><BangTreo x={1330} y={400} tu={dau(12) + 0.1}><BangNhiemVu rong={960} xong={[M(12, "hoàn thành")]} sang={0} /></BangTreo><HN co="trung" x={440} lat mat={[[0, "m-lanh-lung"], [dau(12) + 0.2, "m-tron-mat"], [M(12, "hoàn thành") + 0.2, "m-cuoi-tit"]]} /></S>
);
const TheChatTang: React.FC = () => {
  const t = M(12, "thể chất");
  return <N>{({ sau }) => <S Nen={Duong} mo={4} nen={1.3} troi={0} gan={0.8}><CotSang x={560} chan={1200} tu={[t]} rong={760} /><HN co="can" x={540} lat mat={[[0, "m-cuoi-tit"], [t, "m-tron-mat"]]} vien={sau(t)} /><BaoCong x={1420} y={300} tu={t} icon="tay-dam" p={0.19} /></S>}</N>;
};
const NhinTay: React.FC = () => (
  <N>{({ f }) => <S Nen={Duong} mo={2}><HN co="trung" x={520} lat mat={[[0, "m-khinh-bi"], [M(13, "cường độ"), "m-tron-mat"]]} gocDau={-6} vien /><Tia x={1210} y={470} mau="#ffe07a" p={0.7} f={f} /><Giua x={1540} y={600 + 5 * Math.sin(f * 0.2)}><Do ten="tay-dam" rong={960} /></Giua></S>}</N>
);
const DamChan: React.FC = () => (
  <N>
    {({ f, t, rungTu, hien }) => {
      const cu = M(14, "cường hóa");
      const s = t - cu;
      const n = s < 0 ? 40 * hien(cu - 0.35, 0.2) : 0;
      return (
        <S Nen={Duong} mo={1} y={rungTu(cu, 26)} troi={0}>
          <HN co="vua" y={1040 - n} vien than={s < 0 ? "dung" : "dang-tay"} mat={[[0, "m-tron-mat"], [cu, "m-tu-dac"]]} />
          {s > 0 ? <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: Math.max(0, 1 - s * 1.2) }}><ellipse cx={960} cy={1010} rx={250 + 1500 * s} ry={50 + 260 * s} fill="none" stroke="#fff2c4" strokeWidth={26 * (1 - s)} /></svg> : null}
          {s > 0 ? [...Array(14)].map((_, i) => { const y = 1010 - (900 + 500 * random(`dy${i}`)) * s + 1500 * s * s; return y < 1030 ? <Giua key={i} x={960 + (i % 2 ? 1 : -1) * (260 + 620 * random(`dx${i}`)) * (0.8 + 0.4 * s)} y={y} xoay={f * 12 * (i % 2 ? 1 : -1)}><svg width={90} height={76} viewBox="0 0 90 76"><path d="M8 46L26 10L62 6L84 38L66 68L24 70z" fill="#a99a86" stroke="#2a241d" strokeWidth={6} strokeLinejoin="round" /></svg></Giua> : null; }) : null}
        </S>
      );
    }}
  </N>
);

const DuongTheTu: React.FC = () => (
  <N>{({ f }) => <S Nen={LuyenNguc} sang={1.1} gan={0.8} troi={0}>{[380, 960, 1540].map((x, i) => <Giua key={x} x={x} y={870 + 6 * Math.abs(Math.sin(f * 0.2 + i))}><Do ten="nom-quay-lung" rong={i === 1 ? 380 : 300} /></Giua>)}<TanLua /></S>}</N>
);
const TanLua: React.FC = () => <N>{({ f }) => <>{[...Array(18)].map((_, i) => <Giua key={i} x={(random(`ax${i}`) * 1920 + 40 * Math.sin(f * 0.07 + i)) % 1920} y={1080 - ((random(`ay${i}`) * 1080 + f * (4 + 5 * random(`av${i}`))) % 1120)} mo={0.85}><div style={{ width: 8 + 8 * random(`ac${i}`), aspectRatio: "1", borderRadius: "50%", background: "#ffb04a", boxShadow: "0 0 16px 5px #ff7a2a" }} /></Giua>)}</>}</N>;
const DauDon: React.FC = () => (
  <N>
    {({ f }) => {
      const nhay = f % 11 < 3;
      return (
        <S Nen={LuyenNguc} mo={3} sang={nhay ? 1.3 : 1.05} troi={0} gan={0.9}>
          <VP ten="tuong-quan" x={960 + RUN[Math.floor(f / 3) % 6] * 1.4} co="can" mat="gian" gocDau={-4} /><TanLua />
          {nhay ? <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, filter: "drop-shadow(0 0 20px #fff)" }}><path d={f % 22 < 11 ? "M430 -20L520 230L440 260L600 560" : "M1500 -20L1400 260L1490 300L1330 640"} fill="none" stroke="#fffbe0" strokeWidth={18} strokeLinejoin="round" /></svg> : null}
        </S>
      );
    }}
  </N>
);
const BoDo: React.FC = () => (
  <N>
    {({ f, hien }) => {
      const p = hien(M(16, "bỏ dở"), 0.7, ease.in);
      return <S Nen={LuyenNguc} mo={3} nen={1.5} sang={1.05 - 0.35 * p} troi={0} gan={0.6}><Giua x={1290 + (p ? 0 : RUN[Math.floor(f / 3) % 6])} y={540 + 330 * p} xoay={-24 * p}><Do ten="tay-bang-bo" rong={1450} /></Giua><TanLua /></S>;
    }}
  </N>
);
const ConTa: React.FC = () => (
  <N>
    {({ f }) => (
      <S troi={0}>
        {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translateX(${(((i * 2304 - f * 15) % 4608) + 4608) % 4608 - 2304}px) scaleX(${i ? -1 : 1})`, transformOrigin: "50% 0" }}><Duong /></div>)}
        <Chay x={960} y={1050} cao={960} lat mat="m-tu-dac" vien />
      </S>
    )}
  </N>
);
const DoDau: React.FC = () => <S Nen={Duong} mo={2}><NghiTham tu={M(17, "Vừa")} x={1080} y={480}><HN co="trung" x={1080} than="khoanh-tay" mat={[[0, "m-lanh-lung"], [M(17, "vừa tiết"), "m-cuoi-gian"]]} gocDau={-3} /></NghiTham></S>;
const XanhMat: React.FC = () => (
  <N>
    {({ f, hien }) => {
      const p = hien(M(18, "xanh lè"), 0.3);
      return (
        <S Nen={LuyenNguc} mo={2} sang={0.85} gan={0.5}>
          {[1010, 1340, 1670].map((x, i) => (
            <N key={x}>{() => <><VP ten="tuong-quan" x={x} y={1000 + 20 * i} cao={690} mat="gian" /><Giua x={x - 30} y={455 + 20 * i} mo={p * (0.7 + 0.3 * Math.sin(f * 0.5 + i))}><div style={{ width: 210, height: 90, borderRadius: "50%", background: "radial-gradient(#b8ff9a, rgba(70,255,80,.75) 45%, transparent 72%)" }} /></Giua></>}</N>
          ))}
          <HN co="can" x={450} lat mat="m-cuoi-nham-hiem" gocDau={-3} />
        </S>
      );
    }}
  </N>
);
const CuoiNui: React.FC = () => (
  <N>
    {({ f }) => (
      <S Nen={Duong} troi={0} gan={-0.5}>
        <HN co="toan" than="dang-tay" mat="m-ngua-mat-cuoi" gocDau={6} run={1.2} />
        {[...Array(9)].map((_, i) => { const x = 1050 + 90 * i + f * (7 + i); const y = 560 - 34 * i - f * (6 + (i % 3) * 2); const v = 16 * Math.sin(f * 0.9 + i); return <svg key={i} viewBox="0 0 100 60" width={90} height={54} style={{ position: "absolute", left: x, top: y }}><path d={`M4 ${26 - v}Q28 ${20 - v * 0.3} 50 38Q72 ${20 - v * 0.3} 96 ${26 - v}`} fill="none" stroke="#2c3a44" strokeWidth={9} strokeLinecap="round" /></svg>; })}
      </S>
    )}
  </N>
);

export const B05 = dongKhoi(K, giong, [
  ["5.01", "Ơ", AiKia], ["5.02", "Hình như", ChayBo], ["5.03", "Giờ này", HoaRo], ["5.04a", "Chỉ còn", SapHet], ["5.04b", "Hắn không", SoTapDich],
  ["5.05a", "Ta biết", BietHan], ["5.05b", "Ta nhớ", NhapMon], ["5.06a", "Trung phẩm", ThuongThoi], ["5.06b", "không lĩnh", KhongNgo], ["5.07", "Chắc thấy", BoCuoc],
  ["5.08", "Cũng có", MacKe], ["5.09", "Mà này", TuBaoGio], ["5.10", "Ta nào", DaChayRoi], ["5.11", "Thế hai", BaoLau],
  ["5.12a", "Đinh", XongViec1], ["5.12b", "Chạy bộ", TheChatTang], ["5.13", "Ồ", NhinTay], ["5.14", "Thể chất", DamChan],
  ["5.15a", "Ở tu tiên", DuongTheTu], ["5.15b", "Tài nguyên", DauDon], ["5.16", "Chẳng biết", BoDo],
  ["5.17a", "Còn ta", ConTa], ["5.17b", "Vừa chẳng", DoDau], ["5.18", "Chuyện này", XanhMat], ["5.19", "A ha", CuoiNui],
], [
  [6, "không lĩnh", whoosh, 0.25], [11, "bao lâu", impact, 0.35], [12, "hoàn thành", impact, 0.35], [12, "thể chất", whoosh, 0.35], [14, "cường hóa", impact, 0.6],
  [15, "Tài nguyên", impact, 0.4], [16, "bỏ dở", impact, 0.35, 0.5], [17, "Còn ta", whoosh, 0.35], [18, "xanh lè", impact, 0.3],
], 1.2);
