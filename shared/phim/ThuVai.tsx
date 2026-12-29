// Cảnh thử cho mọi vai trong gau/vai/neo.json: `phim-vai-<tên>`, 120 khung, đứng cạnh Hà Nhân.
// 0–39 đứng yên, 40–79 nói, 80–99 giật mình (thụt cổ, ngả sau), 100–119 quay sang phải. Vai mới tự có cảnh, không sửa file này.
import { AbsoluteFill, Composition, Still, useCurrentFrame } from "remotion";
import neoJson from "./gau/vai/neo.json";
import { Gau } from "./Gau";
import { anhMat, vongNoi } from "./mat";
import { Vai } from "./Vai";

// Hồ sơ nhân vật: `phim-ho-so-<tên>`. Hàng 1 là mọi biểu cảm ngậm miệng, hàng 2 há miệng, các hàng sau là góc đầu. Duyệt xong mới vào cảnh.
type HoSo = { bieu: Record<string, string>; goc?: object; dang?: object };
const hoSo = (ten: string) => (neoJson as unknown as Record<string, HoSo>)[ten];
const hangHoSo = (ten: string) => [{}, { mo: true }, { nhin: "cui" as const }, { nhin: "ngua" as const }, ...Object.keys(hoSo(ten).goc ?? {}).map((goc) => ({ goc }))];
const BangHoSo: React.FC<{ ten: string }> = ({ ten }) => (
  <AbsoluteFill style={{ background: "#5b6f6a", display: "flex", flexDirection: "column" }}>
    {hangHoSo(ten).map((h, i) => (
      <div key={i} style={{ display: "flex", height: 430, gap: 40, justifyContent: "center", overflow: "hidden", paddingTop: 20, boxSizing: "border-box" }}>
        {Object.keys(hoSo(ten).bieu).map((m) => (
          <Vai key={m} ten={ten} cao={Math.min(900, 4050 / Object.keys(hoSo(ten).bieu).length)} mat={m} {...h} />
        ))}
      </div>
    ))}
  </AbsoluteFill>
);

const Canh: React.FC<{ ten: string }> = ({ ten }) => {
  const f = useCurrentFrame();
  const giat = f >= 80 && f < 100 ? Math.min(1, (f - 80) / 5) : 0;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#5b6f6a 0 70%, #57483a 70%)" }}>
      <div style={{ display: "flex", flex: 1, gap: 120, alignItems: "flex-end", justifyContent: "center", paddingBottom: 70 }}>
        <Vai ten={ten} cao={860} {...vongNoi(f, f >= 40 && f < 80)} gocDau={giat * 7} dauY={giat * 22} nhun={giat * 14} lat={f >= 100} />
        <Gau cao={920} bo="ha-nhan" mat={anhMat("liec-lanh-moi-mim", false)} />
      </div>
    </AbsoluteFill>
  );
};

// Dáng đứng cạnh các dáng thêm: `phim-dang-<tên>`
const BangDang: React.FC<{ ten: string }> = ({ ten }) => (
  <AbsoluteFill style={{ background: "#5b6f6a", display: "flex", flexDirection: "row", gap: 190, alignItems: "flex-end", justifyContent: "center", paddingBottom: 40 }}>
    {[undefined, ...Object.keys(hoSo(ten).dang ?? {})].map((dang) => <Vai key={dang ?? "dung"} ten={ten} cao={800} dang={dang} mat={dang === "quy" ? "hoang" : dang ? "gian" : "thuong"} />)}
  </AbsoluteFill>
);

export const ThuVai: React.FC = () => (
  <>
    {Object.keys(neoJson).filter((ten) => hoSo(ten).dang).map((ten) => (
      <Still key={ten} id={`phim-dang-${ten}`} component={BangDang} defaultProps={{ ten }} width={1920} height={940} />
    ))}
    {Object.keys(neoJson).map((ten) => (
      <Still key={ten} id={`phim-ho-so-${ten}`} component={BangHoSo} defaultProps={{ ten }} width={1920} height={430 * hangHoSo(ten).length} />
    ))}
    {Object.keys(neoJson).map((ten) => (
      <Composition key={ten} id={`phim-vai-${ten}`} component={Canh} defaultProps={{ ten }} width={1920} height={1080} fps={30} durationInFrames={120} />
    ))}
  </>
);
