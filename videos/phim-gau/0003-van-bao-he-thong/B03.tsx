// B03: gia sản ba viên và Tụ Tài Thiên Phú. Nhà nghèo ban đêm. Mỗi cảnh dựng đúng cách [x] trong dung-canh.md
import { AbsoluteFill } from "remotion";
import impact from "../../../shared/assets/audio/sfx-impact.wav";
import whoosh from "../../../shared/assets/audio/sfx-whoosh.wav";
import { ease } from "../../../shared/motion";
import { Bang, BangKin, BangTreo, BongNghi, Cot, DanPhong, HangChiSo, Hat, HN, KinhHong, LaBay, LinhKhi, MoHoi, N, NenBang, Nha, S, Sao, Tia, TramVien, useGat, VongNac } from "../../../shared/phim/CanhSan";
import { Do, Giua, Roi, Toi, useNhip } from "../../../shared/phim/tap";
import giong from "./assets/vo/B03.m4a";
import { dongKhoi, locKhoi } from "./khoi";

const K = locKhoi("B03");
const { M, dau } = K;

const LyLich: React.FC = () => (
  <N>
    {({ t }) => (
      <S Nen={Nha} mo={2}>
        <BangTreo x={1270} y={420}>
          <Bang rong={1040} cao={720}>
            <div style={{ position: "relative", width: 900, height: 620, overflow: "hidden" }}>
              <HN x={450} y={1010} cao={1010} noi={false} mat="m-lanh-lung" />
              <div style={{ position: "absolute", left: 0, right: 0, top: 620 * (0.5 + 0.5 * Math.sin((t - dau(1)) * 2.6)) - 45, height: 90, background: "linear-gradient(transparent, rgba(110,235,255,.75), transparent)" }} />
            </div>
          </Bang>
        </BangTreo>
        <HN co="gan" x={330} than="quay-lung" gocDau={5} /><Hat phai p={0.25} />
      </S>
    )}
  </N>
);
const BaChiSo: React.FC = () => (
  <N>
    {({ hien }) => {
      const t = [M(1, "Thể chất"), M(1, "Trí lực"), M(1, "Mị lực")];
      return (
        <S Nen={Nha} mo={2} troi={-1}>
          <BangTreo x={1290} y={420}>
            <Bang rong={1010} cao={660}>
              <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
                {([["tay-dam", "1,9", 0.19], ["sach-mo", "1,0", 0.1], ["guong", "0,9", 0.09]] as const).map(([icon, so, p], i) => <HangChiSo key={icon} icon={icon} so={so} p={p * hien(t[i], 0.5)} mo={hien(t[i], 0.2)} cao={140} dai={440} />)}
              </div>
            </Bang>
          </BangTreo>
          <HN co="trung" x={400} lat mat={[[0, "m-tu-dac"], [t[1] + 0.2, "m-khinh-bi"], [t[2] + 0.2, "m-u-am"]]} gocDau={-5 * hien(t[2] + 0.2, 0.4)} />
        </S>
      );
    }}
  </N>
);
const GiaSan: React.FC = () => (
  <N>
    {({ f, hien }) => {
      const p = hien(M(2, "Tài sản"), 0.4);
      return (
        <S Nen={Nha} troi={0} gan={0.7}>
          <BangTreo x={1330} y={300}><Bang rong={600} cao={400}><div style={{ filter: "drop-shadow(0 0 24px #7de8ff)" }}><Do ten="linh-can" rong={250} /></div></Bang></BangTreo>
          <HN co="toan" x={560} lat mat={[[0, "m-lanh-lung"], [M(2, "ba viên"), "m-u-am"]]} />
          <Toi x={1130} y={820} r={900} p={0.72 * p} />
          <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: 0.5 * p }}><path d="M1250 480H1410L1480 910H820z" fill="#bff2ff" style={{ filter: "blur(16px)" }} /></svg>
          {[0, 1, 2].map((i) => <Giua key={i} x={1000 + 125 * i} y={850 + 16 * (i % 2)} xoay={-20 + 24 * i} co={1 + 0.06 * Math.sin(f * 0.2 + i)}><Do ten="linh-thach" rong={115} /></Giua>)}
        </S>
      );
    }}
  </N>
);
const KhoiDoc: React.FC = () => (
  <S Nen={Nha} mo={4} troi={-0.6}><HN co="can" mat="m-meu-mao" gocDau={-4} /><MoHoi x={1290} y={330} tu={dau(3) + 0.3} rong={60} /><MoHoi x={1330} y={300} tu={dau(3) + 1.5} rong={52} /></S>
);
const BaKyNang: React.FC = () => (
  <N>
    {({ f, hien }) => (
      <BangKin tia>
        <div style={{ display: "flex", gap: 90, alignItems: "center", height: 620 }}>
          {([["trong-kiem", "Trọng", 270], ["cau-lua", "Hỏa", 470], ["giay-buoc", "Xuất", 400]] as const).map(([ten, chu, rong], i) => {
            const p = hien(M(4, chu), 0.18, ease.in);
            return <div key={ten} style={{ opacity: p, transform: `translateY(${8 * Math.sin(f * 0.13 + i)}px) scale(${2.4 - 1.4 * p})`, filter: "drop-shadow(0 0 26px #ffe08a)" }}><Do ten={ten} rong={rong} /></div>;
          })}
        </div>
      </BangKin>
    )}
  </N>
);
const TuTai: React.FC = () => (
  <N>
    {({ f, hien }) => {
      const p = hien(M(5, "Tụ"), 0.5);
      return (
        <S Nen={Nha} sang={1 + 0.2 * p}>
          <Tia x={1330} y={390} mau="#ffe07a" p={0.75 * p} f={f} />
          <BangTreo x={1330} y={390}><Bang rong={720} cao={520}><div style={{ transform: `scale(${p}) rotate(${f * 0.8}deg)` }}><Sao rong={330} /></div></Bang></BangTreo>
          <AbsoluteFill style={{ opacity: 0.35 * p, background: "linear-gradient(270deg, rgba(255,205,80,.8), transparent 75%)" }} />
          <HN co="vua" x={480} than="khoanh-tay" mat="m-khinh-bi" />
        </S>
      );
    }}
  </N>
);
const MotVien: React.FC = () => (
  <S Nen={Nha} nen={2.1} tamNen="38% 100%" sang={1.15} troi={0} gan={0.8}><Roi so={1} tu={M(5, "Mỗi canh") + 0.1} trong={0.1} x={[930, 990]} y={[740, 760]} rong={330} giong="mv" /></S>
);
const RoiTrung: React.FC = () => (
  <N>
    {({ t, hien, sau }) => {
      const cham = M(5, "viên hạ") + 0.38;
      const s = t - cham;
      const y = s < 0 ? 150 - 2600 * s * s - 600 * -s : 150 - 420 * s + 1500 * s * s;
      return (
        <S Nen={Nha} mo={1.5} troi={0} gan={0.6}>
          <HN co="vua" mat={[[0, "m-khinh-bi"], [cham, "m-tron-mat"]]} gocDau={sau(cham) ? -5 * (1 - hien(cham, 0.4)) : 0} />
          {y < 1300 ? <Giua x={940 + Math.max(0, s) * 420} y={y} xoay={t * 300}><Do ten="linh-thach" rong={130} /></Giua> : null}
        </S>
      );
    }}
  </N>
);
const DocLaiGiup: React.FC = () => (
  <N>
    {({ f, hien }) => (
      <S Nen={Nha} mo={3} gan={0.5}>
        <BangTreo x={1440} y={360}><Bang rong={640} cao={460}><div style={{ transform: `rotate(${f}deg)` }}><Sao rong={260} /></div></Bang></BangTreo>
        <HN co="can" x={420 + 170 * hien(dau(6), 0.8, ease.inOut)} lat mat="m-cuoi-tit" xoay={5} />
      </S>
    )}
  </N>
);
const DocLan2: React.FC = () => (
  <S Nen={Nha} gan={0.6}><Hat phai p={0.25} /><Roi so={9} tu={dau(7) + 0.1} trong={2.4} x={[1050, 1720]} y={[880, 1000]} rong={125} giong="dl" /><HN x={620} y={1150} cao={1120} than="quay-lung" gocDau={7} /></S>
);
const DuMotTram: React.FC = () => (
  <N>
    {({ f, t, hien, nay }) => {
      const a = M(7, "Tiêu dùng");
      const b = M(7, "có thể");
      const n = 100 * hien(a + 0.4, b - a - 0.4, (x) => x);
      const len = nay(M(7, "nâng cấp"));
      return (
        <S Nen={Nha} mo={2}>
          <BangTreo x={1300} y={400}>
            <Bang rong={1060} cao={690}>
              <div style={{ transform: `scale(${0.75 + 0.35 * len})` }}><Sao rong={270} canh={len > 0.5 ? 8 : 5} /></div>
              <TramVien n={n} o={40} />
            </Bang>
          </BangTreo>
          <HN co="trung" x={380} lat mat={[[0, "m-tron-mat"], [b, "m-vui-ve"]]} />
          {[...Array(12)].map((_, i) => {
            const s = ((t - a) / 0.55 - i / 3) % 4;
            return s > 0 && s < 1 && t < b ? <Giua key={i} x={520 + 620 * s} y={760 - 200 * Math.sin(Math.PI * s) - 160 * s} xoay={f * 14 + i * 40}><Do ten="linh-thach" rong={90} /></Giua> : null;
          })}
        </S>
      );
    }}
  </N>
);
const LonTieng: React.FC = () => <S Nen={Nha} mo={4} troi={-0.6}><HN co="can" x={980} mat={[[0, "m-lanh-lung"], [M(8, "Vừa"), "m-cuoi-tit"]]} gocDau={-3} /><MoHoi x={1310} y={320} tu={M(8, "Vừa")} rong={60} /></S>;

