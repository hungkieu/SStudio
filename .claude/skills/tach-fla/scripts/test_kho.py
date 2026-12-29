"""Kiểm nạp nhãn, chặn lỗi, tìm kiếm trên kho tạm. Chạy: python test_kho.py"""
import json, subprocess, sys, tempfile
from pathlib import Path

import fla_svg

fla_svg.tu_kiem()
with tempfile.TemporaryDirectory() as td:
    td = Path(td)
    tam, kho = td / "tam", td / "kho"
    tam.mkdir()
    for ten, box in (("01-1", "0 0 10 10"), ("01-2", "-90 0 99 10"), ("01-3", "0 0 20 10"), ("02-1", "0 0 10 10")):
        (tam / f"{ten}.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1" data-khung="{box}"><g/></svg>', encoding="utf8")
    (tam / "tach.json").write_text(json.dumps(dict(fla="a.fla", symbol="s", bo_symbol=[], lat=[])), encoding="utf8")

    def chay(*a):
        r = subprocess.run([sys.executable, str(Path(__file__).with_name("kho.py")), "--kho", str(kho), *a], stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
        return r.returncode, r.stdout.decode("utf8")

    def nap(nhan, *them):
        (tam / "nhan.txt").write_text(nhan, encoding="utf8")
        return chay("nap", str(tam), "thu", "--loai", "x", "--nguon", "x", "--giay-phep", "x", *them)

    tot = "1|gian-du|tức giận|3|mày cau|mở,hé|Mắt ĐỎ ngầu|Mắng|1,3\n2|-|trùng số 1\n"
    for sai, bao in (("1|gian-du|tức giận|3|mày cau|mở,hé|a|b|1,3", "chưa có nhãn cho số [2]"), (tot.replace("tức giận", "cáu"), "ngoài danh sách"),
                     (tot.replace("mở,hé", "mở"), "1 khẩu hình cho 2 khung"), (tot.replace("1,3", "1,4"), "có 3 khung"), (tot.replace("gian-du", "../x"), "không dấu")):
        ma, ra = nap(sai)
        assert ma and bao in ra, ra
    assert chay("sql", "select count(*) from bo")[1].split()[-1] == "0"  # lỗi thì không ghi gì
    ma, ra = nap(tot)
    assert not ma, ra
    assert 'viewBox="-2 -2 24 14"' in (kho / "thu/gian-du-2.svg").read_text(encoding="utf8")  # chỉ gộp khung được lấy
    assert nap(tot)[0] and not nap(tot, "--ghi-de")[0]
    for tu, n in ((["tức giận", "mày cau"], 1), (["mắt đỏ"], 1), (["vui"], 0), (["tức giận", "--mieng", "ngậm"], 0), (["x' or '1'='1"], 0)):
        ra = chay("tim", *tu)[1]
        assert f"{n} biểu cảm." in ra, (tu, ra)
    mon, nm = td / "mon.txt", ("--nguon", "x", "--giay-phep", "x")
    mon.write_text("rung|nền|khong/co.png|<R/>|đêm|Rừng tối|Rình rập", encoding="utf8")
    assert "không thấy file" in chay("nap-mon", str(mon), *nm)[1]
    mon.write_text("rung|nền|package.json|<R/>|đêm|Rừng tối|Rình rập", encoding="utf8")
    assert not chay("nap-mon", str(mon), *nm)[0] and "1 món" in chay("tim-mon", "nền", "đêm")[1] and "0 món" in chay("tim-mon", "biển")[1]
    assert chay("sql", "delete from bo")[0]  # sql chỉ đọc
print("ok")
