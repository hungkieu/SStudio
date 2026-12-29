// Phim gấu 003 "Vạn Bảo Hệ Thống", tập 1: lời chào, B01 tới B08, lời kết. Lời chào, lời kết dùng chung ở shared/phim/mo-ket. Mỗi block một file, một composition để xem nhanh; bản đủ ghép tất cả, có màn đen tên phim sau B01.
// Mọi mốc lấy từ assets/vo.json theo chữ đang đọc. Đổi lời hoặc giọng: chạy shared/phim/ghep-giong.py, cảnh tự chạy theo.
import { AbsoluteFill, Composition, Sequence } from "remotion";
import { FPS } from "../../../shared/phim/canh";
import { ManDen } from "../../../shared/phim/CanhSan";
import { ChieuKhoi } from "../../../shared/phim/khoi";
import { Intro } from "../../../shared/phim/mo-ket/Intro";
import { Outro } from "../../../shared/phim/mo-ket/Outro";
import { khung } from "../../../shared/phim/tap";
import { PhongTo } from "../../../shared/PhongTo";
import { Watermark } from "../../../shared/Watermark";
import { ThumbVanBao } from "./Thumb";
import { B01 } from "./B01";
import { B02 } from "./B02";
import { B03 } from "./B03";
import { B04 } from "./B04";
import { B05 } from "./B05";
import { B06 } from "./B06";
import { B07 } from "./B07";
import { B08 } from "./B08";

const KHOI = [Intro, B01, B02, B03, B04, B05, B06, B07, B08, Outro];
const KENH = <Watermark chu="@ngo.512" />;
const TEN = khung(2);
const Ten: React.FC = () => <ManDen dong={["VẠN BẢO HỆ THỐNG", "TẬP 1"]} />;
const RIENG = KHOI.slice(1, -1).map((k) => ({ ma: k.ma, dai: k.dai, Hinh: () => <><ChieuKhoi k={k} />{KENH}</> }));
const tu = KHOI.map((_, i) => KHOI.slice(0, i).reduce((a, k) => a + k.dai, i > 1 ? TEN : 0)); // tên phim nằm sau B01
const DAI = tu[KHOI.length - 1] + Outro.dai;
// Phụ đề theo giờ của cả phim: kiem-bo-cuc.mjs ghi ra out/<slug>.srt
export const PHU_DE = KHOI.flatMap((k, i) => k.vo.flatMap((c) => c.dong.map((d) => ({ chu: d.chu, s: d.s + tu[i] / FPS, e: d.e + tu[i] / FPS }))));

const CaTap: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {KHOI.map((k, i) => <Sequence key={k.ma} name={k.ma} from={tu[i]} durationInFrames={k.dai}><ChieuKhoi k={k} /></Sequence>)}
    <Sequence name="Tên phim" from={tu[1] + B01.dai} durationInFrames={TEN}><Ten /></Sequence>
    {KENH}
  </AbsoluteFill>
);
const CaTap1440: React.FC = () => <PhongTo><CaTap /></PhongTo>;
export const VideoVanBaoHeThong: React.FC = () => (
  <>
    <Composition id="van-bao-he-thong-youtube" component={CaTap} durationInFrames={DAI} fps={FPS} width={1920} height={1080} />
    <Composition id="van-bao-he-thong-1440" component={CaTap1440} durationInFrames={DAI} fps={FPS} width={2560} height={1440} />
    <ThumbVanBao />
    {RIENG.map(({ ma, dai, Hinh }) => <Composition key={ma} id={`van-bao-${ma}`} component={Hinh} durationInFrames={dai} fps={FPS} width={1920} height={1080} />)}
  </>
);
