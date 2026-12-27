// Font lời hát của riêng video này: Cherry Bomb One (OFL-1.1), người dùng chọn 27/12/2026. Tên bài vẫn Roboto.
// Bản gốc vẽ sai 15 chữ tiếng Việt (ộ, ử, Đ...), nên chữ có dấu lấy từ bản đã sửa, xem va-font.py.
import "@fontsource/cherry-bomb-one/latin-400.css";
import { cancelRender, continueRender, delayRender } from "remotion";
import "./assets/font/cherry-bomb-one-vn.css";

const wait = delayRender("Nạp font Cherry Bomb One");
Promise.all([document.fonts.load('40px "Cherry Bomb One VN"', "Đườệẫ"), document.fonts.load('40px "Cherry Bomb One"', "Aa1")])
  .then(() => continueRender(wait))
  .catch((e) => cancelRender(e));

export const FONT_LOI = "'Cherry Bomb One VN', 'Cherry Bomb One', sans-serif";
