// B04: ba nhiệm vụ hằng ngày. Nhà nghèo ban đêm. Mỗi cảnh dựng đúng cách [x] trong dung-canh.md
import { AbsoluteFill } from "remotion";
import impact from "../../../shared/assets/audio/sfx-impact.wav";
import whoosh from "../../../shared/assets/audio/sfx-whoosh.wav";
import { ease } from "../../../shared/motion";
import { BangKin, BangNhiemVu, BangTreo, BaoCong, Cau, Cot, GuongSoi, Hat, HN, KinhHong, LaBay, Loe, MoHoi, N, Nha, NhaNgay, S, Tia, VP } from "../../../shared/phim/CanhSan";
import { Do, Giua } from "../../../shared/phim/tap";
import giong from "./assets/vo/B04.m4a";
import { dongKhoi, locKhoi } from "./khoi";

const K = locKhoi("B04");
const { M, dau } = K;

const BanBo: React.FC = () => {
  const t = M(1, "Nhiệm vụ");
  return <S Nen={Nha} mo={2}><Hat phai p={0.3} /><BangTreo x={1210} y={420} tu={dau(1) + 0.1}><BangNhiemVu rong={1150} hien={[t, t + 0.3, t + 0.6]} /></BangTreo><HN co="gan" x={270} than="quay-lung" gocDau={4} /></S>;
};
const DongViec: React.FC<{ so: number }> = ({ so }) => <BangKin><BangNhiemVu rong={1330} sang={so} /></BangKin>;
const ViecChay: React.FC = () => <DongViec so={0} />;
const ViecDoc: React.FC = () => <DongViec so={1} />;
const ViecNghi: React.FC = () => <DongViec so={2} />;

const ThuongTheChat: React.FC = () => {
  const t = M(2, "thể chất");
  return <N>{({ sau }) => <S Nen={Nha} mo={4} troi={0} gan={0.8}><HN co="can" x={540} lat mat={[[0, "m-cau-co"], [t, "m-tu-dac"]]} gocDau={-5} vien={sau(t)} /><BaoCong x={1420} y={300} tu={t} icon="tay-dam" p={0.19} /></S>}</N>;
};
const YeuQua: React.FC = () => (
  <N>
    {({ f, hien, rungTu }) => {
      const t = M(2, "thân thể");
      const p = hien(t, 0.55, ease.in);
      return (
        <S Nen={Nha} gan={0.4} y={rungTu(t + 0.55, 16)}>
          <Giua x={1060} y={890}><Do ten="dong-linh-thach" rong={1000} /></Giua>
          <HN x={1060 - 200 * p} y={720 + 60 * p * p} cao={760} than="ngoi" xoay={-88 * p} mat={[[0, "m-tu-dac"], [t, "m-hoang-hot"]]} gocDau={p ? 0 : 3 * Math.sin(f * 0.3)} />
        </S>
      );
    }}
  </N>
);
const ThuongTriLuc: React.FC = () => {
  const t = M(3, "trí lực");
  return <S Nen={Nha} mo={4} troi={0} gan={0.8}><HN co="can" x={540} lat mat={[[0, "m-u-am"], [t, "m-tron-mat"]]} gocDau={2} /><Loe x={330} y={120} tu={t} /><BaoCong x={1420} y={300} tu={t} icon="sach-mo" p={0.1} /></S>;
};
const MangNhen: React.FC<{ x: number; y: number; r: number; goc: number }> = ({ x, y, r, goc }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <g transform={`translate(${x} ${y}) rotate(${goc})`} fill="none" stroke="#e9e6dc" strokeWidth={5} opacity={0.85}>
      {[0, 22, 45, 68, 90].map((a) => <path key={a} d={`M0 0L${r * Math.cos((a * Math.PI) / 180)} ${r * Math.sin((a * Math.PI) / 180)}`} />)}
      {[0.35, 0.6, 0.85].map((k) => <path key={k} d={[0, 22, 45, 68, 90].map((a, i) => (i ? `Q${r * k * 0.86 * Math.cos(((a - 11) * Math.PI) / 180)} ${r * k * 0.86 * Math.sin(((a - 11) * Math.PI) / 180)} ` : "M") + `${r * k * Math.cos((a * Math.PI) / 180)} ${r * k * Math.sin((a * Math.PI) / 180)}`).join("")} />)}
    </g>
  </svg>
);
const GiuCua: React.FC = () => (
  <S Nen={Nha} gan={0.7} troi={0}>
    <Giua x={380} y={860}><Do ten="ruong-linh-thach" rong={560} /></Giua><Giua x={1470} y={850}><Do ten="dong-linh-thach" rong={820} /></Giua>
    <HN co="vua" x={960} y={1050} than="ngoi" mat="m-u-am" gocDau={-4} />
    <Giua x={420} y={1040}><Do ten="dong-linh-thach" rong={640} /></Giua>
    <MangNhen x={0} y={0} r={520} goc={0} /><MangNhen x={1920} y={0} r={460} goc={90} /><MangNhen x={1180} y={420} r={210} goc={200} />
  </S>
);
const SoiGuong: React.FC = () => (
  <N>
    {({ f, hien }) => {
      const t = M(4, "mị lực");
      return <S Nen={Nha} mo={5} nen={1.4} troi={0} gan={0.6}><Tia x={640} y={420} mau="#ffe6ae" p={0.8 * hien(t, 0.4)} f={f} /><Giua x={640} y={500}><GuongSoi rong={640} mat={[[0, "m-khinh-bi"], [t, "m-anh-tuan"]]} /></Giua><BaoCong x={1420} y={330} tu={t} icon="guong" p={0.09} /></S>;
    }}
  </N>
);
const KhiChat: React.FC = () => <N>{({ f }) => <S Nen={KinhHong} mo={4} sang={1.1} troi={0} gan={1}><Tia x={960} y={430} mau="#fff0b8" p={0.8} f={f} /><HN co="can" than="khoanh-tay" mat="m-anh-tuan" gocDau={3} /><LaBay so={16} mau="#f3a9b8" /></S>}</N>;

