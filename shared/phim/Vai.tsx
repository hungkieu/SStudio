// Vai phụ kiểu mới: các lớp do `khung/ve-vai.py xuat <vai>` ghi vào gau/vai/. Thêm vai không phải sửa file này.
// Lớp từ dưới lên: cánh, tóc sau, thân, đầu, mặt, mạng che (cánh, mạng chỉ vài vai có). Mọi lớp chung một khung GIAY, cằm ở CAM, khớp với ve-vai.py.
import { Img, useCurrentFrame } from "remotion";
import neoJson from "./gau/vai/neo.json";
import { anhMieng } from "./mat";
import tiLeJson from "./mat-ti-le.json"; // do mieng.py ghi

type O = Record<string, number[]>; // ô mặt theo kiểu mặt (ve, meme): trái, trên, rộng, cao
type Neo = { bieu: Record<string, string>; dinh: number; dat: number; trai: number; phai: number; mat: O; goc?: Record<string, O | null>; dang?: Record<string, number[]> }; // dang: chỗ đặt thân của dáng thêm (trái, trên, rộng, cao), không có thì phủ cả khung
type Ctx = { keys(): string[]; (id: string): string | { default: string } };
const ctx = (require as unknown as { context(d: string, sub: boolean, r: RegExp): Ctx }).context("./gau/vai", false, /\.png$/);
const anh = (ten: string) => {
  if (!ctx.keys().includes(`./${ten}.png`)) return undefined;
  const m = ctx(`./${ten}.png`);
  return typeof m === "string" ? m : m.default;
};
const GIAY = [1300, 2150];
const CAM = [520, 760];
// Cúi, ngửa: đầu xoay (độ), ô mặt trượt (phần bề cao mặt) và ép lại. Cúi đo ở mẫu 3 giây 4845; ngửa lấy đối xứng, là ước lượng.
const NHIN = { thang: [0, 0, 1], cui: [-14, 0.07, 0.93], ngua: [10, -0.07, 0.93] };

// Mặt nào cũng vào ô chung: cùng tâm, cùng diện tích với ô (vua_o trong loai.py)
const vuaO = ([x, y, w, h]: number[], tiLe: number, [, dich, ep]: number[]) => {
  const c = Math.sqrt((w * h) / tiLe);
  return { left: x + (w - c * tiLe) / 2, top: y + (h - c * ep) / 2 + dich * 300, width: c * tiLe, height: c * ep };
};

const MA = "rgba(240,120,130,.42), transparent 70%";
const MA_HONG = `radial-gradient(12% 8% at 24% 69%, ${MA}), radial-gradient(12% 8% at 74% 69%, ${MA})`;

