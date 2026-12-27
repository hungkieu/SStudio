#!/usr/bin/env bash
# Máy Windows (render dài, TTS), repo ở E:\Git\studio-v2. Code đồng bộ qua GitHub (origin), media (mp4, âm thanh) không vào git nên chép qua ssh.
#   bash scripts/win.sh up                 kiểm máy bật
#   bash scripts/win.sh push               Mac: git push → Windows: git pull --ff-only, rồi chép media Mac có sang Windows (ghi đè)
#   bash scripts/win.sh pull               Mac: git pull --ff-only, rồi kéo media Windows có mà Mac chưa có (không ghi đè)
#   bash scripts/win.sh pull <file...>     kéo đúng các file (đường dẫn tương đối repo), file text tự đổi CRLF → LF
#   bash scripts/win.sh run "<lệnh cmd>"   chạy lệnh cmd trong E:\Git\studio-v2 (script .sh: "C:\Program Files\Git\bin\bash.exe" scripts/x.sh, vì bash trơn là WSL)
# Commit trên Windows: push lên GitHub từ phiên đăng nhập trên máy đó (qua ssh không có quyền push), rồi chạy `win.sh pull` trên Mac.
# Đổi máy: WIN=user@host bash scripts/win.sh ...
set -euo pipefail
WIN=${WIN:-admin@192.168.2.105}
DIR='E:\Git\studio-v2'
cd "$(dirname "$0")/.."
ssh_() { ssh -o BatchMode=yes "$WIN" "$@"; }
# File media bị .gitignore bỏ qua (trừ node_modules và thư mục xuất out/). Dấu " để cmd trên Windows cũng hiểu.
MEDIA='"*.mp4" "*.mov" "*.m4v" "*.webm" "*.mkv" "*.avi" "*.mp3" "*.wav" "*.m4a" "*.aac" "*.flac" ":!:node_modules" ":!:out" ":!:**/out/**"'
case ${1:-} in
  up) ssh -o ConnectTimeout=5 -o BatchMode=yes "$WIN" echo up ;;
  push)
    br=$(git branch --show-current)
    [ -z "$(git status --porcelain --untracked-files=no)" ] || echo "Lưu ý: còn thay đổi chưa commit trên Mac, Windows chỉ nhận phần đã commit."
    git push -q origin "$br"
    # --ff-only: Windows có commit hoặc sửa chưa commit đụng file thì dừng báo lỗi, không ghi đè.
    ssh_ "cd /d $DIR && git switch -q $br && git pull -q --ff-only origin $br && git log --oneline -1"
    eval "git ls-files -z -oi --exclude-standard -- $MEDIA" |
      COPYFILE_DISABLE=1 tar --null -T - -cf - | ssh_ "tar -xf - -C E:/Git/studio-v2" ;;
  pull)
    shift
    if [ $# -eq 0 ]; then
      git pull -q --ff-only
      git log --oneline -1
      # -k: file Mac đã có thì giữ nguyên.
      ssh_ "cd /d $DIR && git ls-files -oi --exclude-standard -- $MEDIA > %TEMP%\\media.txt && tar -cf - -T %TEMP%\\media.txt" | tar -xkf - 2>&1 | grep -v "Already exists" || true
      exit
    fi
    for f; do
      scp -q "$WIN:E:/Git/studio-v2/$f" "$f"
      if grep -Iq . "$f"; then sed -i '' $'s/\r$//' "$f"; fi
    done ;;
  run) shift; ssh_ "chcp 65001 >nul & cd /d $DIR && $*" ;;
  *) sed -n 2,9p "$0"; exit 1 ;;
esac
