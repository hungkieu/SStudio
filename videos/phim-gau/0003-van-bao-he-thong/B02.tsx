// B02: hệ thống tới. Nhà nghèo ban đêm. Mỗi cảnh dựng đúng cách [x] trong dung-canh.md
import impact from "../../../shared/assets/audio/sfx-impact.wav";
import whoosh from "../../../shared/assets/audio/sfx-whoosh.wav";
import { ease } from "../../../shared/motion";
import { Bang, BangTreo, BienMay, BongNghi, Chay, Cot, CuoiLung, Hat, HN, KinhHong, LaBay, LinhKhi, N, Nha, PhiChuXa, QuayQuanh, S, Sao, TEN_HT, Tia, Vach, VP } from "../../../shared/phim/CanhSan";
import { Do, Giua, Roi, Toi } from "../../../shared/phim/tap";
import giong from "./assets/vo/B02.m4a";
import { dongKhoi, locKhoi } from "./khoi";

const K = locKhoi("B02");
const { M, dau } = K;

const IaAch: React.FC = () => (
  <N>
    {({ f, sau }) => (
      <S Nen={Nha} mo={3} troi={0} gan={0.8}>
        <HN co="can" run={sau(M(1, "tốc độ")) ? 0 : 0.8} mat={[[0, "m-nham"], [M(1, "tốc độ"), "m-khinh-bi"]]} gocDau={sau(M(1, "tốc độ")) ? -5 : 2} />
        {[0, 1, 2].map((i) => <Giua key={i} x={1330 + 40 * Math.sin(f * 0.15 + i)} y={420 - ((f * 5 + i * 90) % 270)} mo={0.6 * (1 - ((f * 5 + i * 90) % 270) / 270)}><div style={{ width: 46, height: 46, borderRadius: "50%", background: "#bfeef8", filter: "blur(9px)" }} /></Giua>)}
      </S>
    )}
  </N>
);
const NamCuoi: React.FC = () => (
  <N>{({ sau }) => <S Nen={Nha} gan={0.6}><Vach n={24} x={900} y={220} co={1.1} sangTu={sau(M(1, "năm nay")) ? 20 : 1e9} /><HN x={560} y={1150} cao={1120} than="quay-lung" gocDau={4} /></S>}</N>
);

const QuyCu: React.FC = () => <S Nen={KinhHong} gan={0.9} troi={0}><LaBay /></S>;
const PhatLuong: React.FC = () => (
  <N>
    {({ hien }) => (
      <S Nen={KinhHong} mo={1.5}>
        <VP ten="nguyen-anh" x={350} co="vua" lat mat="cuoi" />
        {[0, 1, 2, 3].map((i) => {
          const t = M(2, "mỗi tháng") + 0.25 + 0.45 * i;
          const p = hien(t, 0.45, ease.inOut);
          const x = 850 + 300 * i;
          return (
            <N key={i}>{() => <><VP ten="de-tu" x={x} co="toan" mat={[[0, "thuong"], [t + 0.4, "cuoi"]]} /><Giua x={520 + (x - 560) * p} y={640 - 260 * Math.sin(Math.PI * p) + 60 * p} xoay={-200 * (1 - p)} mo={p > 0 ? 1 : 0}><Do ten="tui-tien" rong={140} /></Giua></>}</N>
          );
        })}
      </S>
    )}
  </N>
);
const ChiLoTu: React.FC = () => (
  <N>
    {({ f }) => (
      <S Nen={KinhHong} mo={1} troi={-1}>
        <LinhKhi x={1290} y={930} manh={0.45} />
        <HN co="toan" x={1290} y={960} than="ngoi" mat="m-nham" gocDau={2 * Math.sin(f * 0.1)} />
        <Giua x={620} y={730}><Do ten="lo-dan" rong={430} /></Giua>
        <Giua x={270} y={740}><Do ten="tui-tien" rong={620} /></Giua>
      </S>
    )}
  </N>
);

