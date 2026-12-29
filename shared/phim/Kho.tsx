// Bảng chọn: `phim-kho-vai` mọi vai phụ đã có hồ sơ, `phim-kho-do` mọi tay, đồ vật, hình nộm. Tên dưới hình là tên gọi trong code.
import { AbsoluteFill, Img, Still } from "remotion";
import { FONT } from "../font";
import khoDo from "./do/kho.json"; // do lap-do.py ghi
import neoJson from "./gau/vai/neo.json";
import { Vai } from "./Vai";

type Ctx = { (id: string): string | { default: string } };
const ctx = (require as unknown as { context(d: string, sub: boolean, r: RegExp): Ctx }).context("./do", false, /\.png$/);
export type TenDo = keyof typeof khoDo;
export const anhDo = (ten: TenDo) => {
  const m = ctx(`./${ten}.png`);
  return typeof m === "string" ? m : m.default;
};

const NHOM: [string, string[]][] = [
  ["nữ", ["mi-nhan", "nu-thuong", "ac-nu", "lao-ba"]],
  ["nam", ["my-nam", "nam-thuong", "lao-ong", "ac-nam"]],
];
const O: React.FC<{ ten: string; rong: number; children: React.ReactNode }> = ({ ten, rong, children }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", gap: 6, width: rong }}>
    {children}
    <div style={{ fontSize: 26, fontWeight: 600, lineHeight: 1.2 }}>{ten}</div>
  </div>
);
const khung: React.CSSProperties = { background: "#d9c9a3", fontFamily: FONT, color: "#2b2b2b", display: "flex", flexDirection: "column", gap: 24, padding: 30, justifyContent: "space-evenly" };

const vai = neoJson as unknown as Record<string, { loai: string }>;
const BangVai: React.FC = () => (
  <AbsoluteFill style={khung}>
    {NHOM.map(([nhan, loai]) => (
      <div key={nhan} style={{ display: "flex", flexWrap: "wrap", gap: 5, justifyContent: "center" }}>
        {Object.keys(vai)
          .filter((t) => loai.includes(vai[t].loai))
          .sort((a, b) => loai.indexOf(vai[a].loai) - loai.indexOf(vai[b].loai))
          .map((t) => (
            <O key={t} ten={t} rong={225}>
              <Vai ten={t} cao={470} mat="thuong" />
            </O>
          ))}
      </div>
    ))}
  </AbsoluteFill>
);

const BangDo: React.FC = () => (
  <AbsoluteFill style={khung}>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "center" }}>
      {(Object.keys(khoDo) as TenDo[]).map((t) => (
        <O key={t} ten={t} rong={280}>
          <Img src={anhDo(t)} style={{ maxWidth: 260, maxHeight: 240 }} />
        </O>
      ))}
    </div>
  </AbsoluteFill>
);

export const Kho: React.FC = () => (
  <>
    <Still id="phim-kho-vai" component={BangVai} width={1920} height={2260} />
    <Still id="phim-kho-do" component={BangDo} width={1920} height={1000} />
  </>
);
