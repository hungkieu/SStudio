// B01 dựng lại theo nhận xét ở phim 0002: không chữ thừa, bảng font chuẩn, chữ Trung cho tên riêng, mặt cùng phía đầu, nền sáng
import { AbsoluteFill } from "remotion";
import impact from "../../../shared/assets/audio/sfx-impact.wav";
import whoosh from "../../../shared/assets/audio/sfx-whoosh.wav";
import { ease } from "../../../shared/motion";
import { May } from "../../../shared/phim/canh";
import { Bang, BangKin, BangTreo, BanTan, BongNghi, CaoNhan, DamSoc, DoanLa, GaoCanMat, GiangTran, HaoQuang, Hat, HN, KinhHong, LaBay, LanhNua, MuaBan, N, Nha, PhiChuCongTu, PhiChuHoVe, PhiChuRaiTien, PhiChuToan, PhiChuToi, Pho, S, TEN_HT, Tia, Vach, VP, VuiCoThuong } from "../../../shared/phim/CanhSan";
import { FONT_HAN } from "../../../shared/phim/font";
import { Do, Giua, khung, Roi } from "../../../shared/phim/tap";
import giong from "./assets/vo/B01.m4a";
import { dongKhoi, locKhoi } from "./khoi";

const K = locKhoi("B01");
const { M, dau } = K;
const VANG = "sepia(1) saturate(3.2) hue-rotate(-8deg) brightness(1.12)";
// Ba chấm chờ trên bảng
const Cham: React.FC<{ co?: number }> = ({ co = 46 }) => <N>{({ f }) => <div style={{ display: "flex", gap: co * 0.9 }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: co, height: co, borderRadius: "50%", background: "#ffd84a", opacity: Math.floor(f / 6) % 3 === i ? 1 : 0.25 }} />)}</div>}</N>;

const MuoiChinNam: React.FC = () => (
  <N>{({ hien }) => <S Nen={Nha}><Vach n={Math.max(1, Math.ceil(19 * hien(0.15, M(1, "chín"), (x) => x)))} /><HN x={640} y={1150} cao={1120} than="quay-lung" gocDau={3} /></S>}</N>
);
const BanTayVang: React.FC = () => (
  <N>
    {({ f, hien }) => {
      const t = M(1, "bàn tay");
      const p = hien(t - 0.1, 0.3);
      return (
        <S Nen={Nha} mo={3} troi={0} gan={0.8}>
          <AbsoluteFill style={{ opacity: p, background: "rgba(255,196,60,.28)" }} />
          <Tia x={1500} y={760} mau="#ffd75e" p={p} f={f} />
          <HN co="can" x={800} lat mat={[[0, "m-u-am"], [t + 0.12, "m-vui-ve"]]} gocDau={-4 * (1 - p)} />
          <Giua x={1560 + 900 * (1 - p)} y={800 + 8 * Math.sin(f * 0.2)} lat><Do ten="tay-chia" rong={860} loc={VANG} /></Giua>
        </S>
      );
    }}
  </N>
);
const NhinBang: React.FC = () => (
  <N>
    {({ f, hien, sau }) => {
      const q = M(1, "mấy chữ");
      return (
        <S Nen={Nha} mo={2}>
          <BangTreo x={1330} y={410} tu={M(1, "Ấy") + 0.1}>
            <Bang rong={960} cao={540} co={152} dong={sau(q + 0.1) ? TEN_HT : []} hien={[hien(q + 0.1, 0.2), hien(M(1, "bảng"), 0.2)]} sang={0.85 + 0.15 * Math.sin(f * 0.5)}>{sau(q + 0.1) ? null : <Cham />}</Bang>
          </BangTreo>
          <HN co="gan" x={440} lat mat={[[0, "m-cuoi-tit"], [q, "m-vui-ve"], [M(1, "hệ thống") + 0.1, "m-tron-mat"]]} />
        </S>
      );
    }}
  </N>
);
const LanhNuaNguoi: React.FC = () => <LanhNua tu={M(1, "lạnh")} />;

const DocLai: React.FC = () => <S Nen={Nha} mo={4} troi={0} gan={1.4}><Hat /><HN co="can" x={1010} mat="m-khinh-bi" gocDau={-3} /></S>;
const DuaTaA: React.FC = () => <GaoCanMat tu={M(2, "Ngươi")} mat="m-gian" />;

