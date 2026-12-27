// Font Charm cho tên bài và lời đề, Ma Shan Zheng cho tên Hán (ngoại lệ Roboto, xem SPEC.md). Chờ nạp đủ dấu tiếng Việt rồi mới render.
import "@fontsource/charm/latin-700.css";
import "@fontsource/charm/vietnamese-700.css";
import "@fontsource/ma-shan-zheng/400.css";
import { cancelRender, continueRender, delayRender } from "remotion";

const cho = delayRender("Nạp font Charm, Ma Shan Zheng");
Promise.all([
  document.fonts.load("700 40px Charm", "Aa1 Đđ ườệẫỞ"),
  document.fonts.load('40px "Ma Shan Zheng"', "那夜，谁也不愿归"),
])
  .then(() => continueRender(cho))
  .catch((e) => cancelRender(e));