const LenNgoai: React.FC = () => (
  <N>
    {({ f, hien }) => {
      const p = hien(M(3, "người ấy"), 0.8);
      const s = hien(M(3, "ai đột"), 0.35);
      return (
        <S Nen={KinhHong} mo={1} gan={0.6}>
          <Cot x={960} chan={985} rong={430} p={s} />
          <VP ten="de-tu" co="vua" mat={[[0, "thuong"], [M(3, "ai đột"), "cuoi"]]} />
          <Giua x={960} y={-160 + 830 * p + 8 * Math.sin(f * 0.15)} mo={p > 0 ? 1 : 0}><div style={{ filter: "drop-shadow(0 0 24px #ffe08a)" }}><Do ten="lenh-bai" rong={190} /></div></Giua>
        </S>
      );
    }}
  </N>
);
const XuongTap: React.FC = () => (
  <N>
    {({ hien, rungTu }) => {
      const t = [M(3, "nhất loạt"), M(3, "giáng"), M(3, "tạp dịch")];
      const y = (i: number, dat: number) => -300 + (dat + 300) * hien(t[i], 0.28, ease.in);
      return (
        <S Nen={KinhHong} mo={2} sang={0.72} y={rungTu(t[0] + 0.28, 9) + rungTu(t[1] + 0.28, 9) + rungTu(t[2] + 0.28, 14)}>
          <Giua x={330} y={y(0, 830)}><Do ten="cui" rong={470} /></Giua>
          <Giua x={1580} y={y(1, 820)}><Do ten="ganh-nuoc" rong={560} /></Giua>
          <VP ten="de-tu" x={960} mat={[[0, "thuong"], [t[0], "hoang"]]} gocDau={-6 * hien(t[2] + 0.25, 0.1)} dauY={20 * hien(t[2] + 0.25, 0.1)} />
          <Giua x={1150} y={y(2, 560)} xoay={-28}><Do ten="choi" rong={430} /></Giua>
        </S>
      );
    }}
  </N>
);

const NhinTrang: React.FC = () => <S Nen={Nha} gan={0.7}><HN x={720} y={1130} cao={1090} than="quay-lung" gocDau={8} /></S>;
const KieuTu: React.FC = () => (
  <N>
    {({ f, nay }) => (
      <S Nen={Nha} mo={6} sang={0.8}>
        <BongNghi x={1080} y={420} r={[1420, 740]} p={nay(M(4, "Vốn"))} ve={[330, 760]}>
          <div style={{ position: "absolute", left: -230, top: -160 }}><div style={{ position: "relative", width: 1920, height: 1080 }}><BienMay sang={1.1} /></div></div>
          <Tia x={710} y={330} mau="#ffe07a" p={0.9} f={f} />
          <HN x={710} y={760} cao={700} than="dang-tay" mat="m-anh-tuan" gocDau={4} vien />
        </BongNghi>
        <HN x={250} y={1230} cao={700} lat mat="m-tu-dac" />
      </S>
    )}
  </N>
);
const QuaDuong: React.FC = () => (
  <N>
    {({ f, hien }) => (
      <S Nen={Nha} mo={3} troi={0} gan={-0.6}>
        <Tia x={960} y={420} mau="#ffe07a" p={0.9 * (1 - hien(M(4, "cũng chỉ"), 0.25))} f={f} />
        <HN co="can" mat="m-u-am" gocDau={-6 * hien(M(4, "cũng chỉ"), 0.6)} />
        <Toi x={960} y={480} r={1150} p={0.7 * hien(M(4, "cũng chỉ"), 0.4)} />
      </S>
    )}
  </N>
);

