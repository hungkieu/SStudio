// Logo chữ kênh Kinh tế 88: ô vuông "88" màu nhấn neon + chữ KINH TẾ. Không phải file ảnh; đổi thiết kế thì sửa ở đây.
import { neon } from "../shots/neon/neon";

export const LogoKinhTe88 = ({ h = 56, ink = neon.bg }: { readonly h?: number; readonly ink?: string }) => (
  <div style={{ display: "flex", alignItems: "center", gap: Math.round(h * 0.22), fontFamily: neon.font }}>
    <div style={{ width: h, height: h, borderRadius: Math.round(h * 0.22), background: neon.hot, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: Math.round(h * 0.56), lineHeight: 1, letterSpacing: -1, color: neon.bg }}>88</div>
    <div style={{ fontWeight: 800, fontSize: Math.round(h * 0.42), lineHeight: 1.15, letterSpacing: 1, color: ink }}>KINH TẾ</div>
  </div>
);
