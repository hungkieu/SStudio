// Lời chào mở đầu của kênh, dùng cho mọi tập. Ngơ là người dẫn, mượn hình Hà Nhân: trao lệnh bài thay cho tấm vé, rồi bình luận của người xem viết thành sách.
// Dùng: import rồi cho vào mảng KHOI của tập (mẫu: 0003-van-bao-he-thong/Video.tsx), hoặc <ChieuKhoi k={Intro} /> trong Sequence dài Intro.dai khung.
import impact from "../../assets/audio/sfx-impact.wav";
import whoosh from "../../assets/audio/sfx-whoosh.wav";
import { BienMay, CanhGioi, Cot, HaoQuang, HN, KinhHong, N, NhaNgay, S, SachBinhLuan, Tia } from "../CanhSan";
import { Do, Giua } from "../tap";
import giong from "./assets/vo/INTRO.m4a";
import { dongKhoi, locKhoi } from "./khoi";

const K = locKhoi("INTRO");
const { M, dau } = K;

const Chao: React.FC = () => <N>{({ f }) => <S Nen={BienMay} troi={0} gan={1}><Tia x={960} y={420} mau="#fff1a8" p={0.6} f={f} /><HN co="trung" than="dang-tay" mat="m-vui-ve" gocDau={4 * Math.sin(f * 0.2)} /></S>}</N>;
const TraoVe: React.FC = () => (
  <N>
    {({ f, hien, nay }) => {
      const p = hien(dau(2), 0.35);
      const y = 5 * Math.sin(f * 0.15);
      return (
        <S Nen={KinhHong} troi={0} gan={1}>
          <Tia x={820} y={420} mau="#ffe07a" p={0.9} f={2 * f} />
          <Giua x={1370 + 700 * (1 - p)} y={700 + y}><Do ten="tay-xoe" rong={1150} /></Giua>
          <Giua x={900 + 700 * (1 - p)} y={400 + 2 * y} xoay={-6 + 4 * Math.sin(f * 0.1)} co={0.85 + 0.2 * nay(M(2, "nhận vé"))}><div style={{ filter: "drop-shadow(0 0 34px #ffd84a)" }}><Do ten="lenh-bai" rong={400} /></div></Giua>
        </S>
      );
    }}
  </N>
);
const DotPha: React.FC = () => (
  <N>
    {({ f, hien, rungTu }) => {
      const t = M(2, "Tác Giả");
      const p = hien(t, 0.3);
      return (
        <S Nen={BienMay} troi={0} gan={0.8} y={rungTu(t, 12)}>
          <Cot x={800} chan={1200} rong={620} p={0.35 + 0.55 * p} />
          <Tia x={800} y={430} mau="#ffe07a" p={p} f={2 * f} />
          <HaoQuang x={800} y={330} r={250} p={p} />
          <HN co="trung" x={800} than="dang-tay" mat={[[0, "m-nham"], [t, "m-anh-tuan"]]} gocDau={-4 * p} vien={p > 0} />
          <CanhGioi x={1430} y={460} tu={t} chu="作者境" />
        </S>
      );
    }}
  </N>
);
const VietTiep: React.FC = () => <S Nen={NhaNgay} mo={5} nen={1.4} troi={0} gan={0.7}><SachBinhLuan tu={dau(3)} viet={M(3, "tự tay")} /></S>;

export const Intro = dongKhoi(K, giong, [
  ["0.01", "Xin chào", Chao], ["0.02a", "Chúc mừng", TraoVe], ["0.02b", "trải nghiệm", DotPha], ["0.03", "hãy", VietTiep],
], [[2, "Chúc mừng", whoosh, 0.35], [2, "Tác Giả", impact, 0.5], [3, "bình luận", whoosh, 0.3]], 0.9);
