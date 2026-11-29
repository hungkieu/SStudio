// Server trang xem local (preview `docs`, cổng 8091): docs/ ở gốc (/shots/, /scripts/), cộng thư mục videos/ chỉ đọc.
//   /api/videos               danh sách videos/NNNN-*/: tiêu đề + trường trong SPEC.md, file .md có sẵn, trạng thái
//   /videos/<NNNN-slug>/<f>.md  nội dung một file .md
// Chỉ nghe 127.0.0.1. Đọc mỗi lần gọi nên kịch bản mới hiện ngay, không cần bước dựng.
import { createServer } from "node:http";
import { readFile, readdir } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const DOCS = join(ROOT, "docs");
const VIDEOS = join(ROOT, "videos");
const PORT = Number(process.env.PORT || 8091);
const TYPES = { ".html": "text/html", ".json": "application/json", ".md": "text/plain", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".css": "text/css", ".js": "text/javascript" };

const ls = (d) => readdir(d).catch(() => []);

// Trạng thái suy từ file có trong thư mục, không ghi tay.
const status = (files, out) =>
  out.some((f) => f.endsWith(".mp4")) ? "xuat" : files.includes("Video.tsx") ? "dung" : files.includes("script.md") ? "kichban" : "ytuong";

const video = async (id) => {
  const dir = join(VIDEOS, id);
  const files = await ls(dir);
  const spec = await readFile(join(dir, "SPEC.md"), "utf8").catch(() => "");
  const fields = Object.fromEntries([...spec.matchAll(/^-\s*\**([^:*\n]+?)\**:\s*(.+)$/gm)].map((m) => [m[1].trim(), m[2].trim()]));
  return {
    id,
    title: spec.match(/^#\s+(.+)$/m)?.[1].trim() || id,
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

const send = (res, code, body, type = "text/plain") => {
  res.writeHead(code, { "content-type": `${type}; charset=utf-8`, "cache-control": "no-store" });
  res.end(body);
};

createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  try {
    if (path === "/") return res.writeHead(302, { location: "/scripts/" }).end();
    if (path === "/api/videos") {
      const ids = (await ls(VIDEOS)).filter((d) => /^\d{4}-/.test(d)).sort().reverse();
      return send(res, 200, JSON.stringify(await Promise.all(ids.map(video))), "application/json");
    }
    if (path.startsWith("/videos/")) {
      const p = path.endsWith(".md") && inside(VIDEOS, path.slice(8));
      return p ? send(res, 200, await readFile(p)) : send(res, 404, "Chỉ đọc được file .md trong videos/");
    }
    if (/^\/[^/.]+$/.test(path)) return res.writeHead(301, { location: path + "/" }).end(); // /shots → /shots/
    const p = inside(DOCS, path.endsWith("/") ? path + "index.html" : path);
    if (!p) return send(res, 404, "Không có");
    send(res, 200, await readFile(p), TYPES[extname(p)] || "application/octet-stream");
  } catch {
    send(res, 404, "Không có");
  }
}).listen(PORT, "127.0.0.1", () => console.log(`docs: http://localhost:${PORT}/scripts/ và /shots/`));
// ponytail: không hỗ trợ Range, video vẫn phát và lặp được trên Chrome; Safari cần tua thì thêm Range.
