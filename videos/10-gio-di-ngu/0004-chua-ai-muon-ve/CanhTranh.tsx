// Dựng các cảnh trong canh.ts. Tranh chưa có thì hiện nền giấy ghi tên file, có file là tự vào chỗ.
import {
  AbsoluteFill,
  Img,
  interpolate,
  Sequence,
  useVideoConfig,
} from "remotion";
import chieu from "./assets/chieu.png";
import giay from "./assets/lop/giay.jpg";
import trang from "./assets/trang.png";
import { CANH, type Canh, type Vat } from "./canh";
import { doan, GocGio, useGiay } from "./gio";
import { DOI, Lop } from "./Lop";
import { Mua } from "./Mua";
import { TranhNuoc } from "./TranhNuoc";

type Mod = string | { default: string };
type Ctx = { keys(): string[]; (k: string): Mod };
// Bundler chỉ nhận require.context viết thẳng, không qua biến
type Req = { context: (d: string, sub: boolean, re: RegExp) => Ctx };
const bang = (c: Ctx) =>
  Object.fromEntries(
    c.keys().map((k) => {
      const m = c(k);
      return [
        k.replace(/^\.\/(vat-)?|\.png$/g, ""),
        typeof m === "string" ? m : m.default,
      ];
    }),
  );
export const TRANH: Record<string, string | undefined> = {
  ...bang(
    (require as unknown as Req).context("./assets/canh", false, /\.png$/),
  ),
  chieu,
  trang,
  giay,
};
const VAT: Record<string, string | undefined> = bang(
  (require as unknown as Req).context("./assets/lop", false, /vat-.*\.png$/),
);

const Thieu: React.FC<{ ten: string }> = ({ ten }) => (
  <AbsoluteFill
    style={{
      backgroundColor: "#CFC4AE",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 44,
      color: "#6B6455",
    }}
  >
    chờ tranh: {ten}.png
  </AbsoluteFill>
);

export const VatRoi: React.FC<{ v: Vat; id: string; het: number }> = ({
  v,
  id,
  het,
}) => {
  const t = useGiay();
  const src = VAT[v.ten];
  if (!src) return null;
  const lac =
    v.lac && t > v.den
      ? v.lac * Math.exp(-(t - v.den) * 0.7) * Math.sin((t - v.den) * 3.4) +
        0.9 * Math.sin(t * 1.3)
      : 0;
  return (
    <Lop
      id={id}
      den={v.den}
      tu={v.tu}
      troi={v.troi}
      het={het}
      tan={v.tan}
      loc={
        v.dem
          ? "grayscale(1) brightness(.46) sepia(1) hue-rotate(182deg) saturate(.42)"
          : ""
      }
    >
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "center",
          opacity: v.mo ?? 1,
        }}
      >
        <Img
          src={src}
          style={{
            height: v.cao,
            maxWidth: "none",
            flexShrink: 0,
            marginBottom: v.day ?? -4,
            transform: `translateX(${v.x - 960}px) rotate(${lac + (v.nghieng ?? 0)}deg) scaleX(${v.lat ? -1 : 1})`,
            transformOrigin: v.nghieng ? "50% 100%" : "50% 0%",
          }}
        />
      </AbsoluteFill>
    </Lop>
  );
};

const MotCanh: React.FC<{ c: Canh; het: number }> = ({ c, het }) => {
  const t = useGiay();
  const src = TRANH[c.nen] ?? (c.nen === "trang-nuoc" ? trang : undefined);
  const [s0, x0, y0, s1, x1, y1] = c.may ?? [1, 0, 0, 1.05, 0, 0];
  const q = doan(t, c.tu - DOI, het);
  const l = (a: number, b: number) => a + (b - a) * q;
  const vo = c.vo
    ? c.vo.length > 1
      ? interpolate(
          t,
          c.vo.map((m) => m[0]),
          c.vo.map((m) => m[1]),
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        )
      : c.vo[0][1]
    : 0;
  const hinh = (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `translate(${l(x0, x1)}px, ${l(y0, y1)}px) scale(${l(s0, s1)})`,
        }}
      >
        {!src ? (
          <Thieu ten={c.nen} />
        ) : c.vo || c.gon ? (
          <TranhNuoc src={src} vo={vo} cham={c.cham ?? -99} chan={c.gon} />
        ) : (
          <Img
            src={src}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        )}
      </AbsoluteFill>
      {c.suong ? (
        <AbsoluteFill style={{ opacity: 1 - doan(t, c.suong[0], c.suong[1]) }}>
          <Img src={giay} style={{ width: "100%", height: "100%" }} />
        </AbsoluteFill>
      ) : null}
      {c.vat?.map((v, i) => (
        <VatRoi key={i} v={v} id={`${c.id}-${i}`} het={het} />
      ))}
      {c.mua ? <Mua dam={c.mua} /> : null}
    </AbsoluteFill>
  );
  if (c.vao === "lao") {
    return (
      <Lop id={`c-${c.id}`} den={c.tu} tu={c.huong ?? [1920, 0]} het={het} vien>
        {hinh}
      </Lop>
    );
  }
  const d = c.dai ?? 1;
  return (
    <AbsoluteFill style={{ opacity: doan(t, c.tu - d * 0.6, c.tu + d * 0.4) }}>
      {hinh}
    </AbsoluteFill>
  );
};

/** Các cảnh từ CANH, cảnh sau đè cảnh trước; cảnh trước ở lại tới khi cảnh sau phủ kín. */
export const CanhTranh: React.FC<{ het: number }> = ({ het }) => {
  const { fps } = useVideoConfig();
  return CANH.map((c, i) => {
    const sau = CANH[i + 1];
    const cuoi = sau ? sau.tu + Math.max(0.7, (sau.dai ?? 1) * 0.4 + 0.1) : het;
    const dau = Math.floor(
      (c.tu - Math.max(DOI, c.vao === "tan" ? (c.dai ?? 1) * 0.6 : 0)) * fps,
    );
    return (
      <Sequence
        key={c.id}
        name={c.id}
        from={dau}
        durationInFrames={Math.ceil(cuoi * fps) - dau}
      >
        <GocGio.Provider value={dau / fps}>
          <MotCanh c={c} het={cuoi} />
        </GocGio.Provider>
      </Sequence>
    );
  });
};
