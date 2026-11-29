import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";

const [file, chiTao] = process.argv.slice(2);
assert(file, "Cần GeoJSON Natural Earth Admin 0 Countries Lakes.");
const { features } = JSON.parse(readFileSync(file, "utf8"));
const presets = JSON.parse(
  readFileSync(new URL("./map-hatch-presets.json", import.meta.url), "utf8"),
);
assert(!chiTao || Object.hasOwn(presets, chiTao), `Không có khung ${chiTao}.`);

const dienTichVong = (vong) =>
  Math.abs(
    vong
      .slice(1)
      .reduce((tong, [x, y], i) => tong + vong[i][0] * y - x * vong[i][1], 0),
  ) / 2;

for (const [ten, { country, bbox, size, selection = bbox }] of Object.entries(
  presets,
)) {
  if (chiTao && ten !== chiTao) continue;
  const hinh = features.find(
    ({ properties }) => properties.ADM0_A3 === country,
  )?.geometry;
  assert(
    hinh?.type === "Polygon" || hinh?.type === "MultiPolygon",
    `Thiếu đa giác ${country}.`,
  );
  const polygons =
    hinh.type === "Polygon" ? [hinh.coordinates] : hinh.coordinates;
  assert(polygons.length > 0, `Thiếu đa giác ${country}.`);
  // Quy tắc dự án: đường bao CHN chỉ lấy khối đất liền, giữ các lỗ trong khối đó.
  const vungCanVe =
    country === "CHN"
      ? [
          polygons.reduce((lonNhat, vung) =>
            dienTichVong(vung[0]) > dienTichVong(lonNhat[0]) ? vung : lonNhat,
          ),
        ]
      : polygons;
  const [tay, nam, dong, bac] = bbox;
  const [chonTay, chonNam, chonDong, chonBac] = selection;
  const [rong, cao] = size;
  const outline = vungCanVe
    .map(([ngoai, ...lo]) => {
      // Natural Earth tách đa giác ở 180°. Dời cả vòng và các lỗ cùng 360°.
      const lech = 360 * Math.round(((tay + dong) / 2 - ngoai[0][0]) / 360);
      const xs = ngoai.map(([x]) => x + lech);
      const ys = ngoai.map(([, y]) => y);
      if (
        Math.min(...xs) > chonDong ||
        Math.max(...xs) < chonTay ||
        Math.min(...ys) > chonBac ||
        Math.max(...ys) < chonNam
      )
        return "";
      const chieu = ([kinh, vi]) =>
        `${(((kinh + lech - tay) * rong) / (dong - tay)).toFixed(1)},${(((bac - vi) * cao) / (bac - nam)).toFixed(1)}`;
      return [ngoai, ...lo]
        .map((vong) => "M" + vong.slice(0, -1).map(chieu).join("L") + "Z")
        .join("");
    })
    .join("");
  assert(outline.length > 0, `Thiếu đường bao cho khung ${ten}.`);
  writeFileSync(
    new URL(`../shared/shots/map/assets/${ten}.json`, import.meta.url),
    JSON.stringify({ outline, width: rong, height: cao }) + "\n",
  );
}
