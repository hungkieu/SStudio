// B08: tu luyện cũng là nghỉ ngơi. Nhà nghèo, từ ngày sang đêm. Mỗi cảnh dựng đúng cách [x] trong dung-canh.md
import { AbsoluteFill, random } from "remotion";
import impact from "../../../shared/assets/audio/sfx-impact.wav";
import whoosh from "../../../shared/assets/audio/sfx-whoosh.wav";
import { ease } from "../../../shared/motion";
import { Bang, BangKin, BangNhiemVu, BangTreo, BienMay, BongNghi, Cau, Cot, GuongSoi, HaoQuang, HN, KinhHong, LaBay, LinhKhi, Loe, N, NamDam, NghiTham, Nha, NhaNgay, S, Tia, Trang, useGat, VongNac } from "../../../shared/phim/CanhSan";
import { Do, Giua } from "../../../shared/phim/tap";
import giong from "./assets/vo/B08.m4a";
import { dongKhoi, locKhoi } from "./khoi";

const K = locKhoi("B08");
const { M, dau, het } = K;

const NghiBon: React.FC = () => <S Nen={NhaNgay} mo={2.5}><BangTreo x={1240} y={410}><BangNhiemVu rong={1110} xong={[-9, -9]} sang={2} /></BangTreo><HN co="gan" x={290} y={1690} than="quay-lung" gocDau={7} /></S>;
const LaNghi: React.FC = () => <S Nen={NhaNgay} mo={4} nen={1.4} troi={0} gan={0.9}><HN co="can" mat="m-khinh-bi" gocDau={-7} /></S>;
const NayY: React.FC = () => <S Nen={NhaNgay} mo={2}><HN co="trung" x={960} mat={[[0, "m-cau-co"], [M(2, "nảy ra"), "m-cuoi-tit"]]} /><Loe x={1010} y={130} tu={M(2, "nảy ra")} rong={280} /></S>;
const TuLuyen: React.FC = () => (
  <N>
    {({ hien, f }) => {
      const dem = hien(M(2, "hắn bèn"), 2.2, ease.inOut);
      return <S troi={0} gan={0.7}><NhaNgay /><div style={{ position: "absolute", inset: 0, opacity: dem }}><Nha /></div><LinhKhi x={960} y={960} manh={hien(M(2, "khoanh"), 1.2)} /><Giua x={960} y={985}><Do ten="bo-doan" rong={640} /></Giua><HN co="vua" y={1010} than="ngoi" mat={[[0, "m-lanh-lung"], [M(2, "khoanh"), "m-nham"]]} gocDau={1.5 * Math.sin(f * 0.08)} /></S>;
    }}
  </N>
);
const XongViec3: React.FC = () => (
  <S Nen={Nha} mo={1.5} troi={-1}><LinhKhi x={1370} y={1000} manh={0.6} /><Giua x={1370} y={1040}><Do ten="bo-doan" rong={640} /></Giua><HN x={1370} y={1065} cao={1060} than="ngoi" mat={[[0, "m-nham"], [M(3, "hoàn thành") + 0.2, "m-khinh-bi"]]} /><BangTreo x={520} y={390} tu={dau(3) + 0.1}><BangNhiemVu rong={900} xong={[-9, -9, M(3, "hoàn thành")]} sang={2} /></BangTreo></S>
);
const BietNgay: React.FC = () => <N>{({ sau, nay }) => { const t = dau(4) + 0.12; return <S Nen={Nha} troi={0} gan={0.5}><Giua x={960} y={990}><Do ten="bo-doan" rong={600} /></Giua><HN co="vua" y={sau(t) ? 1040 - 60 * Math.sin(Math.PI * Math.min(1, nay(t))) : 1010} than={sau(t) ? "dang-tay" : "ngoi"} mat="m-tu-dac" /></S>; }}</N>;
const LyLe: React.FC = () => <N>{({ f }) => <S Nen={Nha} mo={1.5}><LinhKhi x={960} y={1000} manh={0.7} /><Giua x={960} y={1035}><Do ten="bo-doan" rong={760} /></Giua><HN x={960} y={1065} cao={1200} than="ngoi" mat="m-tu-dac" gocDau={4 * Math.sin(f * 0.14)} /></S>}</N>;
const NghiSau: React.FC = () => {
  const y = useGat(M(5, "sâu hơn"), 30);
  return <S Nen={Nha}><BangTreo x={470} y={430 + y}><Bang rong={640} cao={440}><N>{({ f }) => <div style={{ display: "flex", gap: 44 }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 52, height: 52, borderRadius: "50%", background: "#ffd84a", opacity: Math.floor(f / 9) % 4 > i ? 1 : 0.2 }} />)}</div>}</N></Bang></BangTreo><HN co="vua" x={1360} than="khoanh-tay" mat="m-tu-dac" gocDau={4} /></S>;
};
const ChangKhac: React.FC = () => <N>{({ f }) => <S Nen={Nha} mo={5} nen={1.4} troi={0} gan={0.8}><HN co="can" x={1330} mat="m-cau-co" gocDau={6 * Math.sin(f * 0.09)} /><Giua x={500} y={560}><GuongSoi rong={760} mat="m-cau-co" /></Giua></S>}</N>;
const HaiLanTruoc: React.FC = () => (
  <N>
    {({ f, nay }) => {
      const t = M(6, "Hai lần");
      return (
        <S Nen={Nha} mo={5} sang={0.9}>
          <BongNghi x={1120} y={420} r={[1300, 730]} p={nay(t)} ve={[350, 740]}>
            <AbsoluteFill style={{ background: "linear-gradient(90deg, #ffd98a 50%, #a9e2f2 50%)" }} />
            <Tia x={330} y={360} mau="#fff6d0" p={0.55} f={f} />
            <Giua x={330} y={360} co={nay(t + 0.25)}><NamDam rong={400} /></Giua><Giua x={960} y={360} co={nay(t + 0.65)}><Trang rong={500} sang={Array(10).fill(1)} /></Giua>
          </BongNghi>
          <HN x={270} y={1220} cao={800} lat mat="m-cau-co" />
        </S>
      );
    }}
  </N>
);
const DuViec: React.FC = () => (
  <N>
    {({ t, rungTu }) => {
      const no = M(7, "Thưởng");
      const s = t - no;
      return (
        <S Nen={Nha} mo={1.5} troi={0} gan={0.4}>
          <BangTreo x={1240 + rungTu(no, 14)} y={420}><BangNhiemVu rong={970} dong={4} xong={[-9, -9, -9]} hien={[-9, -9, -9, no]} /></BangTreo>
          <HN co="vua" x={410} lat mat={[[0, "m-tu-dac"], [no, "m-vui-ve"]]} />
          {s > 0 && s < 1.5 ? [...Array(34)].map((_, i) => { const g = random(`pg${i}`) * Math.PI * 2, d = (260 + 760 * random(`pd${i}`)) * (1 - Math.exp(-3.2 * s)); return <Giua key={i} x={960 + d * Math.cos(g)} y={430 + d * 0.62 * Math.sin(g) + 260 * s * s} mo={1 - s / 1.5} xoay={i * 40 + s * 300}><svg width={44} height={44} viewBox="-100 -100 200 200"><path d="M0 -95L20 -20L95 0L20 20L0 95L-20 20L-95 0L-20 -20z" fill="#ffe28a" stroke="#d98a12" strokeWidth={10} /></svg></Giua>; }) : null}
        </S>
      );
    }}
  </N>
);
const CongHet: React.FC = () => (
  <N>
    {({ f, hien }) => {
      const p = hien(M(8, "cộng vào"), 0.5, ease.in);
      const sang = hien(M(8, "cộng vào") + 0.5, 0.3);
      return (
        <S Nen={Nha} mo={2}>
          <Tia x={460} y={400} mau="#ffe07a" p={0.9 * sang} f={f} />
          <Giua x={460} y={400 + 8 * Math.sin(f * 0.12)} co={1 + 0.12 * sang}><div style={{ filter: `drop-shadow(0 0 ${20 + 40 * sang}px ${sang ? "#ffd84a" : "#7de8ff"}) brightness(${1 + 0.2 * sang})` }}><Do ten="linh-can" rong={480} /></div></Giua>
          <HN co="trung" x={1370} than={p > 0 ? "chi-thang" : "dang-tay"} mat="m-tu-dac" />
          {p < 1 ? <Giua x={1000 - 540 * p} y={470 - 70 * p - 120 * Math.sin(Math.PI * p)} co={1 - 0.5 * p}><Cau rong={200} /></Giua> : null}
        </S>
      );
    }}
  </N>
);
// Linh căn giữa vòng hai mươi nấc; vang: 0..1 ngả vàng
const LinhCanVong: React.FC<{ n: number; r: number; vang?: number }> = ({ n, r, vang = 0 }) => (
  <VongNac so={20} n={n} r={r}><div style={{ position: "relative" }}><div style={{ opacity: 1 - vang }}><Do ten="linh-can" rong={r * 1.05} /></div><div style={{ position: "absolute", inset: 0, opacity: vang, filter: "sepia(1) saturate(2.6) hue-rotate(-8deg) brightness(1.1) drop-shadow(0 0 30px #ffe08a)" }}><Do ten="linh-can" rong={r * 1.05} /></div></div></VongNac>
);
const MotNghin: React.FC = () => <N>{({ hien }) => <BangKin><LinhCanVong n={hien(dau(9) + 0.4, 0.4)} r={410} /></BangKin>}</N>;
const HaiMuoiNgay: React.FC = () => (
  <N>
    {({ f, hien }) => {
      const a = M(10, "Chỉ cần");
      const n = 1 + 19 * hien(a, 1.7, ease.inOut);
      return (
        <S Nen={Nha} mo={3}>
          <NghiTham tu={dau(10)} x={1250} y={500} lech={270}><HN co="trung" x={1300} mat={[[0, "m-cau-co"], [M(10, "thoát"), "m-cuoi-tit"]]} gocDau={3 * Math.sin(f * 0.15)} /></NghiTham>
          <Giua x={500} y={450}><LinhCanVong n={n} r={340} vang={hien(a + 1.5, 0.4)} /></Giua>
        </S>
      );
    }}
  </N>
);
const ItCong: React.FC = () => <N>{({ f }) => <S Nen={BienMay} nen={1.15} troi={0} gan={0.8}><Tia x={960} y={430} mau="#ffe07a" p={0.9} f={f} /><HaoQuang x={960} y={430} r={330} p={0.9} /><HN co="trung" than="dang-tay" mat="m-nham" gocDau={4} vien /><LinhKhi x={960} y={1000} manh={0.7} mau="#ffd84a" /></S>}</N>;
const PhaBinhCanh: React.FC = () => (
  <N>
    {({ f, hien, rungTu }) => {
      const t = M(12, "bước vào");
      const p = hien(t, 0.25);
      return <S Nen={KinhHong} mo={1} troi={0} gan={0.5} y={rungTu(t, 18)}><Tia x={960} y={260} mau="#fff0b8" p={0.7 * p} f={f} /><Cot x={960} chan={1000} rong={520} p={p} /><HN co="vua" than="dang-tay" mat={[[0, "m-lanh-lung"], [t, "m-tu-dac"]]} vien={p > 0.5} /><LaBay so={10} /></S>;
    }}
  </N>
);
const LongTin: React.FC = () => (
  <N>
    {({ t, hien, sau }) => {
      const cham = het(12) + 0.25;
      const s = t - cham;
      const y = s < 0 ? 120 - 3400 * s * s : 0;
      return (
        <S Nen={Nha} mo={2} troi={0} gan={0.5}>
          <HN co="trung" than="khoanh-tay" mat={[[0, "m-tu-dac"], [cham, "m-lanh-lung"]]} gocDau={sau(cham) ? -6 * (1 - hien(cham, 0.5)) : 5} />
          {s < 0 && s > -0.4 ? <Giua x={985} y={y}><svg width={50} height={75} viewBox="0 0 40 60"><path d="M20 3C32 24 37 33 37 41A17 17 0 0 1 3 41C3 33 8 24 20 3z" fill="#9fd4ee" stroke="#1b1b1b" strokeWidth={4} /></svg></Giua> : null}
          {s >= 0 && s < 0.35 ? [-1, 0, 1].map((i) => <Giua key={i} x={985 + i * 420 * s} y={110 - (i ? 260 : 380) * s + 900 * s * s}><div style={{ width: 22, height: 22, borderRadius: "50%", background: "#9fd4ee", border: "4px solid #1b1b1b" }} /></Giua>) : null}
        </S>
      );
    }}
  </N>
);

