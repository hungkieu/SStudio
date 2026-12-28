// Nhân vật giấy: thân (tay vẽ liền) + đầu rời + mặt, tay rời khi cần. Mảnh và điểm neo do lap-thu.py xuất ra gau/.
// Mặc định đứng yên. Các góc dưới đây chỉ khác 0 khi câu thoại có lý do (docs/PHIM-GAU.md mục 4).
import { Img } from "remotion";
import neo from "./gau/neo.json";
import dau from "./gau/dau.png";
import dung from "./gau/dung.png";
import ngoi from "./gau/ngoi.png";
import thieuTay from "./gau/thieu-tay.png";
import tayChi from "./gau/tay-chi.png";
import tayXoe from "./gau/tay-xoe.png";
import tayDam from "./gau/tay-dam.png";

const RONG = 1024;
const CAO = 1536;
const THAN = { dung, ngoi, "thieu-tay": thieuTay };
const TAY = { chi: tayChi, xoe: tayXoe, dam: tayDam };

// Đặt ảnh sao cho điểm neo (px trên ảnh gốc) trùng điểm (x, y) của khung, phóng co, xoay quanh chính điểm neo.
const taiNeo = ([nx, ny]: number[], [x, y]: number[], co: number, goc: number): React.CSSProperties => ({
  position: "absolute",
  left: x - nx,
  top: y - ny,
  maxWidth: "none",
  transformOrigin: `${nx}px ${ny}px`,
  transform: `rotate(${goc}deg) scale(${co})`,
});

export const Gau: React.FC<{
  cao: number; // chiều cao khung nhân vật, px
  than?: "dung" | "ngoi";
  tay?: keyof typeof TAY; // có tay thì tự dùng thân thiếu tay
  mat?: string; // ảnh mặt, khung vuông
  nghieng?: number; // độ skew của thân: dương = rướn về phía nhìn (trái), âm = lùi
  gocDau?: number; // độ, thêm vào độ nghiêng theo thân
  gocTay?: number; // độ, dương = tay giơ lên
}> = ({ cao, than = "dung", tay, mat, nghieng = 0, gocDau = 0, gocTay = 0 }) => {
  const ten = tay ? "thieu-tay" : than;
  const t = neo.than[ten];
  // Skew chỉ áp lên thân, bàn chân đứng im. Đầu và tay dời theo cổ, vai nhưng không bị méo.
  const doi = (y: number) => -Math.tan((nghieng * Math.PI) / 180) * (t.dat - y);
  return (
    <div style={{ width: (cao * RONG) / CAO, height: cao, flex: "none" }}>
      <div style={{ position: "relative", width: RONG, height: CAO, transformOrigin: "0 0", transform: `scale(${cao / CAO})` }}>
        {tay && "vai" in t ? (
          <Img
            src={TAY[tay]}
            style={taiNeo(neo.tay.neo[tay], [t.vai[0] + doi(t.vai[1]), t.vai[1]], neo.tay.co, neo.tay.goc + gocTay - nghieng * 0.5)}
          />
        ) : null}
        <Img
          src={THAN[ten]}
          style={{ position: "absolute", left: 0, top: 0, transformOrigin: `${t.co[0]}px ${t.dat}px`, transform: `skewX(${nghieng}deg)` }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: RONG,
            height: CAO,
            transformOrigin: `${t.co[0]}px ${t.co[1]}px`,
            transform: `translateX(${doi(t.co[1])}px) rotate(${gocDau - nghieng * 0.5}deg)`,
          }}
        >
          <Img src={dau} style={taiNeo(neo.dau.neo, t.co, neo.dau.co, 0)} />
          {mat ? (
            <Img src={mat} style={{ position: "absolute", left: t.co[0] - 173, top: t.co[1] - 330, width: 250, height: 250, objectFit: "contain" }} />
          ) : null}
        </div>
      </div>
    </div>
  );
};
