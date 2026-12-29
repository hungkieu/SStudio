// Bảng mẫu nhân vật chính Hà Nhân: đủ các dáng và ba tay rời, mỗi dáng một mặt hợp với nó. Mặt đặc trưng theo HA-NHAN.md.
import { AbsoluteFill, Still } from "remotion";
import { FONT } from "../font";
import { Gau } from "./Gau";
import neoHN4 from "./gau/ha-nhan-4/neo.json";
import { anhMat, anhMieng } from "./mat";

const MAC_DINH = "liec-lanh-moi-mim";
const NGHI = "nheo-mat-hoi-van";
const DAC_Y = "tu-dac-mim-cuoi";
const GUONG = "cuoi-guong-gao";
const SO = "het-hoang-so";
type O = { nhan: string; mat: string } & Partial<React.ComponentProps<typeof Gau>>;
const HANG: O[][] = [
  [
    { nhan: "đứng", mat: MAC_DINH },
    { nhan: "quay lưng", mat: MAC_DINH, than: "quay-lung" },
    { nhan: "ngồi", mat: MAC_DINH, than: "ngoi" },
    { nhan: "đọc hoàng lịch", mat: NGHI, than: "doc-lich" },
    { nhan: "vái chào", mat: GUONG, than: "vai-chao" },
    { nhan: "khoanh tay", mat: NGHI, than: "khoanh-tay" },
  ],
  [
    { nhan: "đứng đờ", mat: MAC_DINH, than: "dung-do" },
    { nhan: "giật lùi", mat: SO, than: "giat-lui" },
    { nhan: "khựng lại", mat: SO, than: "khung-lai" },
    { nhan: "co ro", mat: SO, than: "co-ro" },
    { nhan: "nhún vai", mat: GUONG, than: "nhun-vai" },
    { nhan: "chạy trốn", mat: SO, than: "chay" },
  ],
  [
    { nhan: "rón rén", mat: GUONG, than: "ron-ren" },
    { nhan: "đấm", mat: DAC_Y, than: "dam" },
    { nhan: "đá", mat: DAC_Y, than: "da" },
    { nhan: "tay chỉ", mat: DAC_Y, tay: "chi" },
    { nhan: "tay xòe", mat: GUONG, tay: "xoe" },
    { nhan: "tay nắm", mat: NGHI, tay: "dam" },
  ],
  [
    { nhan: "bò", mat: GUONG, than: "bo" },
    { nhan: "quỳ xin", mat: GUONG, than: "quy" },
    { nhan: "nằm vạ", mat: SO, than: "nam" },
    { nhan: "ôm chân", mat: GUONG, than: "om-chan" },
    { nhan: "nhảy dựng", mat: SO, than: "nhay" },
    { nhan: "chỉ thẳng", mat: DAC_Y, than: "chi-thang" },
  ],
];

const Bang: React.FC = () => (
  <AbsoluteFill style={{ background: "#d9c9a3", fontFamily: FONT, color: "#2b2b2b", display: "flex", flexDirection: "column", gap: 16, padding: "24px 40px" }}>
    {HANG.map((hang) => (
      <div key={hang[0].nhan} style={{ display: "flex", flex: 1, gap: 16, alignItems: "flex-end" }}>
        {hang.map(({ nhan, mat, ...g }) => (
          <div key={nhan} style={{ display: "flex", flex: 1, flexDirection: "column", alignItems: "center", gap: 4 }}>
            <Gau cao={400} bo="ha-nhan" {...g} mat={anhMat(mat, false)} />
            <div style={{ fontSize: 28, fontWeight: 600, lineHeight: 1.2 }}>{nhan}</div>
          </div>
        ))}
      </div>
    ))}
  </AbsoluteFill>
);

// Bộ áo đen đang dùng: mọi dáng có trong neo.json, tên ghi dưới là tên gọi trong code
const MAT4: Record<string, string> = { "chi-tay": "m-gian", "gio-tay": "m-gian", tat: "m-gian", "chap-tay": "m-cuoi-tit", quy: "m-tron-mat", bo: "m-tron-mat", "ngoi-thien": "m-nham-mat" };
const Bang4: React.FC = () => (
  <AbsoluteFill style={{ background: "#d9c9a3", fontFamily: FONT, color: "#2b2b2b", display: "flex", flexWrap: "wrap", alignContent: "space-evenly", justifyContent: "center", gap: 10, padding: 20 }}>
    {(Object.keys(neoHN4.than) as (keyof typeof neoHN4.than)[]).map((than) => (
      <div key={than} style={{ display: "flex", width: 360, flexDirection: "column", alignItems: "center", gap: 4 }}>
        <Gau cao={460} bo="ha-nhan-4" than={than} mat={anhMieng(MAT4[than] ?? "m-lanh-lung", false)} />
        <div style={{ fontSize: 28, fontWeight: 600, lineHeight: 1.2 }}>{than}</div>
      </div>
    ))}
  </AbsoluteFill>
);

export const BangHaNhan: React.FC = () => (
  <>
    <Still id="phim-ha-nhan" component={Bang} width={1920} height={1870} />
    <Still id="phim-ha-nhan-4" component={Bang4} width={1920} height={2120} />
  </>
);
