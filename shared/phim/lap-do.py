"""Cắt tờ nhiều món (tay cận cảnh, đồ vật, hình nộm hóng chuyện) thành ảnh rời trong do/ và ghi do/kho.json để tra và chọn.
  E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8 shared/phim/lap-do.py
Thêm tờ mới: chép ảnh vẽ vào thu/do/<tờ>.png, khai tên từng món theo hàng trong TO, chạy xong chạy lại doi-ao-ha-nhan.py (nó thêm ba bàn tay). Dùng: <Img src={anhDo("dua-hau")} />, bảng xem: phim-kho-do."""
import json
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

import importlib.util

GOC = Path(__file__).parent
RA, VAO = GOC / "do", GOC / "thu/do"
s = importlib.util.spec_from_file_location("tach_nen", GOC / "tach-nen.py")
tach_nen = importlib.util.module_from_spec(s)
s.loader.exec_module(tach_nen)

# tờ -> hàng -> (tên, nhóm, tag). Món có cạnh cắt thẳng thì ghi mép phải đặt sát khung hình
TO = {
    "tay-do": [
        [("tay-chia", "tay", "Hà Nhân, chìa tay, xin, mời; mép trái sát khung"), ("tay-nam-vao-ao", "tay", "túm áo, giận; mép trên sát khung"),
         ("tay-chen-tra", "tay", "uống trà, tay áo kem; mép phải sát khung"), ("tay-bang-bo", "tay", "bị thương, băng; mép phải sát khung")],
        [("giay-buoc", "chân", "Hà Nhân, bước tới; mép trên, phải sát khung"), ("tay-vien-dan", "tay", "viên đan, tay áo đỏ; mép trái, dưới sát khung"),
         ("ho-lo-duong", "đồ", "kẹo, chợ"), ("dua-hau", "đồ", "hóng chuyện, ăn dưa")],
        [("ca", "đồ", "cá to, chợ, bếp"), ("lenh-bai", "đồ", "tông môn, quyền lực"), ("tui-tien", "đồ", "tiền, công đức"), ("the-tre", "đồ", "sách, bí kíp, cáo thị")],
    ],
    "dam-dong": [
        [("nom-cam-dua", "nộm", "hóng chuyện, đứng, cầm dưa"), ("nom-an-dua", "nộm", "hóng chuyện, ăn dưa"), ("nom-thi-tham", "nộm", "nói xấu, thì thầm")],
        [("nom-soc", "nộm", "sốc, há miệng"), ("nom-chi-cuoi", "nộm", "chỉ trỏ, cười nhạo"), ("nom-quay-lung", "nộm", "ngồi xổm, quay lưng, tiền cảnh")],
    ],
    "linh-thach": [
        [("linh-thach", "đồ", "một viên linh thạch, tiền tu tiên"), ("tay-ba-vien", "tay", "Hà Nhân áo đen, xòe ba viên linh thạch, nghèo; mép trái sát khung"), ("dong-linh-thach", "đồ", "đống linh thạch, giàu")],
        [("ruong-linh-thach", "đồ", "rương đầy linh thạch, giàu"), ("ghe-quy", "đồ", "ghế quý, công tử, bề trên ngồi"), ("tay-vung", "tay", "Hà Nhân áo đen, ném, rải tiền; mép phải sát khung")],
    ],
    "tu-luyen": [
        [("lo-dan", "đồ", "lọ đan dược, thuốc"), ("tui-tru-vat", "đồ", "túi trữ vật"), ("choi", "đồ", "chổi, tạp dịch"), ("bo-doan", "đồ", "bồ đoàn, ngồi thiền")],
        [("tay-cam-sach", "tay", "Hà Nhân áo đen cầm sách, nhìn từ bìa; mép dưới sát khung"), ("sach-mo", "đồ", "sách mở, trang trống để ghi chữ"), ("guong", "đồ", "gương, mị lực"), ("trong-kiem", "đồ", "kiếm nặng")],
        [("linh-can", "đồ", "linh căn, tư chất"), ("cau-lua", "đồ", "hỏa đạn, thuật pháp"), ("cui", "đồ", "củi, rìu, tạp dịch"), ("ganh-nuoc", "đồ", "gánh nước, tạp dịch")],
    ],
}


def cat(anh):  # các mảnh rời theo hàng rồi trái sang phải
    a = np.asarray(tach_nen.tach(Image.open(anh)))
    nhan, _ = ndimage.label(a[..., 3] > 0, np.ones((3, 3)))
    return [(o, Image.fromarray(a[o] * (nhan[o] == i)[..., None].astype("uint8"))) for i, o in enumerate(ndimage.find_objects(nhan), 1)]


if __name__ == "__main__":
    RA.mkdir(exist_ok=True)
    kho = {}
    for to, hang in TO.items():
        if not (VAO / f"{to}.png").exists():
            print("chưa có ảnh", to)
            continue
        manh = cat(VAO / f"{to}.png")
        can = sum(map(len, hang))
        assert len(manh) == can, f"{to}: cần {can} món rời, thấy {len(manh)}"
        manh.sort(key=lambda m: m[0][0].start + m[0][0].stop)
        for h in hang:
            nay, manh = sorted(manh[: len(h)], key=lambda m: m[0][1].start), manh[len(h) :]
            for (ten, nhom, tag), (_, im) in zip(h, nay):
                im.save(RA / f"{ten}.png", optimize=True)
                kho[ten] = dict(nhom=nhom, tag=tag, rong=im.width, cao=im.height)
    (RA / "kho.json").write_text(json.dumps(kho, ensure_ascii=False, indent=1), encoding="utf8", newline="\n")
    print(len(kho), "món trong", RA)