const BaVien: React.FC = () => (
  <N>
    {({ f, hien }) => {
      const bong = hien(dau(3), 1.8, ease.inOut);
      return (
        <May co={1 + 0.0007 * f}>
          <div style={{ position: "absolute", inset: 0, transform: "scale(2.05) translateY(-333px)", transformOrigin: "42% 1080px" }}><Nha sang={1.25} /></div>
          <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, filter: "blur(7px)", opacity: 0.55 }}>
            <g fill="#07080c" transform={`translate(960 ${1500 - 720 * bong})`}><ellipse rx={560} ry={150} transform="rotate(-3)" /><path d="M-290 -40C-280 -330 280 -330 290 -40z" /><circle cx={-330} cy={130} r={95} /><circle cx={330} cy={130} r={95} /><path d="M-330 60H330L420 900H-420z" /></g>
          </svg>
          {["đúng", "ba", "viên"].map((c, i) => {
            const p = Math.sin(Math.PI * hien(M(3, c), 0.4, (x) => x));
            return <Giua key={c} x={620 + 340 * i} y={[430, 400, 445][i]} co={1 + 0.22 * p} xoay={[-14, 20, 4][i]}><div style={{ filter: `brightness(${1 + 0.45 * p})` }}><Do ten="linh-thach" rong={210} /></div></Giua>;
          })}
        </May>
      );
    }}
  </N>
);
const MoiChon: React.FC = () => (
  <N>
    {({ f, nay }) => (
      <S Nen={Nha} mo={1.5}>
        <BangTreo x={1560} y={380} xoay={4}><Bang rong={620} cao={400} sang={0.8}><Cham co={56} /></Bang></BangTreo>
        <HN x={760} y={1480} cao={1560} than="dang-tay" latDau mat="m-tu-dac" gocDau={4} />
        {[0, 1, 2].map((i) => <Giua key={i} x={1150 + 125 * i} y={790 - 42 * (i % 2) + 10 * Math.sin(f * 0.14 + i)} co={nay(M(3, "ngươi") + 0.12 * i)} xoay={-12 + 14 * i}><Do ten="linh-thach" rong={130} /></Giua>)}
      </S>
    )}
  </N>
);
const NhatBao: React.FC = () => (
  <N>
    {({ f, hien, rungTu }) => {
      const t = M(3, "Nhất");
      const p = hien(t - 0.12, 0.12, ease.in);
      return (
        <May y={rungTu(t, 22)} co={1 + 0.0009 * f}>
          <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 42%, #8a62a0, #3a2850 75%)" }} />
          <Tia x={960} y={430} mau="#d9b4f5" p={0.8} f={f} />
          <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <g stroke="#1b1b1b" strokeWidth={8} strokeLinejoin="round"><path d="M620 1090V690H1300V1090z" fill="#8f3a3c" /><path d="M560 620H1360V700H560z" fill="#d9a441" /></g>
          </svg>
          <Giua x={960} y={400 + 8 * Math.sin(f * 0.12)}><Do ten="linh-thach" rong={380} /></Giua>
          <Giua x={960} y={815} co={2.2 - 1.2 * p} mo={p}>
            <div style={{ background: "#d9a441", border: "9px solid #1b1b1b", borderRadius: 14, padding: "4px 50px", display: "flex", gap: 0, fontFamily: FONT_HAN, fontWeight: 700, fontSize: 124, lineHeight: 1.2, color: "#4a1512", whiteSpace: "nowrap" }}>一寶</div>
          </Giua>
        </May>
      );
    }}
  </N>
);

