#!/usr/bin/env bash
# Máy Windows (render dài, TTS). Mac là bản gốc, Windows là bản chép ở E:\Git\studio-v2: không sửa code ở đó.
#   bash scripts/win.sh up                 kiểm máy bật
#   bash scripts/win.sh push               đồng bộ git (commit của nhánh hiện tại) + file chưa commit + media sang Windows (trừ node_modules, out/)
#   bash scripts/win.sh run "<lệnh cmd>"   chạy lệnh cmd trong E:\Git\studio-v2 (script .sh: "C:\Program Files\Git\bin\bash.exe" scripts/x.sh)
#   bash scripts/win.sh pull <file...>     kéo file về (đường dẫn tương đối repo), file text tự đổi CRLF → LF
# Đổi máy: WIN=user@host bash scripts/win.sh ...
set -euo pipefail
WIN=${WIN:-admin@192.168.2.105}
DIR='E:\Git\studio-v2'
cd "$(dirname "$0")/.."
case ${1:-} in
  up) ssh -o ConnectTimeout=5 -o BatchMode=yes "$WIN" echo up ;;
  push)
    ssh -o BatchMode=yes "$WIN" "if not exist $DIR mkdir $DIR"
    # 1) Lịch sử git: gói nhánh hiện tại thành bundle, Windows fetch rồi reset --hard về đúng commit đó (Windows không có remote).
    br=$(git branch --show-current)
    b=$(mktemp -d)/studio-v2.bundle
    git bundle create -q "$b" "$br"
    scp -q "$b" "$WIN:E:/Git/studio-v2.bundle"
    ssh -o BatchMode=yes "$WIN" "cd /d $DIR && (if not exist .git git init -q) && git fetch -q E:/Git/studio-v2.bundle $br && git symbolic-ref HEAD refs/heads/$br && git reset -q --hard FETCH_HEAD && del E:\\Git\\studio-v2.bundle"
    # 2) File: chép đè cả phần chưa commit và media không theo git, để Windows giống hệt Mac (git status hai bên như nhau).
    # ponytail: chép cả repo mỗi lần; media nhiều thì đổi sang chỉ chép file Windows chưa có (studio/scripts/gemini-prompt.mjs --win)
    COPYFILE_DISABLE=1 tar --exclude=node_modules --exclude=.git --exclude=out --exclude=.DS_Store -cf - . |
      ssh -o BatchMode=yes "$WIN" "tar -xf - -C E:/Git/studio-v2" ;;
  run) shift; ssh -o BatchMode=yes "$WIN" "chcp 65001 >nul & cd /d $DIR && $*" ;;
  pull)
    shift
    for f; do
      scp -q "$WIN:E:/Git/studio-v2/$f" "$f"
      if grep -Iq . "$f"; then sed -i '' $'s/\r$//' "$f"; fi
    done ;;
  *) sed -n 2,7p "$0"; exit 1 ;;
esac
