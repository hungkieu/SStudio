// Khuôn cảnh phim gấu: ba góc máy (toan, qua-vai, can) và cú đập bàn. Cả đoạn phim là một mảng CanhPhim đưa vào <Phim>.
// Mẫu dùng: ThuThoai.tsx. Số đo gốc: docs/PHIM-GAU-HINH.md. Mọi mốc thời gian là khung, tính từ đầu cảnh, 30 khung/giây.
// Luật có sẵn trong khuôn: máy luôn trôi chậm, chỉ đầu người nói gật theo miệng, thân và người nghe đứng yên.
import { useContext } from "react";
import { AbsoluteFill, getInputProps, Html5Audio, Img, Sequence, useCurrentFrame } from "remotion";
import { FONT } from "../font";
import { ease, useTween } from "../motion";
import impact from "../assets/audio/sfx-impact.wav";
import whoosh from "../assets/audio/sfx-whoosh.wav";
import { BO, Gau } from "./Gau";
import tayDam from "./gau/tay-dam.png";
import tayDamSep from "./gau/tay-dam-sep.png";
import { MayCtx, SoDo, UU } from "./bo-cuc";
import { anhMat, vongNoi } from "./mat";
import { Ban, VanPhong } from "./VanPhong";

export const FPS = 30;
type Ben = "trai" | "phai"; // người bên trái luôn quay phải và ngược lại; giữ nguyên bên suốt cảnh để người xem không lạc
export type Ao = "nhan-vien" | "sep" | keyof typeof BO;
const laBo = (a: Ao): a is keyof typeof BO => a in BO;
// Hà Nhân lùn hơn: cảnh qua vai và cận phải nâng người lên bấy nhiêu px để mặt vẫn đúng chỗ (622 là cổ áo công sở)
const nang = (a: Ao, cao: number) => (laBo(a) ? ((BO[a].than.dung.co[1] - 622) / 1536) * cao : 0);

export type Cau = {
  tu: number; // khung bắt đầu, câu đầu tiên ghi 0
  mat: string;
  chu?: string; // phụ đề
  noi?: [number, number]; // đang nói từ khung nào tới trước khung nào; bỏ trống là im lặng
  latDau?: boolean; // quay đầu sang phía kia khi đổi ý
  haMieng?: boolean; // im lặng nhưng há miệng (sốc)
};
export type CanhPhim =
  | { goc: "toan"; dai: number; ai: Ben; cau: Cau[]; matNghe: string }
  | { goc: "qua-vai"; dai: number; ai: Ben; cau: Cau[]; giat?: number } // giat: khung máy giật vào mặt người nói
  | { goc: "can"; dai: number; ai: Ben; cau: Cau[]; rung?: boolean } // rung: khung hình rung lúc vào cảnh (sốc)
  | { goc: "dap-ban"; dai: number; ai: Ben };

// ponytail: mỗi đoạn hai vai, gọi theo bên. Thêm tên vai khi tập có vai thứ ba.
type BoAo = Record<Ben, Ao>;

// Tắt máy trôi để đo tiêu chí 3.4 (kiem-dung-yen.py): --props với {"mayTroi": false}
const TROI = getInputProps().mayTroi === false ? 0 : 1;
const kia = (b: Ben): Ben => (b === "trai" ? "phai" : "trai");

// Số canh khung của từng góc, theo bên người nói
const QUA_VAI = {
  trai: { nen: [1000, 600], x: 700, xNghe: 1530, dau: -20, troi: 12, huong: 1 },
  phai: { nen: [1650, 600], x: 1290, xNghe: 390, dau: 0, troi: 18, huong: -1 },
} as const;
const CAN = {
  trai: { nen: [760, 480], x: 910, co: 1.08 },
  phai: { nen: [2050, 520], x: 1010, co: 1.06 },
} as const;