export const B08 = dongKhoi(K, giong, [
  ["8.01a", "Ơ", NghiBon], ["8.01b", "Không biết", LaNghi], ["8.02a", "Hạ Nhân", NayY], ["8.02b", "Nhân lúc", TuLuyen], ["8.03", "Đinh", XongViec3], ["8.04", "Quả nhiên", BietNgay],
  ["8.05a", "Tu sĩ", LyLe], ["8.05b", "Đây chẳng", NghiSau], ["8.06a", "Có điều", ChangKhac], ["8.06b", "Hai lần", HaiLanTruoc], ["8.07", "Đinh", DuViec], ["8.08", "Hạ Nhân", CongHet],
  ["8.09", "Muốn từ", MotNghin], ["8.10", "Mỗi ngày", HaiMuoiNgay], ["8.11", "Đến lúc", ItCong], ["8.12a", "Một mạch", PhaBinhCanh], ["8.12b", "Chuyện này", LongTin],
], [
  [2, "nảy ra", impact, 0.3], [2, "khoanh", whoosh, 0.3], [3, "hoàn thành", impact, 0.35], [7, "Thưởng", impact, 0.45], [8, "cộng vào", impact, 0.4, 0.5], [10, "Chỉ cần", whoosh, 0.3], [12, "bước vào", impact, 0.5],
], 1.8);
