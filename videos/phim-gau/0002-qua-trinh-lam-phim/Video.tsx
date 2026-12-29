// Phim gấu 002 "Quá trình làm phim hoạt hình gấu": truyện Vạn Bảo Hệ Thống, cụm B01. Mỗi cảnh dựng đúng cách [x] trong dung-canh.md.
// Mọi mốc lấy từ assets/vo.json theo chữ đang đọc. Đổi lời hoặc giọng: chạy shared/phim/ghep-giong.py, cảnh tự chạy theo.
import { AbsoluteFill, Composition, random } from "remotion";
import impact from "../../../shared/assets/audio/sfx-impact.wav";
import whoosh from "../../../shared/assets/audio/sfx-whoosh.wav";
import { FONT } from "../../../shared/font";
import { ease } from "../../../shared/motion";
import { FPS, May } from "../../../shared/phim/canh";
import kiemTong from "../../../shared/phim/canh/tu-tien/kiem-tong.jpg";
import { BanTan, BongNghi, CaoNhan, DamSoc, DoanLa, GaoCanMat, GiangTran, HaoQuang, LanhNua, MuaBan, Nha, PhiChuCongTu, PhiChuHoVe, PhiChuRaiTien, PhiChuToan, PhiChuToi, Pho, Tia } from "../../../shared/phim/CanhSan";
import { BangHT, type CanhTap, Chu, Dat, Do, GhepTap, Giua, HaNhan, khung, mocTu, NenAnh, Nguoi, Roi, type Tieng, useNhip } from "../../../shared/phim/tap";
import vo from "./assets/vo.json";
import giong from "./assets/vo/B01.m4a";

const { M, dau, het } = mocTu(vo);
const DAI = khung(het(9) + 1.6); // giữ cảnh cổng tông môn 1,6 giây sau câu cuối

const VANG = "sepia(1) saturate(3.2) hue-rotate(-8deg) brightness(1.12)";
const TEN = ["VẠN BẢO", "HỆ THỐNG"];

// ---------- Câu 1 ----------
const MuoiChinNam: React.FC = () => {
  const { f, hien } = useNhip();
  const n = Math.max(1, Math.ceil(19 * hien(0.15, M(1, "chín"), (x) => x)));
  return (
    <May x={10 - 0.6 * f} co={1.02}>
      <Nha />
      <div style={{ position: "absolute", left: 1010, top: 215, width: 560, display: "flex", flexWrap: "wrap", gap: 34, opacity: 0.92 }}>
        {[0, 1, 2, 3].map((c) => (
          <svg key={c} width={112} height={120} viewBox="0 0 112 120" stroke="#e9e4d6" strokeWidth={8} strokeLinecap="round" fill="none">
            {[0, 1, 2, 3].map((i) => (c * 5 + i < n ? <path key={i} d={`M${16 + i * 24} ${14 + (i % 2) * 5}L${12 + i * 24} ${104 - (i % 3) * 4}`} /> : null))}
            {c * 5 + 4 < n ? <path d="M2 92L106 24" /> : null}
          </svg>
        ))}
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 62, lineHeight: 1.2, color: "#e9e4d6", width: "100%" }}>Năm thứ {n}</div>
      </div>
      <Dat x={640} y={1150}>
        <HaNhan cao={1120} than="quay-lung" gocDau={3} />
      </Dat>
    </May>
  );
};

const BanTayVang: React.FC = () => {
  const { f, hien, rungTu } = useNhip();
  const t = M(1, "bàn tay");
  const p = hien(t - 0.1, 0.3);
  return (
    <May co={1.04 - 0.0008 * f} y={rungTu(t + 0.1, 10)}>
      <Nha mo={3} />
      <AbsoluteFill style={{ opacity: p, background: "rgba(255,196,60,.28)" }} />
      <Tia x={1500} y={760} mau="#ffd75e" p={p} f={f} />
      <Dat x={800} y={1880}>
        <HaNhan cao={2000} mat={[[0, "m-u-am"], [t + 0.12, "m-vui-ve"]]} gocDau={-4 * (1 - p)} latDau={f > khung(t - M(1, "cuối")) + 3} />
      </Dat>
      <Giua x={1560 + 900 * (1 - p)} y={800 + 8 * Math.sin(f * 0.2)} lat>
        <Do ten="tay-chia" rong={860} loc={VANG} />
      </Giua>
    </May>
  );
};

