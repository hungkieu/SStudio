// B06: đồng môn khoe đan. Đường núi. V28 = thien-kieu đứng phải nhìn trái, Hạ Nhân đứng trái nhìn phải. Mỗi cảnh dựng đúng cách [x] trong dung-canh.md
import impact from "../../../shared/assets/audio/sfx-impact.wav";
import whoosh from "../../../shared/assets/audio/sfx-whoosh.wav";
import { ease } from "../../../shared/motion";
import { BangKin, BienMay, Duong, HN, MoHoi, N, NghiTham, QuayQuanh, S, Tia, TramVien, VongNac, VP } from "../../../shared/phim/CanhSan";
import { Do, Giua, Toi } from "../../../shared/phim/tap";
import giong from "./assets/vo/B06.m4a";
import { dongKhoi, locKhoi } from "./khoi";

const K = locKhoi("B06");
const { M, dau } = K;

const GapDongMon: React.FC = () => <S Nen={Duong} mo={1}><HN co="toan" x={560} y={940} cao={620} lat mat={[[0, "m-lanh-lung"], [dau(1) + 0.3, "m-tron-mat"]]} /><VP ten="thien-kieu" x={1420} co="can" noi="V28" mat={[[0, "hoang"], [M(1, "Sao"), "thuong"]]} /></S>;
const HitTho: React.FC = () => <S Nen={Duong} mo={2}><HN co="trung" x={900} lat mat="m-tu-dac" gocDau={-3} /><MoHoi x={690} y={300} tu={dau(2) + 0.5} /><MoHoi x={680} y={330} tu={dau(2) + 2} /></S>;
const HoiTham: React.FC = () => <S Nen={Duong} mo={2} troi={-1}><VP ten="thien-kieu" x={1200} noi="V28" /><HN co="gan" x={330} y={1720} than="quay-lung" gocDau={4} /></S>;
const NhuTruoc: React.FC = () => <S Nen={Duong} mo={4} nen={1.4} troi={0} gan={0.7}><HN co="can" lat mat="m-lanh-lung" /></S>;
const KhoeDan: React.FC = () => (
  <N>
    {({ f, hien }) => {
      const p = hien(M(5, "một lọ") - 0.1, 0.25);
      return <S Nen={Duong} mo={3} gan={0.6}><VP ten="thien-kieu" x={1330} co="gan" noi="V28" mat="cuoi" gocDau={4} /><Tia x={560} y={560} mau="#ffe07a" p={0.8 * p} f={f} /><Giua x={560} y={1500 - 940 * p + 8 * Math.sin(f * 0.15)} xoay={-6}><Do ten="lo-dan" rong={620} /></Giua></S>;
    }}
  </N>
);
const SeDotPha: React.FC = () => <S Nen={Duong} mo={4} nen={1.4} troi={0} gan={0.9}><VP ten="thien-kieu" co="can" noi="V28" mat={[[0, "thuong"], [M(5, "đột phá"), "cuoi"]]} gocDau={5} /></S>;
const ChucMung: React.FC = () => <S Nen={Duong} mo={2}><HN co="trung" x={900} lat mat="m-cuoi-tit" gocDau={2} /></S>;

