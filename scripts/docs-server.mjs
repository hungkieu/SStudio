// Server trang xem local (preview `docs`, cổng 8091): docs/ ở gốc (/shots/, /scripts/, /giong/), cộng thư mục videos/ (chỉ đọc, trừ trang /thu-am/ ghi bản thu, assets/vo, script.md).
//   /api/videos               danh sách videos/<kênh>/NNNN-*/: kênh (dòng # của CHANNEL.md), tiêu đề + trường trong SPEC.md, file .md có sẵn, trạng thái
//   /videos/<kênh>/<NNNN-slug>/<f>.md  nội dung một file .md (kể cả videos/<kênh>/CHANNEL.md)
//   /api/3d                   shared/3d/catalog.json (danh mục asset Blender, trang /shots/#3d)
//   /api/assets               shared/assets/catalog.json (ảnh, nhạc, vật vẽ bằng code dùng chung, trang /shots/#asset)
//   /assets/<file>            file trong shared/assets/ (ảnh PNG, nhạc), chỉ đọc
//   /api/subs?url=&langs=     tải phụ đề YouTube bằng yt-dlp (trang /downsub/), trả về nội dung .vtt
//   Trang /thu-am/ (chi tiết ở mục "Thu âm" bên dưới), id = <kênh>/<NNNN-slug>:
//   GET  /api/rec?id=         các câu đã thu { "B01-03": { text, dur } }
//   POST /api/rec/take?id=    một lượt thu dài + mốc bấm phím → cắt thành out/vo-rec/Bxx-ii.wav
//   POST /api/rec/label?id=   { clip, text }: đổi lời ghi kèm câu đã thu
//   POST /api/rec/build?id=[&asr=1]  ["B01-01", ...]: ghép thành assets/vo/Bxx.m4a + assets/vo.json; asr=1 thì nhận dạng giọng (lần lượt từng lượt)
//   POST /api/script?id=&block=Bxx  thân mới của cụm trong script.md
//   /videos/.../*.wav|m4a|json  nghe bản thu, file đã ghép, đọc vo.json
// Chỉ nghe 127.0.0.1. Đọc mỗi lần gọi nên kịch bản mới hiện ngay, không cần bước dựng.
import { createServer } from "node:http";
import { exec, execFile } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { homedir, tmpdir } from "node:os";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const DOCS = join(ROOT, "docs");
const VIDEOS = join(ROOT, "videos");
const ASSETS = join(ROOT, "shared/assets");
const PORT = Number(process.env.PORT || 8091);
const TYPES = { ".html": "text/html", ".json": "application/json", ".md": "text/plain", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".wav": "audio/wav", ".m4a": "audio/mp4", ".mp3": "audio/mpeg", ".css": "text/css", ".js": "text/javascript" };

// Mac: ~/.local/bin/yt-dlp; Windows/khác: yt-dlp trong PATH hoặc biến YTDLP.
const YTDLP = process.env.YTDLP || [join(homedir(), ".local/bin/yt-dlp")].find(existsSync) || "yt-dlp";

// ffmpeg kèm Remotion (cần cwd là thư mục của nó để tìm dylib). Bản này thiếu silenceremove nên cắt lặng làm trong JS.
const COMP = join(ROOT, "node_modules/@remotion");
const compDir = readdirSync(COMP).find((d) => d.startsWith("compositor-"));
const FFMPEG = process.env.FFMPEG || (compDir ? join(COMP, compDir, process.platform === "win32" ? "ffmpeg.exe" : "ffmpeg") : "ffmpeg");
const ffmpeg = (args, input) =>
  new Promise((ok, fail) => {
    const p = execFile(FFMPEG, ["-v", "error", "-y", ...args], { cwd: compDir && !process.env.FFMPEG ? join(COMP, compDir) : undefined, encoding: "buffer", maxBuffer: 1 << 30 }, (e, out, err) =>
      e ? fail(Object.assign(new Error(`ffmpeg: ${err.toString() || e.message}`), { code: 500 })) : ok(out));
    if (input) p.stdin.end(input);
  });

