// Đồ dùng chung cho mọi cảnh: khung mèo ChatGPT (assets/meo/khung, cắt bằng tach-sprite.py), miệng theo tiếng hát, ô lời.
import { useContext } from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ease } from "../../../shared/motion";
import { FONT_LOI } from "./font";
import hop from "./khung.json";
import { LOI } from "./loi";
import nhip from "./nhip.json";
import { TuGiay, usePhach } from "./Nhay";

export const useGiay = () => useContext(TuGiay) + useCurrentFrame() / useVideoConfig().fps;
export const kep = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

type Ctx = (k: string) => string | { default: string };
const nap = (m: string | { default: string }) => (typeof m === "string" ? m : m.default);
const khung = (require as unknown as { context: (d: string, sub: boolean, re: RegExp) => Ctx }).context("./assets/meo/khung", false, /\.png$/);
const canh = (require as unknown as { context: (d: string, sub: boolean, re: RegExp) => Ctx }).context("./assets/canh", false, /\.png$/);
export const anhCanh = (ten: string) => nap(canh(`./${ten}.png`));
export const giuChan = nap(khung("./giu-chan.png"));

export const phachGan = (t: number) => nhip.reduce((a, b) => (Math.abs(b - t) < Math.abs(a - t) ? b : a));

// Bảng hát: 0 ngậm, 1 hé, 2 mở (mắt mở); 3, 4, 5 y vậy nhưng mắt nhắm.
export type Mieng = 0 | 1 | 2;
export const mieng = (t: number, ai: "nam" | "nu"): Mieng => {
  let m: Mieng = 0;
  for (const [, a, , moc] of LOI) {
    if (a !== ai || t < moc[0] || t > moc[moc.length - 1] + 0.4) continue;
    const i = moc.filter((x) => x <= t).length - 1;
    const d = t - moc[i];
    m = d < 0.11 ? (i % 3 === 1 ? 1 : 2) : d < 0.2 ? 1 : 0; // mỗi tiếng mở một lần, xen tiếng mở vừa cho đỡ đều
  }
  return m;
};

// Bảng 6 khung chồng sẵn để đổi khung không bị trống hình. Dùng opacity: visibility của con đè lên cha đang ẩn.
export const Khung = ({ ten, i, size }: { readonly ten: string; readonly i: number; readonly size: number }) => (
  <div style={{ display: "grid", width: size, height: size, flexShrink: 0 }}>
    {[0, 1, 2, 3, 4, 5].map((k) => (
      <Img key={k} src={nap(khung(`./${ten}-${k}.png`))} style={{ gridArea: "1 / 1", width: size, height: size, opacity: k === i ? 1 : 0 }} />
    ))}
  </div>
);

// Bảng mà sáu khung vẽ cùng một chỗ: canh theo khung 0 cho thân khỏi nhảy. Bảng khác: mỗi tư thế canh theo chân của chính nó.
const CHUNG = new Set(["den-hat", "den-nam", "den-can", "tam-the-hat", "tam-the-can", "tam-the-di", "tam-the-nhay", "duoi"]);
type DatMeo = { readonly ten: string; readonly i: number; readonly x: number; readonly y: number; readonly size: number; readonly lat?: boolean; readonly nhun?: number; readonly xoay?: number; readonly mo?: number };

// Đặt một con mèo: x là giữa thân, y là mặt đất dưới chân. nhun: độ lún theo phách, 0 là đứng im.
export const Meo = ({ ten, i, x, y, size, lat, nhun = 0.015, xoay = 0, mo = 1 }: DatMeo) => {
  const [x0, , x1, y1] = (hop as Record<string, number[]>)[`${ten}-${CHUNG.has(ten) ? 0 : i}`];
  const cx = (x0 + x1) / 2;
  const cham = Math.max(0, 1 - (usePhach() % 1) * 3);
  return (
    <AbsoluteFill style={{ opacity: mo }}>
      <div style={{ width: size, height: size, transformOrigin: `${cx * 100}% ${y1 * 100}%`, transform: `translate(${x - cx * size}px, ${y - y1 * size}px) rotate(${xoay}deg) scale(${lat ? -1 : 1}, ${1 - nhun * cham})` }}>
        <Khung ten={ten} i={i} size={size} />
      </div>
    </AbsoluteFill>
  );
};

const chop = (t: number, chuKy: number, lech: number) => (t + lech) % chuKy < 0.12;
export const hatDen = (t: number) => mieng(t, "nam") + (chop(t, 4.3, 1.1) ? 3 : 0);
export const hatTam = (t: number) => mieng(t, "nu") + (chop(t, 3.1, 0.4) ? 3 : 0);

// Phông nền: ảnh rộng bằng khung, mép trên ở y = doc; phần thừa trên dưới lấp bằng ảnh lật gương nên không lộ mép.
export const Nen = ({ ten, doc = 150, ky = true }: { readonly ten: string; readonly doc?: number; readonly ky?: boolean }) => (
  <>
    <AbsoluteFill style={{ height: 4860, transform: `translateY(${doc - 1620}px)` }}>
      {[-1, 1, -1].map((s, k) => (
        <Img key={k} src={anhCanh(ten)} style={{ width: 1080, height: 1620, flexShrink: 0, scale: `1 ${s}` }} />
      ))}
    </AbsoluteFill>
    {ky && <ChuKy />}
  </>
);
export const NenTron = ({ mau }: { readonly mau: string }) => (
  <>
    <AbsoluteFill style={{ background: mau }} />
    <ChuKy />
  </>
);

