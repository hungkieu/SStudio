// Cảnh thử Hà Nhân bản 4: `phim-thu-khoe` (khoanh tay, đổi mặt, bật sang dang tay, nói, đứng hình) và `phim-thu-khinh-cong` (biến mất rồi hiện ra bằng nhòe dọc, nhịp ở GOC-DANG.md).
import { AbsoluteFill, Composition, Img, useCurrentFrame } from "remotion";
import { ease, useTween } from "../motion";
import { May } from "./canh";
import nen from "./canh/vo-luong-tong/N4.jpg";
import { Gau } from "./Gau";
import { anhMieng, vongNoi } from "./mat";
import { Vai } from "./Vai";

const Nen: React.FC<{ co?: number }> = ({ co = 1 }) => (
  <Img src={nen} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.8)", transform: `scale(${co})` }} />
);

const BAT = 48; // khung đổi dáng
const NHUN = [0.965, 1.03, 1.012, 0.995]; // cao thấp cả người, mỗi nấc 2 khung, chân đứng im
const Khoe: React.FC = () => {
  const f = useCurrentFrame();
  const k = useTween();
  const v = vongNoi(f, f >= BAT + 6 && f < 92);
  const sau = f >= BAT;
  const nhun = sau ? (NHUN[Math.floor((f - BAT) / 2)] ?? 1) : 1;
  return (
    <May co={1 + 0.0009 * f} tam={[800, 520]}>
      <Nen />
      <div style={{ display: "flex", flex: 1, gap: 60, alignItems: "flex-end", justifyContent: "center" }}>
        <div style={{ transform: `translateY(130px) scaleY(${nhun})`, transformOrigin: "50% 100%" }}>
          <Gau cao={1080} bo="ha-nhan-4" than={sau ? "dang-tay" : "khoanh-tay"} mat={anhMieng(f < 32 ? "m-lanh-lung" : "m-tu-dac", v.mo)} gat={v.gat} gocDau={5 * k(32 / 30, 37 / 30, 0, 1, ease.out) - 3 * k(BAT / 30, (BAT + 3) / 30)} />
        </div>
        <div style={{ transform: "translateY(130px)" }}>
          <Vai ten="hong-y" cao={930} mat={f < 100 ? "thuong" : "gian"} />
        </div>
      </div>
    </May>
  );
};

// Nhòe dọc: manh 0 là nét, 1 là tan hẳn
export const Nhoe: React.FC<{ manh: number; mo: number; phu?: boolean; children: React.ReactNode }> = ({ manh, mo, phu, children }) => (
  <div style={{ ...(phu ? { position: "absolute", inset: 0 } : {}), opacity: mo, filter: manh > 0 ? "url(#nhoe-doc)" : undefined }}>
    <svg width={0} height={0} style={{ position: "absolute" }}>
      <filter id="nhoe-doc" x="-10%" y="-40%" width="120%" height="180%">
        <feGaussianBlur stdDeviation={`4 ${90 * manh}`} />
      </filter>
    </svg>
    {children}
  </div>
);
const CAT = 38; // khung cắt sang cảnh trung
const KhinhCong: React.FC = () => {
  const f = useCurrentFrame();
  const k = useTween();
  if (f < CAT) {
    const di = k(18 / 30, 26 / 30);
    return (
      <AbsoluteFill>
        <Nen />
        <div style={{ display: "flex", flex: 1, gap: 0, alignItems: "flex-end", justifyContent: "space-between", padding: "0 160px" }}>
          <Nhoe manh={di} mo={1 - di * di}>
            <div style={{ transform: "translateY(60px)" }}>
              <Gau cao={1150} bo="ha-nhan-4" than="quay-lung" />
            </div>
          </Nhoe>
          <div style={{ display: "flex", gap: 10, alignItems: "flex-end", transform: "translateY(-90px)" }}>
            <Vai ten="hong-y" cao={520} mat="thuong" />
            <Vai ten="toc-bac" cao={560} mat="gian" />
          </div>
        </div>
      </AbsoluteFill>
    );
  }
  const s = f - CAT;
  const manh = 1 - k((CAT + 2) / 30, (CAT + 11) / 30, 0, 1, ease.out);
  return (
    <May x={-0.7 * s}>
      <Nen co={1.7} />
      <div style={{ display: "flex", flex: 1, gap: 0, alignItems: "flex-end", justifyContent: "center" }}>
        <div style={{ transform: "translateY(170px)" }}>
          <Vai ten="hong-y" lat cao={940} mat={s < 12 ? "thuong" : "hoang"} />
        </div>
        <Nhoe manh={manh} mo={s === 1 || s === 4 ? 0 : 1 - 0.4 * manh}>
          <div style={{ transform: "translateY(190px)" }}>
            <Gau cao={1200} bo="ha-nhan-4" than="khoanh-tay" latDau mat={anhMieng("m-lanh-lung", false)} gocDau={-2} />
          </div>
        </Nhoe>
        <div style={{ transform: "translateY(200px)" }}>
          <Vai ten="toc-bac" cao={1040} mat={s < 12 ? "gian" : "hoang"} />
        </div>
      </div>
    </May>
  );
};
export const ThuHaNhan: React.FC = () => (
  <>
    <Composition id="phim-thu-khoe" component={Khoe} durationInFrames={125} fps={30} width={1920} height={1080} />
    <Composition id="phim-thu-khinh-cong" component={KhinhCong} durationInFrames={95} fps={30} width={1920} height={1080} />
  </>
);