const NhinBang: React.FC = () => {
  const { f, hien, sau } = useNhip();
  const quay = M(1, "mấy chữ");
  return (
    <May x={8 - 0.6 * f} co={1.03}>
      <Nha mo={2} />
      <Giua x={1330} y={410} co={0.6 + 0.4 * hien(M(1, "Ấy") + 0.2, 0.25)}>
        <BangHT rong={960} cao={540} dong={TEN} co={150} hien={[hien(quay + 0.1, 0.2), hien(M(1, "bảng"), 0.2)]} sang={0.85 + 0.15 * Math.sin(f * 0.5)}>
          {sau(quay + 0.1) ? null : <div style={{ position: "absolute", inset: 0, display: "flex", gap: 40, alignItems: "center", justifyContent: "center" }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 46, height: 46, borderRadius: "50%", background: "#ffd84a", opacity: Math.floor(f / 5) % 3 === i ? 1 : 0.25 }} />)}</div>}
        </BangHT>
      </Giua>
      <Dat x={440} y={1640}>
        <HaNhan cao={1560} latDau={sau(quay)} mat={[[0, "m-cuoi-tit"], [quay, "m-vui-ve"], [M(1, "hệ thống") + 0.1, "m-ngo-ngac"]]} />
      </Dat>
    </May>
  );
};

const LanhNuaNguoi: React.FC = () => <LanhNua tu={M(1, "lạnh")} />;

// ---------- Câu 2, 3 (Hạ Nhân tự nói) ----------
const DocLai: React.FC = () => {
  const { f } = useNhip();
  return (
    <May co={1.02 + 0.0014 * f}>
      <Nha mo={4} />
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(60,190,255,.5), transparent 60%)" }} />
      <Dat x={1010} y={2010}>
        <HaNhan cao={2250} noi mat="m-khinh-bi" gocDau={-3} />
      </Dat>
    </May>
  );
};

const DuaTaA: React.FC = () => <GaoCanMat tu={M(2, "Ngươi")} />;

const BaVien: React.FC = () => {
  const { f, hien, nay } = useNhip();
  const moc = [M(3, "đúng"), M(3, "ba"), M(3, "viên")];
  const bong = hien(dau(3), 1.8, ease.inOut);
  return (
    <May co={1 + 0.0007 * f}>
      <div style={{ position: "absolute", inset: 0, transform: "scale(2.05) translateY(-333px)", transformOrigin: "42% 1080px" }}>
        <Nha sang={1.25} />
      </div>
      {/* bóng người đội mũ rơm trùm lên từ mép dưới */}
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, filter: "blur(7px)", opacity: 0.62 }}>
        <g fill="#07080c" transform={`translate(960 ${1500 - 720 * bong})`}>
          <ellipse rx={560} ry={150} transform="rotate(-3)" />
          <path d="M-290 -40C-280 -330 280 -330 290 -40z" />
          <circle cx={-330} cy={130} r={95} />
          <circle cx={330} cy={130} r={95} />
          <path d="M-330 60H330L420 900H-420z" />
        </g>
      </svg>
      {moc.map((t, i) => (
        <Giua key={i} x={620 + 340 * i} y={[430, 400, 445][i]} co={1 + 0.22 * Math.sin(Math.PI * hien(t, 0.4, (x) => x))} xoay={[-14, 20, 4][i]}>
          <div style={{ filter: `brightness(${1 + 0.45 * Math.sin(Math.PI * hien(t, 0.4, (x) => x))})` }}>
            <Do ten="linh-thach" rong={190} />
          </div>
        </Giua>
      ))}
      {moc.map((t, i) => (
        <Giua key={`s${i}`} x={620 + 340 * i} y={225} co={nay(t)}>
          <Chu co={110}>{i + 1}</Chu>
        </Giua>
      ))}
    </May>
  );
};

