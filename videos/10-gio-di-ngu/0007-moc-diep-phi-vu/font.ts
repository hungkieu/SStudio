// LXGW WenKai TC chỉ cho bốn chữ 木葉飛舞 (Roboto không có chữ Hán, Ma Shan Zheng thiếu 葉 và 飛). Mọi chữ Việt dùng Roboto.
import "@fontsource/lxgw-wenkai-tc/700.css";
import { cancelRender, continueRender, delayRender } from "remotion";

const cho = delayRender("Nạp font LXGW WenKai TC");
document.fonts
  .load('700 40px "LXGW WenKai TC"', "木葉飛舞")
  .then(() => continueRender(cho))
  .catch((e) => cancelRender(e));

export const FONT_HAN = "'LXGW WenKai TC', serif";
