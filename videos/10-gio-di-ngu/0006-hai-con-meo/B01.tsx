// B01 · Hai đầu bệ cửa (0:00–0:26). Bệ cửa này dùng lại ở B03, B06, B09, B16, B17: kích thước ở BE.
import { AbsoluteFill, interpolate } from "remotion";
import { FONT } from "../../../shared/font";
import { ease } from "../../../shared/motion";
import { kep, Khung, mieng, Nang, Nen, phachGan, useGiay } from "./Canh";
import { Ga, MeoGif, phachTai, usePhach } from "./Nhay";
import { LOI } from "./loi";

// Ảnh bệ cửa 1024×1536 vẽ rộng bằng khung hình, dời xuống 150: thanh trên ở y 721, mép trước bệ ở y 1279.
const BE = { tren: 724, hang: 640 };

const VE_CHO = phachGan(9.4); // Tam thể về chỗ, đám hàng xóm bắt đầu
const HET = phachGan(26.1);
const CAU_2 = LOI[1][3]; // Một con ngồi yên(3), một(4) con đổi chỗ(7)
const HANG_XOM = [11.6, 13.8, 16, 18.2, 20.4, 22.6].map(phachGan); // mỗi con vào ở đầu một ô nhịp

// Bật lên từ chân, vừa chạm cỡ thật thì đúng phách.
const Vao = ({ tu, children, style }: { readonly tu: number; readonly children: React.ReactNode; readonly style?: React.CSSProperties }) => {
  const t = useGiay();
  const k = interpolate(t, [tu - 0.12, tu, tu + 0.12], [0, 1.12, 1], { ...kep, easing: ease.out });
  return <div style={{ flexShrink: 0, transformOrigin: "50% 100%", ...style, visibility: t >= tu - 0.12 && t < HET ? "visible" : "hidden", scale: `${2 - Math.max(k, 0.6)} ${k}` }}>{children}</div>;
};

const TenBai = () => {
  const t = useGiay();
  const hien = t < 4.5 || (t >= VE_CHO && t < HET);
  const nhun = 1 + 0.03 * Math.max(0, 1 - (phachTai(t) % 1) * 4);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, visibility: hien ? "visible" : "hidden", transform: `scale(${nhun})`, fontFamily: FONT, fontWeight: 900, fontSize: 104, lineHeight: 1.15, color: "#1c1c1e" }}>
      <div>Hai con mèo</div>
      <div>bên cửa sổ</div>
    </div>
  );
};

export const B01 = () => {
  const t = useGiay();
  const p = usePhach();
  const nhay = t >= VE_CHO && t < HET;
  const cham = Math.max(0, 1 - (p % 1) * 3); // 1 đúng phách, tắt dần
  const chop = (chuKy: number, lech: number) => (t + lech) % chuKy < 0.12;

  const denNham = (t >= CAU_2[3] && t < CAU_2[3] + 0.2) || chop(4.3, 1.1);
  const den = mieng(t, "nam") + (denNham ? 3 : 0);
  // "một con đổi chỗ": lên thanh cửa, nhảy sát ống kính, rồi về chỗ
  const cho = t >= CAU_2[4] && t < CAU_2[7] ? "tren" : t >= CAU_2[7] && t < VE_CHO ? "gan" : "ngoi";
  const tam = nhay || chop(3.1, 0.4) ? 3 : 0;

  return (
    <AbsoluteFill>
      <Nen ten="be-cua" />
      <Nang />
      <AbsoluteFill style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ height: BE.tren, paddingTop: 200, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <TenBai />
          <div style={{ width: 1000, height: 250, display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20 }}>
            <Vao tu={HANG_XOM[4]} style={{ marginLeft: 40, translate: "0 12px" }}>
              <Ga size={270} />
            </Vao>
            <div style={{ display: "grid", justifyItems: "end", alignItems: "end", gridTemplateRows: "250px" }}>
              <div style={{ gridArea: "1 / 1", visibility: cho === "tren" ? "visible" : "hidden", translate: "0 22px" }}>
                <Khung ten="tam-the-tu-the-1" i={4} size={340} />
              </div>
              <Vao tu={HANG_XOM[0]} style={{ gridArea: "1 / 1", marginRight: 40, translate: "0 30px" }}>
                <MeoGif ten="lac-lu" size={270} />
              </Vao>
            </div>
          </div>
        </div>
        <div style={{ height: BE.hang, display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 0, flexShrink: 0 }}>
          <div style={{ marginLeft: -60, marginRight: -240, position: "relative", zIndex: 1, transformOrigin: "50% 86%", transform: nhay ? `scale(1, ${1 - 0.015 * cham})` : undefined }}>
            <Khung ten="den-hat" i={den} size={640} />
          </div>
          <Vao tu={HANG_XOM[1]} style={{ translate: "-30px -58px" }}>
            <MeoGif ten="cap-doi" size={340} />
          </Vao>
          <div style={{ marginRight: -30, marginLeft: -240, visibility: cho === "ngoi" ? "visible" : "hidden", transformOrigin: "50% 81%", transform: `translateY(21px) ${nhay ? `rotate(${Math.cos(p * Math.PI) * 4}deg) scale(1, ${1 - 0.05 * cham})` : ""}` }}>
            <Khung ten="tam-the-hat" i={tam} size={560} />
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 0, height: 370 }}>
            <Vao tu={HANG_XOM[5]}>
              <MeoGif ten="lac-lu" size={230} />
            </Vao>
            <Vao tu={HANG_XOM[2]} style={{ marginLeft: -60, marginRight: -80 }}>
              <MeoGif ten="happy" size={420} />
            </Vao>
            <Vao tu={HANG_XOM[3]}>
              <MeoGif ten="vuong-mien" size={330} />
            </Vao>
            <Vao tu={HANG_XOM[5]}>
              <MeoGif ten="happy" size={220} treo={0.5} />
            </Vao>
          </div>
        </div>
      </AbsoluteFill>
      {cho === "gan" && (
        <AbsoluteFill style={{ zIndex: 2, display: "flex", alignItems: "flex-end", justifyContent: "flex-end" }}>
          <div style={{ marginRight: -60, translate: `0 ${interpolate(t, [CAU_2[7], CAU_2[7] + 0.12], [700, 120], { ...kep, easing: ease.out })}px`, rotate: "-6deg" }}>
            <Khung ten="tam-the-can" i={0} size={1150} />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
