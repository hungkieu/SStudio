import argparse
from dataclasses import dataclass
from pathlib import Path
import re
import sys

from script_io import (
    BLOCK_MARKER, InputError, MARKER_PREFIX, block_spans, print_json, read_json, read_script,
    require_id, require_ids, require_object, require_text, sha256, write_new_file,
)


@dataclass(frozen=True)
class Edit:
    patch_id: str
    start: int
    end: int
    replacement: str


def selection_span(plan, text):
    if "selection" not in plan:
        return 0, len(text)
    selection = require_object(plan["selection"], "selection")
    start, end = selection.get("start"), selection.get("end")
    if type(start) is not int or type(end) is not int or not 0 <= start < end <= len(text):
        raise InputError("Vùng chọn phải có 0 ≤ start < end ≤ độ dài văn bản Unicode.")
    return start, end


def exact_span(text, original, start, end, patch_id):
    match = text.find(original, start, end)
    if match < 0:
        raise InputError(f"{patch_id}: không tìm thấy đoạn gốc trong phạm vi được phép.")
    if text.find(original, match + 1, end) >= 0:
        raise InputError(f"{patch_id}: đoạn gốc xuất hiện nhiều lần trong phạm vi được phép.")
    return match, match + len(original)


def collect_edits(text, plan, blocks):
    patches = plan.get("patches")
    if not isinstance(patches, list) or not patches:
        raise InputError("patches phải là danh sách có ít nhất một patch.")
    selection_start, selection_end = selection_span(plan, text)
    markers = list(BLOCK_MARKER.finditer(text))
    used_ids = set()
    edits = []
    for item in patches:
        patch = require_object(item, "patch")
        patch_id = require_id(patch.get("id"), "patch.id")
        if patch_id in used_ids:
            raise InputError(f"ID patch bị trùng: {patch_id}")
        used_ids.add(patch_id)
        block_id = require_id(patch.get("block_id"), f"{patch_id}.block_id")
        if block_id not in blocks:
            raise InputError(f"{patch_id}: không có block {block_id}.")
        if patch.get("severity") not in ("P0", "P1", "P2", "P3"):
            raise InputError(f"{patch_id}: mức độ phải nằm trong P0–P3.")
        for field in ("issue", "reason"):
            require_text(patch.get(field), f"{patch_id}.{field}")
        for field in ("preserve", "sources", "neighbors"):
            require_ids(patch.get(field), f"{patch_id}.{field}")
        original = require_text(patch.get("original"), f"{patch_id}.original")
        replacement = patch.get("replacement")
        if not isinstance(replacement, str) or original == replacement:
            raise InputError(f"{patch_id}: đoạn thay thế phải là văn bản khác đoạn gốc.")
        if MARKER_PREFIX.search(original) or MARKER_PREFIX.search(replacement):
            raise InputError(f"{patch_id}: patch không được sửa marker block.")
        start, end = blocks[block_id]
        start, end = exact_span(text, original, max(start, selection_start), min(end, selection_end), patch_id)
        if any(start < marker.end() and marker.start() < end for marker in markers):
            raise InputError(f"{patch_id}: phạm vi chạm vào marker block.")
        edits.append(Edit(patch_id, start, end, replacement))

    edits.sort(key=lambda edit: edit.start)
    for previous, current in zip(edits, edits[1:]):
        if current.start < previous.end:
            raise InputError(f"Phạm vi chồng nhau: {previous.patch_id}, {current.patch_id}.")
    return edits


def apply_plan(raw, text, plan):
    plan = require_object(plan, "kế hoạch patch")
    base_sha = require_text(plan.get("base_sha256"), "base_sha256")
    if not re.fullmatch(r"[0-9a-fA-F]{64}", base_sha):
        raise InputError("base_sha256 phải có 64 ký tự hex.")
    if sha256(raw) != base_sha.lower():
        raise InputError("SHA-256 của tệp hiện tại khác bản gốc trong kế hoạch patch.")

    blocks = block_spans(text)
    edits = collect_edits(text, plan, blocks)
    parts = []
    cursor = 0
    for edit in edits:
        parts.extend((text[cursor:edit.start], edit.replacement))
        cursor = edit.end
    revised = "".join(parts) + text[cursor:]
    if list(block_spans(revised)) != list(blocks):
        raise InputError("Patch làm đổi đường biên hoặc thứ tự ID block.")
    return revised.encode("utf-8"), edits


def main():
    parser = argparse.ArgumentParser(description="Đối chiếu và áp dụng patch trên bản gốc UTF-8.")
    parser.add_argument("input", type=Path, help="Kịch bản trước sửa")
    parser.add_argument("plan", type=Path, help="Tệp JSON chứa kế hoạch patch")
    output_mode = parser.add_mutually_exclusive_group(required=True)
    output_mode.add_argument("--output", type=Path, help="Đường dẫn mới, chưa tồn tại")
    output_mode.add_argument("--dry-run", action="store_true", help="Chỉ kiểm, không ghi tệp")
    args = parser.parse_args()
    try:
        raw, text = read_script(args.input)
        revised, edits = apply_plan(raw, text, read_json(args.plan))
        if args.output:
            write_new_file(args.output, revised)
    except (OSError, ValueError) as error:
        print(f"Lỗi: {error}", file=sys.stderr)
        return 2
    print_json({
        "dry_run": args.dry_run,
        "base_sha256": sha256(raw),
        "result_sha256": sha256(revised),
        "patches": [{"id": edit.patch_id, "start": edit.start, "end": edit.end} for edit in edits],
    })
    return 0


if __name__ == "__main__":
    sys.exit(main())