export const May: React.FC<{ x?: number; y?: number; co?: number; tam?: [number, number]; children: React.ReactNode }> = ({ x = 0, y = 0, co = 1, tam = [960, 540], children }) => (
  <AbsoluteFill style={{ transformOrigin: `${tam[0]}px ${tam[1]}px`, transform: `translate(${x}px, ${y}px) scale(${co})` }}>
    <MayCtx.Provider value={{ x: x + (1 - co) * (tam[0] - 960), y: y + (1 - co) * (tam[1] - 540), co }}>{children}</MayCtx.Provider>
  </AbsoluteFill>
);

// Dời phòng để điểm (px, py) của phòng nằm giữa khung hình
const Nen: React.FC<{ px: number; py: number; co?: number }> = ({ px, py, co = 1 }) => (
  <VanPhong style={{ transformOrigin: "0 0", transform: `translate(${960 - px * co}px, ${540 - py * co}px) scale(${co})` }} />
);

// Đặt nhân vật theo điểm giữa bàn chân (x, y) trên khung hình
const Nguoi: React.FC<{ x: number; y: number; ben: Ben; ao: Ao } & Omit<React.ComponentProps<typeof Gau>, "sep" | "bo">> = ({ x, y, ben, ao, ...g }) => (
  <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${x}px, ${y}px) scaleX(${ben === "trai" ? -1 : 1}) translate(-50%, -96%)` }}>
    <Gau {...g} sep={ao === "sep"} bo={laBo(ao) ? ao : undefined} />
  </div>
);

export const PhuDe: React.FC<{ chu?: string }> = ({ chu }) => {
  // 31 px mỗi chữ cái: ước lượng cho Roboto đậm cỡ 62, chỉ dùng để kiểm bố cục
  const khai = useContext(SoDo);
  if (chu) khai?.({ ten: "phu-de", loai: "phu-de", hop: [960 - chu.length * 15.5, 958, 960 + chu.length * 15.5, 1032], uu: UU["phu-de"] });
  return chu ? (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", gap: 0, paddingBottom: 48 }}>
      <div style={{ fontFamily: FONT, fontSize: 62, fontWeight: 800, lineHeight: 1.2, color: "#ffe23d", WebkitTextStroke: "12px #111", paintOrder: "stroke fill" }}>{chu}</div>
    </AbsoluteFill>
  ) : null;
};

// Rung tắt dần từ khung `tu`
export const rung = (f: number, tu: number, manh: number) => (f < tu ? 0 : manh * Math.exp(-(f - tu) / 5) * Math.cos((f - tu) * 2.2));

const cauTai = (cau: Cau[], f: number) => cau.filter((c) => c.tu <= f).pop() ?? cau[0];
// Mặt, miệng, gật đầu của người nói ở khung f. Đổi mặt trễ lại khi máy đang giật (tới khung `tre`).
const dienNoi = (cau: Cau[], f: number, tre?: [number, number]) => {
  const v = vongNoi(f, cau.some((c) => c.noi && f >= c.noi[0] && f < c.noi[1]));
  const c = cauTai(cau, tre && f >= tre[0] && f < tre[1] ? tre[0] - 1 : f);
  return { mat: anhMat(c.mat, c.haMieng || v.mo), gat: v.gat, latDau: c.latDau };
};

type Canh<G> = Extract<CanhPhim, { goc: G }> & { ao: BoAo };

// Toàn: hai người, bàn ở giữa. Máy trôi ngang 1,3% mỗi giây.
const Toan: React.FC<Canh<"toan">> = ({ ai, cau, matNghe, ao }) => {
  const f = useCurrentFrame();
  const noi = dienNoi(cau, f);
  const dien = (b: Ben) => (b === ai ? noi : { mat: anhMat(matNghe, false) });
  return (
    <>
      <May x={40 - TROI * (25 / FPS) * f}>
        <Nen px={1235} py={590} />
        <Nguoi x={560} y={985} cao={800} ben="trai" ao={ao.trai} {...dien("trai")} />
        <Nguoi x={1400} y={960} cao={800} ben="phai" ao={ao.phai} {...dien("phai")} />
        <AbsoluteFill style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", gap: 0, paddingBottom: 40, paddingLeft: 340 }}>
          <Ban />
        </AbsoluteFill>
      </May>
      <PhuDe chu={cauTai(cau, f).chu} />
    </>
  );
};

// Qua vai: người nghe quay lưng ở tiền cảnh, không cần mặt. Máy trôi 0,6–0,9% mỗi giây.
// Có `giat` thì máy lao vào mặt người nói trong 6 khung, phóng 1,55 lần, rồi lùi từ từ.
const GIAT = 6;
const QuaVai: React.FC<Canh<"qua-vai">> = ({ ai, cau, giat, ao }) => {
  const f = useCurrentFrame();
  const k = useTween();
  const g = QUA_VAI[ai];
  const gan = giat === undefined ? 0 : k(giat / FPS, (giat + GIAT) / FPS, 0, 1, ease.inOut);
  const lui = giat === undefined ? 0 : Math.max(0, f - giat - GIAT);
  return (
    <>
      <May tam={[g.x, 420]} x={g.dau + g.huong * (150 * gan + TROI * (g.troi / FPS) * Math.min(f, giat ?? f))} co={1 + 0.55 * gan - TROI * 0.0016 * lui}>
        <Nen px={g.nen[0]} py={g.nen[1]} co={1.35} />
        <Nguoi x={g.x} y={1330 - nang(ao[ai], 1180)} cao={1180} ben={ai} ao={ao[ai]} {...dienNoi(cau, f, giat === undefined ? undefined : [giat, giat + GIAT / 2])} />
        <Nguoi x={g.xNghe} y={2420 - nang(ao[kia(ai)], 2350)} cao={2350} ben={kia(ai)} ao={ao[kia(ai)]} than={laBo(ao[kia(ai)]) ? "quay-lung" : undefined} />
      </May>
      <PhuDe chu={cauTai(cau, f).chu} />
    </>
  );
};

// Cận mặt. Máy lùi 3% mỗi giây.
const Can: React.FC<Canh<"can">> = ({ ai, cau, rung: coRung, ao }) => {
  const f = useCurrentFrame();
  const g = CAN[ai];
  return (
    <>
      <May x={coRung ? rung(f, 0, 14) : 0} co={g.co - TROI * (0.03 / FPS) * f}>
        <Nen px={g.nen[0]} py={g.nen[1]} co={1.9} />
        {/* người đội mũ: hạ 130px để tóc trên chóp mũ không chạm mép trên khung */}
        <Nguoi x={g.x} y={laBo(ao[ai]) ? 2030 - nang(ao[ai], 1950) : 1900} cao={1950} ben={ai} ao={ao[ai]} {...dienNoi(cau, f)} />
      </May>
      <PhuDe chu={cauTai(cau, f).chu} />
    </>
  );
};

// Nhịp chung của mọi cú mạnh: lấy đà chậm, ra đòn 3 khung, rồi đứng hình tới hết cảnh.
const DA = 13;
const DON = DA + 3;
const useDon = () => {
  const s = useCurrentFrame() - DON;
  const k = useTween();
  return {
    da: k(0, DA / FPS), // 0 → 1 lúc lấy đà
    don: k(DA / FPS, DON / FPS, 0, 1, ease.in), // 0 → 1 lúc ra đòn
    sau: s, // số khung kể từ lúc chạm, âm là chưa chạm
    nay: s > 0 && s < 12 ? Math.sin((s / 12) * Math.PI) : 0, // đồ vật nảy lên rồi rơi lại
  };
};

// Đập bàn: chỉ vẽ cánh tay. Người bên trái thì lật lớp trước, nền giữ nguyên.
const DapBan: React.FC<Canh<"dap-ban">> = ({ ai, ao }) => {
  const f = useCurrentFrame();
  const k = useTween();
  const { da, don, sau, nay } = useDon();
  const a = ao[ai];
  // danh: góc vung xuống, đủ để nắm đấm chạm mặt bàn. co: tay áo công sở lúc lắp thu 0,85 lần, bộ riêng đã đúng cỡ sẵn nên phóng ít hơn
  const { anh, neo: [nx, ny], co, danh } = laBo(a) ? { ...BO[a].tay.dam, co: 2.1, danh: 74 } : { anh: a === "sep" ? tayDamSep : tayDam, neo: [380, 436], co: 2.5, danh: 56 };
  const canhTay: React.CSSProperties = { position: "absolute", left: 1990 - nx, top: 300 - ny, maxWidth: "none", transformOrigin: `${nx}px ${ny}px`, transform: `rotate(${18 + 20 * da - danh * don}deg) scale(${co})` };
  return (
    <May y={rung(f, DON, 34)} co={1.02 + 0.05 * k(DA / FPS, DON / FPS)}>
      <Nen px={1500} py={420} co={1.5} />
      <AbsoluteFill style={{ transform: `scaleX(${ai === "trai" ? -1 : 1})` }}>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <g stroke="#1b1b1b" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
            <path d="M-200 720H2120V1200H-200z" fill="#a57c55" />
            <path d="M-200 1000H2120V1300H-200z" fill="#7a5a3e" />
            <g transform={`translate(330 ${690 - 90 * nay}) rotate(${-14 * nay})`}>
              <path d="M110 -120c80 -10 80 90 0 80" fill="none" />
              <path d="M-90 -170H110V60a24 24 0 0 1 -24 24H-66a24 24 0 0 1 -24 -24z" fill="#f4f3ee" />
            </g>
            <g transform={`translate(860 ${890 - 60 * nay}) rotate(${-8 + 24 * nay})`}>
              <path d="M-150 -14H110L160 0L110 14H-150z" fill="#d9b45b" />
            </g>
            {sau >= 0 && sau < 9
              ? [-178, -156, -134, -112, -90, -68, -46].map((g) => (
                  <line key={g} x1={210 + sau * 16} y1={0} x2={330 + sau * 20} y2={0} strokeWidth={20 - sau * 2} transform={`translate(1330 760) rotate(${g})`} />
                ))
              : null}
          </g>
        </svg>
        {/* cánh tay xoay quanh vai ở ngoài mép phải khung hình */}
        <Img src={anh} style={canhTay} />
      </AbsoluteFill>
    </May>
  );
};

const Mot: React.FC<{ c: CanhPhim; ao: BoAo }> = ({ c, ao }) => {
  switch (c.goc) {
    case "toan":
      return <Toan {...c} ao={ao} />;
    case "qua-vai":
      return <QuaVai {...c} ao={ao} />;
    case "can":
      return <Can {...c} ao={ao} />;
    case "dap-ban":
      return <DapBan {...c} ao={ao} />;
  }
};

export const daiPhim = (canh: CanhPhim[]) => canh.reduce((t, c) => t + c.dai, 0);

// Ghép các cảnh nối nhau, tự đặt tiếng vút và tiếng đập theo khuôn
export const Phim: React.FC<{ canh: CanhPhim[]; ao: BoAo }> = ({ canh, ao }) => (
  <AbsoluteFill style={{ background: "#111", overflow: "hidden" }}>
    {canh.map((c, i) => {
      const tu = daiPhim(canh.slice(0, i));
      const vut = c.goc === "dap-ban" ? DA - 6 : c.goc === "qua-vai" ? c.giat : undefined;
      return [
        <Sequence key={i} name={`${i + 1} ${c.goc}`} from={tu} durationInFrames={c.dai} premountFor={FPS}>
          <Mot c={c} ao={ao} />
        </Sequence>,
        vut === undefined ? null : (
          <Sequence key={`${i}-vut`} name="tiếng vút" from={tu + vut} layout="none">
            <Html5Audio src={whoosh} volume={0.55} />
          </Sequence>
        ),
        c.goc === "dap-ban" ? (
          <Sequence key={`${i}-dap`} name="tiếng đập" from={tu + DON} layout="none">
            <Html5Audio src={impact} />
          </Sequence>
        ) : null,
      ];
    })}
  </AbsoluteFill>
);