const NhamTinh: React.FC = () => (
  <N>
    {({ f, hien, nay }) => {
      const a = M(9, "Một ngày");
      const n = 1 + 11 * hien(a, M(9, "mười hai viên") - a, (x) => x);
      return (
        <S Nen={Nha} mo={5} sang={0.8}>
          <BongNghi x={1110} y={425} r={[1330, 760]} p={nay(dau(9))} ve={[360, 700]}>
            <NenBang />
            <Giua x={656} y={372}>
              <VongNac so={12} n={n} r={320}><div style={{ transform: `scale(${1 + 0.05 * Math.sin(f * 0.3)})` }}><Do ten="linh-thach" rong={190} /></div></VongNac>
            </Giua>
            {[...Array(12)].map((_, i) => (i < Math.floor(n + 0.01) ? <Giua key={i} x={656 + (i % 2 ? 1 : -1) * (395 + 75 * (Math.floor(i / 2) % 2))} y={165 + 78 * Math.floor(i / 2)}><Do ten="linh-thach" rong={72} /></Giua> : null))}
          </BongNghi>
          <HN x={270} y={1210} cao={800} lat mat="m-cau-co" gocDau={4 * Math.sin(f * 0.12)} />
        </S>
      );
    }}
  </N>
);
const BaTram: React.FC = () => (
  <N>
    {({ hien, rungTu }) => {
      const p = hien(dau(10), 1.6, (x) => x);
      return (
        <S Nen={Nha} troi={0} gan={-0.3} y={rungTu(M(10, "tận"), 14)}>
          <Tia x={960} y={300} mau="#ffe07a" p={0.7} f={60 * p} />
          <Roi so={120} tu={dau(10) - 0.1} trong={1.8} x={[120, 1800]} y={[880, 1090]} rong={120} giong="bt" />
          <HN co="toan" y={1010} than="dang-tay" mat={[[0, "m-tron-mat"], [M(10, "tận"), "m-ngua-mat-cuoi"]]} />
          <Giua x={400} y={1240 - 260 * p}><Do ten="dong-linh-thach" rong={900} /></Giua>
          <Giua x={1520} y={1240 - 270 * p}><Do ten="dong-linh-thach" rong={980} /></Giua>
        </S>
      );
    }}
  </N>
);

