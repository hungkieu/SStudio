// Font cố định cho mọi video, thumbnail, shot: Roboto (OFL-1.1), đóng gói theo repo (@fontsource-variable/roboto)
// để Mac và Windows ra chữ như nhau, đủ dấu tiếng Việt. Không khai báo font khác trong cảnh hay video (AGENTS.md).
// Chờ nạp xong cả 3 subset (latin, latin-ext, vietnamese) rồi mới render, tránh khung đầu dùng font dự phòng.
import "@fontsource-variable/roboto";
import { cancelRender, continueRender, delayRender } from "remotion";

const wait = delayRender("Nạp font Roboto");
document.fonts
  .load('700 40px "Roboto Variable"', "Aa1 Đđ ườệẫỞ")
  .then(() => continueRender(wait))
  .catch((e) => cancelRender(e));

export const FONT = "'Roboto Variable', sans-serif";