const MoiChon: React.FC = () => {
  const { f, nay } = useNhip();
  const t = M(3, "ngươi");
  return (
    <May x={-0.7 * f} co={1.03}>
      <Nha mo={1.5} />
      <Giua x={1800} y={430} xoay={5}>
        <BangHT rong={760} cao={470} dong={["?"]} co={260} sang={0.7} />
      </Giua>
      <Dat x={800} y={1480}>
        <HaNhan cao={1560} than="dang-tay" latDau noi mat="m-tu-dac" gocDau={4} />
      </Dat>
      {[0, 1, 2].map((i) => (
        <Giua key={i} x={1175 + 100 * i} y={745 - 42 * (i % 2) + 10 * Math.sin(f * 0.14 + i)} co={nay(t + 0.12 * i)} xoay={-12 + 14 * i}>
          <Do ten="linh-thach" rong={100} />
        </Giua>
      ))}
    </May>
  );
};

const NhatBao: React.FC = () => {
  const { f, hien, rungTu } = useNhip();
  const t = M(3, "Nhất");
  const p = hien(t - 0.12, 0.12, ease.in);
  return (
    <May y={rungTu(t, 22)} co={1 + 0.0009 * f}>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 42%, #6a4a7c, #2a1d3a 70%)" }} />
      <Tia x={960} y={430} mau="#c59be8" p={0.8} f={f} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g stroke="#1b1b1b" strokeWidth={8} strokeLinejoin="round">
          <path d="M700 1090V700H1220V1090z" fill="#7d2f33" />
          <path d="M650 640H1270V710H650z" fill="#d9a441" />
        </g>
      </svg>
      <Giua x={960} y={440 + 8 * Math.sin(f * 0.12)}>
        <Do ten="linh-thach" rong={370} />
      </Giua>
      <Giua x={960} y={830} co={2.6 - 1.6 * p} mo={p} xoay={-4}>
        <div style={{ background: "#fbf3dc", border: "9px solid #1b1b1b", borderRadius: 10, padding: "14px 46px", display: "flex", gap: 0, fontFamily: FONT, fontWeight: 900, fontSize: 128, lineHeight: 1.2, color: "#b3261e", whiteSpace: "nowrap" }}>NHẤT BẢO</div>
      </Giua>
    </May>
  );
};

// ---------- Câu 4 ----------
const DiQuaLai: React.FC = () => {
  const { f, hien } = useNhip();
  const quay = khung(1.35);
  const di = (g: number) => (g < quay ? 330 + g * 19 : 330 + quay * 19 - (g - quay) * 15);
  const lat = f < quay;
  const dung = f > khung(M(4, "phát hiện") - dau(4));
  const fd = Math.min(f, khung(M(4, "phát hiện") - dau(4)));
  const x = di(fd);
  const buoc = dung ? 0 : Math.abs(Math.sin(fd * 0.42));
  const xb = di(Math.max(0, fd - 9)) + (lat ? -430 : 430) * (0.75 + 0.25 * hien(dau(4), 0.4));
  return (
    <May co={1.02}>
      <Nha />
      <Giua x={xb} y={470 + 16 * Math.sin(f * 0.16)} co={0.9}>
        <BangHT rong={430} cao={290} dong={TEN} co={66} sang={0.8 + 0.2 * Math.sin(f * 0.4)} />
      </Giua>
      <Dat x={x} y={1030 - 24 * buoc} lat={lat} xoay={dung ? 0 : 3 * Math.sin(fd * 0.42)}>
        <HaNhan cao={880} than="khoanh-tay" latDau={dung} mat={[[0, "m-cau-co"], [M(4, "phát hiện"), "m-mo-gian"]]} />
      </Dat>
    </May>
  );
};

