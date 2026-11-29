import argparse
from collections import Counter
from pathlib import Path
import re
import sys

from apply_patches import apply_plan
from script_io import (
    HTML_COMMENT, InputError, block_spans, print_json, read_json, read_script,
    require_id, require_ids, require_object, require_text,
)


NUMBER = re.compile(r"(?<!\w)[+\-−]?\d+(?:[.,]\d+)*(?:[ \u00a0]?(?:[%‰]|°[CF]?))?")
PRIORITIES = ("CORE", "SUPPORTING", "OPTIONAL")


def read_anchor(value, field):
    anchor = require_object(value, field)
    return require_id(anchor.get("block_id"), f"{field}.block_id"), require_text(anchor.get("text"), f"{field}.text")


def has_anchor(text, blocks, anchor):
    block_id, phrase = anchor
    if block_id not in blocks:
        return False
    start, end = blocks[block_id]
    prefix = r"(?<!\w)" if phrase[0].isalnum() else ""
    if phrase[0].isdigit():
        prefix += r"(?<!\d[.,])(?<![+\-−])"
    suffix = r"(?!\w)" if phrase[-1].isalnum() else ""
    if phrase[-1].isdigit():
        suffix += r"(?![.,]\d)"
    spoken = HTML_COMMENT.sub("\n", text[start:end])
    return bool(re.search(prefix + re.escape(phrase) + suffix, spoken))


def review_ledger(ledger, before, after):
    entries = require_object(ledger, "ledger").get("entries")
    if not isinstance(entries, list) or not entries:
        raise InputError("entries phải là danh sách có ít nhất một mục kiến thức.")
    before_blocks, after_blocks = block_spans(before), block_spans(after)
    ids = set()
    core_ids = []
    findings = []
    for value in entries:
        entry = require_object(value, "mục kiến thức")
        entry_id = require_id(entry.get("id"), "entry.id")
        if entry_id in ids:
            raise InputError(f"ID kiến thức bị trùng: {entry_id}")
        ids.add(entry_id)
        require_text(entry.get("claim"), f"{entry_id}.claim")
        require_ids(entry.get("sources"), f"{entry_id}.sources")
        locations = require_ids(entry.get("locations"), f"{entry_id}.locations")
        priority = entry.get("priority")
        if priority not in PRIORITIES or not locations:
            raise InputError(f"{entry_id}: cần priority CORE/SUPPORTING/OPTIONAL và ít nhất một vị trí.")
        for field in ("mechanism", "evidence"):
            if not isinstance(entry.get(field), str):
                raise InputError(f"{entry_id}.{field} phải là văn bản.")
        for field in ("figures", "assumptions_and_limits"):
            values = entry.get(field)
            if not isinstance(values, list):
                raise InputError(f"{entry_id}.{field} phải là một danh sách văn bản.")
            for item in values:
                require_text(item, f"{entry_id}.{field}")
        checks = entry.get("checks", [])
        if not isinstance(checks, list) or (priority == "CORE" and not checks):
            raise InputError(f"{entry_id}: checks phải là danh sách và CORE cần ít nhất một mốc.")
        if priority == "CORE":
            core_ids.append(entry_id)
        for index, value in enumerate(checks, start=1):
            field = f"{entry_id}.checks[{index}]"
            check = require_object(value, field)
            baseline = read_anchor(check.get("before"), f"{field}.before")
            revised = read_anchor(check.get("after", check["before"]), f"{field}.after")
            if revised != baseline:
                require_text(check.get("reason"), f"{field}.reason")
            findings.append({
                "id": entry_id, "priority": priority, "check": index,
                "before_block_found": baseline[0] in before_blocks,
                "after_block_found": revised[0] in after_blocks,
                "before_found": has_anchor(before, before_blocks, baseline),
                "after_found": has_anchor(after, after_blocks, revised),
            })
    return core_ids, findings


def numbers(text):
    return Counter(NUMBER.findall(HTML_COMMENT.sub("\n", text)))


def validate(before_raw, before, after_raw, after, ledger, plan=None):
    core_ids, findings = review_ledger(ledger, before, after)
    before_numbers = numbers(before)
    after_numbers = numbers(after)
    patch_matches = None
    if plan is not None:
        expected, _ = apply_plan(before_raw, before, plan)
        patch_matches = expected == after_raw
    anchors_passed = all(
        result["before_found"] and result["after_found"] for result in findings if result["priority"] == "CORE"
    )
    return {
        "mechanical_checks_passed": anchors_passed and patch_matches is not False,
        "patch_output_matches": patch_matches,
        "checks": findings,
        "numbers_added": dict(after_numbers - before_numbers),
        "numbers_removed": dict(before_numbers - after_numbers),
        "pending_semantic_review": core_ids,
    }


def main():
    parser = argparse.ArgumentParser(description="Kiểm mốc văn bản, chênh lệch số và phạm vi patch qua hai bản.")
    parser.add_argument("before", type=Path)
    parser.add_argument("after", type=Path)
    parser.add_argument("ledger", type=Path)
    parser.add_argument("--patch-plan", type=Path)
    args = parser.parse_args()
    try:
        before_raw, before = read_script(args.before)
        after_raw, after = read_script(args.after)
        report = validate(
            before_raw, before, after_raw, after, read_json(args.ledger),
            read_json(args.patch_plan) if args.patch_plan else None,
        )
    except (OSError, ValueError) as error:
        print(f"Lỗi: {error}", file=sys.stderr)
        return 2
    print_json(report)
    return 0 if report["mechanical_checks_passed"] else 1


if __name__ == "__main__":
    sys.exit(main())