// Vệt nắng trên bệ cửa. dx: dời ngang (0 là giữa bệ, 263 là chỗ Tam thể, -310 là chỗ mèo đen).
export const Nang = ({ dx = 0, mo = 1, rong = 1 }: { readonly dx?: number; readonly mo?: number; readonly rong?: number }) => (
  <AbsoluteFill style={{ opacity: mo, transformOrigin: "575px 0", transform: `translateX(${dx}px) scaleX(${rong})` }}>
    <svg width={1080} height={1920} style={{ overflow: "visible" }}>
      <polygon points="500,755 700,755 725,1236 425,1236" fill="#ffe27a" opacity={0.28} />
      <polygon points="425,1236 725,1236 738,1280 412,1280" fill="#ffd95e" opacity={0.85} />
      <polygon points="412,1284 738,1284 738,1304 412,1304" fill="#ffd95e" opacity={0.45} />
    </svg>
  </AbsoluteFill>
);

// Máy quay: phóng k lần quanh điểm (x, y).
export const May = ({ k, x = 540, y = 960, children }: { readonly k: number; readonly x?: number; readonly y?: number; readonly children: React.ReactNode }) => (
  <AbsoluteFill style={{ transformOrigin: `${x}px ${y}px`, transform: `scale(${k})` }}>{children}</AbsoluteFill>
);

// Màu chữ đã hát tới: mèo đen xanh dương, Tam thể cam (người dùng duyệt 27/12/2026).
const MAU_HAT = { nam: "#1971c2", nu: "#e8590c" } as const;

// Câu dài chia hai dòng ở dấu phẩy hoặc khoảng trắng gần giữa nhất, để hai dòng cân nhau. Trả về số chữ của dòng đầu.
const chuDongDau = (c: string) => {
  if (c.length <= 24) return Infinity;
  const cho = [...c].map((x, i) => (x === " " ? i : -1)).filter((i) => i > 0);
  const xa = (i: number) => Math.abs(i - c.length / 2) - (c[i - 1] === "," ? 6 : 0);
  return c.slice(0, cho.reduce((a, b) => (xa(b) < xa(a) ? b : a))).split(" ").length;
};

// Hát tới chữ nào chữ đó đổi màu và nảy nhẹ, chữ đã hát giữ màu tới hết câu.
const LoiDangHat = () => {
  const t = useGiay();
  const c = LOI.filter(([, , , m]) => t >= m[0] - 0.12 && t < m[m.length - 1] + 0.7).pop();
  if (!c) return null;
  if (c === LOI[1] && t > c[3][7] + 0.06) return null; // Tam thể sát ống kính che luôn lời, không để chữ đè lên mắt (người dùng chọn góc này)
  const [, ai, cau, moc] = c;
  const vao = interpolate(t, [moc[0] - 0.12, moc[0] + 0.06], [0.85, 1], { ...kep, easing: ease.out });
  const chu = cau.split(" ").map((w, i) => ({ w, t: moc[i] }));
  const n = chuDongDau(cau);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, whiteSpace: "nowrap", WebkitTextStroke: "14px #ffffff", paintOrder: "stroke fill", fontFamily: FONT_LOI, fontSize: 66, lineHeight: 1.25, transform: `scale(${vao})` }}>
      {[chu.slice(0, n), chu.slice(n)].map((dong, k) => (
        <div key={k} style={{ display: "flex", gap: 20 }}>
          {dong.map((x) => (
            <div key={x.t} style={{ color: t >= x.t ? MAU_HAT[ai] : "#1c1c1e", scale: interpolate(t, [x.t, x.t + 0.05, x.t + 0.2], [1, 1.12, 1], kep) }}>{x.w}</div>
          ))}
        </div>
      ))}
    </div>
  );
};

// Đặt trong từng cảnh, ngay sau nền, để bay sau lưng nhân vật chứ không che mặt.
// Tên kênh trôi chậm quanh khung, trong vùng TikTok không che và phía trên lời hát. Hai chu kỳ lệch nhau nên đường bay không lặp lại.
export const ChuKy = () => {
  const t = useGiay();
  const x = 400 + 330 * Math.sin((t / 23) * 2 * Math.PI);
  const y = 760 + 530 * Math.cos((t / 31) * 2 * Math.PI);
  return (
    <AbsoluteFill>
      <div style={{ width: 160, textAlign: "center", fontFamily: FONT_LOI, fontSize: 42, lineHeight: 1.2, color: "#1c1c1e", WebkitTextStroke: "6px #ffffff", paintOrder: "stroke fill", opacity: 0.5, transform: `translate(${x}px, ${y}px) rotate(${6 * Math.sin(t * 1.3)}deg)` }}>kikixii</div>
    </AbsoluteFill>
  );
};

export const Loi = () => (
  <AbsoluteFill style={{ display: "flex", alignItems: "center", paddingTop: 1364 }}>
    <div style={{ height: 164, display: "flex", alignItems: "center" }}>
      <LoiDangHat />
    </div>
  </AbsoluteFill>
);
