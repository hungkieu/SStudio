#!/usr/bin/env bash
# Render shot cho trang docs/shots/: mp4 + ảnh bìa (khung cuối, rộng 540) vào docs/shots/media/, chép catalog.json cho trang.
#   bash scripts/render-shots.sh              mọi id trong shared/shots/catalog.json
#   bash scripts/render-shots.sh chart-x ...  chỉ các id này
# mp4 không vào git (.gitignore *.mp4): clone về thì chạy lại lệnh này.
set -euo pipefail
cd "$(dirname "$0")/.."
out=docs/shots/media
mkdir -p "$out"
cp shared/shots/catalog.json docs/shots/catalog.json
ids=("$@")
[ ${#ids[@]} -eq 0 ] && read -ra ids <<< "$(node -p 'require("./shared/shots/catalog.json").map((s) => s.id).join(" ")')"
for id in "${ids[@]}"; do
  # Khung PNG tránh truyền cờ dải màu đầy đủ của JPEG vào video.
  npx remotion render src/index.ts "$id" "$out/$id.mp4" --image-format=png --codec=h264 --pixel-format=yuv420p --crf=20 --muted --log=error
  npx remotion ffmpeg -y -loglevel error -sseof -0.1 -i "$out/$id.mp4" -frames:v 1 -vf scale=540:-1 -q:v 3 "$out/$id.jpg"
  echo "xong $id"
done
