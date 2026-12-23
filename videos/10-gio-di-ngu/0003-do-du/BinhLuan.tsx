// Ảnh bình luận nền trong suốt để người dùng tự ghép. Chữ lấy từ hai ảnh chụp người dùng gửi, tên tài khoản che bằng thanh xám.
//   npx remotion still do-du-anh-<id> videos/10-gio-di-ngu/0003-do-du/out/anh/<id>.png
import type { ReactNode } from "react";
import { AbsoluteFill, Still } from "remotion";
import { FONT } from "../../../shared/font";
import { collage } from "../../../shared/shots/intro/collage";

const VANG = "#FFD84D"; // bút dạ quang như bài gốc

const Tim = ({ size }: { readonly size: number }) => (
  <svg viewBox="0 0 100 100" width={size} height={size}>
    <path d="M50 90 C10 60 4 38 12 22 C22 4 44 10 50 28 C56 10 78 4 88 22 C96 38 90 60 50 90 Z" fill={collage.red} />
  </svg>
);

const To = ({ children }: { readonly children: ReactNode }) => (
  <span style={{ backgroundColor: VANG, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone", padding: "2px 6px" }}>{children}</span>
);

const The = ({ tim, children }: { readonly tim?: string; readonly children: ReactNode }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 28, padding: "44px 48px", borderRadius: 28, backgroundColor: "white", color: collage.ink, filter: collage.shadow }}>
    {tim && (
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <div style={{ width: 76, height: 76, borderRadius: 38, backgroundColor: collage.paleBlue }} />
        <div style={{ width: 230, height: 30, borderRadius: 15, backgroundColor: "#D5D7DC" }} />
      </div>
    )}
    <div style={{ fontSize: tim ? 48 : 60, fontWeight: tim ? 500 : 700, lineHeight: 1.4 }}>{children}</div>
    {tim && (
      <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 42, fontWeight: 700, color: collage.red }}>
        <Tim size={48} />
        {tim}
      </div>
    )}
  </div>
);

export const CauGoc = () => (
  <The>
    <To>Đối với người, do dự nghĩa là không muốn;</To>
    <br />
    đối với vật, do dự nghĩa là muốn.
  </The>
);
export const BinhLuan1 = () => (
  <The tim="2.102">
    Nói rất đúng. Như chuyện yêu đương vậy, <To>khi bạn còn đang cân nhắc có nên quen người ấy hay không, thì bản chất là chưa đủ thích.</To> Còn trước một chiếc áo mình mê, bạn sẽ phân vân mua hay
    không, phần lớn là vì giá đắt quá không với tới nổi, nhưng thích thì là thích thật lòng.
  </The>
);
export const BinhLuan2 = () => (
  <The tim="336">
    Chính là ý này đó. Thế nên rất nhiều lần, nhất là trong tình yêu, con gái tụi mình cứ muốn đi hỏi cho ra lẽ: tại sao anh ấy không chủ động, tại sao lại lạnh nhạt, tại sao không nói thẳng chia tay
    đi? Thật ra đối phương đã trả lời bằng hành động từ lâu rồi. <To>Chỉ cần bạn không cảm nhận được gì, thì tức là không có gì cả.</To>
  </The>
);

const trong = (Anh: React.FC) => {
  const Trong = () => (
    <AbsoluteFill style={{ padding: 40, justifyContent: "center", fontFamily: FONT }}>
      <Anh />
    </AbsoluteFill>
  );
  return Trong;
};
const [A0, A1, A2] = [CauGoc, BinhLuan1, BinhLuan2].map(trong);

export const AnhBinhLuan = () => (
  <>
    <Still id="do-du-anh-cau-goc" component={A0} width={1080} height={440} />
    <Still id="do-du-anh-binh-luan-1" component={A1} width={1080} height={960} />
    <Still id="do-du-anh-binh-luan-2" component={A2} width={1080} height={1100} />
  </>
);
