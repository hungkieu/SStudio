/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);
Config.setStudioPort(8080);
// Cache của bundler không thấy ảnh mới thêm vào thư mục nạp bằng require.context: render vẫn thiếu ảnh mà không báo lỗi.
Config.setCachingEnabled(false);
