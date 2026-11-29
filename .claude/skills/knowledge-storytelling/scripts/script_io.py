import hashlib
import json
import os
import re
import tempfile


class InputError(ValueError):
    pass


IDENTIFIER = re.compile(r"[A-Za-z][A-Za-z0-9_-]*")
MARKER_PREFIX = re.compile(r"<!--\s*block\s*:")
BLOCK_MARKER = re.compile(
    r"^\ufeff?[ \t]*<!--[ \t]*block:([A-Za-z][A-Za-z0-9_-]*)[ \t]*-->[ \t]*(?:\r?\n|$)",
    re.MULTILINE,
)
HTML_COMMENT = re.compile(r"<!--.*?-->", re.DOTALL)


def read_script(path):
    raw = path.read_bytes()
    return raw, raw.decode("utf-8")


def sha256(raw):
    return hashlib.sha256(raw).hexdigest()


def unique_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise InputError(f"Khóa JSON bị lặp: {key}")
        result[key] = value
    return result


def read_json(path):
    _, text = read_script(path)
    return json.loads(text, object_pairs_hook=unique_object)


def print_json(data):
    print(json.dumps(data, ensure_ascii=False, indent=2))


def require_object(value, field):
    if not isinstance(value, dict):
        raise InputError(f"{field} phải là một đối tượng JSON.")
    return value


def require_text(value, field):
    if not isinstance(value, str) or not value.strip():
        raise InputError(f"{field} phải là văn bản có nội dung.")
    return value


def require_id(value, field):
    value = require_text(value, field)
    if not IDENTIFIER.fullmatch(value):
        raise InputError(f"ID của {field} không hợp lệ: {value}")
    return value


def require_ids(value, field):
    if not isinstance(value, list):
        raise InputError(f"{field} phải là một danh sách ID.")
    return [require_id(item, field) for item in value]


def block_spans(text):
    markers = list(BLOCK_MARKER.finditer(text))
    if len(markers) != len(MARKER_PREFIX.findall(text)):
        raise InputError("Marker block phải đứng riêng một dòng theo dạng <!-- block:B01 -->.")
    spans = {"DOCUMENT": (0, len(text))}
    for index, marker in enumerate(markers):
        block_id = marker.group(1)
        if block_id in spans:
            raise InputError(f"ID block trùng hoặc dành riêng: {block_id}")
        end = markers[index + 1].start() if index + 1 < len(markers) else len(text)
        spans[block_id] = (marker.end(), end)
    return spans


def write_new_file(path, data):
    temporary_name = None
    try:
        with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as temporary:
            temporary_name = temporary.name
            temporary.write(data)
        os.link(temporary_name, path)
    finally:
        if temporary_name is not None:
            os.unlink(temporary_name)
