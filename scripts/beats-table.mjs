// In bảng phân nhịp (markdown) của một video từ beats.ts + assets/vo.json, để dán vào TASKS.md mục "## Phân nhịp hình".
//   node scripts/beats-table.mjs videos/<kênh>/NNNN-<slug>
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const dir = process.argv[2];
if (!dir) throw new Error("Cách dùng: node scripts/beats-table.mjs videos/<kênh>/NNNN-<slug>");
const { BEATS } = await import(pathToFileURL(resolve(dir, "beats.ts")).href);
const vo = JSON.parse(readFileSync(join(dir, "assets/vo.json"), "utf8"));
const rows = BEATS.map(([b, from, kind, desc], k) => {
  const lines = vo.filter((v) => v.block === b);
  const next = BEATS[k + 1];
  const to = next?.[0] === b ? next[1] - 1 : lines.length;
  const a = lines.find((v) => v.i === from), z = lines.find((v) => v.i === to);
  const loai = kind.startsWith("shot:") ? `shot \`${kind.slice(5)}\`` : kind;
  return `| ${b} | ${from === to ? from : `${from}–${to}`} | ${Math.round(z.start + z.dur - a.start)}s | ${loai} | ${desc} |`;
});
console.log(["| Cụm | Câu | Dài | Loại | Hình |", "|---|---|---|---|---|", ...rows].join("\n"));
console.error(`${BEATS.length} nhịp`);
