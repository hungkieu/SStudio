// Ghép audio từ một dự án MCP Studio (F5-TTS trên Windows) thành assets/vo/Bxx.m4a và assets/vo.json của video.
//   ssh -f -N -L 127.0.0.1:8765:127.0.0.1:8765 admin@192.168.2.105     (mở đường hầm tới MCP Studio)
//   node scripts/vo-mcp.mjs videos/<kênh>/NNNN-<slug> <project_id> [project_id ...] [gap=0.45] [tempo=1]
// tempo: tăng nhịp cả cụm khi ghép (atempo, giữ cao độ), mốc trong vo.json chia theo; dùng khi giọng F5 nghe chậm (0007: tempo=1.3).
// Clip đặt tên "Bxx-ii" (cụm-câu). Câu trong một cụm nối nhau, cách `gap` giây lặng. vo.json: [{ block, i, text, start, dur }], start tính trong file của cụm.
// Nhiều dự án: cụm có trong dự án sau thay cả cụm của dự án trước (MCP Studio không xoá được clip thường, viết lại cụm thì tạo dự án riêng).
// Bỏ cả một cụm: xoá cụm khỏi script.md, lần ghép sau tự bỏ qua.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [dir, ...rest] = process.argv.slice(2);
const pids = rest.filter((a) => /^[0-9a-f]{32}$/.test(a));
if (!dir || !pids.length) throw new Error("Cách dùng: node scripts/vo-mcp.mjs videos/<kênh>/NNNN-<slug> <project_id> [project_id ...] [gap]");
const tempo = Number(rest.find((a) => a.startsWith("tempo="))?.slice(6) ?? 1);
const gap = Number(rest.find((a) => !pids.includes(a) && !a.startsWith("tempo=")) ?? 0.45);
const API = "http://127.0.0.1:8765/api/f5/projects";
const tmp = join(dir, "out/vo-clips");
const voDir = join(dir, "assets/vo");
mkdirSync(tmp, { recursive: true });
mkdirSync(voDir, { recursive: true });
const ffmpeg = (...a) => execFileSync("npx", ["remotion", "ffmpeg", "-v", "error", "-y", ...a], { stdio: "inherit" });

// Thời lượng và định dạng từ header WAV (chunk fmt + data).
const wavInfo = (buf) => {
  let o = 12, fmt, data;
  while (o < buf.length) {
    const id = buf.toString("ascii", o, o + 4), size = buf.readUInt32LE(o + 4);
    if (id === "fmt ") fmt = { ch: buf.readUInt16LE(o + 10), rate: buf.readUInt32LE(o + 12), byteRate: buf.readUInt32LE(o + 16) };
    if (id === "data") data = size;
    o += 8 + size + (size % 2);
  }
  return { ...fmt, dur: data / fmt.byteRate };
};

// Đường hầm ssh đôi khi rớt giữa chừng: thử lại 3 lần.
const get = async (url) => {
  for (let k = 1; ; k++) {
    try { return Buffer.from(await (await fetch(url)).arrayBuffer()); }
    catch (e) { if (k === 3) throw e; await new Promise((r) => setTimeout(r, 1000 * k)); }
  }
};

const byBlock = {};
for (const pid of pids) {
  const own = {};
  for (const c of JSON.parse(await get(`${API}/${pid}`)).clips.filter((c) => /^B\d+-\d+$/.test(c.title))) (own[c.title.slice(0, 3)] ??= []).push({ ...c, pid });
  Object.assign(byBlock, own);
}
// Cụm đã bỏ khỏi script.md (MCP Studio không xoá được clip thường) thì không ghép.
const kept = new Set([...readFileSync(join(dir, "script.md"), "utf8").matchAll(/<!-- block:(B\d+) -->/g)].map((m) => m[1]));
for (const b of Object.keys(byBlock)) if (!kept.has(b)) { console.log(`Bỏ qua ${b}: không còn trong script.md`); delete byBlock[b]; }
const clips = Object.values(byBlock).flat().sort((a, b) => a.title.localeCompare(b.title));
const notReady = clips.filter((c) => c.status !== "ready");
if (notReady.length) throw new Error(`Còn ${notReady.length} clip chưa xong: ${notReady.slice(0, 5).map((c) => `${c.title} (${c.status})`).join(", ")}`);

const vo = [];
for (const block of [...new Set(clips.map((c) => c.title.slice(0, 3)))]) {
  const list = [];
  let t = 0, fmt;
  for (const c of clips.filter((x) => x.title.startsWith(block + "-"))) {
    const buf = await get(`${API}/${c.pid}/clips/${c.id}/audio`);
    const file = join(tmp, `${c.title}.wav`);
    writeFileSync(file, buf);
    fmt = wavInfo(buf);
    if (list.length) { list.push("file 'gap.wav'"); t += gap; }
    list.push(`file '${c.title}.wav'`);
    vo.push({ block, i: Number(c.title.slice(4)), text: c.text, start: +(t / tempo).toFixed(3), dur: +(fmt.dur / tempo).toFixed(3) });
    t += fmt.dur;
  }
  // Khoảng lặng cùng tần số mẫu, số kênh với clip để concat không đổi định dạng giữa chừng.
  ffmpeg("-f", "lavfi", "-i", `anullsrc=r=${fmt.rate}:cl=${fmt.ch === 1 ? "mono" : "stereo"}`, "-t", String(gap), "-c:a", "pcm_s16le", join(tmp, "gap.wav"));
  writeFileSync(join(tmp, `${block}.txt`), list.join("\n") + "\n");
  ffmpeg("-f", "concat", "-safe", "0", "-i", join(tmp, `${block}.txt`), ...(tempo === 1 ? [] : ["-af", `atempo=${tempo}`]), "-ar", "48000", "-ac", "2", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-f", "mp4", join(voDir, `${block}.m4a`));
  console.log(`${block}: ${list.filter((l) => !l.includes("gap")).length} câu, ${(t / tempo / 60).toFixed(2)} phút`);
}
writeFileSync(join(dir, "assets/vo.json"), JSON.stringify(vo, null, 1) + "\n");
const total = Object.values(Object.groupBy(vo, (v) => v.block)).reduce((s, b) => s + b.at(-1).start + b.at(-1).dur, 0);
console.log(`vo.json: ${vo.length} câu, tổng ${Math.floor(total / 60)}:${String(Math.round(total % 60)).padStart(2, "0")}`);
