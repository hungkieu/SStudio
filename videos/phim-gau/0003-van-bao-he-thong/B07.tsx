// B07: đọc sách. Nhà nghèo ban ngày. Mỗi cảnh dựng đúng cách [x] trong dung-canh.md
import { AbsoluteFill, random } from "remotion";
import impact from "../../../shared/assets/audio/sfx-impact.wav";
import whoosh from "../../../shared/assets/audio/sfx-whoosh.wav";
import { ease } from "../../../shared/motion";
import { Bang, BangKin, BangNhiemVu, BangTreo, BaoCong, BienMay, BongNghi, Cau, Cot, CuoiLung, HangChiSo, Hat, HN, KinhHong, LaBay, LinhKhi, Loe, MayTruoc, MoHoi, N, NamDam, NhaNgay, QuayQuanh, S, Tia, Trang, TrangGan, VP } from "../../../shared/phim/CanhSan";
import { CHU_SACH, FONT_HAN } from "../../../shared/phim/font";
import { Do, Giua, Toi } from "../../../shared/phim/tap";
import giong from "./assets/vo/B07.m4a";
import { dongKhoi, locKhoi } from "./khoi";

const K = locKhoi("B07");
const { M, dau } = K;

const SuyRa: React.FC = () => (
  <N>{({ f, nay }) => <S Nen={NhaNgay} mo={2}><HN co="trung" x={1140} than="khoanh-tay" mat="m-cau-co" gocDau={3 * Math.sin(f * 0.1)} /><Tia x={480} y={400} mau="#ffe07a" p={0.6 * nay(dau(1) + 0.2)} f={f} /><Giua x={480} y={400 + 8 * Math.sin(f * 0.14)} co={nay(dau(1) + 0.2)}><NamDam rong={400} /></Giua></S>}</N>
);
const LaNgoTinh: React.FC = () => (
  <N>
    {({ f, nay, hien }) => (
      <S Nen={NhaNgay} mo={5}>
        <BongNghi x={1130} y={420} r={[1280, 720]} p={nay(M(1, "Vậy"))} ve={[350, 740]}>
          <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #ffe7ad, #c98f3c 95%)" }} />
          <Tia x={640} y={360} mau="#fffbe0" p={hien(M(1, "ngộ tính"), 0.4)} f={f} />
          <Giua x={630} y={350 + 8 * Math.sin(f * 0.13)}><Trang rong={760} sang={Array(10).fill(hien(M(1, "ngộ tính"), 0.4))} /></Giua>
        </BongNghi>
        <HN x={270} y={1220} cao={800} lat mat={[[0, "m-cau-co"], [M(1, "ngộ tính"), "m-tron-mat"]]} />
      </S>
    )}
  </N>
);
const XemNgoTinh: React.FC = () => (
  <N>
    {({ f }) => (
      <S Nen={BienMay} troi={0} gan={0.6}>
        <Tia x={960} y={430} mau="#fff0b8" p={0.6} f={f} />
        <QuayQuanh ten={["trong-kiem", "cau-lua", "trong-kiem", "cau-lua"]} x={960} y={520} rx={640} ry={170} rong={190} nhanh={0.08}><VP ten="toc-bac" x={960} y={960} cao={760} gio={18} gocDau={3} /></QuayQuanh>
        <MayTruoc dx={-1.2 * f} y={60} />
      </S>
    )}
  </N>
);
const NgoCao: React.FC = () => <N>{({ f }) => <S Nen={KinhHong} mo={2} nen={1.35} tamNen="50% 20%" troi={0} gan={0.9}><Cot x={960} chan={1200} rong={620} p={0.9} /><Tia x={960} y={430} mau="#ffe07a" p={0.7} f={f * 2} /><VP ten="thien-kieu" co="gan" gio={16} mat={[[0, "thuong"], [M(3, "tiến bộ"), "cuoi"]]} gocDau={6} /><Giua x={450} y={700 + 10 * Math.sin(f * 0.15)}><Trang rong={560} sang={Array(10).fill(1)} /></Giua></S>}</N>;
const NgoThap: React.FC = () => (
  <N>
    {({ f }) => (
      <S Nen={KinhHong} mo={1.5} sang={0.8} gan={0.4}>
        <VP ten="lao-nong" x={1130} co="vua" mat="thuong" gocDau={-4 + 2 * Math.sin(f * 0.06)} />
        <Giua x={590} y={560 + 6 * Math.sin(f * 0.1)}><Trang rong={640} /></Giua>
        {/* mạng nhện từ mép sách nối sang vai */}
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}><g fill="none" stroke="#f1eee4" strokeWidth={4} opacity={0.9}><path d="M860 400Q950 450 1050 470M870 520Q950 520 1040 500M880 640Q960 590 1040 530M925 432Q905 520 935 610M985 452Q970 520 990 566M1030 466Q1020 500 1030 534" /></g></svg>
        <LaBay so={14} mau="#c08a3e" />
      </S>
    )}
  </N>
);
const HonLinhCan: React.FC = () => (
  <N>
    {({ f, hien }) => {
      const p = hien(M(3, "ngộ tính còn"), 0.8, ease.inOut);
      return (
        <S troi={0} gan={0.6}>
          <AbsoluteFill style={{ background: "radial-gradient(circle at 68% 45%, #8a6a2c, #2b3346 70%)" }} />
          <Tia x={1300} y={440} mau="#ffe07a" p={0.8 * p} f={f} />
          <Giua x={480} y={450} co={1 - 0.25 * p}><div style={{ filter: `grayscale(${0.8 * p}) brightness(${1.1 - 0.5 * p}) drop-shadow(0 0 ${40 * (1 - p)}px #7de8ff)` }}><Do ten="linh-can" rong={520} /></div></Giua>
          <Giua x={1300} y={450} co={0.75 + 0.3 * p}><div style={{ filter: `brightness(${0.65 + 0.4 * p})` }}><Trang rong={860} sang={Array(10).fill(p)} /></div></Giua>
        </S>
      );
    }}
  </N>
);
const LoiHai: React.FC = () => <N>{({ f }) => <S Nen={NhaNgay} mo={2}><HN co="trung" x={960} mat="m-tu-dac" gocDau={5 * Math.sin(f * 0.13)} /></S>}</N>;
const BaThuocTinh: React.FC = () => (
  <N>
    {({ f, hien }) => {
      const t = [M(5, "Thể chất"), M(5, "trí lực"), M(5, "mị lực")];
      return (
        <BangKin>
          <Bang rong={1120} cao={800}>
            <div style={{ display: "flex", flexDirection: "column", gap: 34 }}>
              {([["tay-dam", "2,0", 0.2], ["sach-mo", "1,0", 0.1], ["guong", "0,9", 0.09]] as const).map(([icon, so, p], i) => <HangChiSo key={icon} icon={icon} so={so} p={p} mo={hien(t[i] - 0.05, 0.2)} cao={136} dai={520} />)}
              <div style={{ height: 130, borderRadius: 24, border: "6px dashed #58d8ff", opacity: hien(t[2] + 0.5, 0.3) * (0.45 + 0.35 * Math.sin(f * 0.35)) }} />
            </div>
          </Bang>
        </BangKin>
      );
    }}
  </N>
);
const ThieuDuc: React.FC = () => (
  <N>
    {({ f }) => (
      <S Nen={NhaNgay} mo={2.5}>
        <BangTreo x={1230} y={410}>
          <Bang rong={980} cao={700}>
            <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
              {([["tay-dam", "2,0", 0.2], ["sach-mo", "1,0", 0.1], ["guong", "0,9", 0.09]] as const).map(([icon, so, p]) => <HangChiSo key={icon} icon={icon} so={so} p={p} cao={118} dai={430} mo={0.55} />)}
              <div style={{ height: 116, borderRadius: 24, border: "7px dashed #ffd84a", opacity: 0.6 + 0.4 * Math.sin(f * 0.4) }} />
            </div>
          </Bang>
        </BangTreo>
        <HN co="gan" x={330} y={1690} than="quay-lung" gocDau={8} />
      </S>
    )}
  </N>
);
const ChiuThiet: React.FC = () => <N>{({ hien }) => <S Nen={NhaNgay} mo={4} nen={1.4} troi={0} gan={1}><HN co="can" mat={[[0, "m-khinh-bi"], [M(6, "phẩm đức"), "m-cuoi-gian"]]} gocDau={-3} /><Toi x={960} y={480} r={1150} p={0.7 * hien(dau(6), 0.3)} /></S>}</N>;