export const Vai: React.FC<{
  ten: string;
  cao: number; // cao cả người, px: từ đỉnh tóc tới đế giày; đáy khung là mặt đất
  mat?: string; // tên biểu cảm trong hồ sơ của vai ("bieu" trong ve-vai.py): thuong, cuoi, gian, hoang…
  mo?: boolean; // há miệng, lấy từ vongNoi()
  gat?: number; // 0..1, đầu gật theo miệng, lấy từ vongNoi()
  dang?: string; // dáng thêm bằng `ve-dang-vai.py lap` (ra-don, quy) hoặc `ve-vai.py dang`
  goc?: string; // đầu ở góc khác, thêm bằng `ve-vai.py goc`: chinh-dien, nghieng
  nhin?: keyof typeof NHIN; // cúi, ngửa
  gocDau?: number; // độ, dương = ngửa ra sau
  dauY?: number; // px trong khung ảnh, dương = thụt cổ
  gio?: number; // độ, tóc sau bay ra phía lưng
  nhun?: number; // px trong khung ảnh, cả người trừ bàn chân trĩu xuống
  lat?: boolean; // quay sang phải
  bongMat?: number; // 0..1, bóng che nửa trên mặt
  mang?: boolean; // false = tháo mạng che mặt
}> = ({ ten, cao, mat = "thuong", mo = false, gat = 0, dang, goc, nhin = "thang", gocDau = 0, dauY = 0, gio = 0, nhun = 0, lat = false, bongMat = 0, mang = true }) => {
  const f = useCurrentFrame();
  const n = (neoJson as Record<string, Neo>)[ten];
  const than = anh(`${ten}-than${dang ? `-${dang}` : ""}`);
  const dau = anh(`${ten}-dau${goc ? `-${goc}` : ""}`);
  if (!n || !than || !dau) throw new Error(`Chưa có vai ${ten}${dang ? `, dáng ${dang}` : ""}${goc ? `, góc ${goc}` : ""}: chạy shared/phim/khung/ve-vai.py xuat ${ten}`);
  const sau = anh(`${ten}-sau`);
  const canh = anh(`${ten}-canh`);
  const lopMang = mang && !goc ? anh(`${ten}-mang`) : undefined; // mạng vẽ cho đầu ba phần tư
  const k = cao / (n.dat - n.dinh);
  const cho = dang ? n.dang?.[dang] : undefined;
  const ha = cho ? n.dat - cho[1] - cho[3] : 0; // dáng thấp (quỳ): hạ cả người xuống cho chạm đất
  const lop = (transform = "", goc = CAM): React.CSSProperties => ({ position: "absolute", left: 0, top: 0, width: GIAY[0], height: GIAY[1], maxWidth: "none", transformOrigin: `${goc[0]}px ${goc[1]}px`, transform });
  const nghieng = `translateY(${nhun + dauY + gat * 7}px) rotate(${gocDau + NHIN[nhin][0] - gat * 1.2}deg)`;
  const o = goc ? n.goc?.[goc] : n.mat;
  const tenMat = n.bieu[mat];
  if (!tenMat) throw new Error(`Hồ sơ ${ten} chưa có biểu cảm "${mat}", chỉ có: ${Object.keys(n.bieu).join(", ")}. Thêm vào "bieu" trong ve-vai.py rồi xem phim-ho-so-${ten}`);
  const co = (tiLeJson as unknown as Record<string, [string, number]>)[tenMat];
  if (!co) throw new Error(`Không có mặt ${tenMat}: tìm bằng skill tach-fla, mặt mới nạp thì chạy mieng.py`);
  const khungMat = o ? vuaO(o[co[0]], co[1], NHIN[nhin]) : undefined;
  const srcMat = khungMat ? anhMieng(tenMat, mo) : undefined;
  const nu = tenMat.startsWith("nu-") && co[0] === "chuan"; // mặt nữ tự vẽ: má hồng, mắt tươi như mẫu 3-3745
  const [, y, , h] = (o ?? n.mat).ve;
  return (
    <div style={{ position: "relative", flex: "none", width: (n.phai - n.trai) * k, height: cao, transform: lat ? "scaleX(-1)" : undefined }}>
      <div style={{ position: "absolute", left: -n.trai * k, top: (ha - n.dinh) * k, width: GIAY[0], height: GIAY[1], transformOrigin: "0 0", transform: `scale(${k})` }}>
        {canh ? <Img src={canh} style={lop(`translateY(${nhun}px)`)} /> : null}
        {sau ? <Img src={sau} style={lop(`${nghieng} rotate(${-gio - (1.2 + gio * 0.12) * Math.sin(f * 0.14)}deg)`, [CAM[0] + 50, CAM[1] - 220])} /> : null}
        <Img src={than} style={{ ...lop(`scaleY(${1 - nhun / (n.dat - CAM[1])})`, cho ? [0, cho[3]] : [CAM[0], n.dat]), ...(cho ? { left: cho[0], top: cho[1], width: cho[2], height: cho[3] } : {}) }} />
        <div style={lop(nghieng)}>
          <Img src={dau} style={lop()} />
          {srcMat && nu ? <div style={{ position: "absolute", ...khungMat, background: MA_HONG }} /> : null}
          {srcMat ? <Img src={srcMat} style={{ position: "absolute", ...khungMat, filter: nu ? "saturate(1.7) contrast(1.08)" : undefined }} /> : null}
          {lopMang ? <Img src={lopMang} style={lop()} /> : null}
          {bongMat > 0 ? <div style={{ ...lop(), opacity: bongMat, background: `linear-gradient(#0b0b0f ${((y + h * 0.35) / GIAY[1]) * 100}%, transparent ${((y + h * 0.75) / GIAY[1]) * 100}%)`, maskImage: `url(${dau})`, maskSize: "100% 100%" }} /> : null}
        </div>
      </div>
    </div>
  );
};