const TongMonPhat: React.FC = () => <S Nen={KinhHong} nen={1.55} tamNen="64% 26%" troi={1} gan={0.5}><LaBay so={12} mau="#c9a24a" /></S>;
const MuoiVien: React.FC = () => (
  <N>
    {({ hien, sau }) => {
      const p = hien(M(11, "mười viên") - 0.1, 0.5, ease.inOut);
      const goc = 13 * p;
      const X = (d: number) => 960 + d * Math.cos((goc * Math.PI) / 180);
      const Y = (d: number) => 330 + d * Math.sin((goc * Math.PI) / 180);
      const Dia: React.FC<{ x: number; y: number }> = ({ x, y }) => <g><path d={`M${x} ${y}L${x - 210} ${y + 330}M${x} ${y}L${x + 210} ${y + 330}`} stroke="#3a2a1a" strokeWidth={8} /><path d={`M${x - 250} ${y + 330}H${x + 250}C${x + 210} ${y + 410} ${x - 210} ${y + 410} ${x - 250} ${y + 330}z`} fill="#d9a441" stroke="#1b1b1b" strokeWidth={9} strokeLinejoin="round" /></g>;
      return (
        <S Nen={Nha} mo={7} sang={1.15} troi={0} gan={0.5}>
          <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <path d="M930 1100V300H990V1100z" fill="#8a5a34" stroke="#1b1b1b" strokeWidth={9} />
            <path d={`M${X(-560)} ${Y(-560)}L${X(560)} ${Y(560)}`} stroke="#1b1b1b" strokeWidth={42} strokeLinecap="round" /><path d={`M${X(-560)} ${Y(-560)}L${X(560)} ${Y(560)}`} stroke="#d9a441" strokeWidth={24} strokeLinecap="round" />
            <Dia x={X(-560)} y={Y(-560)} /><Dia x={X(560)} y={Y(560)} />
          </svg>
          {[...Array(10)].map((_, i) => <Giua key={i} x={X(-560) - 150 + 60 * (i % 6) + (i > 5 ? 60 : 0)} y={Y(-560) + (i > 5 ? 262 : 305)}><Do ten="linh-thach" rong={66} /></Giua>)}
          <Giua x={X(560)} y={Y(560) + 178} co={sau(M(11, "mười viên") - 0.1) ? 1 : 0}><Do ten="dong-linh-thach" rong={510} /></Giua>
        </S>
      );
    }}
  </N>
);
const GapBaSau: React.FC = () => <N>{({ f }) => <S Nen={Nha} mo={2} troi={0} gan={0.8}><Cot x={960} chan={1100} rong={760} p={0.85} /><Tia x={960} y={420} mau="#ffe07a" p={0.7} f={f * 2} /><HN co="trung" than="dang-tay" mat="m-ngua-mat-cuoi" gocDau={6} vien /></S>}</N>;
const MuaDan: React.FC = () => (
  <N>
    {({ t }) => (
      <S Nen={DanPhong} gan={0.5}>
        {[...Array(14)].map((_, i) => {
          const s = Math.min(1, Math.max(0, (t - M(12, "Có chừng") - 0.2 - i * 0.17) / 0.6));
          const [x0, y0] = [280 + ((i * 337) % 1360), 260 + ((i * 97) % 260)];
          const [x1, y1] = [(i % 2 ? 1330 : 330) + 105 * ((i >> 1) % 4), 960 - 95 * Math.floor((i >> 1) / 4)];
          return s > 0 ? <Giua key={i} x={x0 + (x1 - x0) * s} y={y0 + (y1 - y0) * s * s - 120 * Math.sin(Math.PI * s)} xoay={(1 - s) * 200}><Do ten="lo-dan" rong={125} /></Giua> : null;
        })}
        <HN co="toan" x={960} than="dang-tay" mat="m-cuoi-tit" gocDau={3} />
      </S>
    )}
  </N>
);
const NhanhHon: React.FC = () => (
  <N>
    {({ f, hien }) => (
      <S Nen={Nha} mo={2} troi={0} gan={0.7}>
        <Tia x={960} y={560} mau="#a5f0ff" p={0.8 * hien(M(12, "tốc độ"), 0.4)} f={f * 2} />
        <LinhKhi x={960} y={960} manh={0.5 + 0.5 * hien(M(12, "tốc độ"), 0.5)} />
        <HN x={960} y={1040} cao={1180} than="ngoi" mat="m-nham" run={0.4} />
        <Giua x={420} y={860}><Do ten="lo-dan" rong={230} /></Giua><Giua x={1520} y={880}><Do ten="lo-dan" rong={200} /></Giua>
      </S>
    )}
  </N>
);
const ConNangCap: React.FC = () => (
  <N>
    {({ f, nay }) => (
      <S troi={0} gan={0.8}>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 78%, #7a5320, #17110d 62%)" }} />
        <Tia x={960} y={830} mau="#ffcf4a" p={0.55} f={f} />
        <HN co="gan" mat="m-cuoi-gian" gocDau={-4} />
        <Toi x={960} y={760} r={1000} p={0.8} />
        <Giua x={960} y={890} co={0.65 + 0.35 * nay(M(13, "nâng cấp"))} xoay={f}><Sao rong={230} canh={8} /></Giua>
      </S>
    )}
  </N>
);
const NgheNham: React.FC = () => <S Nen={Nha} mo={5} nen={1.4} troi={0} gan={1.6}><HN co="dac" x={960} mat="m-cau-co" gocDau={-6} /><Hat p={0.4} /></S>;
const TieuDiA: React.FC = () => (
  <N>
    {({ f }) => (
      <S Nen={Nha} mo={2}>
        <BangTreo x={400} y={360}><Bang rong={660} cao={470}><Do ten="dong-linh-thach" rong={430} /></Bang></BangTreo>
        <HN x={1330} y={1300} cao={1230} than="chi-thang" mat="m-tron-mat" gocDau={3 * Math.sin(f * 0.25)} />
      </S>
    )}
  </N>
);
const DungVay: React.FC = () => {
  const { f } = useNhip();
  const y = useGat(M(15, "Đúng"), 60);
  return <BangKin tia><div style={{ transform: `translateY(${y}px)`, display: "flex", flexDirection: "column", gap: 40, alignItems: "center" }}><div style={{ transform: `rotate(${f}deg)` }}><Sao rong={260} /></div><TramVien n={100} o={66} /></div></BangKin>;
};
const TienDiDanVe: React.FC = () => (
  <N>
    {({ t, f, hien }) => {
      const v = hien(M(16, "đan dược thì"), 0.5);
      return (
        <S Nen={Nha} mo={2}>
          <HN co="trung" x={1010} than="dang-tay" mat={[[0, "m-cau-co"], [M(16, "đan dược thì"), "m-tu-dac"]]} />
          {[...Array(16)].map((_, i) => {
            const s = (t - M(16, "đem") - i * 0.09) / 0.6;
            return s > 0 && s < 1 ? <Giua key={i} x={690 - 800 * s} y={690 - 230 * Math.sin(Math.PI * s) + 24 * (i % 3)} xoay={f * 15 + i * 50}><Do ten="linh-thach" rong={105} /></Giua> : null;
          })}
          <Giua x={2050 - 620 * v} y={650 - 170 * Math.sin(Math.PI * v)} xoay={200 * (1 - v)}><Do ten="lo-dan" rong={260} /></Giua>
        </S>
      );
    }}
  </N>
);
const VanNangCap: React.FC = () => <S Nen={Nha} mo={4} troi={0} gan={1.4}><HN co="can" lat mat={[[0, "m-cau-co"], [M(16, "ngươi vẫn"), "m-tron-mat"]]} /><Hat phai p={0.5} /></S>;
const VanDungVay: React.FC = () => {
  const y = useGat(dau(17) + 0.05, 70);
  return <S Nen={Nha}><BangTreo x={1300} y={390 + y}><Bang rong={760} cao={520}><Sao rong={320} canh={8} /></Bang></BangTreo><HN co="toan" x={470} lat mat="m-tron-mat" /></S>;
};
const NhanLoi: React.FC = () => <S Nen={Nha} gan={0.6}><LaBay so={6} /><HN x={760} y={1190} cao={1160} than="quay-lung" gocDau={3} /></S>;
const TieuCangSom: React.FC = () => (
  <N>
    {({ hien }) => {
      const t = M(18, "tranh thủ");
      return <S Nen={Nha} mo={2} troi={0} gan={0.8}><HN co="trung" than="khoanh-tay" mat={[[0, "m-lanh-lung"], [t + 0.45, "m-cuoi-tit"]]} gocDau={5 * hien(t + 0.45, 0.2)} /><Roi so={36} tu={t + 0.45} trong={2.2} x={[80, 1840]} y={[1010, 1180]} rong={120} giong="cs" /></S>;
    }}
  </N>
);

