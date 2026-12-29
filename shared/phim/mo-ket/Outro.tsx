// Lời kết của kênh, dùng cho mọi tập. Nhờ thích, đăng ký, chia sẻ, bình luận; đám đông chỉ đường nào Ngơ chạy theo đường đó.
// Dùng: import rồi cho vào mảng KHOI của tập (mẫu: 0003-van-bao-he-thong/Video.tsx), hoặc <ChieuKhoi k={Outro} /> trong Sequence dài Outro.dai khung.
import impact from "../../assets/audio/sfx-impact.wav";
import whoosh from "../../assets/audio/sfx-whoosh.wav";
import { BangNho, BangTreo, Chay, Duong, HN, N, NhaNgay, Pho, S, SachBinhLuan } from "../CanhSan";
import { Do, Giua } from "../tap";
import giong from "./assets/vo/OUTRO.m4a";
import { dongKhoi, locKhoi } from "./khoi";

const K = locKhoi("OUTRO");
const { M, dau } = K;

const HetTap: React.FC = () => <N>{({ f }) => <S Nen={NhaNgay} mo={2} troi={0} gan={1}><HN co="trung" than="dang-tay" mat="m-vui-ve" gocDau={4 * Math.sin(f * 0.18)} /></S>}</N>;
const NhoBaViec: React.FC = () => <S Nen={NhaNgay} mo={2.5} troi={0} gan={0.4}><HN co="trung" x={360} lat mat={[[0, "m-cuoi-tit"], [M(2, "share"), "m-ngua-mat-cuoi"]]} gocDau={4} /><BangTreo x={1270} y={430}><BangNho xong={[M(2, "like"), M(2, "đăng ký"), M(2, "share")]} /></BangTreo></S>;
const BinhLuan: React.FC = () => <S Nen={NhaNgay} mo={5} nen={1.4} troi={0} gan={0.7}><SachBinhLuan tu={dau(3)} viet={M(3, "bình luận")} trong={0.8} /></S>;
// Hai phe chỉ hai hướng, Ngơ quay qua quay lại
const HaiHuong: React.FC = () => (
  <N>
    {({ f }) => {
      const phai = Math.floor(f / 11) % 2 === 1;
      const n = (i: number) => 14 * Math.abs(Math.sin(f * 0.25 + i));
      return (
        <S Nen={Pho} troi={0} gan={0.7}>
          <HN co="vua" lat={phai} mat="m-tron-mat" />
          <Giua x={440} y={650 - n(0)}><Do ten="nom-chi-cuoi" rong={390} /></Giua><Giua x={215} y={690 - n(2)}><Do ten="nom-chi-cuoi" rong={390} /></Giua>
          <Giua x={1480} y={650 - n(1)} lat><Do ten="nom-chi-cuoi" rong={390} /></Giua><Giua x={1705} y={690 - n(3)} lat><Do ten="nom-chi-cuoi" rong={390} /></Giua>
        </S>
      );
    }}
  </N>
);
const TheoHuong: React.FC = () => <N>{({ f }) => <S Nen={Duong} mo={1} troi={0} gan={0.5}><Chay x={420 + f * 13} lat mat="m-cuoi-tit" noi="V01" /></S>}</N>;

export const Outro = dongKhoi(K, giong, [
  ["9.01", "Tập này", HetTap], ["9.02", "Thấy vui", NhoBaViec], ["9.03a", "Và nhớ", BinhLuan], ["9.03b", "mọi người", HaiHuong], ["9.03c", "phần sau", TheoHuong],
], [[2, "like", impact, 0.3], [2, "đăng ký", impact, 0.3], [2, "share", impact, 0.35], [3, "bình luận", whoosh, 0.3], [3, "phần sau", whoosh, 0.35]], 1.5);
