// Font riêng của phim gấu, người dùng chọn 29/12/2026: bảng hệ thống như v006 (Cherry Bomb One, OFL-1.1, chữ có dấu lấy bản đã sửa của video 0006),
// tên riêng và địa danh viết chữ Trung (LXGW WenKai TC, OFL-1.1). Mọi chữ khác vẫn Roboto.
import "@fontsource/cherry-bomb-one/latin-400.css";
import "@fontsource/lxgw-wenkai-tc/700.css";
import { cancelRender, continueRender, delayRender } from "remotion";
import "./font/cherry-bomb-one-vn.css";

// Chữ trên trang sách: mười câu mở đầu Đạo Đức Kinh
export const CHU_SACH = ["道可道非常道", "名可名非常名", "無名天地之始", "有名萬物之母", "故常無欲觀其妙", "常有欲觀其徼", "此兩者同出", "而異名同謂", "玄之又玄", "眾妙之門"];

const cho = delayRender("Nạp font phim gấu");
Promise.all([document.fonts.load('40px "Cherry Bomb One VN"', "Đườệẫ"), document.fonts.load('40px "Cherry Bomb One"', "Aa1"), document.fonts.load('700 40px "LXGW WenKai TC"', "驚鴻劍宗外門一寶作境子丑寅卯辰巳午未申酉戌亥者始妙門" + CHU_SACH.join(""))])
  .then(() => continueRender(cho))
  .catch((e) => cancelRender(e));

export const FONT_BANG = "'Cherry Bomb One VN', 'Cherry Bomb One', sans-serif";
export const FONT_HAN = "'LXGW WenKai TC', serif";