// Bảng lúc đang tải: thanh chạy đầy, xong thì sáng một ngôi sao. Tên hệ thống để tới câu 9 mới thấy
const TaiXong: React.FC<{ co?: number }> = ({ co = 1 }) => (
  <N>
    {({ f, hien }) => {
      const p = hien(M(5, "Hệ thống") - 0.1, 1.1, ease.inOut);
      return (
        <Bang rong={760 * co} cao={460 * co} sang={0.85 + 0.15 * Math.sin(f * 0.4)}>
          <div style={{ opacity: 0.2 + 0.8 * p, transform: `rotate(${f * 1.5}deg)` }}><Sao rong={200 * co} canh={8} /></div>
          <div style={{ width: 560 * co, height: 48 * co, border: "6px solid #58d8ff", borderRadius: 30, padding: 6, display: "flex", gap: 0 }}><div style={{ width: `${100 * p}%`, borderRadius: 20, background: "#ffd84a" }} /></div>
        </Bang>
      );
    }}
  </N>
);
const HeThongToi: React.FC = () => (
  <N>
    {({ hien, sau }) => {
      const p = hien(0.12 + dau(5), 0.22);
      return (
        <S Nen={Nha} mo={1.5}>
          <div style={{ position: "absolute", left: 990, top: 130, opacity: p, filter: `blur(${22 * (1 - p)}px)`, transform: `translateX(${420 * (1 - p)}px) perspective(1500px) rotateY(-22deg) rotateZ(3deg)` }}><TaiXong co={1.1} /></div>
          <Hat phai p={0.4 * p} />
          <HN x={560} y={1230} cao={1120} latDau={sau(dau(5) + 0.35)} mat={[[0, "m-u-am"], [dau(5) + 0.35, "m-tron-mat"]]} />
        </S>
      );
    }}
  </N>
);
const DungHinh: React.FC = () => <S Nen={Nha} mo={4} troi={0} gan={1.2}><HN co="can" lat mat="m-tron-mat" run={0.5} /><Hat phai p={0.6} /></S>;

const TaiPhu: React.FC = () => (
  <N>
    {({ f, hien }) => (
      <S Nen={Nha} mo={4} nen={1.6} troi={0} gan={0.7}>
        <Hat p={0.35} />
        <Tia x={860} y={560} mau="#ffe07a" p={0.6 * hien(M(6, "tích lũy"), 0.4)} f={f} />
        <Giua x={620} y={720 + 6 * Math.sin(f * 0.15)}><Do ten="tay-ba-vien" rong={1250} /></Giua>
        <Roi so={16} tu={M(6, "hỗ trợ")} trong={1.7} x={[680, 1010]} y={[560, 640]} rong={150} giong="tp" />
        <Giua x={1430} y={400} co={hien(M(6, "nâng cao"), 0.35)}><div style={{ filter: "drop-shadow(0 0 30px #7de8ff)" }}><Do ten="linh-can" rong={360} /></div></Giua>
      </S>
    )}
  </N>
);
const VanPhap: React.FC = () => (
  <N>
    {({ f }) => (
      <S Nen={BienMay} nen={1.15} troi={0} gan={0.9}>
        <Tia x={960} y={420} mau="#fff0b8" p={0.8} f={f} />
        <QuayQuanh ten={["trong-kiem", "cau-lua", "sach-mo"]} x={960} y={690} rx={700} ry={150} rong={230} nhanh={0.075}><HN co="trung" than="dang-tay" mat="m-anh-tuan" gocDau={5} vien /></QuayQuanh>
      </S>
    )}
  </N>
);
const TieuDao: React.FC = () => <PhiChuXa dai={3} />;

