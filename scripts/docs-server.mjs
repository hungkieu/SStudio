// Server trang xem local (preview `docs`, cổng 8091): docs/ ở gốc (/shots/, /scripts/, /giong/), cộng thư mục videos/ chỉ đọc.
//   /api/videos               danh sách videos/<kênh>/NNNN-*/: kênh (dòng # của CHANNEL.md), tiêu đề + trường trong SPEC.md, file .md có sẵn, trạng thái
//   /videos/<kênh>/<NNNN-slug>/<f>.md  nội dung một file .md (kể cả videos/<kênh>/CHANNEL.md)
//   /api/3d                   shared/3d/catalog.json (danh mục asset Blender, trang /shots/#3d)
//   /api/assets               shared/assets/catalog.json (ảnh, nhạc, vật vẽ bằng code dùng chung, trang /shots/#asset)
//   /assets/<file>            file trong shared/assets/ (ảnh PNG, nhạc), chỉ đọc
//   /api/subs?url=&langs=     tải phụ đề YouTube bằng yt-dlp (trang /downsub/), trả về nội dung .vtt
// Chỉ nghe 127.0.0.1. Đọc mỗi lần gọi nên kịch bản mới hiện ngay, không cần bước dựng.
import { createServer } from "node:http";
import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { homedir, tmpdir } from "node:os";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const DOCS = join(ROOT, "docs");
const VIDEOS = join(ROOT, "videos");
const ASSETS = join(ROOT, "shared/assets");
const PORT = Number(process.env.PORT || 8091);
const TYPES = { ".html": "text/html", ".json": "application/json", ".md": "text/plain", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".wav": "audio/wav", ".mp3": "audio/mpeg", ".css": "text/css", ".js": "text/javascript" };

// Mac: ~/.local/bin/yt-dlp; Windows/khác: yt-dlp trong PATH hoặc biến YTDLP.
const YTDLP = process.env.YTDLP || [join(homedir(), ".local/bin/yt-dlp")].find(existsSync) || "yt-dlp";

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
    if (path.startsWith("/videos/")) {
      const p = path.endsWith(".md") && inside(VIDEOS, path.slice(8));
      return p ? send(res, 200, await readFile(p)) : send(res, 404, "Chỉ đọc được file .md trong videos/");
    }
    if (/^\/[^/.]+$/.test(path)) return res.writeHead(301, { location: path + "/" }).end(); // /shots → /shots/
    const p = path.startsWith("/assets/") ? inside(ASSETS, path.slice(8)) : inside(DOCS, path.endsWith("/") ? path + "index.html" : path);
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
}).listen(PORT, "127.0.0.1", () => console.log(`docs: http://localhost:${PORT}/scripts/, /shots/, /downsub/, /giong/`));
// ponytail: đọc nguyên file vào RAM mỗi lần gọi (file media ở đây vài MB); file lớn hàng trăm MB thì chuyển sang createReadStream.
