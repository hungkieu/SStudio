// Cảnh thử động tác (giai đoạn 2, docs/PHIM-GAU.md): mỗi đoạn 4 giây, bắt đầu và kết thúc ở tư thế đứng yên.
// Mặt lấy từ tham-khao/ (không vào git, không được đưa vào video). Máy thiếu thư mục đó thì mặt để trống.
import { AbsoluteFill, Composition, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../font";
import { ease, useTween } from "../motion";
import { Gau } from "./Gau";

type Ctx = { keys(): string[]; (id: string): string | { default: string } };
// Bundler chỉ nhận require.context viết thẳng, không qua biến
const ctx = (require as unknown as { context(d: string, sub: boolean, r: RegExp): Ctx }).context(
  "./tham-khao",
  true,
  /mat-nguoi\/(tu-dac-mim-cuoi|nhuong-may-hoi-lai|sup-mi-meo-mieng|ha-hoc-tron-mat|be-moi-khinh)-[12]\.svg$/,
);
const anhMat = (ten: string, mo: boolean) => {
  const k = `./mat-nguoi/${ten}-${mo ? 1 : 2}.svg`;
  if (!ctx.keys().includes(k)) return undefined;
  const m = ctx(k);
  return typeof m === "string" ? m : m.default;
};

type Kieu = "yen" | "lac-dau" | "ruon" | "lui" | "tay";
type Cot = { nhan: string; mat: string; do?: number; than?: "dung" | "ngoi"; tay?: "chi" | "xoe" | "dam" };
const DOAN: { kieu: Kieu; ten: string; cot: [Cot, Cot, Cot] }[] = [
  {
    kieu: "yen",
    ten: "Mặc định: đứng yên, chỉ có miệng",
    cot: [
      { nhan: "đứng", mat: "tu-dac-mim-cuoi" },
      { nhan: "đứng, có tay rời", mat: "sup-mi-meo-mieng", tay: "chi" },
      { nhan: "ngồi", mat: "nhuong-may-hoi-lai", than: "ngoi" },
    ],
  },
  {
    kieu: "lac-dau",
    ten: "Lắc đầu: đắc ý, nói say sưa",
    cot: [
      { nhan: "nhẹ, 2 độ", mat: "tu-dac-mim-cuoi", do: 2 },
      { nhan: "vừa, 4 độ", mat: "tu-dac-mim-cuoi", do: 4 },
      { nhan: "mạnh, 7 độ", mat: "tu-dac-mim-cuoi", do: 7 },
    ],
  },
  {
    kieu: "ruon",
    ten: "Rướn tới: ép hỏi, háo hức",
    cot: [
      { nhan: "nhẹ, 4 độ", mat: "be-moi-khinh", do: 4 },
      { nhan: "vừa, 8 độ", mat: "be-moi-khinh", do: 8 },
      { nhan: "mạnh, 13 độ", mat: "be-moi-khinh", do: 13 },
    ],
  },
  {
    kieu: "lui",
    ten: "Lùi lại: sợ, sốc",
    cot: [
      { nhan: "nhẹ, 3 độ", mat: "ha-hoc-tron-mat", do: 3 },
      { nhan: "vừa, 7 độ", mat: "ha-hoc-tron-mat", do: 7 },
      { nhan: "mạnh, 12 độ", mat: "ha-hoc-tron-mat", do: 12 },
    ],
  },
  {
    kieu: "tay",
    ten: "Tay rời: thân và đầu đứng yên",
    cot: [
      { nhan: "chỉ, nhấn hai lần", mat: "sup-mi-meo-mieng", tay: "chi" },
      { nhan: "xòe tay vẫy", mat: "tu-dac-mim-cuoi", tay: "xoe" },
      { nhan: "giơ nắm đấm", mat: "be-moi-khinh", tay: "dam" },
    ],
  },
];
const FPS = 30;
const DAI = 4 * FPS;
const TU = 0.9; // giây bắt đầu động tác
const DEN = 2.9; // giây về lại đứng yên
const NGHI = 115; // độ hạ tay để khuất hẳn sau lưng lúc nghỉ

const Dien: React.FC<Cot & { kieu: Kieu }> = ({ kieu, mat, do: goc = 0, than, tay }) => {
  const k = useTween();
  const f = useCurrentFrame();
  const s = f / useVideoConfig().fps;
  const song = (hz: number) => Math.sin((s - TU) * hz * 2 * Math.PI);
  // Vào nhanh, giữ, về: 0 → 1 → 0
  const bao = (vao: number, ra: number) => k(TU, TU + vao) - k(DEN, DEN + ra, 0, 1, ease.inOut);
  // Miệng mấp máy theo nhịp tiếng (khoảng 4 tiếng mỗi giây), ngậm khi hết câu
  const noi = s > 0.4 && s < 3.2 && [1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0][Math.floor(f / 4) % 11] === 1;

  let nghieng = 0;
  let gocDau = 0;
  let gocTay = 0;
  if (kieu === "lac-dau") gocDau = goc * bao(0.2, 0.3) * song(1.4);
  if (kieu === "ruon") nghieng = goc * bao(0.3, 0.35);
  if (kieu === "lui") nghieng = -goc * bao(0.18, 0.5);
  if (kieu === "tay") {
    gocTay = -NGHI + NGHI * bao(0.3, 0.35);
    if (tay === "chi") gocTay += [1.6, 2.1].reduce((t, a) => t - 14 * (k(a, a + 0.1) - k(a + 0.1, a + 0.3)), 0);
    if (tay === "xoe") gocTay += 10 * bao(0.3, 0.2) * song(2);
    if (tay === "dam") gocTay += 4 * bao(0.3, 0.2) * song(5);
  }
  return <Gau cao={860} than={than} tay={tay} mat={anhMat(mat, noi)} nghieng={nghieng} gocDau={gocDau} gocTay={gocTay} />;
};

const Canh: React.FC = () => (
  <AbsoluteFill style={{ background: "#d9c9a3", fontFamily: FONT, color: "#2b2b2b" }}>
    {DOAN.map((d, i) => (
      <Sequence key={d.kieu} name={d.kieu} from={i * DAI} durationInFrames={DAI} premountFor={FPS}>
        <AbsoluteFill style={{ display: "flex", flexDirection: "column", gap: 8, padding: "36px 60px" }}>
          <div style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.2, textAlign: "center" }}>{d.ten}</div>
          <div style={{ display: "flex", flex: 1, gap: 24 }}>
            {d.cot.map((c) => (
              <div key={c.nhan} style={{ display: "flex", flex: 1, flexDirection: "column", alignItems: "center", gap: 4 }}>
                <Dien kieu={d.kieu} {...c} />
                <div style={{ fontSize: 40, fontWeight: 600, lineHeight: 1.2 }}>{c.nhan}</div>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const ThuDongTac: React.FC = () => (
  <Composition id="phim-thu-dong-tac" component={Canh} durationInFrames={DOAN.length * DAI} fps={FPS} width={1920} height={1080} />
);