const LayTui: React.FC = () => (
  <N>
    {({ f, hien }) => {
      const p = hien(M(7, "một cuốn"), 0.45);
      const lac = p ? 0 : 6 * Math.sin(f * 1.1);
      return <S Nen={NhaNgay} mo={2}><HN co="trung" x={1130} mat={[[0, "m-lanh-lung"], [M(7, "một cuốn"), "m-tu-dac"]]} /><Giua x={560} y={820 - 16 * Math.sin(Math.PI * hien(M(7, "một cuốn"), 0.3))} xoay={lac}><Do ten="tui-tru-vat" rong={340} /></Giua><Giua x={560} y={680 - 330 * p} co={0.2 + 0.8 * p} mo={p > 0 ? 1 : 0} xoay={(1 - p) * -160}><Do ten="sach-mo" rong={500} /></Giua></S>;
    }}
  </N>
);
const ChamChu: React.FC = () => <N>{({ f }) => <S Nen={NhaNgay} gan={0.6}><AbsoluteFill style={{ background: `linear-gradient(${102 + f * 0.35}deg, transparent 38%, rgba(255,222,150,.42) 46% 60%, transparent 68%)` }} /><HN co="vua" x={1020} y={1030} than="doc-lich" mat="m-lanh-lung" gocDau={-3} /></S>}</N>;
const XongViec2: React.FC = () => (
  <S Nen={NhaNgay} mo={1.5} troi={-1}><BangTreo x={530} y={390} tu={dau(8) + 0.1}><BangNhiemVu rong={900} xong={[-9, M(8, "hoàn thành")]} sang={1} /></BangTreo><HN x={1400} y={1090} cao={1080} than="doc-lich" mat={[[0, "m-lanh-lung"], [dau(8) + 0.2, "m-tron-mat"]]} /></S>
);
const TriLucTang: React.FC = () => {
  const t = M(8, "trí lực");
  return <N>{({ f, hien }) => <S Nen={NhaNgay} mo={1} troi={0} gan={0.6}><Cot x={700} chan={1010} rong={420} p={hien(t, 0.15)} mau="120,220,255" /><LinhKhi x={700} y={980} manh={0.8 * hien(t, 0.3)} /><HN co="vua" x={740} y={1040} than="doc-lich" mat={[[0, "m-lanh-lung"], [t, "m-tron-mat"]]} gocDau={5 * hien(t, 0.2) + Math.sin(f)} /><Loe x={650} y={330} tu={t} /><BaoCong x={1420} y={330} tu={t} icon="sach-mo" p={0.1} /></S>}</N>;
};
const TinhTao: React.FC = () => <N>{({ f, nay }) => <S Nen={NhaNgay} mo={4} nen={1.4} sang={1.12} troi={0} gan={1.2}><Tia x={960} y={430} mau="#c8f6ff" p={0.9} f={f * 2} /><HN co="can" mat="m-tron-mat" gocDau={6 * (1 - nay(dau(9)))} /><Loe x={1390} y={170} tu={dau(9) + 0.1} rong={260} /></S>}</N>;
const ThongSuot: React.FC = () => (
  <N>
    {({ t, f }) => {
      const a = M(10, "Mấy chỗ") + 0.5;
      const b = M(10, "thông suốt");
      return (
        <S troi={0} gan={0.7}>
          <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 75%, #274a66, #0a0f1c 72%)" }} />
          {CHU_SACH.slice(0, 6).flatMap((c, i) => [...c].slice(0, 5).map((ch, j) => {
            const k = i * 5 + j;
            const s = Math.min(1, Math.max(0, (t - b + 0.9 - 0.02 * k) / 0.8));
            const e = ease.inOut(s);
            const [x0, y0] = [960 + 760 * Math.cos(k * 2.4 + f * 0.02) * (0.4 + 0.6 * random(`cr${k}`)), 400 + 300 * Math.sin(k * 2.4 + f * 0.02) * (0.4 + 0.6 * random(`cs${k}`))];
            const [x1, y1] = [1460 - 200 * i, 130 + 104 * j];
            return <Giua key={k} x={x0 + (x1 - x0) * e} y={y0 + (y1 - y0) * e} xoay={(1 - e) * (k * 47 + f * 2)} mo={Math.min(1, Math.max(0, (t - a + 0.5) / 0.4))}><div style={{ fontFamily: FONT_HAN, fontWeight: 700, fontSize: 88, lineHeight: 1.1, color: s < 1 ? "#7fa3b8" : "#ffe28a", textShadow: s < 1 ? undefined : "0 0 26px #ffc93a" }}>{ch}</div></Giua>;
          }))}
          <Giua x={960} y={900}><div style={{ filter: "drop-shadow(0 0 40px #ffd84a)" }}><Do ten="sach-mo" rong={620} /></div></Giua>
        </S>
      );
    }}
  </N>
);
const RoiTo: React.FC = () => <N>{({ hien }) => { const p = hien(M(10, "rõ mồn"), 0.5); return <S Nen={NhaNgay} mo={4} nen={1.4} sang={0.75 + 0.45 * p} troi={0} gan={0.9}><HN co="can" mat={[[0, "m-cau-co"], [M(10, "rõ mồn"), "m-tron-mat"]]} gocDau={-5 + 7 * p} /><Hat mau="255,226,140" p={0.55 * p} /></S>; }}</N>;
const CauDuoi: React.FC = () => (
  <N>
    {({ f, hien }) => {
      const d = hien(M(11, "câu bên dưới"), 0.35);
      const t = hien(M(11, "giảng"), 0.6, ease.inOut);
      const g = hien(M(11, "câu bên trên") - 0.1, 0.35);
      return (
        <S Nen={NhaNgay} mo={6} nen={1.5} troi={0} gan={0.9}>
          <Giua x={820} y={500}><TrangGan rong={1640} duoi={d} tren={g} /></Giua>
          <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, filter: "drop-shadow(0 0 16px #ffb21a)" }}><g fill="none" stroke="#e8890c" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round"><path d="M1480 720C1650 640 1650 390 1490 310" strokeDasharray={520} strokeDashoffset={520 * (1 - t)} />{t > 0.95 ? <path d="M1552 294L1484 306L1520 366" /> : null}</g></svg>
          <Loe x={1690} y={170} tu={M(11, "Thì ra") + 0.1} rong={170 + 10 * Math.sin(f)} />
        </S>
      );
    }}
  </N>
);
const Nguong: React.FC = () => <S Nen={NhaNgay} mo={4} nen={1.4} troi={0} gan={-0.3}><HN co="can" mat={[[0, "m-cuoi-tit"], [M(11, "bên trên") + 0.55, "m-lanh-lung"], [M(11, "bên trên") + 0.95, "m-meu-mao"]]} gocDau={-3} /><MoHoi x={1310} y={310} tu={M(11, "bên trên") + 0.8} rong={60} /></S>;
const DungMai: React.FC = () => (
  <N>
    {({ f }) => {
      const toi = 0.5 - 0.5 * Math.cos(f * 0.21);
      return <S Nen={NhaNgay} mo={6} nen={1.5} troi={0} gan={0.7}><Giua x={840} y={500}><TrangGan rong={1640} mon={0.9} tren={0.25} /></Giua><AbsoluteFill style={{ background: "rgba(16,28,66,.62)", opacity: toi }} /><Giua x={1700} y={420 + 14 * Math.sin(f * 0.2)}><Do ten="tay-chi" rong={620} /></Giua></S>;
    }}
  </N>
);
const BaDao: React.FC = () => <N>{({ f }) => <S Nen={NhaNgay} mo={4} nen={1.4} troi={0} gan={1.6}><Tia x={960} y={430} mau="#ffe07a" p={0.7} f={f * 3} /><HN co="dac" than="dang-tay" mat="m-vui-ve" gocDau={4 * Math.sin(f * 0.5)} /></S>}</N>;
const NgoTinhTang: React.FC = () => <N>{({ f, hien }) => { const p = hien(M(13, "ngộ tính"), 0.5); return <S Nen={NhaNgay} mo={2} gan={0.5}><HN co="trung" x={1390} mat="m-tu-dac" gocDau={3 * Math.sin(f * 0.2)} /><Tia x={600} y={620} mau="#ffe07a" p={0.7 * p} f={f} /><Giua x={600} y={620} xoay={-5}><Trang rong={1050} sang={Array(10).fill(p)} /></Giua></S>; }}</N>;
const ChutXiu: React.FC = () => (
  <N>
    {({ hien }) => {
      const r = hien(M(13, "không phẩy"), 0.7, ease.in);
      const p = hien(M(13, "khả năng"), 1.2);
      return <S Nen={NhaNgay} mo={6} nen={1.5} sang={0.7 + 0.35 * p} troi={0} gan={0.7}><Giua x={960} y={560}><Trang rong={1350} sang={CHU_SACH.map((_, i) => Math.min(1, Math.max(0, p * 6 - Math.abs(i - 4.5))))} /></Giua>{p < 0.4 ? <Giua x={960} y={-40 + 560 * r}><Cau rong={46} /></Giua> : null}</S>;
    }}
  </N>
);
const DangSo: React.FC = () => <N>{({ hien }) => <S Nen={NhaNgay} mo={4} nen={1.4} sang={0.8} troi={0} gan={1.3}><HN co="can" mat={[[0, "m-cau-co"], [M(14, "đáng sợ"), "m-cuoi-nham-hiem"]]} gocDau={-4} /><Toi x={960} y={480} r={1050} p={0.95 * hien(dau(14), 0.4)} /></S>}</N>;
const TroTay: React.FC = () => <N>{({ f }) => <S Nen={BienMay} troi={0} gan={0.7}><Tia x={960} y={460} mau="#fff0b8" p={0.7} f={f} /><QuayQuanh ten={["trong-kiem", "cau-lua", "sach-mo", "cau-lua"]} x={960} y={640} rx={680} ry={150} rong={200} nhanh={0.09}><HN co="vua" than="khoanh-tay" mat="m-tu-dac" vien gocDau={3} /></QuayQuanh></S>}</N>;
const CuoiNha: React.FC = () => <CuoiLung Nen={NhaNgay} />;