const DiQuaLai: React.FC = () => (
  <N>
    {({ f, hien }) => {
      const q = khung(1.35);
      const di = (g: number) => (g < q ? 330 + g * 19 : 330 + q * 19 - (g - q) * 15);
      const het = khung(M(4, "phát hiện") - dau(4));
      const dung = f > het;
      const fd = Math.min(f, het);
      const lat = fd < q;
      const xb = di(Math.max(0, fd - 9)) + (lat ? -430 : 430) * (0.75 + 0.25 * hien(dau(4), 0.4));
      return (
        <May co={1.02}>
          <Nha />
          <Giua x={xb} y={470 + 16 * Math.sin(f * 0.16)} co={0.9}><Bang rong={430} cao={290} dong={TEN_HT} co={68} sang={0.8 + 0.2 * Math.sin(f * 0.4)} /></Giua>
          <HN x={di(fd)} y={1030 - (dung ? 0 : 24 * Math.abs(Math.sin(fd * 0.42)))} cao={880} lat={lat} xoay={dung ? 0 : 3 * Math.sin(fd * 0.42)} than="khoanh-tay" latDau={dung} mat={[[0, "m-cau-co"], [M(4, "phát hiện"), "m-tron-mat"]]} />
        </May>
      );
    }}
  </N>
);
const KhacThuong: React.FC = () => (
  <N>
    {({ f, hien }) => (
      <S Nen={Nha} mo={2} troi={-1}>
        <HN x={1450} y={1120} cao={960} than="khoanh-tay" mat="m-khinh-bi" gocDau={-10 * hien(M(4, "khác"), 0.25)} />
        <BangTreo x={600} y={420} xoay={-3}>
          <Bang rong={980} cao={620} sang={[1, 0.55, 0.9, 0.7][Math.floor(f / 4) % 4]}>
            <div style={{ filter: `brightness(${0.12 + 0.88 * hien(M(4, "khác"), 0.5)})` }}><Do ten="ruong-linh-thach" rong={440} /></div>
            <div style={{ width: 760, height: 50, border: "6px solid #58d8ff", borderRadius: 30, padding: 6, display: "flex", gap: 0 }}><div style={{ width: `${8 + 91 * hien(dau(4) + 2.9, 1.5, ease.inOut)}%`, borderRadius: 20, background: "#ffd84a" }} /></div>
          </Bang>
        </BangTreo>
      </S>
    )}
  </N>
);

const GIO = "子丑寅卯辰巳午未申酉戌亥";
const CanhGio: React.FC = () => (
  <N>
    {({ f }) => {
      const nac = Math.min(11, Math.floor(f / 4.6));
      return (
        <BangKin>
          <div style={{ position: "absolute", inset: 0 }}>
            <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
              <g transform="translate(610 470)" fontFamily={FONT_HAN} fontWeight={700} textAnchor="middle">
                <circle r={400} fill="#0b2745" stroke="#58d8ff" strokeWidth={10} /><circle r={250} fill="#103a5e" stroke="#58d8ff" strokeWidth={5} />
                {[...GIO].map((g, i) => <text key={g} x={325 * Math.cos((i * Math.PI) / 6 - Math.PI / 2)} y={325 * Math.sin((i * Math.PI) / 6 - Math.PI / 2) + 26} fontSize={i === nac ? 98 : 72} fill={i === nac ? "#ffd84a" : "#8fd9f5"}>{g}</text>)}
                <g transform={`rotate(${nac * 30 + 30 * Math.min(1, (f % 4.6) / 2) - 30})`}><path d="M-13 40L0 -240L13 40z" fill="#ffd84a" stroke="#1b1b1b" strokeWidth={6} strokeLinejoin="round" /></g>
                <circle r={26} fill="#ffd84a" stroke="#1b1b1b" strokeWidth={6} />
              </g>
            </svg>
            <Roi so={12} tu={dau(5)} trong={(12 * 4.6) / 30} x={[1180, 1690]} y={[560, 830]} rong={170} giong="gio" />
          </div>
        </BangKin>
      );
    }}
  </N>
);
const HoanTra: React.FC = () => <MuaBan tieu={M(5, "tiêu") + 0.1} hoan={M(5, "hoàn")} />;
const TamTrang: React.FC = () => <VuiCoThuong cuoi={[M(5, "vui"), M(5, "nhận")]} />;

