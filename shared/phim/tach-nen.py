"""Tách nền phẳng xanh lá hoặc hồng tím của ảnh Gemini, khử ám màu ở mép, bỏ mảnh vụn ngoài hình.
  E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8 shared/phim/tach-nen.py <ảnh vào> <ảnh ra.png>"""
import sys

import numpy as np
from PIL import Image
from scipy import ndimage


def tach(im, vun=4000):  # vun: mảnh nhỏ hơn bấy nhiêu điểm thì bỏ
    goc = np.asarray(im.convert("RGBA"))
    if goc[:4, :, 3].max() < 16:  # ảnh về đã trong suốt: chỉ bỏ mảnh vụn, tách lần nữa là mất hình
        mo = np.where(goc[..., 3] < 16, 0, goc[..., 3])  # ảnh ChatGPT hay có lớp mờ 1-15 quanh hình
        nhan, _ = ndimage.label(mo > 0)
        to = np.bincount(nhan.ravel()) > vun
        to[0] = False
        return Image.fromarray(np.dstack([goc[..., :3], mo * to[nhan]]).astype("uint8"))
    a = np.asarray(im.convert("RGB")).astype(float)
    xanh = a[2, 2, 1] > a[2, 2, 0]
    nen, con = (a[..., 1], a[..., [0, 2]].max(2)) if xanh else (a[..., [0, 2]].min(2), a[..., 1])
    lech = nen - con  # 0 ở hình, khoảng 255 ở nền
    dac = 1 - np.clip((lech - 12) / (np.median(lech[:4]) * 0.9 - 12), 0, 1)
    dac[dac < 0.06] = 0
    dac[ndimage.binary_erosion(dac > 0.5, iterations=4)] = 1  # lòng hình luôn đặc, vải ngả màu nền không bị thủng
    goc = a[:4].reshape(-1, 3).mean(0)
    mau = np.where(dac[..., None] > 0, (a - goc * (1 - dac[..., None])) / np.maximum(dac[..., None], 0.06), 0)
    if xanh:
        mau[..., 1] = np.minimum(mau[..., 1], mau[..., [0, 2]].max(2) + 6)
        ria = ndimage.binary_dilation(dac < 1, iterations=2) & (mau[..., 0] > mau[..., 2])  # mép môi, da: đỏ lẫn nền xanh thành nâu mà lech không thấy
        mau[..., 1] = np.where(ria, np.minimum(mau[..., 1], mau[..., 2] + 8), mau[..., 1])
    else:
        thua = np.maximum(mau[..., [0, 2]].min(2) - mau[..., 1] - 6, 0) * (lech > 12)  # trừ đều phần hồng thừa ở đỏ và lam: vải đỏ vẫn đỏ
        for i in (0, 2):
            mau[..., i] -= thua
        mep = (dac > 0) & (dac < 1)  # trừ nền hồng quá tay thì mép tóc ám xanh lá
        mau[..., 1] = np.where(mep, np.minimum(mau[..., 1], mau[..., [0, 2]].max(2)), mau[..., 1])
    nhan, _ = ndimage.label(dac > 0)
    to = np.bincount(nhan.ravel()) > vun
    to[0] = False
    dac = dac * to[nhan]
    return Image.fromarray(np.dstack([mau.clip(0, 255), dac * 255]).round().astype("uint8"))


if __name__ == "__main__":
    # ponytail: nền phải phẳng một màu; nền loang thì cần công cụ khác
    thu = Image.new("RGB", (400, 400), "#00ff00")
    thu.paste("#5b4362", (100, 100, 300, 300))
    a = np.asarray(tach(thu))
    assert a[50, 50, 3] == 0 and a[200, 200, 3] == 255 and abs(int(a[200, 200, 0]) - 0x5B) < 3
    thu = Image.new("RGB", (400, 400), "#ff00ff")
    thu.paste("#c8324b", (100, 100, 300, 300))
    a = np.asarray(tach(thu))
    assert a[50, 50, 3] == 0 and a[200, 200, 3] == 255 and a[200, 200, 0] > 170, "vải đỏ trên nền hồng phải còn đỏ"
    thu = Image.new("RGBA", (400, 400), (1, 1, 1, 1))
    thu.paste((91, 67, 98, 255), (100, 100, 300, 300))
    a = np.asarray(tach(thu))
    assert a[50, 50, 3] == 0 and tuple(a[200, 200]) == (91, 67, 98, 255), "ảnh trong suốt sẵn phải giữ nguyên hình"
    tach(Image.open(sys.argv[1])).save(sys.argv[2], optimize=True)
