/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { Config } from "@remotion/cli/config";

// Windows: file tạm của render nằm ở out/tam/ (ổ E), không ghi vào ổ C. Không có lệnh nào đang render thì xóa được cả thư mục.
if (process.platform === "win32") {
  process.env.TEMP = process.env.TMP = resolve("out/tam");
  mkdirSync(process.env.TEMP, { recursive: true });
}

// Hiệu ứng lực (shared/phim/Luc.tsx) và hoa 3D vẽ bằng WebGL, cần card đồ họa.
if (process.platform === "win32") Config.setChromiumOpenGlRenderer("angle");
Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);
Config.setStudioPort(8080);
// Cache của bundler không thấy ảnh mới thêm vào thư mục nạp bằng require.context: render vẫn thiếu ảnh mà không báo lỗi.
Config.setCachingEnabled(false);