const TaVui: React.FC = () => (
  <S Nen={Nha}>
    <Giua x={470} y={820}><Do ten="ruong-linh-thach" rong={430} /></Giua>
    <BangTreo x={1430} y={400} xoay={3}><Bang rong={620} cao={400}><Do ten="linh-thach" rong={210} /></Bang></BangTreo>
    <HN co="vua" x={820} than="dang-tay" latDau mat={[[0, "m-tron-mat"], [M(6, "ta vui"), "m-tu-dac"]]} />
    <Giua x={1290} y={985}><Do ten="dong-linh-thach" rong={760} /></Giua>
    <Giua x={330} y={1040}><Do ten="dong-linh-thach" rong={560} /></Giua>
  </S>
);
const VongLap: React.FC = () => (
  <N>
    {({ f, t }) => {
      const s = t - M(6, "Thấy");
      const goc = 40 * s + 150 * s * s; // càng nói càng nhanh
      const vi = (a: number): [number, number] => [960 + 640 * Math.cos((a * Math.PI) / 180), 430 + 280 * Math.sin((a * Math.PI) / 180)];
      const [a, b] = [vi(180 + goc), vi(goc)];
      return (
        <May co={1.02 + 0.0016 * f}>
          <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #2a84b3, #123a63 78%)" }} />
          <Tia x={960} y={500} mau="#5fd0ff" p={0.55} f={f * 3} />
          <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}><ellipse cx={960} cy={430} rx={640} ry={280} fill="none" stroke="#ffd84a" strokeWidth={22} strokeLinecap="round" strokeDasharray="600 160" strokeDashoffset={-goc * 9} opacity={0.85} /></svg>
          <Giua x={a[0]} y={a[1]}>
            <div style={{ width: 290, height: 290, borderRadius: "50%", border: "9px solid #1b1b1b", background: "#ffb27a", overflow: "hidden", position: "relative" }}><HN x={140} y={560} cao={600} mat="m-cuoi-tit" /></div>
          </Giua>
          <Giua x={b[0]} y={b[1]}><Do ten="linh-thach" rong={250} /></Giua>
          <Roi so={22} tu={M(6, "ngươi lại")} trong={1.3} x={[60, 1860]} y={[1300, 1500]} rong={110} giong="lap" />
          <HN co="gan" mat={[[0, "m-khinh-bi"], [M(6, "ngươi lại"), "m-tron-mat"]]} gocDau={3 * Math.sin(s * 6)} />
        </May>
      );
    }}
  </N>
);

const ThuyenToi: React.FC = () => <PhiChuToi tu={dau(7) + 0.1} sang={1.4} />;
const QuyCongTu: React.FC = () => <PhiChuCongTu lo={M(7, "thần bí")} sang={1.6} />;
const HoDao: React.FC = () => <PhiChuHoVe vao={M(7, "có hộ")} mat={[[0, "thuong"], [M(7, "theo"), "gian"]]} sang={1.4} />;
const ThuyenToan: React.FC = () => <PhiChuToan sang={1.4} />;
const RaiTien: React.FC = () => <PhiChuRaiTien tu={M(7, "ra tay")} />;

const ChuBanTan: React.FC = () => <BanTan doan={M(8, "đoán")} />;
const AnThe: React.FC = () => <DoanLa luc={M(8, "là truyền")}><CaoNhan tia={M(8, "tông")} /></DoanLa>;
const DichTu: React.FC = () => (
  <N>
    {({ nay, hien }) => (
      <S Nen={Pho} mo={1.5}>
        {[180, 1010, 1750].map((x, i) => <Giua key={x} x={x} y={730} lat={i === 0}><Do ten={i === 1 ? "nom-thi-tham" : "nom-soc"} rong={i === 1 ? 300 : 210} /></Giua>)}
        <VP ten="ba-chu-quan" x={640 + 50 * hien(M(8, "lại bảo"), 0.3)} y={1410} cao={1120} mat="cuoi" lat />
        <VP ten="hong-y" x={1290} y={1400} cao={1130} mat={[[0, "khinh"], [M(8, "đại năng"), "hoang"]]} />
        <BongNghi x={975} y={225} r={[720, 400]} p={nay(M(8, "đích tử"))} ve={[715, 500]}>
          <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #f0bf62, #a0602c 90%)" }} />
          <VP ten="nguyen-anh" x={440} y={900} cao={860} /><HN x={190} y={400} cao={330} than="khoanh-tay" mat="m-tu-dac" />
        </BongNghi>
      </S>
    )}
  </N>
);
const CangDon: React.FC = () => <DamSoc keo={M(8, "Thậm")} soc={M(8, "nghi ngờ")} />;
const TrichTien: React.FC = () => <GiangTran tu={M(8, "trích")} mat="m-nham" />;

