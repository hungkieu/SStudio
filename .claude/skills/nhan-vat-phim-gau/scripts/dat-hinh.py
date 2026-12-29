"""Xếp đơn đặt hình để người dùng dán vào ChatGPT hoặc Gemini: mỗi món một thư mục có prompt.txt và ảnh đính kèm đánh số.
  dat-hinh.py <file prompt .md> <thư mục ra> "<tên mục>" ["<tên mục>" ...]     thứ tự ghi là thứ tự nên vẽ
Mục trong file .md: tiêu đề "## <tên>", dòng "- Đính kèm…" và "- Lưu:" có đường dẫn trong dấu `…`, mỗi khối ```text là một lượt gửi."""
import re
import sys
from pathlib import Path

from PIL import Image


def doc(md):
    muc = {}
    for k in re.split(r"^## ", md, flags=re.M)[1:]:
        ten, _, than = k.partition("\n")
        dong = lambda dau: re.findall(r"`([^`]+)`", " ".join(re.findall(rf"^- {dau}.*", than, flags=re.M)))
        muc[ten.strip()] = dong("Đính kèm"), dong("Lưu"), re.findall(r"```text\n(.*?)\n```", than, flags=re.S)
    return muc


def xep(md, ra, chon):
    muc = doc(Path(md).read_text(encoding="utf8"))
    for c in chon:
        if c not in muc:
            sys.exit(f"không có mục '{c}'. Có: {', '.join(muc)}")
    bang = ["Mỗi thư mục là một cuộc trò chuyện mới. Kéo các ảnh số 1, 2 vào trước, rồi dán prompt.txt.", "Ảnh vẽ xong: bấm tải bản gốc, bỏ vào đúng thư mục của món đó, tên gì cũng được.", ""]
    for i, c in enumerate(chon, 1):
        kem, luu, prompt = muc[c]
        if not kem or not luu or not prompt:
            sys.exit(f"mục '{c}' thiếu dòng Đính kèm, Lưu hoặc khối prompt")
        d = Path(ra) / Path(luu[0]).stem.replace("gemini-", "").replace("canh-", "nen-")
        d = d.with_name(f"{i:02d}-{d.name}")
        d.mkdir(parents=True, exist_ok=True)
        for n, p in enumerate(kem, 1):
            Image.open(p).save(d / f"{n}-dinh-kem.png")
        for n, t in enumerate(prompt, 1):
            (d / ("prompt.txt" if len(prompt) == 1 else f"prompt-{n}.txt")).write_text(t + "\n", encoding="utf8", newline="\n")
        bang.append(f"{d.name}: {c}" + (f" ({len(prompt)} lượt trong cùng một cuộc trò chuyện)" if len(prompt) > 1 else "") + f"\n    agent chép về: {luu[0]}")
        print(d, len(kem), "ảnh,", len(prompt), "prompt")
    (Path(ra) / "DOC-TRUOC.txt").write_text("\n".join(bang) + "\n", encoding="utf8", newline="\n")


if __name__ == "__main__":
    if len(sys.argv) < 4:
        sys.exit(__doc__)
    xep(sys.argv[1], sys.argv[2], sys.argv[3:])
