// Bản dọc 9:16 cho TikTok/Shorts, biên tập từ đoạn 0:43 đến 1:14 của video dài (Video.tsx giữ nguyên).
// Cùng tranh, lời, mốc phách; chỉ bố cục lại. Tranh ngang hiện qua một "cửa" cắt theo `tam`, vật rời đặt thẳng trong khung dọc.
import {
  AbsoluteFill,
  Composition,
  Easing,
  Html5Audio,
  Img,
  interpolate,
  Sequence,
} from "remotion";
import nhac from "./assets/nhac.wav";
import type { Canh } from "./canh";
import { TRANH, VatRoi } from "./CanhTranh";
import "./font";
import { doan, GocGio, phach as p, useGiay } from "./gio";
import { DOI, Lop } from "./Lop";
import { LoiDe } from "./LoiDe";
import { SongNuoc } from "./SongNuoc";
import { TranhNuoc } from "./TranhNuoc";

const FPS = 30;
const [W, H] = [1080, 1920];
const DAU = 1303 / FPS; // 43,43: chỗ lặng ngay trước "Đèn chài"
const KHUNG = 933; // hết ở 74,53: chỗ lặng sau "rồi nhỉ?"
const HET = DAU + KHUNG / FPS;
const PHU = H / 1080; // tỉ lệ để tranh 1920×1080 phủ hết chiều cao
const MUC = 1.27; // +2,1 dB: đoạn này đo được −16,1 LUFS, đỉnh −4,0 dBTP

type CanhDoc = Omit<Canh, "chan" | "song" | "may"> & {
  tam: readonly [number, number]; // phần ngang của tranh (0..1) nằm giữa khung, lúc đầu → cuối
  k?: number; // tỉ lệ cửa, mặc định phủ hết chiều cao
  y?: number; // px đẩy tranh xuống, chừa chỗ cho lời
  bu?: "guong" | "le"; // lấp chỗ hở phía trên: soi gương bầu trời, hoặc mảng nước ở lề trái tranh
};

// Mốc giây như canh.ts. Trong `vat`, x tính như khung ngang: 960 là giữa khung.
const CANH_DOC: readonly CanhDoc[] = [
  {
    id: "den-chai",
    tu: DAU - 1,
    nen: "den-chai",
    gon: 0.6,
    vao: "tan",
    tam: [0.34, 0.38],
    vat: [
      {
        ten: "den",
        den: p(44.0),
        tu: [0, -1900],
        x: 1155,
        cao: 1250,
        day: 383,
        lac: 5,
      },
    ],
  },
  {
    id: "trang-non",
    tu: p(47.0),
    nen: "trang-non",
    gon: 0.62,
    vao: "lao",
    huong: [W, 0],
    tam: [0.78, 0.81],
  },
  {
    id: "trang-vo",
    tu: p(50.0),
    nen: "trang-nuoc",
    vao: "lao",
    huong: [0, H],
    tam: [0.5, 0.5],
    k: 1.19,
    y: 509,
    bu: "le",
    vo: [
      [54.0, 0],
      [54.7, 1],
      [59, 0.8],
    ],
    cham: p(54.35),
    vat: [
      {
        ten: "mai-cheo",
        den: p(51.3),
        tu: [1300, -730],
        x: 1353,
        cao: 760,
        day: 606,
        troi: [0, 0, -24, 16],
        dem: true,
        tan: [57.4, 58.6],
      },
    ],
  },
  {
    id: "khoan-cheo",
    tu: p(59.04),
    nen: "trang",
    gon: 0.66,
    vao: "tan",
    dai: 1.4,
    tam: [0.5, 0.765],
    y: 260,
    bu: "guong",
  },
  {
    id: "trang-lien",
    tu: 62.9,
    nen: "trang-nuoc",
    vao: "tan",
    dai: 1,
    tam: [0.5, 0.5],
    k: 1.19,
    y: 509,
    bu: "le",
    vo: [
      [62, 0.85],
      [64.6, 0],
    ],
  },
  {
    id: "theo-trang",
    tu: p(65.5),
    nen: "song-dem-1",
    gon: 0.6,
    vao: "lao",
    huong: [W, 0],
    tam: [0.45, 0.51],
  },
  {
    id: "ke-den-dau",
    tu: 69.2,
    nen: "song-dem-2",
    gon: 0.6,
    vao: "tan",
    dai: 0.9,
    tam: [0.48, 0.52],
    vat: [
      {
        ten: "nam",
        den: p(69.6),
        tu: [-1000, 0],
        x: 665,
        cao: 1000,
        day: -60,
        nghieng: 8,
        troi: [-16, 0, 6, 0],
        dem: true,
      },
      {
        ten: "nu-2",
        den: p(70.27),
        tu: [1000, 0],
        x: 1235,
        cao: 1000,
        day: -50,
        nghieng: 6,
        troi: [16, 0, -6, 0],
        dem: true,
      },
    ],
  },
];

/** Cửa nhìn vào tranh ngang 1920×1080: phóng `k`, điểm `tam` nằm giữa khung dọc, mép trên ở `y`. */
const Cua: React.FC<{
  k?: number;
  tam: number;
  y?: number;
  lat?: boolean;
  mask?: string;
  children: React.ReactNode;
}> = ({ k = PHU, tam, y = 0, lat, mask, children }) => (
  <Sequence
    width={1920}
    height={1080}
    style={{
      inset: "0 auto auto 0",
      width: 1920,
      height: 1080,
      transformOrigin: "0 0",
      transform: `translate(${W / 2 - tam * 1920 * k}px, ${y}px) scale(${k}, ${lat ? -k : k})`,
      maskImage: mask,
    }}
  >
    {children}
  </Sequence>
);