const KhacThuong: React.FC = () => {
  const { f, hien } = useNhip();
  const tai = hien(dau(4) + 2.9, 1.5, ease.inOut);
  return (
    <May x={-10 + 0.7 * f} co={1.03}>
      <Nha mo={2} />
      <Dat x={1450} y={1120}>
        <HaNhan cao={960} than="khoanh-tay" mat="m-khinh-bi" gocDau={-10 * hien(M(4, "khác"), 0.25)} />
      </Dat>
      <Giua x={560} y={440} xoay={-3}>
        <BangHT rong={1080} cao={640} dong={["ĐANG MỞ KHÓA", "PHÚC LỢI…"]} co={112} sang={[1, 0.55, 0.9, 0.7][Math.floor(f / 4) % 4]}>
          <div style={{ width: 800, height: 52, border: "6px solid #58d8ff", borderRadius: 30, padding: 6, display: "flex", gap: 0 }}>
            <div style={{ width: `${8 + 91 * tai}%`, borderRadius: 20, background: "#ffd84a" }} />
          </div>
        </BangHT>
      </Giua>
    </May>
  );
};

// ---------- Câu 5 ----------
const GIO = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
const CanhGio: React.FC = () => {
  const { f } = useNhip();
  const nac = Math.min(11, Math.floor(f / 4.6));
  return (
    <May co={1 + 0.0007 * f}>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 34% 45%, #14577c, #0a1c36 72%)" }} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g transform="translate(610 470)" fontFamily={FONT} fontWeight={900} textAnchor="middle">
          <circle r={400} fill="#0b2745" stroke="#58d8ff" strokeWidth={10} />
          <circle r={250} fill="#103a5e" stroke="#58d8ff" strokeWidth={5} />
          {GIO.map((g, i) => {
            const a = (i * Math.PI) / 6 - Math.PI / 2;
            return (
              <text key={g} x={325 * Math.cos(a)} y={325 * Math.sin(a) + 21} fontSize={i === nac ? 78 : 56} fill={i === nac ? "#ffd84a" : "#8fd9f5"}>{g}</text>
            );
          })}
          <g transform={`rotate(${nac * 30 + 30 * Math.min(1, ((f % 4.6) / 2)) - 30})`}>
            <path d="M-13 40L0 -240L13 40z" fill="#ffd84a" stroke="#1b1b1b" strokeWidth={6} strokeLinejoin="round" />
          </g>
          <circle r={26} fill="#ffd84a" stroke="#1b1b1b" strokeWidth={6} />
        </g>
      </svg>
      <Roi so={12} tu={dau(5)} trong={(12 * 4.6) / 30} x={[1180, 1690]} y={[690, 860]} rong={150} giong="gio" />
      <Giua x={1440} y={250} co={1 + 0.14 * Math.max(0, 1 - (f % 4.6) / 3)}>
        <Chu co={170}>+{nac + 1}</Chu>
      </Giua>
    </May>
  );
};

const HoanTra: React.FC = () => {
  const { hien, sau } = useNhip();
  const tieu = dau(5) + (M(5, "tiêu") - dau(5)) + 0.1;
  const hoan = M(5, "hoàn");
  return (
    <MuaBan tieu={tieu} hoan={hoan}>
      <Giua x={960} y={190} co={hien(tieu, 0.15)}>
        <div style={{ display: "flex", gap: 50 }}>
          <Chu co={110} mau="#ff9d8a">TIÊU 1</Chu>
          {sau(hoan) ? <Chu co={110}>HOÀN 10</Chu> : null}
        </div>
      </Giua>
    </MuaBan>
  );
};