const ThuongThem: React.FC = () => {
  const t = M(5, "Hoàn thành");
  return <BangKin tia><BangNhiemVu rong={1150} dong={4} xong={[t + 0.25, t + 0.55, t + 0.85]} hien={[-9, -9, -9, M(5, "thưởng")]} /></BangKin>;
};
const HaiLuong: React.FC = () => (
  <N>
    {({ f, t, hien, nay }) => {
      const a = M(5, "kỹ năng");
      const b = M(5, "linh căn");
      const Luong: React.FC<{ den: [number, number]; tu: number }> = ({ den, tu }) => <>{[...Array(9)].map((_, i) => { const s = ((t - tu) * 1.6 - i / 9) % 1; return t > tu && s > 0 ? <Giua key={i} x={960 + (den[0] - 960) * s} y={250 + (den[1] - 250) * s - 90 * Math.sin(Math.PI * s)}><Cau rong={34} /></Giua> : null; })}</>;
      return (
        <S Nen={Nha} mo={2} troi={0} gan={0.4}>
          <HN co="toan" x={960} y={1050} than="dang-tay" mat={[[0, "m-tron-mat"], [b, "m-cuoi-tit"]]} gocDau={6} />
          <Giua x={960} y={200 + 8 * Math.sin(f * 0.15)} co={nay(M(5, "Kinh nghiệm phổ thông có"))}><Cau rong={190} /></Giua>
          <Luong den={[400, 420]} tu={a - 0.4} /><Luong den={[1520, 420]} tu={b - 0.5} />
          <Giua x={380} y={470} co={0.85 + 0.2 * hien(a, 0.3)}><div style={{ filter: `drop-shadow(0 0 ${50 * hien(a, 0.4)}px #ffd84a) brightness(${0.75 + 0.45 * hien(a, 0.4)})` }}><Do ten="trong-kiem" rong={230} /></div></Giua>
          <Giua x={1540} y={480} co={0.85 + 0.2 * hien(b, 0.3)}><div style={{ filter: `drop-shadow(0 0 ${50 * hien(b, 0.4)}px #ffd84a) brightness(${0.75 + 0.45 * hien(b, 0.4)})` }}><Do ten="linh-can" rong={400} /></div></Giua>
        </S>
      );
    }}
  </N>
);
const LaoToi: React.FC = () => <N>{({ hien }) => { const p = hien(dau(6) - 0.05, 0.3); return <S Nen={Nha} mo={4} nen={1.4} troi={0} gan={0.7}><HN x={960} y={1500 + 770 * p} cao={1500 + 1200 * p} than="dang-tay" mat="m-tron-mat" gocDau={-3} /><Hat p={0.35} /></S>; }}</N>;