const Tranh: React.FC<{ src: string }> = ({ src }) => (
  <Img
    src={src}
    style={{ width: "100%", height: "100%", objectFit: "cover" }}
  />
);

const MotCanhDoc: React.FC<{ c: CanhDoc; het: number }> = ({ c, het }) => {
  const t = useGiay();
  const src = TRANH[c.nen];
  if (!src) throw new Error(`Thiếu tranh ${c.nen}`);
  const q = Easing.inOut(Easing.quad)(doan(t, c.tu, het - 0.6));
  const tam = c.tam[0] + (c.tam[1] - c.tam[0]) * q;
  const vo = c.vo
    ? interpolate(
        t,
        c.vo.map((m) => m[0]),
        c.vo.map((m) => m[1]),
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
      )
    : 0;
  const hinh = (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {c.bu === "guong" ? (
        <Cua tam={tam} y={(c.y ?? 0) + 1} lat>
          <Tranh src={src} />
        </Cua>
      ) : null}
      {c.bu === "le" ? (
        <Cua tam={0.16}>
          <Tranh src={src} />
        </Cua>
      ) : null}
      <Cua
        k={c.k}
        tam={tam}
        y={c.y}
        mask={
          c.bu === "le"
            ? "linear-gradient(transparent, #000 13%, #000 87%, transparent)"
            : undefined
        }
      >
        <TranhNuoc src={src} vo={vo} cham={c.cham ?? -99} chan={c.gon} />
      </Cua>
      {c.vat?.map((v, i) => (
        <VatRoi key={i} v={v} id={`d-${c.id}-${i}`} het={het} />
      ))}
    </AbsoluteFill>
  );
  if (c.vao === "lao")
    return (
      <Lop id={`dc-${c.id}`} den={c.tu} tu={c.huong ?? [W, 0]} het={het} vien>
        {hinh}
      </Lop>
    );
  const d = c.dai ?? 1;
  return (
    <AbsoluteFill style={{ opacity: doan(t, c.tu - d * 0.6, c.tu + d * 0.4) }}>
      {hinh}
    </AbsoluteFill>
  );
};

/** Tên bài nhỏ ở góc dưới lúc mở đầu, trên vùng nút của TikTok. */
const TenNho: React.FC = () => {
  const di = doan(useGiay(), 46, 46.8);
  if (di === 1) return null;
  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "flex-start",
        gap: 14,
        padding: "0 140px 430px 80px",
        color: "#F3E8D2",
        lineHeight: 1.2,
        textShadow: "0 0 8px rgba(14,24,44,.6), 0 0 22px rgba(14,24,44,.7)",
        opacity: 1 - di,
        filter: di > 0 ? `blur(${di * 9}px)` : undefined,
      }}
    >
      <div style={{ fontFamily: "Charm", fontWeight: 700, fontSize: 64 }}>
        Chưa ai muốn về
      </div>
      <div
        style={{
          fontFamily: '"Ma Shan Zheng"',
          fontSize: 40,
          letterSpacing: 8,
        }}
      >
        那夜，谁也不愿归
      </div>
    </AbsoluteFill>
  );
};

const BanDoc: React.FC = () => (
  <GocGio.Provider value={DAU}>
    <AbsoluteFill style={{ backgroundColor: "#16233C" }}>
      {CANH_DOC.map((c, i) => {
        const sau = CANH_DOC[i + 1];
        const cuoi = sau
          ? sau.tu + Math.max(0.7, (sau.dai ?? 1) * 0.4 + 0.1)
          : HET;
        const truoc = c.vao === "tan" ? (c.dai ?? 1) * 0.6 : DOI;
        const dau = Math.max(0, Math.floor((c.tu - truoc - DAU) * FPS));
        return (
          <Sequence
            key={c.id}
            name={c.id}
            from={dau}
            durationInFrames={Math.ceil((cuoi - DAU) * FPS) - dau}
          >
            <GocGio.Provider value={DAU + dau / FPS}>
              <MotCanhDoc c={c} het={cuoi} />
            </GocGio.Provider>
          </Sequence>
        );
      })}
      <AbsoluteFill style={{ mixBlendMode: "overlay", overflow: "hidden" }}>
        <Cua tam={0.5}>
          <SongNuoc tu={0} />
        </Cua>
      </AbsoluteFill>
      <LoiDe co={78} le="194px 140px 400px 80px" />
      <TenNho />
      <Html5Audio
        src={nhac}
        trimBefore={DAU * FPS}
        volume={(f) =>
          MUC * doan(f, 0, 3) * (1 - doan(f, KHUNG - 20, KHUNG - 1))
        }
      />
    </AbsoluteFill>
  </GocGio.Provider>
);

export const VideoChuaAiMuonVeDoc: React.FC = () => (
  <Composition
    id="chua-ai-muon-ve-tiktok"
    component={BanDoc}
    durationInFrames={KHUNG}
    fps={FPS}
    width={W}
    height={H}
  />
);