export const B03 = dongKhoi(K, giong, [
  ["3.01a", "Ký chủ", LyLich], ["3.01b", "Thể chất", BaChiSo], ["3.02", "Linh căn", GiaSan], ["3.03", "Chút gia", KhoiDoc], ["3.04", "Kỹ năng", BaKyNang],
  ["3.05a", "Tụ Tài", TuTai], ["3.05b", "Mỗi canh", MotVien], ["3.05c", "viên hạ", RoiTrung],
  ["3.06", "Phiền", DocLaiGiup], ["3.07a", "Mỗi canh", DocLan2], ["3.07b", "Tiêu dùng", DuMotTram], ["3.08", "Khụ", LonTieng],
  ["3.09", "Một canh giờ", NhamTinh], ["3.10", "Một tháng", BaTram], ["3.11a", "Phải biết", TongMonPhat], ["3.11b", "quy ra", MuoiVien],
  ["3.12a", "Gấp hẳn", GapBaSau], ["3.12b", "Có chừng", MuaDan], ["3.12c", "Đến lúc", NhanhHon], ["3.13", "Quan trọng", ConNangCap],
  ["3.14a", "Khoan", NgheNham], ["3.14b", "Một trăm", TieuDiA], ["3.15", "Đúng vậy", DungVay],
  ["3.16a", "Vậy ta", TienDiDanVe], ["3.16b", "còn thiên", VanNangCap], ["3.17", "Đúng vậy", VanDungVay],
  ["3.18a", "Được", NhanLoi], ["3.18b", "tranh thủ", TieuCangSom],
], [
  [2, "ba viên", impact, 0.35], [4, "Trọng", impact, 0.4, 0.15], [4, "Hỏa", impact, 0.4, 0.15], [4, "Xuất", impact, 0.4, 0.15], [5, "viên hạ", impact, 0.35, 0.38], [7, "nâng cấp", whoosh, 0.35],
  [10, "tận", impact, 0.45], [11, "mười viên", impact, 0.35], [12, "Gấp hẳn", whoosh, 0.4], [13, "nâng cấp", impact, 0.35], [14, "Khoan", impact, 0.35], [18, "tranh thủ", whoosh, 0.3, 0.4],
]);
