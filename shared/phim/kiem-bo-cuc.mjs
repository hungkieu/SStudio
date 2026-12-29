/* global console, process, performance */
// Kiểm bố cục cả tập bằng số, không mở trình duyệt, không vẽ hình. Chạy ngay sau khi viết cảnh, trước khi chụp:
//   node shared/phim/kiem-bo-cuc.mjs videos/phim-gau/NNNN-<slug> [B04 B05]
// Chạy từng cảnh bằng Node, lấy hộp của mặt, đồ, bảng, phụ đề (bo-cuc.tsx), rồi so theo độ ưu tiên: vật thấp hơn không được che vật cao hơn.
// Chạy cả tập thì ghi luôn out/<slug>.srt nếu Video.tsx có export PHU_DE: chỉ code dựng mới biết block nào giữ thêm bao lâu.
// Báo kèm chỗ nên dời tới. Cố ý che: đặt uu cao hơn cho vật đó. Không thấy: vật vẽ trong <svg>, vật trong bóng nghĩ, độ sáng, hình có hợp lời không.
import { existsSync, readdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import * as esbuild from "esbuild";

const [tap, ...chon] = process.argv.slice(2);
if (!tap) throw new Error("Thiếu thư mục tập");
const G = path.resolve(tap);
const ma = readdirSync(G).filter((f) => /^(B\d\d|Intro|Outro)\.tsx$/.test(f)).map((f) => f.slice(0, -4)).filter((m) => !chon.length || chon.includes(m));
const NHAY = 4; // xem mỗi 4 khung
const LAU = 0.3; // lỗi kéo dài từ 30% thời gian vật có mặt mới báo, vật bay ngang qua thì thôi
const LAU_MEP = 0.5; // ra ngoài khung thì từ 50%, vì vật còn bay vào, bay ra
const MAT_GIAY = 0.4; // mặt bị đồ che cộng lại từ bấy nhiêu giây là báo, kể cả đồ rơi, đồ bay

// Thay remotion bằng bản đếm khung thuần: khung hiện tại đi qua context, ảnh và tiếng bỏ trống
const GIA = `export * from "remotion-that";
import { createContext, createElement as h, useContext } from "react";
const F = createContext(0), D = createContext(1);
export const useCurrentFrame = () => useContext(F);
export const useVideoConfig = () => ({ fps: 30, width: 1920, height: 1080, durationInFrames: useContext(D) });
export const Khung = ({ f, dai, children }) => h(F.Provider, { value: f }, h(D.Provider, { value: dai }, children));
export const Sequence = ({ from = 0, durationInFrames = Infinity, children }) => { const f = useContext(F) - from; return f < 0 || f >= durationInFrames ? null : h(Khung, { f, dai: durationInFrames }, children); };
export const AbsoluteFill = ({ children }) => h("div", null, children);
const rong = () => null;
export { rong as Img, rong as Html5Audio, rong as Audio, rong as OffthreadVideo, rong as Composition, rong as Still };
export const delayRender = () => 0, continueRender = () => {}, cancelRender = (e) => { throw e; }, getInputProps = () => ({});`;
const goc = path.resolve(import.meta.dirname, "../..");
const ds = (d, con) => readdirSync(d, { recursive: con }).map((f) => `./${String(f).replaceAll("\\", "/")}`);
globalThis.__ctx = (thu, d, con, re) => {
  const co = existsSync(path.join(thu, d)) ? ds(path.join(thu, d), con).filter((k) => re.test(k)) : [];
  return Object.assign((k) => k, { keys: () => co });
};
process.env.NODE_ENV = "production";
globalThis.document = { fonts: { load: async () => [] } };
const raFile = path.join(goc, "out/tam/kiem-bo-cuc.cjs");
await esbuild.build({
  stdin: {
    contents: `${ma.map((m) => `export { ${m} } from "./${m}";`).join("\n")}
${chon.length || !existsSync(path.join(G, "Video.tsx")) ? "" : `export * from "./Video";`}
export { GhepTap } from "${goc.replaceAll("\\", "/")}/shared/phim/tap";
export { giuaHop, giuTrong, quaMay, SoDo } from "${goc.replaceAll("\\", "/")}/shared/phim/bo-cuc";
export { Khung } from "remotion"; export { createElement } from "react"; export { renderToStaticMarkup } from "react-dom/server";`,
    resolveDir: G, loader: "tsx",
  },
  bundle: true, platform: "node", format: "cjs", jsx: "automatic", outfile: raFile, logLevel: "error", external: ["react", "react-dom", "react/jsx-runtime"],
  plugins: [{
    name: "phim",
    setup(b) {
      b.onResolve({ filter: /^remotion$/ }, () => ({ path: "remotion", namespace: "gia" }));
      b.onResolve({ filter: /^remotion-that$/ }, () => ({ path: createRequire(path.join(goc, "x.js")).resolve("remotion"), external: true }));
      b.onLoad({ filter: /.*/, namespace: "gia" }, () => ({ contents: GIA, loader: "js", resolveDir: goc }));
      b.onLoad({ filter: /\.(png|jpe?g|svg|webp|mp3|m4a|wav|mp4)$/ }, (a) => ({ contents: `export default ${JSON.stringify(a.path)}`, loader: "js" }));
      b.onLoad({ filter: /\.css$/ }, () => ({ contents: "", loader: "js" }));
      b.onLoad({ filter: /shared[\\/]phim[\\/].*\.tsx?$/ }, async (a) => {
        const { readFile } = await import("node:fs/promises");
        const s = (await readFile(a.path, "utf8")).replace(/\(require as unknown as \{[\s\S]*?\}\)\.context\(/g, () => `(globalThis as any).__ctx(${JSON.stringify(path.dirname(a.path))}, `);
        return { contents: s, loader: a.path.endsWith("x") ? "tsx" : "ts" };
      });
    },
  }],
});
const T = createRequire(import.meta.url)(raFile);
{ // tự kiểm: bảng rộng 820 xin đặt lố mép phải trong cảnh máy phóng 0,8 phần nghìn mỗi khung, 100 khung, thì vẫn nằm trong khung ở khung cuối
  const d = { troi: 0, gan: 0.8, co: 1.03, y: 0, dai: 100 };
  const [x, y] = T.giuTrong(d, T.giuaHop(834, 244), { x: 1700, y: 300 });
  const h = T.quaMay([x - 417, y - 122, x + 417, y + 122], { x: 0, y: 0, co: 1.11 });
  if (Math.abs(h[2] - 1890) > 1 || h[0] < 0) throw new Error(`giuTrong sai: ${h}`);
}

const dt = ([a, b, c, d]) => Math.max(0, c - a) * Math.max(0, d - b);
const giao = (p, q) => [Math.max(p[0], q[0]), Math.max(p[1], q[1]), Math.min(p[2], q[2]), Math.min(p[3], q[3])];
const phan = (che, bi) => dt(giao(che, bi)) / (dt(bi) || 1); // phần của `bi` bị `che` phủ
const DIEM = [...Array(100)].map((_, i) => [(i % 10 + 0.5) / 10, (Math.floor(i / 10) + 0.5) / 10]);
// Như trên nhưng theo dáng thật của món đồ; x, y: món đồ đang được thử dời bấy nhiêu
const phanHinh = (v, hop, bi, x = 0, y = 0) => { const q = phan(hop, bi); return q && v.trung ? DIEM.filter(([a, b]) => v.trung(bi[0] + a * (bi[2] - bi[0]) - x, bi[1] + b * (bi[3] - bi[1]) - y)).length / 100 : q; };
const MAN = [0, 0, 1920, 1080];
const doi = ([a, b, c, d], x, y) => [a + x, b + y, c + x, d + y];
const TEN = { nguoi: "mặt", bang: "bảng", do: "đồ" };
const can = (v) => (v.loai === "nguoi" ? v.mat : v.hop); // phần cần giữ cho thấy: người thì mặt, còn lại là cả vật
const bac = (v) => (v.loai === "nguoi" ? Math.max(3, v.uu) : v.uu);
// Bị che tới mức nào thì tính là lỗi
const NGUONG = { nguoi: 0.12, bang: 0.12, do: 0.6 };
const NGUONG_CHU = { nguoi: 0.1, bang: 0.03, do: 0.45 };
const saiMep = (v) => {
  const o = can(v) && [...can(v)];
  if (!o || v.uu === 0 || v.sat || dt(o) === 0) return 0;
  if (v.loai === "do") o[3] = Math.min(o[3], Math.max(o[1] + 1, 1080)); // đồ đặt dưới đất chìm xuống mép dưới là bình thường
  const ngoai = 1 - phan(MAN, o);
  if (v.loai === "do" && o[2] - o[0] > 1000) return 0; // vật choán khung là cảnh cận, cắt mép là cố ý
  if (v.loai === "bang") return ngoai > 0.002 && ngoai < 0.95 ? ngoai : 0;
  return ngoai > (v.loai === "nguoi" ? 0.15 : 0.12) && ngoai < 0.75 ? ngoai : 0;
};
const saiChe = (tren, duoi) => { // tren vẽ sau, đang nằm trên duoi
  const o = can(duoi);
  if (!o || duoi.uu === 0 && duoi.loai !== "nguoi") return 0;
  if (tren.loai === "phu-de") { const p = phan(tren.hop, o); return p > NGUONG_CHU[duoi.loai] ? p : 0; }
  if (tren.uu >= bac(duoi) || (tren.loai === "nguoi" && tren.ten === duoi.ten)) return 0; // cùng một người vẽ hai lớp (nửa băng, bóng mờ)
  const p = phanHinh(tren, tren.loai === "nguoi" && tren.mat ? tren.mat : tren.hop, o, tren.dx, tren.dy);
  return p > NGUONG[duoi.loai] ? p : 0;
};

// Chỗ gần nhất mà vật `k` không còn lỗi ở mọi khung đã xem
const timCho = (khungs, k) => {
  const co = khungs.map((ks) => [ks, ks.findIndex((v) => v.k === k)]).filter(([, i]) => i >= 0);
  const on = (x, y) => co.every(([ks, i]) => {
    const v = { ...ks[i], dx: x, dy: y, hop: doi(ks[i].hop, x, y), mat: ks[i].mat && doi(ks[i].mat, x, y) };
    return !saiMep(v) && ks.every((w, j) => j === i || (j < i ? !saiChe(v, w) : !saiChe(w, v)));
  });
  const thu = [];
  for (let x = -900; x <= 900; x += 20) for (let y = -500; y <= 500; y += 20) thu.push([x, y]);
  return thu.sort((p, q) => Math.hypot(...p) - Math.hypot(...q)).find(([x, y]) => on(x, y));
};

const t0 = performance.now();
let loi = 0, soCanh = 0, tVe = 0;
for (const m of ma) {
  const K = T[m];
  const canh = new Map();
  for (let f = 0; f < K.dai; f += NHAY) {
    const ten = K.canh.filter((c) => Math.round(c.tu * 30) <= f).pop().ten;
    const vat = [], dem = {};
    const khai = (v) => { dem[v.ten] = (dem[v.ten] ?? 0) + 1; vat.push({ ...v, k: `${v.ten}${dem[v.ten] > 1 ? `#${dem[v.ten]}` : ""}` }); };
    const t1 = performance.now();
    T.renderToStaticMarkup(T.createElement(T.Khung, { f, dai: K.dai }, T.createElement(T.SoDo.Provider, { value: khai }, T.createElement(T.GhepTap, { canh: K.canh, vo: K.vo, noi: K.vo.map((_, i) => i + 1), giong: "", tieng: [], dai: K.dai }))));
    tVe += performance.now() - t1;
    for (const v of vat) if (v.loai === "do" && dem[v.ten] > 5) v.uu = 0; // cả đàn cùng loại là hiệu ứng, không phải đồ chính
    canh.set(ten, [...(canh.get(ten) ?? []), vat]);
  }
  for (const [ten, khungs] of canh) {
    soCanh++;
    const so = {}, thay = {};
    // Mặt bị đồ che: cộng mọi món theo từng khung, vật to lẫn vật bay
    const matChe = {};
    for (const ks of khungs) ks.forEach((v, i) => {
      if (v.loai !== "nguoi" || !v.mat) return;
      const che = ks.slice(i + 1).filter((w) => w.loai === "do" && w.uu < bac(v)).map((w) => [w.k, phanHinh(w, w.hop, v.mat)]);
      const p = che.reduce((s, [, q]) => s + q, 0);
      if (p > NGUONG.nguoi) { matChe[v.k] ??= { n: 0, p: 0, ai: new Set() }; const c = matChe[v.k]; c.n++; c.p = Math.max(c.p, p); che.filter(([, q]) => q > 0.03).forEach(([k]) => c.ai.add(k.split("#")[0])); }
    });
    for (const [k, c] of Object.entries(matChe)) {
      const giay = (c.n * NHAY) / 30;
      if (giay < MAT_GIAY) continue;
      loi++;
      const cho = c.ai.size === 1 && timCho(khungs, [...c.ai][0]);
      console.log(`${ten.padEnd(6)} mặt ${k} bị ${[...c.ai].join(", ")} che ${Math.min(100, Math.round(c.p * 100))}%, ${giay.toFixed(1)} giây → ${cho && (cho[0] || cho[1]) ? `dời ${[...c.ai][0]} x ${cho[0]}, y ${cho[1]}` : "cho vật bay sau lưng người, dời đường bay, hoặc đặt uu={4} nếu cố ý"}`);
    }
    for (const ks of khungs) ks.forEach((v, i) => {
      thay[v.k] = (thay[v.k] ?? 0) + 1;
      const ghi = (khoa, dich, p) => { if (p) { so[khoa] ??= { dich, n: 0, p: 0, goc: v.k }; so[khoa].n++; so[khoa].p = Math.max(so[khoa].p, p); } };
      const mep = saiMep(v);
      ghi(`${TEN[v.loai]} ${v.k} ra ngoài khung`, v.k, mep);
      for (const w of ks.slice(i + 1)) if (!(w.loai === "do" && v.loai === "nguoi")) ghi(`${w.k} che ${TEN[v.loai]} ${v.k}`, w.loai === "phu-de" ? v.k : w.k, saiChe(w, v));
    });
    for (const [khoa, { dich, n, p, goc: g }] of Object.entries(so)) {
      if (n / Math.max(1, thay[g]) < (khoa.endsWith("khung") ? LAU_MEP : LAU)) continue;
      loi++;
      const cho = timCho(khungs, dich);
      console.log(`${ten.padEnd(6)} ${khoa} ${Math.round(p * 100)}%, ${Math.round((n / thay[g]) * 100)}% thời gian → ${cho ? `dời ${dich} x ${cho[0] >= 0 ? "+" : ""}${cho[0]}, y ${cho[1] >= 0 ? "+" : ""}${cho[1]}` : `không có chỗ trống cho ${dich}: thu nhỏ, đổi cỡ người, hoặc đặt uu`}`);
    }
  }
}
console.log(`${loi ? `${loi} chỗ cần xem` : "đạt"}: ${soCanh} cảnh, ${ma.join(" ")}, ${((performance.now() - t0) / 1000).toFixed(1)} giây (chạy cảnh ${(tVe / 1000).toFixed(1)})`);
if (T.PHU_DE) {
  const D = T.PHU_DE, ms = (x) => new Date(Math.round(x * 1000)).toISOString().slice(11, 23).replace(".", ",");
  if (D.some((d, i) => d.s >= d.e || (i && d.s < D[i - 1].e - 1e-6))) throw new Error("phụ đề chồng nhau");
  const file = path.join(G, `out/${path.basename(G).replace(/^\d+-/, "")}.srt`);
  writeFileSync(file, D.map((d, i) => `${i + 1}\n${ms(d.s)} --> ${ms(d.e)}\n${d.chu}\n`).join("\n"));
  console.log(`${D.length} dòng phụ đề, dòng cuối tắt ở giây ${D.at(-1).e.toFixed(2)}: ${path.relative(goc, file)}`);
}
process.exitCode = loi ? 1 : 0;