const TamTrang: React.FC = () => {
  const { f, hien, nay } = useNhip();
  const t = M(5, "vui");
  const th = M(5, "nhận");
  const p = hien(M(5, "tâm"), 1.0, ease.inOut);
  return (
    <May x={-12 + 0.6 * f} co={1.03}>
      <Nha mo={2} />
      <Dat x={1440} y={1230}>
        <HaNhan cao={1180} than="khoanh-tay" mat={[[0, "m-lanh-lung"], [M(5, "ngay"), "m-tu-dac"], [t, "m-ngua-mat-cuoi"]]} gocDau={5 * hien(t, 0.2)} />
      </Dat>
      <Roi so={18} tu={th} trong={0.8} x={[1080, 1860]} y={[960, 1060]} rong={105} giong="vui" />
      <Giua x={540} y={430} xoay={-3}>
        <BangHT rong={1000} cao={620} dong={["TÂM TRẠNG", p > 0.5 ? "VUI" : "BÌNH THƯỜNG"]} co={p > 0.5 ? 140 : 118}>
          <div style={{ width: 760, height: 60, border: "6px solid #58d8ff", borderRadius: 34, padding: 6, display: "flex", gap: 0 }}>
            <div style={{ width: `${12 + 87 * p}%`, borderRadius: 24, background: p > 0.5 ? "#ff8a5c" : "#7fb4c9" }} />
          </div>
        </BangHT>
      </Giua>
      <Giua x={860} y={800} co={nay(th)} xoay={-5}>
        <Chu co={120}>+100 LINH THẠCH</Chu>
      </Giua>
    </May>
  );
};

// ---------- Câu 6 (tự nói) ----------
const TaVui: React.FC = () => {
  const { f, hien } = useNhip();
  return (
    <May x={10 - 0.6 * f} co={1.03}>
      <Nha />
      <Giua x={470} y={820}><Do ten="ruong-linh-thach" rong={430} /></Giua>
      <Giua x={1430} y={430 + 12 * Math.sin(f * 0.15)} xoay={3}>
        <BangHT rong={680} cao={430} dong={["^ ^", "+100"]} co={130} />
      </Giua>
      <Dat x={820} y={1090}>
        <HaNhan cao={1010} than="dang-tay" latDau noi mat={[[0, "m-ngo-ngac"], [M(6, "ta vui"), "m-tu-dac"]]} gocDau={3 * hien(M(6, "ta vui"), 0.2)} />
      </Dat>
      <Giua x={1290} y={985}><Do ten="dong-linh-thach" rong={760} /></Giua>
      <Giua x={330} y={1040}><Do ten="dong-linh-thach" rong={560} /></Giua>
    </May>
  );
};

const VongLap: React.FC = () => {
  const { f, t, hien } = useNhip();
  const s = t - M(6, "Thấy");
  const goc = 40 * s + 150 * s * s; // càng nói càng nhanh
  const R = [610, 330];
  const vi = (a: number) => [960 + R[0] * Math.cos((a * Math.PI) / 180), 470 + R[1] * Math.sin((a * Math.PI) / 180)];
  const [a, b] = [vi(180 + goc), vi(goc)];
  return (
    <May co={1.02 + 0.0016 * f}>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #1d6b93, #0a1730 75%)" }} />
      <Tia x={960} y={500} mau="#5fd0ff" p={0.55} f={f * 3} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g transform={`translate(960 470) scale(1 ${R[1] / R[0]}) rotate(${goc})`} fill="none" stroke="#ffd84a" strokeWidth={24} strokeLinecap="round" opacity={0.85}>
          {[0, 180].map((g) => (
            <g key={g} transform={`rotate(${g})`}>
              <path d={`M${R[0] * Math.cos(0.42)} ${R[0] * Math.sin(0.42)}A${R[0]} ${R[0]} 0 0 1 ${R[0] * Math.cos(2.6)} ${R[0] * Math.sin(2.6)}`} />
              <path d="M-50 -46L0 0L-60 34" transform={`translate(${R[0] * Math.cos(2.6)} ${R[0] * Math.sin(2.6)}) rotate(232)`} />
            </g>
          ))}
        </g>
      </svg>
      <Dat x={960} y={1540}>
        <HaNhan cao={1540} noi mat={[[0, "m-ngo-ngac"], [M(6, "ngươi lại"), "m-tron-mat"]]} gocDau={3 * Math.sin(s * 6) * hien(M(6, "ngươi lại"), 0.3)} />
      </Dat>
      <Giua x={a[0]} y={a[1]}><Chu co={150} mau="#ff9d6b">VUI</Chu></Giua>
      <Giua x={b[0]} y={b[1]}><Chu co={96} mau="#8fe3ff">LINH THẠCH</Chu></Giua>
      <Roi so={22} tu={M(6, "ngươi lại")} trong={1.3} x={[60, 1860]} y={[1300, 1500]} rong={110} giong="lap" />
    </May>
  );
};

