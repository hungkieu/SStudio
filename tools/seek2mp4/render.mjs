// Xuất nhanh bằng seek2mp4 (hình) + Remotion (tiếng), ghép lại thành một MP4. Cách xuất mặc định vẫn là Remotion.
//   node tools/seek2mp4/render.mjs <id-composition> <out.mp4> [qp]
// qp: 11 (mặc định, đẹp, file to) đến khoảng 20 (file nhỏ hơn).
// Lần đầu tự cài đúng phiên bản trong package-lock.json. File đích chỉ bị ghi đè khi bản mới đã qua bước kiểm.
import { execFileSync, execSync, spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { selectComposition } from "@remotion/renderer";

const DAY = import.meta.dirname;
const GOC = resolve(DAY, "../..");
const REMOTION = join(GOC, "node_modules/@remotion/cli/remotion-cli.js");
const SEEK = join(DAY, "node_modules/seek2mp4/dist/cli.js");
// File tạm nằm ở out/tam/ như remotion.config.ts, không ghi vào ổ C.
if (process.platform === "win32") {
  process.env.TEMP = process.env.TMP = join(GOC, "out/tam");
  mkdirSync(process.env.TEMP, { recursive: true });
}
// Electron, cache và kết quả kiểm máy nằm trong .cache/, không rải ra AppData.
const env = { ...process.env, LOCALAPPDATA: join(DAY, ".cache") };

const [id, ra, qp = "11"] = process.argv.slice(2);
if (!id || !ra?.endsWith(".mp4") || !/^\d+$/.test(qp)) {
  console.error("Cách dùng: node tools/seek2mp4/render.mjs <id-composition> <out.mp4> [qp]");
  process.exit(2);
}

const chay = (file, args) => execFileSync(process.execPath, [file, ...args], { cwd: GOC, env, stdio: "inherit" });
const buoc = (ten) => console.log(`\n[${((Date.now() - batDau) / 1000).toFixed(1)}s] ${ten}`);
const batDau = Date.now();

const khoa = JSON.parse(readFileSync(join(DAY, "package.json"), "utf8")).dependencies.seek2mp4;
const goi = join(DAY, "node_modules/seek2mp4/package.json");
if (!existsSync(goi) || JSON.parse(readFileSync(goi, "utf8")).version !== khoa) {
  buoc(`Cài seek2mp4 ${khoa} theo file khóa`);
  mkdirSync(env.LOCALAPPDATA, { recursive: true });
  execSync("npm ci --ignore-scripts --no-fund --no-audit", { cwd: DAY, env, stdio: "inherit" });
}

const tam = mkdtempSync(join(tmpdir(), "seek2mp4-"));
try {
  const [goiVideo, hinh, tieng, ghep] = ["bundle", "hinh.mp4", "tieng.m4a", "ghep.mp4"].map((f) => join(tam, f));

  buoc("Đóng gói video");
  chay(REMOTION, ["bundle", `--out-dir=${goiVideo}`, "--log=error"]);
  const { width, height, fps, durationInFrames } = await selectComposition({ serveUrl: goiVideo, id, logLevel: "error" });

  buoc(`Hình: ${durationInFrames} khung, ${width}×${height}`);
  const veHinh = () =>
    spawnSync(
      process.execPath,
      [SEEK, "render", join(goiVideo, "index.html"), "-o", hinh, "--composition", id, "--width", width, "--height", height, "--fps", fps, "--duration", durationInFrames / fps, "--qp", qp].map(String),
      { env, stdio: "inherit" },
    ).status;
  let ma = veHinh();
  if (ma === 3) {
    buoc("Kiểm máy (lần đầu, hoặc driver vừa đổi)");
    chay(SEEK, ["setup"]);
    ma = veHinh();
  }
  if (ma !== 0) throw new Error(`seek2mp4 dừng với mã ${ma}. Xuất bằng Remotion thay thế.`);

  buoc("Tiếng (Remotion)");
  chay(REMOTION, ["render", goiVideo, id, tieng, "--codec=aac", "--gl=angle", "--log=error"]);

  buoc("Ghép và kiểm");
  execFileSync("ffmpeg", ["-v", "error", "-i", hinh, "-i", tieng, "-map", "0:v", "-map", "1:a", "-c", "copy", "-movflags", "+faststart", ghep], { stdio: "inherit" });
  const { streams } = JSON.parse(execFileSync("ffprobe", ["-v", "error", "-show_entries", "stream=codec_name,width,height,nb_frames,duration", "-of", "json", ghep], { encoding: "utf8" }));
  const v = streams.find((s) => s.codec_name === "h264");
  const a = streams.find((s) => s.codec_name === "aac");
  const dai = durationInFrames / fps;
  if (!v || v.width !== width || v.height !== height || Number(v.nb_frames) !== durationInFrames) throw new Error(`Hình sai thông số: ${JSON.stringify(v)}`);
  if (!a || Math.abs(Number(a.duration) - dai) > 0.1) throw new Error(`Tiếng lệch độ dài: ${a?.duration} giây, cần ${dai}`);

  mkdirSync(dirname(resolve(ra)), { recursive: true });
  copyFileSync(ghep, ra);
  buoc(`Xong: ${ra}`);
} catch (e) {
  console.error(`\nKhông xuất được, file đích giữ nguyên: ${e.message}`);
  process.exitCode = 1;
} finally {
  rmSync(tam, { recursive: true, force: true, maxRetries: 5 });
}
