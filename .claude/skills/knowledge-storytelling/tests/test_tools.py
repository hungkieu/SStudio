import hashlib
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest


SCRIPTS = Path(__file__).resolve().parents[1] / "scripts"


class ToolTests(unittest.TestCase):
    def setUp(self):
        scratch = tempfile.TemporaryDirectory()
        self.addCleanup(scratch.cleanup)
        self.directory = Path(scratch.name)

    def file(self, filename, data):
        path = self.directory / filename
        if not isinstance(data, bytes):
            data = data.encode("utf-8")
        path.write_bytes(data)
        return path

    def json_file(self, filename, data):
        return self.file(filename, json.dumps(data, ensure_ascii=False))

    def run_tool(self, tool, *arguments, code=0):
        result = subprocess.run(
            [sys.executable, str(SCRIPTS / f"{tool}.py"), *map(str, arguments)],
            capture_output=True, text=True, check=False,
        )
        self.assertEqual(result.returncode, code, result.stderr or result.stdout)
        return json.loads(result.stdout) if result.stdout else result.stderr

    @staticmethod
    def patch(original, replacement, block="B01", patch_id="P01"):
        return {
            "id": patch_id, "block_id": block, "severity": "P1",
            "original": original, "replacement": replacement,
            "issue": "Dữ kiện cần ngữ cảnh", "reason": "Cụ thể hóa mốc",
            "preserve": ["K01"], "sources": ["S01"], "neighbors": [],
        }

    @staticmethod
    def plan(base, *patches):
        return {"base_sha256": hashlib.sha256(base.read_bytes()).hexdigest(), "patches": list(patches)}

    @staticmethod
    def ledger(text, block="B01", priority="CORE"):
        return {"entries": [{
            "id": "K01", "claim": "Phạm vi của tỷ lệ", "priority": priority,
            "mechanism": "", "evidence": "S01", "figures": [text],
            "assumptions_and_limits": [], "sources": ["S01"], "locations": [block],
            "checks": [{"before": {"text": text, "block_id": block}}],
        }]}

    def test_analyze_spoken_text_with_decimal_and_wrap(self):
        source = self.file("original.md", """# Lời đọc
<!-- block:B01 -->
TS. Hoa đọc 2.5 giây.
Câu này <!-- ghi chú --> xuống
dòng nhưng vẫn là một câu. [âm nhạc]

Đến đây thôi!
""")
        report = self.run_tool(
            "analyze_script", source, "--min-units", 16, "--max-units", 22, "--units-per-minute", 120,
        )
        self.assertEqual(report["sentences"], 3)
        self.assertEqual(report["whitespace_units"], 17)
        self.assertEqual(report["paragraph_sentence_counts"], [2, 1])
        self.assertEqual(report["estimated_seconds"], 8.5)
        self.assertTrue(report["length_target"]["within_range"])

    def test_analyze_length_signals_are_advisory(self):
        source = self.file("long.txt", "Đi " * 25 + "thôi. Xong.")
        report = self.run_tool("analyze_script", source, "--language", "en", "--max-units", 24)
        self.assertEqual(report["long_sentence_share_percent"], 50)
        self.assertEqual(report["long_sentences"][0]["units"], 26)
        self.assertFalse(report["length_target"]["within_range"])
        self.assertNotIn("vietnamese_heuristics", report)

    def test_patch_exact_unicode_selection_and_no_overwrite(self):
        text = "🔎 Để nguyên.\r\nCũ. Giữ đoạn này.\r\nCũ."
        base = self.file("base.txt", text)
        plan = self.plan(base, self.patch("Cũ.", "Mới.", "DOCUMENT"))
        start = text.index("Cũ.")
        plan["selection"] = {"start": start, "end": start + len("Cũ.")}
        plan_path = self.json_file("plan.json", plan)
        output = self.directory / "next.txt"

        dry_run = self.run_tool("apply_patches", base, plan_path, "--dry-run")
        self.assertFalse(output.exists())
        self.assertEqual(dry_run["patches"][0]["start"], start)
        self.run_tool("apply_patches", base, plan_path, "--output", output)
        self.assertEqual(output.read_bytes(), text.replace("Cũ.", "Mới.", 1).encode())
        self.assertEqual(base.read_bytes(), text.encode())
        self.run_tool("apply_patches", base, plan_path, "--output", output, code=2)
        self.run_tool("apply_patches", base, plan_path, "--output", base, code=2)
        self.assertEqual(base.read_bytes(), text.encode())
        self.assertEqual(output.read_bytes(), text.replace("Cũ.", "Mới.", 1).encode())

    def test_reject_conflicting_plan_without_writing(self):
        base = self.file("base.md", "<!-- block:B01 -->\nMốc đúng ở đây.\n<!-- block:B02 -->\nXa xa.")
        patch = self.patch("Mốc đúng", "Mốc khác")
        stale = self.plan(base, patch)
        stale["base_sha256"] = "0" * 64
        outside = self.plan(base, patch)
        outside["selection"] = {"start": 0, "end": 10}
        cases = {
            "SHA-256": stale,
            "chồng nhau": self.plan(base, patch, self.patch("đúng ở đây", "gần hơn", patch_id="P02")),
            "xuất hiện nhiều lần": self.plan(base, self.patch("block:", "nhãn:", "DOCUMENT")),
            "đoạn gốc": outside,
            "marker": self.plan(base, self.patch("B01", "B09", "DOCUMENT")),
            "bị trùng": self.plan(base, patch, self.patch("Xa xa.", "Gần hơn.", "B02")),
        }
        output = self.directory / "next.txt"
        for message, plan in cases.items():
            with self.subTest(message=message):
                path = self.json_file("plan.json", plan)
                error = self.run_tool("apply_patches", base, path, "--output", output, code=2)
                self.assertIn(message, error)
                self.assertFalse(output.exists())

    def test_disjoint_edits_stay_in_base_coordinates(self):
        text = "\ufeff<!-- block:B01 -->\nCâu một. Câu hai.\n<!-- block:B02 -->\nCâu một.\n"
        base = self.file("base.md", text)
        plan = self.json_file("plan.json", self.plan(
            base, self.patch("Câu hai.", "Câu hai đã rõ.", patch_id="P02"),
            self.patch("Câu một.", "Mở.", patch_id="P01"),
        ))
        output = self.directory / "next.md"
        report = self.run_tool("apply_patches", base, plan, "--output", output)
        self.assertEqual([patch["id"] for patch in report["patches"]], ["P01", "P02"])
        self.assertEqual(output.read_bytes().decode(), text.replace("Câu một.", "Mở.", 1).replace("Câu hai.", "Câu hai đã rõ."))

    def test_validate_rejects_number_substrings_and_comments(self):
        before = self.file("before.md", "<!-- block:B01 -->\nMẫu là 5% trong nhóm đó.\n")
        ledger = self.json_file("ledger.json", self.ledger("5%"))
        for substitute in ("15%", "2,5%", "−5%", "0,5%", "0%. <!-- 5% -->"):
            with self.subTest(substitute=substitute):
                after = self.file("after.md", f"<!-- block:B01 -->\nMẫu là {substitute} trong nhóm đó.\n")
                report = self.run_tool("validate_revision", before, after, ledger, code=1)
                self.assertFalse(report["checks"][0]["after_found"])
                self.assertEqual(report["numbers_removed"], {"5%": 1})
                self.assertEqual(report["pending_semantic_review"], ["K01"])

    def test_validate_variant_and_reject_unplanned_change(self):
        text = "Mở.\n<!-- block:B01 -->\nMẫu là 5% trong nhóm đó.\n"
        before = self.file("before.md", text)
        after = self.file("after.md", text.replace("5%", "năm phần trăm"))
        ledger = self.ledger("5%")
        check = ledger["entries"][0]["checks"][0]
        check["after"] = {"text": "năm phần trăm", "block_id": "B01"}
        check["reason"] = "Đọc số thành chữ."
        ledger_path = self.json_file("ledger.json", ledger)
        plan = self.json_file("plan.json", self.plan(before, self.patch("5%", "năm phần trăm")))
        report = self.run_tool("validate_revision", before, after, ledger_path, "--patch-plan", plan)
        self.assertTrue(report["mechanical_checks_passed"])
        self.assertEqual(report["pending_semantic_review"], ["K01"])
        self.file("after.md", after.read_text().replace("Mở.", "Mở mới."))
        report = self.run_tool("validate_revision", before, after, ledger_path, "--patch-plan", plan, code=1)
        self.assertTrue(report["checks"][0]["after_found"])
        self.assertFalse(report["patch_output_matches"])

    def test_supporting_loss_reported_without_blocking(self):
        before = self.file("before.txt", "Ví dụ về 5%.")
        after = self.file("after.txt", "Còn phần chính.")
        ledger = self.json_file("ledger.json", self.ledger("5%", "DOCUMENT", "SUPPORTING"))
        report = self.run_tool("validate_revision", before, after, ledger)
        self.assertTrue(report["mechanical_checks_passed"])
        self.assertFalse(report["checks"][0]["after_found"])

    def test_validate_distinguishes_missing_marker_from_missing_anchor(self):
        before = self.file("before.md", "<!-- block:B01 -->\nMẫu là 5% trong nhóm đó.\n")
        after = self.file("after.md", "## B01\nMẫu là 5% trong nhóm đó.\n")
        ledger = self.json_file("ledger.json", self.ledger("5%"))
        report = self.run_tool("validate_revision", before, after, ledger, code=1)
        self.assertTrue(report["checks"][0]["before_block_found"])
        self.assertFalse(report["checks"][0]["after_block_found"])


if __name__ == "__main__":
    unittest.main()
