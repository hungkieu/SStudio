// Hai thumbnail 1280×720 để YouTube thử nghiệm so sánh (van-bao-he-thong-thumb, van-bao-he-thong-thumb-2). Dựng ở khổ 1920×1080 của phim để dùng thẳng nhân vật, đồ, bảng; PhongTo thu lại.
// Góc phải dưới để trống: YouTube đè thời lượng lên đó.
import { AbsoluteFill, Still } from "remotion";
import { PhongTo } from "../../../shared/PhongTo";
import { HN, KinhHong, Nha, S, Tia } from "../../../shared/phim/CanhSan";
import { Chu, Do, Giua } from "../../../shared/phim/tap";

const VIEN = "drop-shadow(0 0 0 #fff) drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff)";
// Cột chữ: mỗi dòng [chữ, cỡ, màu]
const Loi: React.FC<{ dong: [string, number, string?][] }> = ({ dong }) => (
  <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", gap: 6, padding: "56px 70px" }}>
    {dong.map(([chu, co, mau]) => <Chu key={chu} co={co} mau={mau}>{chu}</Chu>)}
  </AbsoluteFill>
);
const Da: React.FC<{ ds: [number, number, number, number][] }> = ({ ds }) => <>{ds.map(([x, y, rong, xoay]) => <Giua key={`${x}${y}`} x={x} y={y} xoay={xoay}><Do ten="linh-thach" rong={rong} /></Giua>)}</>;

// Cười là linh thạch rơi
const Anh: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 70% 46%, #ffcf5a, #e8681c 46%, #7a1a10 100%)" }}>
    <Tia x={1350} y={480} mau="#fff0b0" p={0.9} f={8} />
    <Da ds={[[960, 130, 150, -20], [1790, 210, 190, 24], [1180, 60, 110, 30], [1640, 70, 130, -14], [1850, 520, 140, -30]]} />
    <div style={{ position: "absolute", inset: 0, filter: VIEN }}><HN co="can" x={1430} y={1850} cao={1950} mat="m-ngua-mat-cuoi" gocDau={-5} /></div>
    <Giua x={1480} y={1030}><Do ten="dong-linh-thach" rong={1200} /></Giua>
    <Da ds={[[440, 975, 165, -18], [1840, 740, 230, 12]]} />
    <Loi dong={[["CỨ VUI", 236, "#fff"], ["LÀ CÓ", 150, "#fff"], ["LINH THẠCH", 172]]} />
  </AbsoluteFill>
);
// Từ ba viên tới ngồi trên núi linh thạch, kèm biển cảnh giới
const NgheoGiau: React.FC = () => (
  <AbsoluteFill style={{ background: "#111" }}>
    <div style={{ position: "absolute", inset: 0, clipPath: "polygon(0 0, 47% 0, 39% 100%, 0 100%)", filter: "saturate(.55) brightness(.85)" }}>
      <S Nen={Nha} mo={2} troi={0}><HN x={470} y={1290} cao={1120} mat="m-hoang-hot" gocDau={7} /><Giua x={330} y={890}><Do ten="tay-ba-vien" rong={760} /></Giua></S>
    </div>
    <div style={{ position: "absolute", inset: 0, clipPath: "polygon(47.6% 0, 100% 0, 100% 100%, 39.6% 100%)" }}>
      <S Nen={KinhHong} mo={2} nen={1.2} sang={1.15} troi={0}>
        <Tia x={1350} y={380} mau="#ffe07a" p={1} f={4} />
        <Giua x={1370} y={640}><Do ten="ghe-quy" rong={700} /></Giua>
        <div style={{ position: "absolute", inset: 0, filter: VIEN }}><HN x={1370} y={1145} cao={1100} than="ngoi" mat="m-cuoi-tit" gocDau={-4} /></div>
        <Giua x={1060} y={1010}><Do ten="dong-linh-thach" rong={700} /></Giua><Giua x={1690} y={1010}><Do ten="dong-linh-thach" rong={760} /></Giua>
      </S>
    </div>
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 0, padding: "56px 70px 44px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 40 }}><Chu co={170} mau="#fff">3 VIÊN</Chu><Chu co={180}>GIÀU TO</Chu></div>
      <div style={{ display: "flex", justifyContent: "center", gap: 0, paddingLeft: 420 }}>
        <div style={{ background: "linear-gradient(#d3261b, #8f0f0c)", border: "10px solid #ffd84a", outline: "9px solid #111", borderRadius: 26, padding: "4px 44px", transform: "rotate(-3deg)" }}><Chu co={118} mau="#fff">TÁC GIẢ CẢNH</Chu></div>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
const HAI = ([["", Anh], ["-2", NgheoGiau]] as const).map(([duoi, A]) => ({ id: `van-bao-he-thong-thumb${duoi}`, Hinh: () => <PhongTo><A /></PhongTo> }));
export const ThumbVanBao: React.FC = () => <>{HAI.map(({ id, Hinh }) => <Still key={id} id={id} component={Hinh} width={1280} height={720} />)}</>;