const ls = (d) => readdir(d).catch(() => []);

// Trạng thái suy từ file có trong thư mục, không ghi tay.
const status = (files, out) =>
  out.some((f) => f.endsWith(".mp4")) ? "xuat" : files.includes("Video.tsx") ? "dung" : files.includes("script.md") ? "kichban" : "ytuong";

const title = (md, fallback) => md.match(/^#\s+(.+)$/m)?.[1].trim() || fallback;

// id = "<kênh>/<NNNN-slug>"
const video = async (id, channel) => {
  const dir = join(VIDEOS, id);
  const files = await ls(dir);
  const spec = await readFile(join(dir, "SPEC.md"), "utf8").catch(() => "");
  const fields = Object.fromEntries([...spec.matchAll(/^-\s*\**([^:*\n]+?)\**:\s*(.+)$/gm)].map((m) => [m[1].trim(), m[2].trim()]));
  return {
    id,
    channel,
    title: title(spec, id),
    fields,
    docs: files.filter((f) => f.endsWith(".md")),
    status: status(files, await ls(join(dir, "out"))),
  };
};

// Đường dẫn phải nằm trong base, chặn ../
const inside = (base, rel) => {
  const p = normalize(join(base, rel));
  return p.startsWith(base + sep) ? p : null;
};

// Tải sub vào thư mục tạm rồi xoá. Tham số truyền dạng mảng (không qua shell) nên url lạ không chạy được lệnh.
const subs = async (url, langs) => {
  if (!/^https?:\/\//.test(url)) throw Object.assign(new Error("URL phải bắt đầu bằng http(s)://"), { code: 400 });
  const dir = await mkdtemp(join(tmpdir(), "downsub-"));
  try {
    // node chính là runtime giải JS challenge của YouTube; -i: một ngôn ngữ lỗi (thường 429 ở bản tự dịch) không làm hỏng cả lượt.
    const args = ["--js-runtimes", `node:${process.execPath}`, "-i", "--skip-download", "--no-playlist", "--write-subs", "--write-auto-subs", "--sub-format", "vtt/best", "--sub-langs", langs || "vi,en", "-o", "%(title).80B.%(ext)s", "-P", dir, url];
    // mã thoát số = yt-dlp đã chạy (lỗi nằm trong stderr); còn lại là không chạy được hoặc quá giờ
    const log = await new Promise((ok, fail) =>
      execFile(YTDLP, args, { timeout: 120_000 }, (e, out, err) =>
        e && typeof e.code !== "number" ? fail(Object.assign(new Error(`Không chạy được yt-dlp (${YTDLP}): ${e.code || "quá 120s"}`), { code: 502 })) : ok(err)),
    );
    const files = (await ls(dir)).filter((f) => f.endsWith(".vtt"));
    // có -i thì lỗi tải sub thành WARNING "Unable to download video subtitles"
    const errors = log.split("\n").filter((l) => l.startsWith("ERROR") || l.includes("Unable to download video subtitles"));
    const hint = errors.some((l) => l.includes("429")) ? "\nYouTube đang giới hạn IP này (429). Đợi 15–60 phút rồi thử lại." : "";
    if (!files.length && errors.length) throw Object.assign(new Error(errors.join("\n") + hint), { code: 502 });
    return { errors, files: await Promise.all(files.map(async (name) => ({ name, lang: name.split(".").at(-2), text: await readFile(join(dir, name), "utf8") }))) };
  } finally {
    rm(dir, { recursive: true, force: true });
  }
};

// ---- Thu âm (trang /thu-am/) ----
// Một lượt thu (take) đọc liền nhiều câu; trang gửi kèm mốc bấm phím [{ c: "B01-03", text, t }] (giây từ lúc bắt đầu thu).
// Server cắt take tại chỗ lặng gần mỗi mốc, câu đọc lại (bấm ↑) thì lấy lần đọc sau cùng. Mỗi câu thành out/vo-rec/Bxx-ii.wav
// (PCM 48 kHz mono) kèm Bxx-ii.json { text, dur }. Ghép: câu từng cụm thành assets/vo/Bxx.m4a + assets/vo.json (như vo-mcp.mjs),
// ghép kèm ?asr=1 (nút "Ghép lại" của trang) thì nhận dạng giọng (ASR), thêm mốc từng chữ: vo.json[].words = [{ w, s, e }] (giây trong file cụm), chữ nghe khác có ok: false, heard.
const RATE = 48000;
const SPEECH_DB = -42; // ngưỡng coi là có tiếng (RMS 20 ms). Phòng ồn bị giữ lặng thừa thì nâng lên -38; mất âm cuối nhẹ thì hạ xuống -48.
const CUT_HEAD = 0.12, CUT_TAIL = 0.15, PAD = 0.08, GAP = 0.45; // giây: bỏ tiếng gõ phím đầu/cuối take, chừa lặng quanh lời, lặng giữa các câu (như vo-mcp)
const SNAP = 0.5; // giây: tìm chỗ lặng nhất quanh mốc bấm phím trong ±SNAP
const err = (code, msg) => Object.assign(new Error(msg), { code });
const wav = (pcm, rate = RATE) => {
  const h = Buffer.alloc(44);
  h.write("RIFF", 0); h.writeUInt32LE(36 + pcm.length, 4); h.write("WAVEfmt ", 8);
  h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(rate, 24); h.writeUInt32LE(rate * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34);
  h.write("data", 36); h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
};
const rms = (pcm, i, win) => { let s = 0; for (let k = i; k < i + win; k++) s += pcm.readInt16LE(k * 2) ** 2; return Math.sqrt(s / win); };
// Cắt lặng đầu/cuối đoạn [lo, hi) (đơn vị mẫu): tìm ô 20 ms đầu tiên và cuối cùng có RMS trên ngưỡng.
const trim = (pcm, lo, hi) => {
  const win = RATE / 50, thr = 32768 * 10 ** (SPEECH_DB / 20);
  let a = lo, b = hi - win;
  while (a < b && rms(pcm, a, win) <= thr) a += win;
  while (b > a && rms(pcm, b, win) <= thr) b -= win;
  if (b <= a) return null;
  const pad = Math.round(PAD * RATE);
  return pcm.subarray(Math.max(lo, a - pad) * 2, Math.min(hi, b + win + pad) * 2);
};
// Mốc bấm phím → mẫu lặng nhất (RMS 60 ms) trong ±SNAP.
const snap = (pcm, t, n) => {
  const win = Math.round(RATE * 0.06), step = RATE / 100;
  let best = Math.round(t * RATE), min = Infinity;
  for (let i = Math.max(0, Math.round((t - SNAP) * RATE)); i < Math.min(n - win, (t + SNAP) * RATE); i += step) {
    const r = rms(pcm, i, win);
    if (r < min) { min = r; best = i + win / 2; }
  }
  return Math.min(n, Math.max(0, Math.round(best)));
};
const recDir = (id) => {
  if (!/^[\w-]+\/\d{4}-[\w-]+$/.test(id || "")) throw err(400, "id sai");
  return join(VIDEOS, id, "out/vo-rec");
};
const recList = async (id) => {
  const dir = recDir(id), out = {};
  for (const f of (await ls(dir)).filter((f) => /^B\d+-\d+\.json$/.test(f))) out[f.slice(0, -5)] = JSON.parse(await readFile(join(dir, f), "utf8"));
  return out;
};
// Thân: [uint32 độ dài JSON mốc][JSON mốc][audio trình duyệt]
const recTake = async (id, body) => {
  const dir = recDir(id), n0 = body.readUInt32LE(0);
  const marks = JSON.parse(body.subarray(4, 4 + n0));
  if (!marks.length || !marks.every((m) => /^B\d+-\d+$/.test(m.c))) throw err(400, "mốc sai");
  await mkdir(dir, { recursive: true });
  const tmp = join(dir, `take-${Date.now()}.in`); // file thật, vì mp4 của Safari cần tua (stdin không tua được)
  await writeFile(tmp, body.subarray(4 + n0));
  // Giữ bản gốc tới khi cắt xong: lỗi giữa chừng thì take vẫn còn trong out/vo-rec/ để cứu.
  const out = await ffmpeg(["-i", tmp, "-ar", String(RATE), "-ac", "1", "-c:a", "pcm_s16le", "-f", "wav", "pipe:1"]);
  const pcm = out.subarray(out.indexOf("data", 12) + 8); // ffmpeg này không có muxer s16le: xuất wav ra pipe rồi bỏ header
  const n = pcm.length / 2;
  const cuts = marks.map((m, k) => (k ? snap(pcm, m.t, n) : Math.round(CUT_HEAD * RATE)));
  cuts.push(n - Math.round(CUT_TAIL * RATE));
  // Câu đọc lại: lấy lần đọc sau cùng có tiếng (mốc bấm vội không nói gì thì bỏ qua).
  const saved = {};
  for (let k = marks.length - 1; k >= 0; k--) {
    const c = marks[k].c, seg = !saved[c] && cuts[k + 1] > cuts[k] && trim(pcm, cuts[k], cuts[k + 1]);
    if (!seg) continue;
    saved[c] = { text: marks[k].text, dur: +(seg.length / 2 / RATE).toFixed(3) };
    await writeFile(join(dir, `${c}.wav`), wav(seg));
    await writeFile(join(dir, `${c}.json`), JSON.stringify(saved[c]));
  }
  const silent = [...new Set(marks.map((m) => m.c))].filter((c) => !saved[c]);
  rm(tmp, { force: true });
  return { saved, silent };
};
// Sửa lời của câu đã thu (khi sửa kịch bản cho khớp điều đã đọc, không cần thu lại).
const recLabel = async (id, { clip, text }) => {
  const f = join(recDir(id), `${clip}.json`);
  if (!/^B\d+-\d+$/.test(clip || "")) throw err(400, "clip sai");
  await writeFile(f, JSON.stringify({ ...JSON.parse(await readFile(f, "utf8")), text }));
  return { ok: true };
};

// Nhận dạng giọng: lệnh đọc wav 16 kHz mono từ stdin, in JSON [{ w, s, e }] (scripts/asr.py). Chạy ở máy có model:
// Windows chạy thẳng; máy khác qua ssh tới Windows (WIN như scripts/win.sh). Ghi đè bằng biến ASR_CMD, ASR_CMD=off để tắt.
const WIN = process.env.WIN || "admin@192.168.2.105";
const ASR_PY = "E:\\Git\\F5-TTS\\.venv\\Scripts\\python.exe"; // venv có torch CUDA + transformers, model PhoWhisper-medium (xem scripts/asr.py)
const ASR_CMD = process.env.ASR_CMD || (process.platform === "win32" ? `${ASR_PY} scripts\\asr.py`
  : `ssh -o BatchMode=yes -o ConnectTimeout=4 ${WIN} "cd /d E:\\Git\\studio-v2 && ${ASR_PY} scripts\\asr.py"`);
// Mỗi lượt asr.py tốn ~9 GB RAM và gần hết GPU 8 GB (đo 12/12/2026): chỉ cho một lượt chạy, lượt sau chờ.
// ponytail: hàng đợi một chỗ; muốn nhẹ hơn thì đổi asr.py sang faster-whisper int8.
let asrQ = Promise.resolve();
const asr = (pcm48) => (asrQ = asrQ.catch(() => {}).then(() => asr1(pcm48)));
const asr1 = (pcm48) =>
  new Promise((ok, fail) => {
    if (ASR_CMD === "off") return fail(new Error("ASR_CMD=off"));
    const n = Math.floor(pcm48.length / 6), pcm16 = Buffer.alloc(n * 2); // 48k → 16k: trung bình 3 mẫu
    for (let i = 0; i < n; i++) pcm16.writeInt16LE(Math.round((pcm48.readInt16LE(i * 6) + pcm48.readInt16LE(i * 6 + 2) + pcm48.readInt16LE(i * 6 + 4)) / 3), i * 2);
    const p = exec(ASR_CMD, { cwd: ROOT, maxBuffer: 1 << 26, timeout: 600_000 }, (e, out, se) => {
      if (e) return fail(new Error((se || e.message).trim().split("\n").slice(-3).join(" ")));
      try { ok(JSON.parse(out.slice(out.indexOf("[")))); } catch { fail(new Error(`ASR trả về không phải JSON: ${out.slice(0, 200)}`)); }
    });
    p.stdin.on("error", () => {}); // lệnh chết sớm (ssh không tới máy) thì lỗi báo ở callback
    p.stdin.end(wav(pcm16, 16000));
  });

// Canh chữ kịch bản với chữ nghe được: khoảng cách sửa (edit distance) theo âm tiết đã bỏ dấu câu, viết thường.
// Chữ khớp lấy thời gian của chữ nghe; chữ bị thay lấy thời gian chỗ đó, đánh dấu ok: false; chữ thiếu nội suy từ chữ bên cạnh.
const norm = (w) => w.toLowerCase().normalize("NFC").replace(/[^\p{L}\p{N}]+/gu, "");
const align = (sents, heard) => {
  const S = sents.flatMap((text, si) => text.split(/\s+/).filter((w) => norm(w)).map((w) => ({ w, n: norm(w), si })));
  const A = heard.flatMap((h) => {
    const parts = h.w.split(/\s+/).filter((w) => norm(w)), d = (h.e - h.s) / (parts.length || 1);
    return parts.map((w, k) => ({ n: norm(w), raw: w, s: h.s + k * d, e: h.s + (k + 1) * d }));
  });
  const N = S.length, M = A.length, W = M + 1, D = new Int32Array((N + 1) * W);
  for (let i = 0; i <= N; i++) D[i * W] = i;
  for (let j = 0; j <= M; j++) D[j] = j;
  for (let i = 1; i <= N; i++) for (let j = 1; j <= M; j++)
    D[i * W + j] = Math.min(D[(i - 1) * W + j - 1] + (S[i - 1].n === A[j - 1].n ? 0 : 1), D[(i - 1) * W + j] + 1, D[i * W + j - 1] + 1);
  for (let i = N, j = M; i > 0;) {
    if (j > 0 && D[i * W + j] === D[(i - 1) * W + j - 1] + (S[i - 1].n === A[j - 1].n ? 0 : 1)) {
      const a = A[j - 1];
      Object.assign(S[i - 1], { s: a.s, e: a.e }, S[i - 1].n === a.n ? {} : { ok: false, heard: a.raw });
      i--; j--;
    } else if (j > 0 && D[i * W + j] === D[i * W + j - 1] + 1) j--;
    else { Object.assign(S[i - 1], { ok: false, heard: "" }); i--; }
  }
  S.forEach((x, k) => { if (x.s === undefined) x.s = x.e = k ? S[k - 1].e : (S.find((y) => y.e !== undefined)?.s ?? 0); });
  return sents.map((_, si) => S.filter((x) => x.si === si).map(({ w, s, e, ok, heard }) => ({ w, s: +s.toFixed(2), e: +e.toFixed(2), ...(ok === false ? { ok, heard } : {}) })));
};

// Ghép: câu nối nhau cách GAP giây lặng, chuẩn loudness giọng -16 LUFS, xuất AAC 48 kHz stereo. vo.json: thay cụm vừa ghép, giữ cụm khác.
const recBuild = async (id, clips, useAsr) => {
  const dir = recDir(id), meta = await recList(id), done = [];
  if (!clips.some((c) => meta[c])) throw err(400, "Không có câu nào đã thu trong danh sách ghép");
  await mkdir(join(VIDEOS, id, "assets/vo"), { recursive: true });
  const vo = (await readFile(join(VIDEOS, id, "assets/vo.json"), "utf8").then(JSON.parse).catch(() => [])).filter((v) => !clips.some((c) => c.startsWith(v.block + "-")));
  for (const [block, list] of Object.entries(Object.groupBy(clips.filter((c) => meta[c]).sort(), (c) => c.slice(0, 3)))) {
    const parts = [], rows = [];
    let t = 0;
    for (const c of list) {
      if (parts.length) { parts.push(Buffer.alloc(Math.round(GAP * RATE) * 2)); t += GAP; }
      parts.push((await readFile(join(dir, `${c}.wav`))).subarray(44));
      rows.push({ block, i: Number(c.slice(4)), text: meta[c].text, start: +t.toFixed(3), dur: meta[c].dur });
      t += meta[c].dur;
    }
    const pcm = Buffer.concat(parts);
    let note = "";
    // ponytail: ASR chạy lại mỗi lần ghép (nạp model mỗi cụm); chậm thì giữ asr.py chạy thường trực.
    if (useAsr) await asr(pcm).then(
      (heard) => align(rows.map((r) => r.text), heard).forEach((w, k) => (rows[k].words = w)),
      (e) => (note = e.message),
    );
    vo.push(...rows);
    await ffmpeg(["-f", "wav", "-i", "pipe:0", "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "2", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-f", "mp4", join(VIDEOS, id, `assets/vo/${block}.m4a`)], wav(pcm));
    done.push({ block, n: list.length, dur: +t.toFixed(2), asr: !useAsr ? "skip" : note ? `không nhận dạng được: ${note}` : "ok", diff: rows.reduce((s, r) => s + (r.words?.filter((w) => w.ok === false).length || 0), 0) });
  }
  vo.sort((a, b) => a.block.localeCompare(b.block) || a.i - b.i);
  await writeFile(join(VIDEOS, id, "assets/vo.json"), JSON.stringify(vo, null, 1) + "\n");
  return done;
};

// Sửa kịch bản ngay trên trang: thay phần thân của một cụm (sau dòng <!-- block:Bxx --> tới marker kế) trong script.md.
const saveBlock = async (id, block, text) => {
  recDir(id);
  if (!/^B\d+$/.test(block || "") || /<!--\s*block:/.test(text)) throw err(400, "cụm sai hoặc nội dung chứa marker block");
  const f = join(VIDEOS, id, "script.md"), src = await readFile(f, "utf8");
  const parts = src.split(/(<!--\s*block:B\d+\s*-->)/);
  const k = parts.findIndex((p) => p.replace(/\s/g, "") === `<!--block:${block}-->`);
  if (k < 0) throw err(404, `Không thấy ${block} trong script.md`);
  parts[k + 1] = "\n" + text.trim() + "\n\n";
  await writeFile(f, parts.join(""));
  return { ok: true };
};

const send = (res, code, body, type = "text/plain") => {
  res.writeHead(code, { "content-type": `${type}; charset=utf-8`, "cache-control": "no-store" });
  res.end(body);
};

createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  try {
    if (path === "/") return res.writeHead(302, { location: "/scripts/" }).end();
    if (path === "/api/videos") {
      // Kênh = thư mục con của videos/ có CHANNEL.md
      const list = [];
      for (const ch of await ls(VIDEOS)) {
        const md = await readFile(join(VIDEOS, ch, "CHANNEL.md"), "utf8").catch(() => null);
        if (md === null) continue;
        const channel = { id: ch, name: title(md, ch) };
        const ids = (await ls(join(VIDEOS, ch))).filter((d) => /^\d{4}-/.test(d));
        list.push(...(await Promise.all(ids.map((d) => video(`${ch}/${d}`, channel)))));
      }
      list.sort((a, b) => b.id.split("/")[1].localeCompare(a.id.split("/")[1]));
      return send(res, 200, JSON.stringify(list), "application/json");
    }
    if (path === "/api/3d") return send(res, 200, await readFile(join(ROOT, "shared/3d/catalog.json")), "application/json");
    if (path === "/api/assets") return send(res, 200, await readFile(join(ASSETS, "catalog.json")), "application/json");
    if (path === "/api/subs") {
      const q = new URL(req.url, "http://x").searchParams;
      return subs(q.get("url") || "", q.get("langs")).then(
        (r) => send(res, 200, JSON.stringify(r), "application/json"),
        (e) => send(res, e.code || 500, e.message),
      );
    }
    if (path.startsWith("/api/rec") || path === "/api/script") {
      const q = new URL(req.url, "http://x").searchParams, id = q.get("id");
      const body = req.method === "POST" ? Buffer.concat(await Array.fromAsync(req)) : null;
      const job = { "/api/rec": () => recList(id), "/api/rec/take": () => recTake(id, body), "/api/rec/label": () => recLabel(id, JSON.parse(body)),
        "/api/rec/build": () => recBuild(id, JSON.parse(body), q.get("asr") === "1"), "/api/script": () => saveBlock(id, q.get("block"), body.toString("utf8")) }[path];
      if (!job || (path !== "/api/rec" && !body)) return send(res, 404, "Không có");
      return job().then((r) => send(res, 200, JSON.stringify(r), "application/json"), (e) => send(res, typeof e.code === "number" ? e.code : 500, e.message));
    }
    if (path.startsWith("/videos/") && !/\.(wav|m4a|json)$/.test(path)) {
      const p = path.endsWith(".md") && inside(VIDEOS, path.slice(8));
      return p ? send(res, 200, await readFile(p)) : send(res, 404, "Chỉ đọc được file .md trong videos/");
    }
    if (/^\/[^/.]+$/.test(path)) return res.writeHead(301, { location: path + "/" }).end(); // /shots → /shots/
    const p = path.startsWith("/assets/") ? inside(ASSETS, path.slice(8)) : path.startsWith("/videos/") ? inside(VIDEOS, path.slice(8)) : inside(DOCS, path.endsWith("/") ? path + "index.html" : path);
    if (!p) return send(res, 404, "Không có");
    const buf = await readFile(p);
    const type = TYPES[extname(p)] || "application/octet-stream";
    // Range: thiếu thì <audio>/<video> không biết độ dài, không tua được (trang /giong/). Hỗ trợ "a-b", "a-", "-n".
    const r = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || "");
    if (r && (r[1] || r[2])) {
      const s = r[1] ? +r[1] : Math.max(0, buf.length - +r[2]);
      const e = r[1] && r[2] ? Math.min(+r[2], buf.length - 1) : buf.length - 1;
      if (s > e) return res.writeHead(416, { "content-range": `bytes */${buf.length}` }).end();
      res.writeHead(206, { "content-type": type, "content-range": `bytes ${s}-${e}/${buf.length}`, "content-length": e - s + 1, "accept-ranges": "bytes" });
      return res.end(buf.subarray(s, e + 1));
    }
    res.writeHead(200, { "content-type": type, "content-length": buf.length, "accept-ranges": "bytes", "cache-control": "no-store" });
    res.end(buf);
  } catch {
    send(res, 404, "Không có");
  }
}).listen(PORT, "127.0.0.1", () => console.log(`docs: http://localhost:${PORT}/scripts/, /shots/, /downsub/, /giong/, /thu-am/`));
// ponytail: đọc nguyên file vào RAM mỗi lần gọi (file media ở đây vài MB); file lớn hàng trăm MB thì chuyển sang createReadStream.