// ---------- Câu 7 ----------
const ThuyenToi: React.FC = () => <PhiChuToi tu={dau(7) + 0.1} />;

const QuyCongTu: React.FC = () => <PhiChuCongTu lo={M(7, "thần bí")} />;

const HoDao: React.FC = () => <PhiChuHoVe vao={M(7, "có hộ")} mat={[[0, "thuong"], [M(7, "theo"), "gian"]]} />;

const RaiTien: React.FC = () => <PhiChuRaiTien tu={M(7, "ra tay")} />;

// ---------- Câu 8 ----------
const ChuBanTan: React.FC = () => <BanTan doan={M(8, "đoán")} />;

const AnThe: React.FC = () => <DoanLa luc={M(8, "là truyền")}><CaoNhan tia={M(8, "tông")} /></DoanLa>;

const DichTu: React.FC = () => {
  const { f, nay, hien } = useNhip();
  const ghe = hien(M(8, "lại bảo"), 0.3);
  return (
    <May x={10 - 0.6 * f} co={1.03}>
      <Pho mo={1.5} />
      {[180, 1010, 1750].map((x, i) => (
        <Giua key={x} x={x} y={730} lat={i === 0}><Do ten={i === 1 ? "nom-thi-tham" : "nom-soc"} rong={i === 1 ? 300 : 210} /></Giua>
      ))}
      <Dat x={640 + 50 * ghe} y={1410} vai xoay={3 * ghe}><Nguoi ten="ba-chu-quan" cao={1120} mat="cuoi" lat /></Dat>
      <Dat x={1290} y={1400} vai><Nguoi ten="hong-y" cao={1130} mat={[[0, "khinh"], [M(8, "đại năng"), "hoang"]]} /></Dat>
      <BongNghi x={975} y={225} r={[720, 400]} p={nay(M(8, "đích tử"))} ve={[715, 500]}>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #e8b04c, #6d3a1c 85%)" }} />
        <Dat x={440} y={900} vai><Nguoi ten="nguyen-anh" cao={860} mat="thuong" /></Dat>
        <Dat x={190} y={400}><HaNhan cao={330} than="khoanh-tay" mat="m-tu-dac" /></Dat>
      </BongNghi>
    </May>
  );
};

const CangDon: React.FC = () => <DamSoc keo={M(8, "Thậm")} soc={M(8, "nghi ngờ")} />;

const TrichTien: React.FC = () => <GiangTran tu={M(8, "trích")} mat="m-nham-mat" />;

