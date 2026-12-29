#!/bin/bash
# Nhờ ChatGPT vẽ qua Codex (dùng đăng nhập sẵn của người dùng), lần lượt từng món, mỗi món một lượt vẽ. Chạy nền: mỗi món vài phút.
#   bash .claude/skills/nhan-vat-phim-gau/scripts/nho-ve.sh out/dat-hinh/<món> [out/dat-hinh/<món> ...]
# Thư mục món có prompt.txt và ảnh đính kèm tên <số>-*.png (ve-vai.py ve, goi; dat-hinh.py). Ra ket-qua.png trong chính thư mục đó, bản cũ đổi tên, không xóa.
# Hết hạn mức thì dừng và báo giờ mở lại. Không mua thêm lượt, không chạy song song.
cx=$(ls -t "$HOME"/AppData/Local/OpenAI/Codex/bin/*/codex.exe 2>/dev/null | head -1)
[ -x "$cx" ] || { echo "HỎNG không thấy codex.exe: đưa thư mục món cho người dùng tự dán vào ChatGPT"; exit 1; }
for d in "$@"; do
  d=${d%/}
  [ -f "$d/prompt.txt" ] || { echo "HỎNG $d không có prompt.txt"; exit 1; }
  [ -f "$d/ket-qua.png" ] && mv "$d/ket-qua.png" "$d/ket-qua-$(date +%H%M%S).png"
  kem=(); for a in "$d"/[0-9]-*.png; do kem+=(-i "$a"); done
  printf '%s\n' "Use your built-in image generation tool exactly once, with the attached pictures as references (first attached = IMAGE 1, second = IMAGE 2, and so on). Never draw with code. Do not run any shell command, do not read or save files, do not judge the result: the picture is collected from your output folder. If you have no image tool, say so. Then answer in one line. The picture to make:" "" "$(cat "$d/prompt.txt")" |
    "$cx" exec -s workspace-write -C "$(pwd -W 2>/dev/null || pwd)" --color never "${kem[@]}" - > "$d/codex.log" 2>&1
  phien=$(grep -am1 "session id:" "$d/codex.log" | tr -d '\r' | awk '{print $NF}')  # Codex để ảnh ở generated_images/<phiên>
  [ -n "$phien" ] && anh=$(ls -t "$HOME/.codex/generated_images/$phien"/*.png 2>/dev/null | head -1) && [ -n "$anh" ] && cp "$anh" "$d/ket-qua.png"
  if [ -f "$d/ket-qua.png" ]; then echo "XONG $d/ket-qua.png"
  else echo "HỎNG $d: $(grep -a 'ERROR\|usage limit' "$d/codex.log" | tail -1 | cut -c1-300)"; grep -aq "usage limit" "$d/codex.log" && exit 2; fi
done