const CuoiTo: React.FC = () => <CuoiLung />;
const ThieuSao: React.FC = () => (
  <S Nen={Nha} mo={3} troi={-1}>
    <BangTreo x={420} y={360}><Bang rong={560} cao={350}><Sao rong={190} canh={8} /></Bang></BangTreo>
    <HN co="can" x={1290} mat="m-tu-dac" gocDau={4} /><Hat p={0.3} />
  </S>
);
const CuoiCungToi: React.FC = () => (
  <N>
    {({ hien }) => (
      <S Nen={Nha} troi={0} gan={0.4}>
        <BangTreo x={1510} y={430}><Bang rong={600} cao={400}><Sao rong={210} canh={8} /></Bang></BangTreo>
        <Chay x={-160 + 1160 * hien(dau(8) - 0.05, 1.7, (x) => x)} y={1010} cao={860} lat mat="m-tu-dac" noi="V01" />
      </S>
    )}
  </N>
);
const KhoanDa: React.FC = () => (
  <N>
    {({ f, hien }) => (
      <S Nen={Nha} mo={3} gan={0.6}>
        <BangTreo x={1370} y={390}><Bang rong={900} cao={540} co={146} dong={TEN_HT} hien={[hien(M(9, "Vạn"), 0.2), hien(M(9, "Hệ"), 0.2)]} sang={0.9 + 0.1 * Math.sin(f * 0.4)} /></BangTreo>
        <HN co="can" x={470} lat mat={[[0, "m-cuoi-tit"], [dau(9) + 0.12, "m-tron-mat"]]} />
      </S>
    )}
  </N>
);
const MuaKhongNoi: React.FC = () => (
  <N>
    {({ f, hien }) => (
      <S Nen={Nha} mo={3} nen={1.7} troi={0} gan={0.6}>
        <Tia x={1370} y={330} mau="#ffe07a" p={0.8} f={f} />
        <Giua x={1370} y={330 + 10 * Math.sin(f * 0.1)}><Do ten="lo-dan" rong={450} /></Giua>
        <Giua x={560} y={820 - 60 * hien(M(10, "ngay cả"), 0.8) + 5 * Math.sin(f * 0.2)} xoay={-10}><Do ten="tay-ba-vien" rong={1050} /></Giua>
      </S>
    )}
  </N>
);
const CaiNhau: React.FC = () => (
  <N>
    {({ f, rungTu }) => (
      <S Nen={Nha}>
        <BangTreo x={400} y={440}><Bang rong={620} cao={430} dong={TEN_HT} co={98} sang={0.85 + 0.15 * Math.sin(f * 0.4)} /></BangTreo>
        <HN co="vua" x={1430 + rungTu(M(10, "Ngươi"), 10)} than="chi-thang" mat="m-gian" gocDau={-3} />
        {[0, 1, 2].map((i) => <Giua key={i} x={790 + 110 * i} y={880 + 18 * (i % 2)} xoay={-20 + 25 * i}><Do ten="linh-thach" rong={95} /></Giua>)}
      </S>
    )}
  </N>
);

export const B02 = dongKhoi(K, giong, [
  ["2.01a", "Không được", IaAch], ["2.01b", "Kỳ khảo hạch", NamCuoi],
  ["2.02a", "Quy củ", QuyCu], ["2.02b", "mỗi tháng", PhatLuong], ["2.02c", "Đệ tử chẳng", ChiLoTu],
  ["2.03a", "Trong vòng", LenNgoai], ["2.03b", "Hết hạn", XuongTap],
  ["2.04a", "Haizz", NhinTrang], ["2.04b", "Vốn tưởng", KieuTu], ["2.04c", "cũng chỉ", QuaDuong],
  ["2.05a", "Đinh", HeThongToi], ["2.05b", "liên kết", DungHinh],
  ["2.06a", "Bổn hệ", TaiPhu], ["2.06b", "tu luyện vạn", VanPhap], ["2.06c", "giúp ký", TieuDao],
  ["2.07a", "A ha", CuoiTo], ["2.07b", "Người xuyên", ThieuSao],
  ["2.08", "Hệ thống của", CuoiCungToi], ["2.09", "Khoan", KhoanDa],
  ["2.10a", "Bây giờ", MuaKhongNoi], ["2.10b", "Ngươi bảo", CaiNhau],
], [
  [3, "ai đột", whoosh, 0.4], [3, "nhất loạt", impact, 0.4, 0.28], [3, "giáng", impact, 0.4, 0.28], [3, "tạp dịch", impact, 0.5, 0.28],
  [4, "Vốn tưởng", whoosh, 0.3], [4, "cũng chỉ", impact, 0.35], [6, "tu luyện vạn", whoosh, 0.35], [8, "Hệ thống của", whoosh, 0.4], [9, "Khoan", impact, 0.4], [10, "Ngươi bảo", impact, 0.35],
]);
