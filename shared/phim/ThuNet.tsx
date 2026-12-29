// Cảnh thử hình mới: `phim-thu-net` (Hà Nhân nói với ác nữ và tóc bạc, 150 khung), `phim-thu-net-ca-nguoi`, `phim-ho-so-ha-nhan` (27 mặt cắt từ video mẫu: cat-mat-mau.py).
import { AbsoluteFill, Composition, Img, Still, useCurrentFrame } from "remotion";
import nen from "./canh/vo-luong-tong/N4.jpg";
import { Gau } from "./Gau";
import { anhMieng, vongNoi } from "./mat";
import { Vai } from "./Vai";

const Canh: React.FC = () => {
  const f = useCurrentFrame();
  const a = vongNoi(f, f >= 10 && f < 50);
  const b = vongNoi(f, f >= 55 && f < 95);
  const c = vongNoi(f, f >= 100 && f < 140);
  return (
    <AbsoluteFill>
      <Img src={nen} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.8)" }} />
      <div style={{ display: "flex", flex: 1, gap: 50, alignItems: "flex-end", justifyContent: "center" }}>
        <div style={{ transform: "translateY(400px)" }}>
          <Vai ten="ac-nu" lat cao={1250} mat={f < 95 ? "thuong" : "gian"} {...b} />
        </div>
        <div style={{ transform: "translateY(330px)", margin: "0 -130px" }}>
          <Gau cao={1330} bo="ha-nhan-4" mat={anhMieng(f < 52 ? "m-tu-dac" : f < 97 ? "m-ngo-ngac" : "m-hoang-hot", a.mo)} gat={a.gat} />
        </div>
        <div style={{ transform: "translateY(430px)" }}>
          <Vai ten="toc-bac" cao={1400} mat={f < 97 ? "thuong" : "gian"} {...c} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
// Cả người, để xem quần áo
const CaNguoi: React.FC = () => (
  <AbsoluteFill style={{ background: "#d9c9a3", display: "flex", flexDirection: "row", gap: 30, alignItems: "flex-end", justifyContent: "center", paddingBottom: 30 }}>
    <Vai ten="hong-y" cao={940} mat="thuong" />
    <Vai ten="ac-nu" cao={930} mat="cuoi" />
    <Gau cao={930} bo="ha-nhan-4" mat={anhMieng("m-tu-dac", false)} />
    <Vai ten="toc-bac" cao={1000} mat="thuong" />
  </AbsoluteFill>
);
const MAT = "mom-thu ngo-ngac nham-nho mat-ac vui-ve khinh-bi lanh-lung say-do tu-dac gian-ngoac meu-mao mo-gian cuoi-gian ngua-mat-cuoi cuoi-tit cau-co tron-mat cuoi-nham-hiem het-gian quat le-luoi nham-mat hoang-hot u-am cuoi-ngoac anh-tuan cuoi-nhech".split(" ");
// Mỗi mặt hai hàng: ngậm, há
const HoSoHN: React.FC = () => (
  <AbsoluteFill style={{ background: "#7d9a90", display: "flex", flexDirection: "column", gap: 6, padding: 6 }}>
    {[0, 9, 18].flatMap((i) =>
      [false, true].map((mo) => (
        <div key={`${i}${mo}`} style={{ display: "flex", height: 250, gap: 4 }}>
          {MAT.slice(i, i + 9).map((m) => (
            <div key={m} style={{ display: "flex", width: 208, justifyContent: "center", overflow: "hidden", position: "relative" }}>
              <Gau cao={560} bo="ha-nhan-4" mat={anhMieng(`m-${m}`, mo)} />
              <div style={{ position: "absolute", bottom: 0, width: "100%", textAlign: "center", font: "20px sans-serif", color: "#fff", background: "#0008" }}>{m}</div>
            </div>
          ))}
        </div>
      )),
    )}
  </AbsoluteFill>
);
export const ThuNet: React.FC = () => (
  <>
    <Composition id="phim-thu-net" component={Canh} durationInFrames={150} fps={30} width={1920} height={1080} />
    <Still id="phim-thu-net-ca-nguoi" component={CaNguoi} width={1920} height={1080} />
    <Still id="phim-ho-so-ha-nhan" component={HoSoHN} width={1920} height={1550} />
  </>
);
