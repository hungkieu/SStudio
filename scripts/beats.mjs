// Phân tích nhịp một file nhạc/video, ghi JSON để Video.tsx import.
// Dùng: node scripts/beats.mjs <file vào> <file json ra>
// Ra: { bpm, period, beats: [giây], kicks: [{t, v}], energy: [mỗi 0.5s, 0..1] }
// ponytail: tự tính bằng năng lượng + tự tương quan, không cần librosa. Nhạc đổi tempo giữa bài thì
// lưới beat lệch dần; lúc đó dùng `kicks` (onset thật) thay vì `beats`.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [input, output] = process.argv.slice(2);
if (!input || !output) throw new Error("node scripts/beats.mjs <vào> <json ra>");

const SR = 11025;
const wav = join(mkdtempSync(join(tmpdir(), "beats-")), "a.wav");
execFileSync("npx", ["remotion", "ffmpeg", "-v", "error", "-y", "-i", input, "-vn", "-ac", "1", "-ar", String(SR), "-c:a", "pcm_s16le", wav], { stdio: "ignore", shell: process.platform === "win32" }); // Windows: npx là .cmd
const buf = readFileSync(wav);
const dataAt = buf.indexOf("data") + 8;
const n = (buf.length - dataAt) >> 1;
const x = new Float32Array(n);
for (let i = 0; i < n; i++) x[i] = buf.readInt16LE(dataAt + i * 2) / 32768;

// Năng lượng theo khung: toàn dải và dải trầm (lọc thông thấp 1 cực ~150Hz, bắt tiếng kick)
const HOP = 256; // ~23ms
const a = Math.exp((-2 * Math.PI * 150) / SR);
const frames = Math.floor(n / HOP);
const full = new Float32Array(frames);
const low = new Float32Array(frames);
let lp = 0;
for (let f = 0; f < frames; f++) {
  let e = 0, el = 0;
  for (let i = f * HOP; i < (f + 1) * HOP; i++) {
    lp = a * lp + (1 - a) * x[i];
    e += x[i] * x[i];
    el += lp * lp;
  }
  full[f] = Math.log1p(1000 * e / HOP);
  low[f] = Math.log1p(1000 * el / HOP);
}
// Onset = phần tăng của log năng lượng (trầm nặng hơn)
const onset = new Float32Array(frames);
for (let f = 1; f < frames; f++) onset[f] = Math.max(0, low[f] - low[f - 1]) * 2 + Math.max(0, full[f] - full[f - 1]);

// Tempo: tự tương quan trong khoảng 70–180 BPM
const fpsEnv = SR / HOP;
let best = 0, bestLag = 0;
for (let lag = Math.round((60 / 200) * fpsEnv); lag <= Math.round((60 / 60) * fpsEnv); lag++) {
  let s = 0;
  for (let f = lag; f < frames; f++) s += onset[f] * onset[f - lag];
  if (s > best) { best = s; bestLag = lag; }
}
const period = bestLag / fpsEnv;
// Pha: dịch lưới sao cho tổng onset tại các beat lớn nhất
let bestPhase = 0, bestSum = -1;
for (let p = 0; p < bestLag; p++) {
  let s = 0;
  for (let f = p; f < frames; f += bestLag) s += onset[f];
  if (s > bestSum) { bestSum = s; bestPhase = p; }
}
const r3 = (v) => Math.round(v * 1000) / 1000;
const beats = [];
for (let f = bestPhase; f < frames; f += bestLag) beats.push(r3(f / fpsEnv));

// Kick: đỉnh cục bộ của onset, vượt ngưỡng động, cách nhau ≥ 0.4 chu kỳ
const kicks = [];
const W = Math.round(fpsEnv * 1.5);
let maxOn = 0;
for (let f = 0; f < frames; f++) maxOn = Math.max(maxOn, onset[f]);
for (let f = 1; f < frames - 1; f++) {
  if (onset[f] < onset[f - 1] || onset[f] < onset[f + 1]) continue;
  let m = 0;
  for (let g = Math.max(0, f - W); g < Math.min(frames, f + W); g++) m += onset[g];
  m /= 2 * W;
  if (onset[f] < m * 2.5) continue;
  const t = f / fpsEnv;
  const last = kicks[kicks.length - 1];
  if (last && t - last.t < period * 0.4) {
    if (onset[f] / maxOn > last.v) { last.t = r3(t); last.v = r3(onset[f] / maxOn); }
    continue;
  }
  kicks.push({ t: r3(t), v: r3(onset[f] / maxOn) });
}

// Năng lượng mỗi 0.5s (chuẩn hoá 0..1) để chọn đoạn sôi nhất
const step = Math.round(fpsEnv / 2);
const energy = [];
for (let f = 0; f < frames; f += step) {
  let s = 0;
  for (let g = f; g < Math.min(frames, f + step); g++) s += full[g];
  energy.push(s / step);
}
const eMin = Math.min(...energy), eMax = Math.max(...energy);
const energyN = energy.map((e) => Math.round(((e - eMin) / (eMax - eMin)) * 100) / 100);

writeFileSync(output, JSON.stringify({ bpm: Math.round(600 / period) / 10, period: r3(period), beats, kicks, energy: energyN }));
console.log(`bpm ${Math.round(600 / period) / 10}, ${beats.length} beat, ${kicks.length} kick, ${n / SR}s`);
