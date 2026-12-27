// Kiểm bản xuất theo bảng "Thông số xuất" trong AGENTS.md. Có lỗi thì thoát mã 1.
//   node scripts/kiem-xuat.mjs [--size=RxC] <file.mp4> [file.mp4 ...]
// Đích lấy từ đuôi tên file: -tiktok, -shorts, -youtube, -facebook. --size: khi SPEC của video đặt khổ khác.
// Không kiểm được bằng máy: hình có đúng không, giọng có rõ trên nhạc không. Vẫn phải xem khung và nghe.
import { execFile } from "node:child_process";
import { closeSync, openSync, readSync } from "node:fs";
import { basename } from "node:path";
import { promisify } from "node:util";

const chay = promisify(execFile);
const DOC = ["1080x1920"];
const NGANG = ["1920x1080", "3840x2160"];
const KHO = { tiktok: DOC, shorts: DOC, youtube: NGANG, facebook: [...DOC, "1920x1080", "1080x1350"] };

// +faststart: hộp moov đứng trước mdat.
const faststart = (file) => {
  const fd = openSync(file, "r");
  try {
    const b = Buffer.alloc(16);
    for (let vt = 0; readSync(fd, b, 0, 16, vt) >= 8; ) {
      const loai = b.toString("latin1", 4, 8);
      if (loai === "moov") return true;
      if (loai === "mdat") return false;
      const dai = b.readUInt32BE(0) === 1 ? Number(b.readBigUInt64BE(8)) : b.readUInt32BE(0);
      if (dai < 8) return false;
      vt += dai;
    }
    return false;
  } finally {
    closeSync(fd);
  }
};

const kiem = async (file, size) => {
  const { stdout } = await chay("ffprobe", ["-v", "error", "-show_streams", "-show_format", "-of", "json", file]);
  const { streams, format } = JSON.parse(stdout);
  const v = streams.find((s) => s.codec_type === "video");
  const a = streams.find((s) => s.codec_type === "audio");
  const dai = Number(format.duration);
  const dich = basename(file).match(/-(tiktok|shorts|youtube|facebook)\.mp4$/)?.[1];
  const loi = [];
  const can = (dung, chu) => dung || loi.push(chu);

  can(dich, "tên file không kết thúc bằng -tiktok, -shorts, -youtube hoặc -facebook");
  can(v, "không có hình");
  can(a, "không có tiếng");
  if (v) {
    const kho = `${v.width}x${v.height}`;
    const cho = size ? [size] : KHO[dich];
    can(!cho || cho.includes(kho), `khổ ${kho}, cần ${cho?.join(" hoặc ")}`);
    can(v.codec_name === "h264" && v.profile === "High", `codec ${v.codec_name} ${v.profile}, cần h264 High`);
    can(v.pix_fmt === "yuv420p", `màu ${v.pix_fmt}, cần yuv420p`);
    can(["30/1", "60/1"].includes(v.r_frame_rate), `fps ${v.r_frame_rate}, cần 30 hoặc 60`);
    const [t, m] = v.avg_frame_rate.split("/").map(Number);
    const [t0, m0] = v.r_frame_rate.split("/").map(Number);
    can(Math.abs(t / m - t0 / m0) < 0.01, `fps không cố định (trung bình ${(t / m).toFixed(3)})`);
  }
  can(dich !== "shorts" || dai <= 180, `dài ${dai.toFixed(1)}s, Shorts tối đa 180s`);
  can(faststart(file), "thiếu +faststart");

  let am = "";
  if (a) {
    can(a.codec_name === "aac" && a.sample_rate === "48000" && a.channels === 2, `tiếng ${a.codec_name} ${a.sample_rate}Hz ${a.channels} kênh, cần aac 48000Hz 2 kênh`);
    const { stderr } = await chay("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-vn", "-af", "ebur128=peak=true:framelog=quiet", "-f", "null", "-"], { maxBuffer: 1 << 26 });
    const tom = stderr.slice(stderr.lastIndexOf("Summary:"));
    const I = Number(tom.match(/I:\s+(\S+) LUFS/)?.[1]);
    const TP = Number(tom.match(/Peak:\s+(\S+) dBFS/)?.[1]);
    can(Math.abs(I + 14) <= 1, `loudness ${I} LUFS, cần −14 ±1`);
    can(TP <= -1, `true peak ${TP} dBTP, cần ≤ −1`);
    am = `, ${I} LUFS, đỉnh ${TP} dBTP`;
  }
  console.log(`${loi.length ? "LỖI" : "ĐẠT"}  ${file}\n     ${v?.width}x${v?.height}, ${v?.r_frame_rate} fps, ${dai.toFixed(1)}s${am}`);
  for (const l of loi) console.log(`     - ${l}`);
  return loi.length === 0;
};

const files = process.argv.slice(2).filter((x) => !x.startsWith("--"));
const size = process.argv.find((x) => x.startsWith("--size="))?.slice(7);
if (!files.length) {
  console.error("Cách dùng: node scripts/kiem-xuat.mjs [--size=RxC] <file.mp4> [file.mp4 ...]");
  process.exit(2);
}
let dat = true;
for (const f of files) {
  try {
    dat = (await kiem(f, size)) && dat;
  } catch (e) {
    console.error(`LỖI  ${f}\n     - ${e.message}`);
    dat = false;
  }
}
process.exitCode = dat ? 0 : 1;