// ---------- Câu 9 ----------
const PHUT = 9; // khung hào quang tắt
const NamAy: React.FC = () => {
  const { f } = useNhip();
  const sang = f < PHUT ? (f > 4 && f % 2 ? 0.35 : 1) : 0;
  return (
    <May co={1.03 - 0.0006 * f}>
      <Nha mo={3} />
      <AbsoluteFill style={{ opacity: sang, background: "radial-gradient(circle at 50% 45%, #fff1b8, #c98a2c 85%)" }} />
      <HaoQuang x={960} y={440} r={520} p={sang} />
      <Dat x={960} y={1870}>
        <HaNhan cao={2050} than="dang-tay" mat={sang ? "m-nham-mat" : [[0, "m-ngo-ngac"], [M(9, "trích"), "m-u-am"]]} gocDau={sang ? 3 : -2} />
      </Dat>
      {/* giọt nước từ mái dột rơi trúng mũ */}
      {f > PHUT + 6 ? (
        <Giua x={1100} y={-40 + ((f - PHUT - 6) % 22) * 26} mo={((f - PHUT - 6) % 22) * 26 < 130 ? 1 : 0}>
          <svg width={40} height={60} viewBox="0 0 40 60"><path d="M20 3C32 24 37 33 37 41A17 17 0 0 1 3 41C3 33 8 24 20 3z" fill="#9fd4ee" stroke="#1b1b1b" strokeWidth={4} /></svg>
        </Giua>
      ) : null}
    </May>
  );
};

const TamNguyen: React.FC = () => {
  const { f, hien } = useNhip();
  const p = hien(M(9, "chỉ"), 1, ease.out);
  return (
    <May co={1.02 + 0.0016 * f}>
      <div style={{ position: "absolute", inset: 0, transform: "scale(1.9)", transformOrigin: "96% 58%" }}><Nha mo={2.5} sang={1.1} /></div>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 74% 42%, rgba(255,178,70,.45), transparent 60%)" }} />
      <Giua x={690} y={620 - 50 * p + 5 * Math.sin(f * 0.15)}><Do ten="tay-ba-vien" rong={1400} /></Giua>
    </May>
  );
};

const NgoaiMon: React.FC = () => {
  const { f, hien } = useNhip();
  const ten = hien(M(9, "Kinh"), 0.4);
  const dai = DAI / FPS - M(9, "Được");
  return (
    <May co={1.04 + 0.05 * hien(M(9, "Được"), dai, ease.inOut)} tam={[1255, 330]}>
      <NenAnh src={kiemTong} dat={0.66} />
      {/* tên tông môn trên biển cổng: tâm biển ở (965, 308) của ảnh gốc */}
      <Giua x={965 * 1.5 - 192} y={308 * 1.5 + 860 - 0.66 * 1536} mo={ten}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 35, lineHeight: 1.18, textAlign: "center", whiteSpace: "nowrap", color: "#4a1512" }}>KINH HỒNG<br />KIẾM TÔNG</div>
      </Giua>
      {[...Array(9)].map((_, i) => (
        <Giua key={i} x={2000 - ((random(`lx${i}`) * 2200 + f * (9 + 5 * random(`lv${i}`))) % 2200)} y={random(`ly${i}`) * 760 + 60 * Math.sin(f * 0.06 + i)} xoay={f * 5 + i * 40}>
          <svg width={34} height={18} viewBox="0 0 34 18"><path d="M1 9C9 -2 25 -2 33 9C25 20 9 20 1 9z" fill="#6f8a5a" stroke="#24301f" strokeWidth={2} /></svg>
        </Giua>
      ))}
      <Dat x={880} y={1110}><HaNhan cao={960} than="quay-lung" gocDau={5 * hien(M(9, "Được"), 0.6)} /></Dat>
    </May>
  );
};