const PHUT = 9; // khung hào quang tắt
const NamAy: React.FC = () => (
  <N>
    {({ f }) => {
      const sang = f < PHUT ? (f > 4 && f % 2 ? 0.35 : 1) : 0;
      const g = f - PHUT - 6;
      const yg = -40 + (((g % 22) + 22) % 22) * 26;
      return (
        <S Nen={Nha} mo={3} troi={0} gan={-0.6}>
          <AbsoluteFill style={{ opacity: sang, background: "radial-gradient(circle at 50% 45%, #fff1b8, #c98a2c 85%)" }} />
          <HaoQuang x={960} y={440} r={520} p={sang} />
          <HN co="can" than="dang-tay" mat={sang ? "m-nham" : [[0, "m-tron-mat"], [M(9, "trích"), "m-u-am"]]} gocDau={sang ? 3 : -2} />
          {g > 0 ? <Giua x={1100} y={yg} mo={yg < 90 ? 1 : 0}><svg width={40} height={60} viewBox="0 0 40 60"><path d="M20 3C32 24 37 33 37 41A17 17 0 0 1 3 41C3 33 8 24 20 3z" fill="#9fd4ee" stroke="#1b1b1b" strokeWidth={4} /></svg></Giua> : null}
        </S>
      );
    }}
  </N>
);
const TamNguyen: React.FC = () => (
  <N>
    {({ f, hien }) => (
      <S Nen={Nha} mo={2.5} sang={1.1} nen={1.9} tamNen="96% 58%" troi={0} gan={1.6}>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 74% 42%, rgba(255,178,70,.45), transparent 60%)" }} />
        <Giua x={690} y={620 - 50 * hien(M(9, "chỉ"), 1) + 5 * Math.sin(f * 0.15)}><Do ten="tay-ba-vien" rong={1400} /></Giua>
      </S>
    )}
  </N>
);
const NgoaiMon: React.FC = () => (
  <N>
    {({ f, hien }) => (
      <May co={1.04 + 0.0009 * f} tam={[1255, 330]}>
        <KinhHong /><LaBay />
        <HN x={880} y={1110} cao={960} than="quay-lung" gocDau={5 * hien(M(9, "Được"), 0.6)} />
      </May>
    )}
  </N>
);

export const B01 = dongKhoi(K, giong, [
  ["1.01a", "Hạ Nhân", MuoiChinNam], ["1.01b", "cuối", BanTayVang], ["1.01c", "Ấy", NhinBang], ["1.01d", "hắn", LanhNuaNguoi],
  ["1.02a", "Vạn", DocLai], ["1.02b", "Ngươi", DuaTaA],
  ["1.03a", "Toàn", BaVien], ["1.03b", "Nào", MoiChon], ["1.03c", "chúng", NhatBao],
  ["1.04a", "Có điều", DiQuaLai], ["1.04b", "cái hệ", KhacThuong],
  ["1.05a", "Mỗi", CanhGio], ["1.05b", "tiêu", HoanTra], ["1.05c", "Thậm", TamTrang],
  ["1.06a", "Ngươi", TaVui], ["1.06b", "Thấy", VongLap],
  ["1.07a", "Từ", ThuyenToi], ["1.07b", "một vị", QuyCongTu], ["1.07c", "Ra ngoài", HoDao], ["1.07d", "cưỡi", ThuyenToan], ["1.07e", "ra tay", RaiTien],
  ["1.08a", "Có người", ChuBanTan], ["1.08b", "là truyền", AnThe], ["1.08c", "Có người lại", DichTu], ["1.08d", "Thậm", CangDon], ["1.08e", "trích", TrichTien],
  ["1.09a", "Còn", NamAy], ["1.09b", "chỉ", TamNguyen], ["1.09c", "Được", NgoaiMon],
], [
  [1, "bàn tay", whoosh, 0.45, -0.15], [1, "hệ thống", impact, 0.35], [2, "Ngươi", impact, 0.35], [3, "Nhất", impact, 0.5], [5, "hoàn", impact, 0.35], [5, "nhận", impact, 0.3],
  [7, "Từ", whoosh, 0.45], [7, "ra tay", whoosh, 0.5, -0.05], [8, "nghi ngờ", impact, 0.35], [8, "trích", whoosh, 0.35], [9, "Còn", impact, 0.45, 0.2],
], 1.6);