const KhoTu: React.FC = () => (
  <N>
    {({ f }) => {
      const ngay = 0.5 + 0.5 * Math.sin(f * 0.16);
      return <S troi={0} gan={0.5}><Nha /><div style={{ position: "absolute", inset: 0, opacity: ngay }}><NhaNgay /></div><HN x={960} y={1010} cao={1150} than="nam" mat="m-u-am" /></S>;
    }}
  </N>
);
const KeoKiem: React.FC = () => (
  <N>
    {({ f }) => {
      const k = Math.floor(f / 3) % 4;
      return <S Nen={Nha} mo={1.5}><HN x={1190 + 6 * k} y={1230} cao={1160} xoay={7 + k} than="ron-ren" mat="m-meu-mao" run={0.6} /><Giua x={985 + 2 * (k % 2)} y={950}><Do ten="trong-kiem" rong={250} /></Giua><MoHoi x={1330} y={300} tu={M(7, "Mấy") + 0.4} rong={54} /></S>;
    }}
  </N>
);
const ThienTai: React.FC = () => (
  <N>
    {({ hien }) => (
      <S Nen={KinhHong} mo={1.5} gan={0.6} troi={0}>
        {([["toc-bac", 380], ["thien-kieu", 960], ["dai-su-huynh", 1540]] as const).map(([ten, x], i) => {
          const t = M(8, "chỉ mất") + 0.3 * i;
          return <N key={ten}>{() => <><Cot x={x} chan={1000} rong={400} p={hien(t, 0.3)} /><VP ten={ten} x={x} co="vua" gio={14} mat={[[0, "thuong"], [t, "cuoi"]]} gocDau={3} /></>}</N>;
        })}
      </S>
    )}
  </N>
);
const LinhCanKem: React.FC = () => (
  <N>
    {({ f, hien }) => (
      <S troi={0} gan={0.7}>
        <AbsoluteFill style={{ background: "linear-gradient(100deg, #3a4150 40%, #8a6a2c 62%, #f2cf74)" }} />
        <Tia x={1330} y={430} mau="#fff2b8" p={0.8} f={f} />
        <Giua x={1330} y={440}><div style={{ filter: "sepia(1) saturate(2.6) hue-rotate(-8deg) brightness(1.1) drop-shadow(0 0 40px #ffe08a)" }}><Do ten="linh-can" rong={820} /></div></Giua>
        <Giua x={400} y={650} xoay={-6 * hien(M(8, "quá kém"), 0.4)}><div style={{ filter: `grayscale(${0.75}) brightness(${0.95 - 0.25 * hien(M(8, "quá kém"), 0.4)})` }}><Do ten="linh-can" rong={250} /></div></Giua>
      </S>
    )}
  </N>
);
const CoCach: React.FC = () => {
  const t = M(9, "đều có");
  return <N>{({ sau, hien }) => <S Nen={Nha} gan={0.5}><Cot x={960} chan={1020} rong={480} p={hien(t, 0.2)} /><HN co={sau(M(9, "Nay đã") + 0.35) ? "vua" : "toan"} than={sau(M(9, "Nay đã") + 0.35) ? "dung" : "ngoi"} mat={[[0, "m-u-am"], [M(9, "Nay đã") + 0.35, "m-tron-mat"], [t, "m-cuoi-tit"]]} vien={sau(t)} /></S>}</N>;
};
const CuoiVang: React.FC = () => <S Nen={Nha} mo={4} nen={1.4} troi={0} gan={1.2}><HN co="dac" than="dang-tay" mat="m-ngua-mat-cuoi" gocDau={5} run={1.6} /></S>;

export const B04 = dongKhoi(K, giong, [
  ["4.01", "Đinh", BanBo], ["4.02a", "Nhiệm vụ", ViecChay], ["4.02b", "Phần thưởng", ThuongTheChat], ["4.02c", "Thân là", YeuQua],
  ["4.03a", "Nhiệm vụ", ViecDoc], ["4.03b", "Phần thưởng", ThuongTriLuc], ["4.03c", "Trong tay", GiuCua],
  ["4.04a", "Nhiệm vụ", ViecNghi], ["4.04b", "Phần thưởng", SoiGuong], ["4.04c", "Nghỉ ngơi điều", KhiChat],
  ["4.05a", "Hoàn thành", ThuongThem], ["4.05b", "Kinh nghiệm phổ thông có", HaiLuong], ["4.06", "Ngay cả", LaoToi],
  ["4.07a", "Ta khổ", KhoTu], ["4.07b", "Mấy môn", KeoKiem], ["4.08a", "Còn đám", ThienTai], ["4.08b", "Suy cho", LinhCanKem],
  ["4.09", "Nay đã", CoCach], ["4.10", "A ha", CuoiVang],
], [
  [2, "thân thể", impact, 0.45, 0.55], [2, "thể chất", whoosh, 0.25], [3, "trí lực", whoosh, 0.25], [4, "mị lực", whoosh, 0.25], [5, "Hoàn thành", impact, 0.3, 0.25], [5, "Hoàn thành", impact, 0.3, 0.55], [5, "Hoàn thành", impact, 0.3, 0.85],
  [6, "Ngay cả", whoosh, 0.35, -0.1], [8, "chỉ mất", whoosh, 0.35], [9, "đều có", impact, 0.4],
], 1.2);