export const B07 = dongKhoi(K, giong, [
  ["7.01a", "Thể chất", SuyRa], ["7.01b", "Vậy còn", LaNgoTinh], ["7.02", "Một tu", XemNgoTinh], ["7.03a", "Cùng một", NgoCao], ["7.03b", "Người có ngộ tính thấp", NgoThap], ["7.03c", "Thậm chí", HonLinhCan],
  ["7.04", "Xem ra", LoiHai], ["7.05a", "Thể chất", BaThuocTinh], ["7.05b", "Khoan", ThieuDuc], ["7.06", "Thôi kệ", ChiuThiet],
  ["7.07a", "Hạ Nhân lấy", LayTui], ["7.07b", "bắt đầu", ChamChu], ["7.08a", "Đinh", XongViec2], ["7.08b", "Tập trung", TriLucTang], ["7.09", "Ồ", TinhTao],
  ["7.10a", "Mấy chỗ", ThongSuot], ["7.10b", "Ngay cả", RoiTo], ["7.11a", "Thì ra", CauDuoi], ["7.11z", "bên trên", Nguong], ["7.12", "Thảo nào", DungMai],
  ["7.13a", "Bá đạo", BaDao], ["7.13b", "Trí lực", NgoTinhTang], ["7.13c", "Mới cộng", ChutXiu], ["7.14", "Ngày nào", DangSo], ["7.15", "Đến lúc", TroTay], ["7.16", "A ha", CuoiNha],
], [
  [1, "Thể chất", impact, 0.3, 0.2], [3, "tiến bộ", whoosh, 0.35], [7, "một cuốn", whoosh, 0.4], [8, "hoàn thành", impact, 0.35], [8, "trí lực", whoosh, 0.35], [10, "thông suốt", whoosh, 0.35, -0.4],
  [11, "câu bên dưới", impact, 0.25], [11, "câu bên trên", impact, 0.3], [13, "Bá đạo", impact, 0.4], [13, "khả năng", whoosh, 0.35], [14, "đáng sợ", impact, 0.35],
], 1);
