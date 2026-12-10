// 0007 · Tăng lương cho người lương thấp có hại chính họ? · YouTube 16:9
// Có: thumbnail 1280×720 luong-toi-thieu-mat-viec-thumb (phương án A, người dùng chốt 10/12; B, C đã bỏ): câu hỏi bên trái, bên phải đám đông giấy có vài người xám (mất việc?).
// Bố cục flex + gap, màu từ collage/mau dùng chung.
import type { CSSProperties } from "react";
import { AbsoluteFill, Still } from "remotion";
import { mau } from "../../../shared/shots/chung";
import { collage, paperSurface } from "../../../shared/shots/intro/collage";
import { PaperPerson } from "../../../shared/shots/intro/paperPerson";

const GREEN = mau.series[2];
const GREY = "#9a948a";
const COLORS = [collage.blue, collage.red, mau.series[0], GREEN, mau.series[3]];

// Chữ một dòng, lineHeight 1.15 chừa chỗ dấu tiếng Việt.
const word = (size: number, color: string = collage.ink): CSSProperties => ({
  fontFamily: collage.serif,
  fontWeight: 700,
  fontSize: size,
  lineHeight: 1.15,
  letterSpacing: -size * 0.03,
  color,
  whiteSpace: "nowrap",
});

// Nhãn giấy màu, chữ ngà.
const Tag = ({ text, size, bg = collage.red, tilt = -2 }: { readonly text: string; readonly size: number; readonly bg?: string; readonly tilt?: number }) => (
  <div style={{ ...paperSurface(bg), padding: `${size * 0.12}px ${size * 0.35}px`, rotate: `${tilt}deg`, filter: collage.shadow, alignSelf: "flex-start" }}>
    <div style={word(size, collage.ivory)}>{text}</div>
  </div>
);

// Đám đông giấy: hàng sau nhỏ và chồng lên hàng trước. lost(r, i) = true thì người đó xám mờ (mất việc).
const Crowd = ({ rows, per, h, lost = () => false }: { readonly rows: number; readonly per: number; readonly h: number; readonly lost?: (r: number, i: number) => boolean }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
    {Array.from({ length: rows }, (_, r) => {
      const scale = 0.7 + (0.3 * r) / Math.max(1, rows - 1);
      return (
        <div key={r} style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: r ? -h * scale * 0.45 : 0 }}>
          {Array.from({ length: per - (r % 2) }, (_, i) => {
            const off = lost(r, i);
            return (
              <div key={i} style={{ opacity: off ? 0.35 : 1 }}>
                <PaperPerson height={h * scale} color={off ? GREY : COLORS[(i * 3 + r) % COLORS.length]} hat={(i + r) % 4 === 1} seed={i + r * 7} />
              </div>
            );
          })}
        </div>
      );
    })}
  </div>
);

const Frame = ({ bg = collage.paleBlue, gap = 48, children }: { readonly bg?: string; readonly gap?: number; readonly children: React.ReactNode }) => (
  <AbsoluteFill style={{ ...paperSurface(bg), overflow: "hidden" }}>
    <div style={{ display: "flex", alignItems: "center", gap, padding: "56px 64px", height: "100%", boxSizing: "border-box" }}>{children}</div>
  </AbsoluteFill>
);

// Người mất việc rải đều, không thành khối.
const scattered = (r: number, i: number) => (i * 5 + r * 3) % 7 === 2;

// A · Câu hỏi trái, đám đông có người xám phải.
const ThumbA = () => (
  <Frame gap={40}>
    <div style={{ flex: "none", width: 720, display: "flex", flexDirection: "column", gap: 10 }}>
      <Tag text="LƯƠNG TỐI THIỂU" size={74} bg={collage.ink} />
      <div style={word(112)}>tăng thì</div>
      <Tag text="MẤT VIỆC?" size={118} tilt={-3} />
    </div>
    <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center" }}>
      <Crowd rows={4} per={5} h={150} lost={scattered} />
    </div>
  </Frame>
);

export const VideoLuongToiThieu = () => (
  <>
    <Still id="luong-toi-thieu-mat-viec-thumb" component={ThumbA} width={1280} height={720} />
  </>
);