const GhenTi: React.FC = () => <S Nen={Duong} mo={2}><NghiTham tu={dau(7)} x={1060} y={470}><VP ten="thien-kieu" x={1060} mat={[[0, "thuong"], [dau(7) + 0.25, "cuoi"]]} gocDau={6} bongMat={0.35} /></NghiTham></S>;
const KhongCoGi: React.FC = () => (
  <N>
    {({ f, hien }) => {
      const mon: [React.ReactNode, number, number, string][] = [[<Do key="a" ten="dong-linh-thach" rong={400} />, 400, 420, "không có"], [<Do key="b" ten="linh-can" rong={210} />, 960, 135, "chỉ là"], [<VongNac key="c" so={12} n={2} r={165}><div style={{ width: 24, height: 24, borderRadius: "50%", background: "#ffd84a" }} /></VongNac>, 1520, 420, "chẳng còn"]];
      return (
        <S Nen={Duong} mo={3} sang={0.8} troi={0} gan={0.5}>
          <HN co="toan" y={1080} mat="m-lanh-lung" />
          {mon.map(([ve, x, y, chu], i) => { const tat = hien(M(8, chu), 0.25); return <Giua key={i} x={x} y={y + 8 * Math.sin(f * 0.12 + i * 2) + 30 * tat}><div style={{ filter: `grayscale(${tat}) brightness(${1.05 - 0.65 * tat}) drop-shadow(0 0 ${24 * (1 - tat)}px #ffe9a0)`, opacity: 1 - 0.45 * tat }}>{ve}</div></Giua>; })}
          <Toi x={960} y={560} r={1200} p={0.6} />
        </S>
      );
    }}
  </N>
);
const TienDo: React.FC = () => (
  <N>
    {({ sau, hien, rungTu }) => {
      const t = [M(8, "liếc"), M(8, "Tám"), M(8, "tạp dịch")];
      const roi = (i: number, y: number) => -350 + (y + 350) * hien(t[i], 0.22, ease.in);
      return (
        <S troi={0} gan={0.7} y={rungTu(t[0] + 0.22, 8) + rungTu(t[1] + 0.22, 8) + rungTu(t[2] + 0.22, 12)}>
          <Duong mo={2} />
          <HN co="vua" y={1060} mat={[[0, "m-lanh-lung"], [t[2] + 0.2, "m-tron-mat"]]} />
          <Giua x={1190} y={roi(0, 720)} xoay={-24}><Do ten="choi" rong={400} /></Giua><Giua x={450} y={roi(1, 860)}><Do ten="cui" rong={440} /></Giua><Giua x={1560} y={roi(2, 850)}><Do ten="ganh-nuoc" rong={480} /></Giua>
          {/* nhìn qua mắt người kia: hai mí tối trên dưới, chớp một cái khi "liếc mắt" */}
          <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M-10 -10H1930V500Q960 ${sau(t[0]) ? -330 : -330 + 840 * Math.max(0, 1 - Math.abs(hien(t[0] - 0.24, 0.24, (x) => x) * 2 - 1))} -10 500zM-10 1090H1930V580Q960 1400 -10 580z`} fill="#0c0b10" opacity={0.93} style={{ filter: "blur(6px)" }} /></svg>
        </S>
      );
    }}
  </N>
);
const CangXa: React.FC = () => (
  <N>
    {({ f, hien }) => {
      const p = hien(M(9, "khoảng cách"), 2.4, ease.inOut);
      const n = hien(M(9, "Một người sắp"), 0.5);
      const Cotda: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${x - r} ${y}L${x + r} ${y}L${x + r * 1.35} 1400H${x - r * 1.35}z`} fill="#8d8f98" stroke="#1b1b1b" strokeWidth={9} strokeLinejoin="round" /><path d={`M${x - r * 1.08} ${y - 16}H${x + r * 1.08}V${y + 46}H${x - r * 1.08}z`} fill="#b9bbc4" stroke="#1b1b1b" strokeWidth={9} strokeLinejoin="round" /></svg>;
      return (
        <S Nen={BienMay} troi={0}>
          <Tia x={1330} y={330 - 130 * p} mau="#fff0b8" p={0.8 * n} f={f} />
          <Cotda x={1330} y={810 - 190 * p} r={250} /><VP ten="thien-kieu" x={1330} y={812 - 190 * p} cao={560} mat="cuoi" gocDau={6} />
          <Cotda x={420} y={810 + 170 * p} r={210} /><HN x={420} y={818 + 170 * p} cao={600 - 240 * p} lat mat="m-tron-mat" gocDau={8 * p} />
          <Giua x={620} y={870 + 170 * p} xoay={-20} co={1 - 0.35 * p}><Do ten="choi" rong={230} /></Giua>
        </S>
      );
    }}
  </N>
);
const VeDay: React.FC = () => <S Nen={Duong} mo={2} troi={-1}><VP ten="thien-kieu" x={1020} noi="V28" mat="thuong" gocDau={-2} /></S>;

