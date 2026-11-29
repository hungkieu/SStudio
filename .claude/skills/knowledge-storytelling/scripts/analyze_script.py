import argparse
from pathlib import Path
import re
import sys

from script_io import BLOCK_MARKER, HTML_COMMENT, InputError, print_json, read_script


ABBREVIATION = re.compile(
    r"\b(?:(?:PGS|GS|TS|ThS|BS|TP|Mr|Mrs|Ms|Dr|Prof)\.|(?:[A-Za-z]\.){2,})"
    r"(?=\s+\w)",
    re.IGNORECASE,
)
DECIMAL_POINT = re.compile(r"(?<=\d)\.(?=\d)")
SENTENCE_END = re.compile(r"[.!?…]+[\"'”’»)]*(?=\s|$)")
HEADING = re.compile(r"^[ \t]{0,3}#{1,6}(?:[ \t]+[^\r\n]*)?\r?$", re.MULTILINE)
MARKDOWN_LINK = re.compile(r"\[([^\]\n]+)\]\([^\s)]+\)")
PRODUCTION_CUE = re.compile(r"\[(?:âm nhạc|nhạc|sfx|music|khịt mũi|tiếng vỗ tay)\]", re.IGNORECASE)
PARAGRAPH_BREAK = re.compile(r"\n[ \t]*\n+")


def spoken_paragraphs(text):
    text = text.replace("\r\n", "\n").lstrip("\ufeff")
    text = BLOCK_MARKER.sub("\n\n", text)
    text = HTML_COMMENT.sub(" ", text)
    text = HEADING.sub("", text)
    text = MARKDOWN_LINK.sub(r"\1", text)
    text = PRODUCTION_CUE.sub(" ", text)
    for paragraph in PARAGRAPH_BREAK.split(text):
        if paragraph.strip():
            yield " ".join(paragraph.split())


def sentences_in(paragraph):
    masked = DECIMAL_POINT.sub("_", paragraph)
    masked = ABBREVIATION.sub(lambda match: match.group().replace(".", "_"), masked)
    start = 0
    for boundary in SENTENCE_END.finditer(masked):
        if paragraph[start:boundary.start()].strip():
            yield paragraph[start:boundary.end()].strip()
        start = boundary.end()
    if paragraph[start:].strip():
        yield paragraph[start:].strip()


def analyze(text, language="vi", minimum=None, maximum=None, units_per_minute=None):
    unit_count = 0
    sentence_count = 0
    sentence_units = 0
    paragraph_lengths = []
    long_sentences = []
    for paragraph_number, paragraph in enumerate(spoken_paragraphs(text), start=1):
        unit_count += len(paragraph.split())
        sentences = list(sentences_in(paragraph))
        paragraph_lengths.append(len(sentences))
        sentence_count += len(sentences)
        for sentence_number, sentence in enumerate(sentences, start=1):
            units = len(sentence.split())
            sentence_units += units
            if units > 25:
                long_sentences.append({
                    "paragraph": paragraph_number, "sentence": sentence_number,
                    "units": units, "preview": sentence[:100],
                })
    if not sentence_count:
        raise InputError("Không tìm thấy phần lời đọc để đo.")

    average = sentence_units / sentence_count
    long_share = len(long_sentences) / sentence_count
    report = {
        "language": language,
        "whitespace_units": unit_count,
        "sentences": sentence_count,
        "paragraphs": len(paragraph_lengths),
        "average_sentence_units": round(average, 2),
        "long_sentence_share_percent": round(long_share * 100, 2),
        "long_sentences": long_sentences,
        "paragraph_sentence_counts": paragraph_lengths,
    }
    if language.split("-")[0].lower() == "vi":
        report["vietnamese_heuristics"] = {
            "average_within_12_to_16": 12 <= average <= 16,
            "long_sentence_share_below_5_percent": long_share < 0.05,
            "paragraphs_outside_2_to_5": [
                index for index, length in enumerate(paragraph_lengths, start=1) if not 2 <= length <= 5
            ],
        }
    if minimum is not None or maximum is not None:
        report["length_target"] = {
            "min_units": minimum,
            "max_units": maximum,
            "within_range": (minimum is None or unit_count >= minimum)
            and (maximum is None or unit_count <= maximum),
        }
    if units_per_minute:
        report["estimated_seconds"] = round(unit_count * 60 / units_per_minute, 1)
    return report


def positive_integer(value):
    number = int(value)
    if number <= 0:
        raise argparse.ArgumentTypeError("Số phải lớn hơn 0.")
    return number


def main():
    parser = argparse.ArgumentParser(description="Đo độ dài và nhịp câu gần đúng của lời đọc.")
    parser.add_argument("input", type=Path)
    parser.add_argument("--language", default="vi", help="Mã ngôn ngữ, mặc định vi")
    parser.add_argument("--min-units", type=positive_integer)
    parser.add_argument("--max-units", type=positive_integer)
    parser.add_argument("--units-per-minute", type=positive_integer)
    args = parser.parse_args()
    if args.min_units and args.max_units and args.min_units > args.max_units:
        parser.error("--min-units phải nhỏ hơn hoặc bằng --max-units.")
    try:
        _, text = read_script(args.input)
        report = analyze(text, args.language, args.min_units, args.max_units, args.units_per_minute)
    except (OSError, ValueError) as error:
        print(f"Lỗi: {error}", file=sys.stderr)
        return 2
    print_json(report)
    return 0


if __name__ == "__main__":
    sys.exit(main())