const CANH: CanhTap[] = [
  { ten: "1.1 Mười chín năm", tu: 0, Hinh: MuoiChinNam },
  { ten: "1.2 Bàn tay vàng", tu: M(1, "cuối"), Hinh: BanTayVang },
  { ten: "1.3 Nhìn bảng", tu: M(1, "Ấy"), Hinh: NhinBang },
  { ten: "1.4 Lạnh nửa người", tu: M(1, "hắn"), Hinh: LanhNuaNguoi },
  { ten: "2.1 Vạn Bảo Hệ Thống", tu: dau(2) - 0.15, Hinh: DocLai },
  { ten: "2.2 Đùa ta à", tu: M(2, "Ngươi"), Hinh: DuaTaA },
  { ten: "3.1 Ba viên", tu: dau(3) - 0.15, Hinh: BaVien },
  { ten: "3.2 Mời chọn", tu: M(3, "Nào"), Hinh: MoiChon },
  { ten: "3.3 Nhất Bảo", tu: M(3, "chúng"), Hinh: NhatBao },
  { ten: "4.1 Ít lâu sau", tu: dau(4) - 0.1, Hinh: DiQuaLai },
  { ten: "4.2 Khác thường", tu: M(4, "cái hệ"), Hinh: KhacThuong },
  { ten: "5.1 Mỗi canh giờ", tu: dau(5) - 0.1, Hinh: CanhGio },
  { ten: "5.2 Hoàn trả", tu: M(5, "tiêu"), Hinh: HoanTra },
  { ten: "5.3 Tâm trạng", tu: M(5, "Thậm"), Hinh: TamTrang },
  { ten: "6.1 Ta vui", tu: dau(6) - 0.15, Hinh: TaVui },
  { ten: "6.2 Vòng lặp", tu: M(6, "Thấy"), Hinh: VongLap },
  { ten: "7.1 Phi chu tới", tu: dau(7) - 0.15, Hinh: ThuyenToi },
  { ten: "7.2 Quý công tử", tu: M(7, "một vị"), Hinh: QuyCongTu },
  { ten: "7.3 Hộ đạo nhân", tu: M(7, "Ra ngoài"), Hinh: HoDao },
  { ten: "7.4 Phi chu đỉnh cấp", tu: M(7, "cưỡi"), Hinh: PhiChuToan },
  { ten: "7.5 Hào phóng", tu: M(7, "ra tay"), Hinh: RaiTien },
  { ten: "8.1 Bàn tán", tu: dau(8) - 0.1, Hinh: ChuBanTan },
  { ten: "8.2 Ẩn thế", tu: M(8, "là truyền"), Hinh: AnThe },
  { ten: "8.3 Đích tử", tu: M(8, "Có người lại"), Hinh: DichTu },
  { ten: "8.4 Càng đồn càng quá", tu: M(8, "Thậm"), Hinh: CangDon },
  { ten: "8.5 Trích tiên", tu: M(8, "trích"), Hinh: TrichTien },
  { ten: "9.1 Năm ấy", tu: dau(9) - 0.2, Hinh: NamAy },
  { ten: "9.2 Tâm nguyện", tu: M(9, "chỉ"), Hinh: TamNguyen },
  { ten: "9.3 Ngoại môn", tu: M(9, "Được"), Hinh: NgoaiMon },
];
const TIENG: Tieng[] = [
  { t: M(1, "bàn tay") - 0.15, am: whoosh, to: 0.45 },
  { t: M(1, "hệ thống"), am: impact, to: 0.35 },
  { t: M(2, "Ngươi"), am: impact, to: 0.35 },
  { t: M(3, "Nhất"), am: impact, to: 0.5 },
  { t: M(5, "hoàn"), am: impact, to: 0.35 },
  { t: M(5, "nhận"), am: impact, to: 0.3 },
  { t: dau(7), am: whoosh, to: 0.45 },
  { t: M(7, "ra tay") - 0.05, am: whoosh, to: 0.5 },
  { t: M(8, "nghi ngờ"), am: impact, to: 0.35 },
  { t: M(8, "trích"), am: whoosh, to: 0.35 },
  { t: dau(9) - 0.2 + PHUT / FPS, am: impact, to: 0.45 },
];

const Phim: React.FC = () => <GhepTap canh={CANH} vo={vo} noi={[2, 3, 6]} giong={giong} tieng={TIENG} dai={DAI} />;
export const VideoQuaTrinhLamPhim: React.FC = () => <Composition id="qua-trinh-lam-phim-youtube" component={Phim} durationInFrames={DAI} fps={FPS} width={1920} height={1080} />;