const MotLo: React.FC = () => <N>{({ hien }) => <S Nen={Duong} mo={4} nen={1.4} troi={0} gan={0.7}><HN co="can" lat mat="m-khinh-bi" gocDau={5} /><Toi x={960} y={480} r={1150} p={0.8 * hien(dau(11), 0.25)} /></S>}</N>;
const HaiLo: React.FC = () => (
  <N>
    {({ hien, rungTu }) => {
      const t = [M(11, "mua hai"), M(11, "hai lọ") + 0.18];
      return (
        <S Nen={Duong} mo={5} nen={1.9} tamNen="50% 100%" troi={0} gan={0.6} y={rungTu(t[0] + 0.2, 7) + rungTu(t[1] + 0.2, 7)}>
          <Giua x={1370} y={600}><Do ten="dong-linh-thach" rong={1150} /></Giua>
          {t.map((s, i) => { const p = hien(s, 0.2, ease.in); return <Giua key={i} x={380 + 330 * i} y={-300 + (980 + 30 * i) * p}><Do ten="lo-dan" rong={360} /></Giua>; })}
        </S>
      );
    }}
  </N>
);
const TinhXong: React.FC = () => (
  <N>
    {({ t, hien }) => {
      const p = hien(dau(12), 4.5, (x) => x);
      return <S Nen={Duong} troi={0}><HN co="toan" x={560} lat mat="m-lanh-lung" /><VP ten="thien-kieu" x={1080 + 620 * p} y={985 - 95 * p - 10 * Math.abs(Math.sin(t * 9))} cao={730 - 390 * p} lat mat="cuoi" gocDau={4 * Math.sin(t * 5)} /></S>;
    }}
  </N>
);
const ChuaXong: React.FC = () => (
  <N>{({ f }) => <S Nen={Duong} mo={1.5}><QuayQuanh ten={["lo-dan", "lo-dan"]} x={960} y={230} rx={500} ry={70} rong={200} nhanh={0.09}><HN x={960} y={1050} cao={1000} than="ngoi" mat="m-cau-co" gocDau={7 * Math.sin(f * 0.09)} /></QuayQuanh></S>}</N>
);
const DuChua: React.FC = () => (
  <N>
    {({ f, hien }) => (
      <BangKin>
        <div style={{ display: "flex", gap: 90, alignItems: "center" }}>
          <div style={{ display: "flex", gap: 24 }}>{[0, 1].map((i) => <div key={i} style={{ transform: `translateY(${8 * Math.sin(f * 0.15 + i)}px)` }}><Do ten="lo-dan" rong={210} /></div>)}</div>
          <TramVien n={42 * hien(M(13, "đã đủ") - 0.4, 1.3, (x) => x)} o={44} />
        </div>
      </BangKin>
    )}
  </N>
);

export const B06 = dongKhoi(K, giong, [
  ["6.01", "Hạ Nhân", GapDongMon], ["6.02", "À", HitTho], ["6.03", "Dạo này", HoiTham], ["6.04", "Vẫn chưa", NhuTruoc], ["6.05a", "Gia đình", KhoeDan], ["6.05b", "Có lọ", SeDotPha], ["6.06", "Vậy thì", ChucMung],
  ["6.07", "Ghen tị", GhenTi], ["6.08a", "Tài nguyên", KhongCoGi], ["6.08b", "Tiền đồ", TienDo], ["6.09", "Một người", CangXa], ["6.10", "Khụ", VeDay],
  ["6.11a", "Hừ", MotLo], ["6.11b", "Với thu", HaiLo], ["6.12a", "Vị đồng", TinhXong], ["6.12b", "Còn Hạ", ChuaXong], ["6.13", "Không biết", DuChua],
], [
  [5, "một lọ", whoosh, 0.35, -0.1], [7, "Ghen tị", impact, 0.3], [8, "không có", impact, 0.3], [8, "chỉ là", impact, 0.3], [8, "chẳng còn", impact, 0.3], [8, "liếc", impact, 0.35, 0.22], [8, "Tám", impact, 0.35, 0.22], [8, "tạp dịch", impact, 0.45, 0.22],
  [9, "khoảng cách", whoosh, 0.35], [11, "mua hai", impact, 0.35, 0.2],
], 1);
