"""Khung vai phụ dựng thẳng từ số trong loai.py, chấm và lắp ảnh thật bằng đúng số đó. <python F5> -X utf8 shared/phim/khung/ve-vai.py ...
  (không tham số)              dựng lại mọi vai trong VAI, ra bang-loai.png (các vai đứng cạnh nhau)
  ve <vai>                     một vai: khung/phu-2/<vai>.png và đơn đặt hình out/dat-hinh/<vai>/ (ảnh đính kèm, prompt.txt)
  kiem <vai> [ảnh đầu riêng]   chấm thu/phu-2/<vai>.png đã tách nền, lắp ra <vai>-lap.png; ảnh đầu riêng thay cho đầu trong ảnh
  xuat <vai> [ảnh đầu riêng]   như kiem, rồi ghi các lớp vào gau/vai/ cho <Vai> (Vai.tsx)
  goi <vai> [<vai> ...]        gói cho người dùng tự vẽ: out/nhan-vat-can-ve/<số>-<vai>/ gồm khung, ref cắt từ phim mẫu (ref-mau.json), ref nét, prompt
  to <tờ> <vai> <vai> <vai>    ba vai trên một tờ cho đỡ tốn lượt vẽ: đơn ở out/dat-hinh/<tờ>/; nét đủ cho cảnh trung, cận mặt thì vẽ riêng bằng ve
  tach-to <ảnh đã tách nền> <vai> <vai> <vai>   chia tờ đó về thu/phu-2/<vai>.png, rồi xuat từng vai
  goc <vai> <tên> <ảnh đầu>    thêm một góc đầu (chinh-dien, nghieng): tự tính lại ô mặt; nghieng thì mặt vẽ liền trên ảnh
  dang <vai> <tên> <ảnh thân>  thêm một dáng đứng khác cho vai đã xuất: ảnh chỉ có thân, đã tách nền
Vai mới: thêm một mục vào VAI, có "ta" (tả nhân vật bằng tiếng Anh) và "bieu" (hồ sơ biểu cảm: tên gọi trong cảnh -> tên mặt trong kho; đủ BIEU mới xuất được), rồi chạy ve <vai>."""
import importlib.util
import json
import re
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

O = Path(__file__).parent
sys.path.insert(0, str(O))
import loai as L  # noqa: E402

_s = importlib.util.spec_from_file_location("d", O / "ve-dau-nu.py")
D = importlib.util.module_from_spec(_s)
_s.loader.exec_module(D)

RA, THU, LOP = O / "phu-2", O.parent / "thu" / "phu-2", O.parent / "gau" / "vai"
W, HH, X0, Y0, H = 1100, 2000, 330, 470, 300  # khung một người; (X0, Y0) là chân tóc phía trái mặt; H cố định
# mat: ô trên mat-thu-loai.png. bui: (lệch ngang theo R, bán kính) hoặc đuôi ngựa. sau: tóc sau dài tới đâu (phần bề cao thân) và rộng (phần R)
VAI = {
    "nhi-su-ty": dict(bieu=dict(thuong="nu-lanh-nhat", cuoi="nu-cuoi-nhat", gian="nu-canh-cao", hoang="nu-sung-sot", buon="nu-nen-buon", khinh="nu-liec-khinh", chan="nu-can-loi"), loai="mi-nhan", mat=None, da="#fdf1ea", toc="#6d6a72", ao="#4f9a9b", vien="#f2f2f0", chop="bui-cao", sau=(0.42, 0.74), mai=1, tay="truoc", ta="""the second sister, cold and elegant, tall, shoulders, sleeves and hem exactly as wide as in IMAGE 1, not slimmer. Hair black #2a2528.
- On the HEAD: hair rises high and round above the forehead into three looped coils on the crown, the hairline is one soft arch with a small dip at the parting. One white magnolia with two leaves on the left, one small blossom on the right, a slim silver pin with a short bead drop. One slim lock on each side of the face, down past the chin.
- BACK HAIR: long, straight and SLIM, not wider than the head, down to below the waist, ending in three or four tapered tips.
- BODY: clear jade-teal hanfu #23878c with darker teal shade, white inner collar, wide soft sleeves, black sash tied in a small knot whose two ends hang down. The skirt opens in a few soft pleats down to the ankles. No shawl. Hands folded in front of the sash, relaxed."""),
    "hong-y": dict(bieu=dict(thuong="nu-lanh-nhat", cuoi="nu-cuoi-nhat", gian="nu-canh-cao", hoang="nu-sung-sot", buon="nu-nen-buon", khinh="nu-liec-khinh", chan="nu-can-loi"), loai="mi-nhan", thang=True, rieng=dict(toc=(0.45, 0.95), dau=(1.2, 1.55), vai=(0.65, 0.95), tay=(0.8, 1.08)), mat=None, da="#feeee8", toc="#6d6a72", ao="#9c463c", vien="#2f2a2d", chop="bui-cao", sau=(0.6, 0.94), mai=1, tay="truoc", ta="""a mature, composed woman in red, tall and slender. Hair soft black #3a3236.
- On the HEAD: hair rolled back from a middle parting in broad smooth coils into a high round crown of coils, clusters of pointed scarlet leaves #c8382c on both sides, two thin loose strands on each side of the face, both ears visible.
- BACK HAIR: long and straight, down to the thighs, not wider than the head, several long tapered tips.
- BODY: brick-red robe #9c463c, white and black inner collars, wide black sash whose one long end hangs down the front, very wide sleeves. Skirt down to the shoes in long plain folds. Hands folded in front of the sash."""),
    "dai-su-huynh": dict(bieu=dict(thuong="hiep-thuong", cuoi="hiep-cuoi", gian="hiep-gian", hoang="hiep-hoang"), loai="my-nam", mat=0, da="#fdf1ea", toc="#55505a", ao="#efece4", vien="#2f5d9b", chop="duoi", sau=None, mai=1, tay="hong", ta="""the senior brother, proud handsome swordsman, tall, shoulders broader than his head. Hair black-brown #2b2627.
- On the HEAD: hair combed up from the forehead in full volume to the root of a high ponytail, small parted fringe of three or four broad locks, a narrow finely made antique-gold hair crown at the root, one long thin strand on each side of the face. The ponytail itself is NOT on the head.
- BACK HAIR: only the high ponytail, one long elegant curve with thin separate tips.
- BODY: off-white robe #ece9e1 with warm grey shade, bands and wide sleeve lining clear cobalt blue #2f5d9b, dark inner collar, black belt with one small silver buckle, black wrist guards. Both hands on the hips, chest out, self-satisfied."""),
    "tieu-su-muoi": dict(bieu=dict(thuong="tuoi-tan-mac-dinh", cuoi="cuoi-tit-mat", gian="tuc-noi-gan", hoang="soc-trang-mat", buon="rung-rung-nuoc-mat"), loai="nu-thuong", rieng=dict(toc=(0.6, 1.5), dau=(1.35, 2.15), so=(2.15, 2.35), vai=(0.55, 1.0), tay=(0.65, 1.15), vay=(0.75, 1.2)), mat=1, da="#fdf1ea", toc="#8a6a5c", ao="#8fbf7d", vien="#cf9a45", chop="hai-bui", sau=(0.22, 0.86), mai=2, tay="truoc", ta="""the youngest sister, cheerful and careless, clearly the shortest, small build. Hair dark chestnut #43302a.
- On the HEAD: airy fringe of three or four broad locks with a small gap, two high buns with soft coiled loops, thin dull-red ribbons whose ends hang down, two slim loose locks beside the cheeks.
- BACK HAIR: loose hair to the shoulder blades, light waves, thin tips.
- BODY: fresh leaf-green jacket #6fa05a with ochre bands #cf9a45 over an ankle-long cream skirt with a few pleats, small brown leather bag worn across the body. Both hands clasped in front of the belly."""),
    "nguyen-anh": dict(bieu=dict(thuong="dan-thuong", cuoi="dan-cuoi", gian="dan-gian", hoang="dan-hoang"), loai="lao-ong", mat=2, da="#f6dcc4", toc="#dfe0e4", ao="#c9a04c", vien="#5a2a28", chop="bui", sau=(0.4, 0.9), mai=1, rau=1, tay="truoc", ta="""the old master, solemn and pompous, wide sleeves, body build as in IMAGE 1. Hair silver-white #dcdcde with cool grey shade.
- On the HEAD: high forehead, hair combed back in broad flowing locks into a topknot with a small dark wooden crown and pin; long slim moustache and a flowing pointed beard, one white shape with four or five lines. The place for the mouth stays free.
- BACK HAIR: long loose silver hair down to the chest, thin tips.
- BODY: golden ochre robe #bf8f35, bands and belt dark brown-red #5a2a28, dark inner collar. Hands folded on the belly."""),
    "ac-nu": dict(bieu=dict(thuong="nu-liec-khinh", cuoi="nu-cuoi-nhat", gian="nu-canh-cao", hoang="nu-sung-sot"), loai="ac-nu", rieng=dict(cam=(0.43, 0.56), mat=(0.78, 1.05), tay=(0.9, 1.4)), mat=3, da="#f8ecec", toc="#5a2c30", ao="#3a3436", vien="#6e2f38", chop="bui-cao", sau=(0.3, 0.95), mai=1, tay="truoc", ta="""a dangerous, spoiled young lady of a rival sect, slim, chin up. Hair dark wine red #5a2c30.
- On the HEAD: smooth swept volume with one thin loop on the crown, silver-grey streak in the long side fringe, grey feather ornaments above both ears, long loose strands.
- BACK HAIR: half-up, rolled at the nape, long and loose to the hips.
- BODY: black fitted top and long black skirt #3a3436 over a wine-red underskirt #6e2f38, short grey-brown shoulder cape with a red gem at the collar, thin gold trims. Hands folded in front of the belt."""),
    "lao-ba": dict(bieu=dict(thuong="ba-thuong", cuoi="ba-cuoi", gian="ba-gian", hoang="ba-hoang"), loai="lao-ba", mat=4, da="#fbdcc6", toc="#5f5550", ao="#4a6285", vien="#d9a441", chop="bui", sau=None, mai=0, tay="truoc", ta="""a rich, well-kept aunt who arranges marriages, sweet smile, always counting. Hair dark brown-grey #5f5550.
- On the HEAD: hair combed up in full smooth volume into one wide flat bun, held by an ivory-white comb and one gold pin with a small tassel, large ear with a gold drop earring.
- BODY: slate-blue long coat #4a6285 with ochre-gold bands #d9a441 worn open over a cream robe, a small red purse on the belt. Both hands clasped in front of the belly."""),
    "nam-thuong": dict(bieu=dict(thuong="dan-thuong", cuoi="dan-cuoi", gian="dan-gian", hoang="dan-hoang"), loai="nam-thuong", mat=5, da="#f7c9a4", toc="#4d423b", ao="#9a8468", vien="#6b5a48", chop="bui", sau=None, mai=0, tay="truoc", ta="""a plain village man, sturdy, honest and nosy. Hair black-brown #3a322d.
- On the HEAD: hair pulled back into a small untidy topknot wrapped in a faded indigo cloth, a few loose hairs at the ear.
- BODY: hemp-brown short jacket-robe #9a8468 with darker brown bands, one patch on the shoulder, a rope as a belt, rolled sleeves. Both hands clasped in front of the belly."""),
    "lao-nong": dict(bieu=dict(thuong="dan-thuong", cuoi="dan-cuoi", gian="dan-gian", hoang="dan-hoang"), loai="lao-ong", mat=2, da="#f3cfb0", toc="#e4e4e6", ao="#7a7f88", vien="#4b4f58", chop="bui", sau=None, mai=1, rau=1, tay="truoc", ta="""a skinny old village elder who thinks he knows everything. Hair and beard white #e8e8ea with cool grey shade.
- On the HEAD: thin white hair combed back into a small topknot with a bamboo pin, long white eyebrows are NOT drawn, a long soft white beard and moustache as one shape with four lines. The place for the mouth stays free.
- BODY: simple grey robe #7a7f88 with dark grey bands, a small brown gourd on the belt. Hands folded on the belly inside wide sleeves."""),
    "tuong-quan": dict(bieu=dict(thuong="dan-thuong", cuoi="dan-cuoi", gian="dan-gian", hoang="dan-hoang"), rieng=dict(rau=True), loai="ac-nam", mat=6, da="#eeb99c", toc="#33302f", ao="#6a4a3a", vien="#c23a2e", chop="bui", sau=None, mai=0, rau=1, tay="hong", ta="""a loud border general, broad as a door, brave and not very clever. Hair black #2b2827.
- On the HEAD: hair pulled up into a topknot in a plain bronze ring, a short thick black full beard as one shape with a ragged lower edge, thick ear. The place for the mouth stays free.
- BODY: dark brown leather armour #6a4a3a made of a few big plates over a red robe #c23a2e, round bronze plate on the chest, big plain shoulder plates, broad belt. Both hands on the hips."""),
    "toc-bac": dict(bieu=dict(thuong="hiep-thuong", cuoi="hiep-cuoi", gian="hiep-gian", hoang="hiep-hoang"), loai="my-nam", rieng=dict(cam=(0.44, 0.61), toc=(0.5, 0.98), dau=(1.35, 1.9), so=(2.65, 2.95), vai=(0.8, 1.12)), mat=0, da="#fbeadb", toc="#d9d7dc", ao="#a32638", vien="#3a383d", chop=None, sau=(0.32, 1.0), mai=1, tay="truoc", ta="""a proud white-haired young master, calm and arrogant. Hair silver-white #d9d7dc with pale grey shade.
- On the HEAD: tousled full volume swept back from a middle parting, long parted fringe, wispy locks at both temples, one long strand on each side of the face.
- BACK HAIR: loose white hair to the hips, slightly wavy, many curved tapered tips.
- BODY: crimson robe #a32638 worn open over a charcoal skirt #3a383d, darker crimson collar bands with small studs, white inner collar, wide black sash with a gold cloud clasp. Both hands at the edges of the sash."""),
    "de-tu": dict(bieu=dict(thuong="dan-thuong", cuoi="dan-cuoi", gian="dan-gian", hoang="dan-hoang"), loai="nam-thuong", mat=5, da="#fbdcc6", toc="#3b3a42", ao="#7d97a0", vien="#e6ebec", chop="bui", sau=None, mai=1, tay="truoc", ta="""an outer disciple, one of a hundred who look the same, obedient and curious. Hair black #2e2d33.
- On the HEAD: neat hair combed up into one round topknot tied with a plain white ribbon, one short lock at each ear.
- BODY: plain uniform robe, soft grey-blue #7d97a0 with white bands #e6ebec, dark sash, narrow cuffs. Both hands clasped in front of the belly."""),
    "thien-kieu": dict(bieu=dict(thuong="hiep-thuong", cuoi="hiep-cuoi", gian="hiep-gian", hoang="hiep-hoang"), loai="my-nam", mat=0, da="#fdf1ea", toc="#6a4634", ao="#3f7fb5", vien="#f0ead8", chop="duoi", sau=None, mai=1, tay="hong", ta="""the famous young genius of the sect, vain, always posing. Hair warm brown #5a3b2c.
- On the HEAD: full wavy volume, fringe swept to one side in three broad locks, a sky-blue headband with one small white stone, one strand on each side of the face. The ponytail itself is NOT on the head.
- BACK HAIR: only a high, thick, wavy ponytail with a blue ribbon at its root.
- BODY: bright blue robe #3f7fb5 with cream bands #f0ead8, one shoulder with a short white half-cape, silver belt. Both hands on the hips, chest out."""),
    "phan-dien": dict(bieu=dict(thuong="nam-cuoi-tham-may-cao", cuoi="nam-mat-ac-quy-do", gian="nam-gam-thet", hoang="hiep-hoang"), loai="ac-nam", mat=6, da="#f3cdb0", toc="#3f3f46", ao="#4b2f5e", vien="#a3262e", chop=None, sau=(0.3, 1.02), mai=0, tay="truoc", ta="""the villain, a scheming sect elder who is too pleased with himself, heavy wide body, body build as in IMAGE 1. Hair black #25252b with one narrow ash-grey streak on each temple.
- On the HEAD: hair combed straight back from a low broad forehead in a few broad smooth locks, a sharp dark iron hair crown lying flat on top. No bun, no fringe.
- BACK HAIR: long, thick and straight, a little wider than the head, down to the chest, thin uneven tips.
- BODY: deep plum-purple robe #5a3670 with darker purple shade, wide crimson bands #a3262e at collar, sash and sleeve hems, black inner collar. Heavy wide sleeves. Both hands folded in front of the belly, only the fingers visible."""),
    "ba-chu-quan": dict(loai="lao-ba", mat=4, da="#fbdcc6", toc="#7d746c", ao="#a8442f", vien="#e8dcc0", chop="bui", sau=None, mai=0, tay="truoc", bieu=dict(thuong="ba-thuong", cuoi="ba-cuoi", gian="ba-gian", hoang="ba-hoang"), ta="""the innkeeper woman, stout, bossy and quick to anger, body build as in IMAGE 1. Hair dark grey-brown #6b625b.
- On the HEAD: hair combed tightly back into one round bun on top, tied with a small mustard-yellow cloth, a wooden chopstick stuck through the bun, one short loose hair at the ear. A small round gold earring.
- BODY: brick-red jacket-robe #a8442f with cream bands, a big cream apron #e8dcc0 tied around the belly with one small square patch, wide plain sleeves turned up once. Both hands clasped in front of the belly."""),
    "quy-toc": dict(bieu=dict(thuong="dan-thuong", cuoi="dan-cuoi", gian="dan-gian", hoang="dan-hoang"), loai="lao-ong", rieng=dict(toc=(0.8, 1.2), vai=(0.95, 1.2), tay=(1.3, 1.6), vay=(1.35, 1.65)), mat=2, da="#eec3a2", toc="#3a3a42", ao="#2f4468", vien="#a9c3e0", chop="bui", sau=None, mai=0, rau=1, tay="truoc", ta="""a rich, sleepy head of a noble clan. Hair charcoal black #33333b.
- On the HEAD: hair combed straight up into one tall smooth volume with a small dark crown and gold pin on top; a short black goatee on the chin only, the cheeks stay free.
- BODY: dark navy robe #2f4468, a pale blue cape #a9c3e0 with a big fluffy white fur collar on both shoulders. Hands folded in front of the belly."""),
    "di-nhan": dict(bieu=dict(thuong="dan-thuong", cuoi="dan-cuoi", gian="dan-gian", hoang="dan-hoang"), loai="nam-thuong", rieng=dict(so=(2.55, 2.85), vai=(0.8, 1.2), tay=(0.95, 1.42), da_toi=95), mat=5, da="#e3b99a", toc="#2b2a2e", ao="#a9bfc6", vien="#5d3f63", chop="troc", sau=None, mai=0, tay="truoc", ta="""a strange bald child with the face of a grown man, big head, small body. Skin clearly darker than everybody else.
- On the HEAD: bald round skull with one curled black lock on the forehead and one short tuft above each ear, each tuft tied with red cord and sticking out sideways.
- BODY: ragged pale blue-grey jacket #a9bfc6 with torn sleeve ends and two patches, dark plum sash. Both hands clasped in front of the belly."""),
    "tinh-linh": dict(bieu=dict(thuong="nu-lanh-nhat", cuoi="nu-cuoi-nhat", gian="nu-canh-cao", hoang="nu-sung-sot", buon="nu-nen-buon", khinh="nu-liec-khinh"), loai="nu-thuong", rieng=dict(mot_khoi=True), mat=None, da="#fdeee6", toc="#8fb85a", ao="#cfe09a", vien="#f2f0d2", chop=None, sau=(0.62, 0.95), mai=1, tay="truoc", ta="""the spirit of the system, a small flower fairy, cheerful guide who explains everything. Hair fresh leaf green #8fb85a.
- On the HEAD: soft parted fringe, a wreath of pale yellow lotus flowers with one big flower on each side, thin white ribbons, one long lock on each side of the face.
- BACK HAIR: long, loose and wavy down to the hips.
- BODY: light yellow-green dress #cfe09a made of leaf-shaped layers, short frilled sleeves, a small red gem on the necklace, a lotus on the belt. No wings: the wings are drawn separately. Hands folded in front of the belt."""),
    "hoa-khoi": dict(bieu=dict(thuong="nu-lanh-nhat", cuoi="nu-cuoi-nhat", gian="nu-canh-cao", hoang="nu-sung-sot", buon="nu-nen-buon", khinh="nu-liec-khinh"), loai="mi-nhan", rieng=dict(toc=(0.6, 1.0), dau=(1.25, 1.6), da_hong=34, mot_khoi=True), mat=None, da="#fdefe8", toc="#cf8fa6", ao="#dcd0e2", vien="#8f9cc4", chop="bui-cao", sau=(0.5, 0.9), mai=1, tay="truoc", ta="""the most famous courtesan of the capital, gentle, clever, always half hidden. Hair dusty rose #cf8fa6 with white streaks.
- On the HEAD: hair rolled up into a high crown of soft loops, one big cluster of red camellias on one side, pearl drop earring, one long thin lock on each side. No veil: the veil is drawn separately.
- BACK HAIR: one long high tail and loose hair to the waist.
- BODY: pale lilac-white hanfu #dcd0e2 with wide sleeves, a soft blue-violet sash and skirt lining #8f9cc4, closed collar. Hands folded in front of the sash."""),
    "lao-non": dict(bieu=dict(thuong="dan-thuong", cuoi="dan-cuoi", gian="dan-gian", hoang="dan-hoang"), loai="lao-ong", rieng=dict(toc=(0.5, 1.2), dau=(2.2, 3.0), vai=(0.55, 0.85), tay=(0.7, 1.05), vay=(0.65, 0.95)), mat=2, da="#f3c6a4", toc="#ececef", ao="#5b5c62", vien="#8d8f97", chop="non", non="#8f8468", sau=None, mai=1, rau=1, tay="truoc", ta="""an old sword elder who looks like a sage and quarrels like a market woman. Hair and beard white #ececef.
- On the HEAD: a very wide, flat, grey-brown straw hat with short half-transparent white cloth hanging from the rim at the sides, a white topknot above the hat, white hair at the temples, long white moustache and a long straight white beard down to the chest. The place for the mouth stays free.
- BODY: plain dark grey robe #5b5c62 with lighter grey bands and a long thin dull-red cord with a tassel. Hands folded on the belly inside wide sleeves."""),
    "dau-linh": dict(bieu=dict(thuong="dan-thuong", cuoi="dan-cuoi", gian="dan-gian", hoang="dan-hoang"), loai="nam-thuong", rieng=dict(rau=True, toc=(0.45, 0.85)), mat=5, da="#f4efe9", toc="#26262a", ao="#4a443e", vien="#d8cbb4", chop="duoi", sau=None, mai=0, rau=1, tay="hong", ta="""the leader of a band of beaten refugees, tough, tired, loyal. Hair black #26262a.
- On the HEAD: rough black hair combed back, a thick ragged full beard along the whole jaw as one shape with a jagged edge. The place for the mouth stays free. The ponytail itself is NOT on the head.
- BACK HAIR: only a short, bushy, uneven high ponytail tied with a rust-brown cloth.
- BODY: dark brown-grey open jacket #4a443e with torn sleeve ends over a beige crossed shirt #d8cbb4, dull-red sash, bandaged forearms, the jacket falls to the ankles. No blood. Both hands on the hips."""),
    "soi-do": dict(bieu=dict(thuong="hiep-thuong", cuoi="hiep-cuoi", gian="hiep-gian", hoang="hiep-hoang"), loai="my-nam", rieng=dict(toc=(0.5, 1.1), dau=(1.35, 1.9)), mat=0, da="#fbe6d8", toc="#9a2f38", ao="#ece6e2", vien="#7a2a30", chop=None, sau=(0.42, 0.9), mai=1, tay="hong", ta="""a hot-headed young wolf demon, loud and proud. Hair deep red #9a2f38 with one broad white streak in the fringe.
- On the HEAD: wild full volume, two big upright white-grey wolf ears on top of the hair with pale rose inside, one long lock on each side of the face. No human ear.
- BACK HAIR: long red hair in two or three thick pointed strands down to the waist.
- BODY: off-white crossed robe #ece6e2 over a dark red undershirt, white sash, black arm guards with a red plate. Both hands on the hips."""),
    "nguoi-ban": dict(bieu=dict(thuong="dan-thuong", cuoi="dan-cuoi", gian="dan-gian", hoang="dan-hoang"), loai="nam-thuong", rieng=dict(toc=(0.5, 0.9), dau=(1.3, 1.7)), mat=5, da="#f1e2d6", toc="#33333a", ao="#2f5f9a", vien="#b8954a", chop=None, sau=(0.2, 0.95), mai=1, tay="hong", ta="""the snobbish food seller of the sect canteen, looks down on poor customers. Hair charcoal black #33333a.
- On the HEAD: messy layered hair swept back from the forehead, loose pointed locks at both temples.
- BACK HAIR: shaggy, to just below the shoulders, uneven pointed tips.
- BODY: bright blue robe #2f5f9a closed over the chest, black skirt panels down to the ankles, grey-white fur collar on the shoulders, broad black belt with one antique-gold clasp, dark arm guards. Both hands on the hips."""),
    "nha-hoan": dict(bieu=dict(thuong="tuoi-tan-mac-dinh", cuoi="cuoi-tit-mat", gian="tuc-noi-gan", hoang="soc-trang-mat"), loai="nu-thuong", rieng=dict(so=(2.5, 2.85)), nen="#ff00ff", mat=1, da="#fdeee6", toc="#4fae96", ao="#8a3a4a", vien="#d9b978", chop="hai-bui", sau=(0.12, 0.8), mai=2, tay="truoc", ta="""the loyal maid and bodyguard, small, serious, easily worried. Hair sea green #4fae96.
- On the HEAD: straight full fringe, two big high buns made of coiled loops, small dark red flowers with leaves at both buns, one short braided loop behind the ear, thin tassel earring.
- BACK HAIR: short, gathered at the nape, two thin braids.
- BODY: long wine-red coat #8a3a4a with straw-yellow bands over a light blue-green skirt, narrow belt. No sword. Both hands clasped in front of the belly."""),
}
TROC = dict(troc=True, toc=(-0.02, 0.06), dau=(0.95, 1.15), mat=(0.8, 0.95), ma=(0.6, 0.85), cam=(0.42, 0.7))  # H là cả sọ; ước lượng, mẫu không có người trọc
for _ten, _v in VAI.items():  # "rieng": vai không vừa loại nào thì đổi vài khoảng số, phần còn lại theo loai
    if _v["chop"] == "troc":
        _v["rieng"] = TROC | _v.get("rieng", {})
    if "rieng" in _v:
        L.LOAI[_ten] = {**L.LOAI[_v["loai"]], "ten": _ten, "goc": _v["loai"], **_v["rieng"]}
        _v["loai"] = _ten
BIEU = ("thuong", "cuoi", "gian", "hoang")  # biểu cảm vai nào cũng phải có trước khi vào cảnh
GIAY, CAM = (1300, 2150), (520, 760)  # khung chung của mọi lớp và chỗ đặt cằm; đổi thì sửa cả Vai.tsx
NEN_LAP = (95, 143, 134)
TA_MAT = {  # dáng mặt từng loại, ghép vào mau-prompt.txt
    "mi-nhan": "an elegant beauty. Wide at the eyes, cheeks softly full down to the mouth, then a gentle curve into a small ROUNDED chin",
    "nu-thuong": "an ordinary cute woman, NOT a slim beauty. Soft round cheeks, widest at the eyes and still full beside the mouth, a short lower face and a small soft round chin",
    "ac-nu": "a dangerous beauty. Slim but not thin face, high cheekbones, cheeks full to the level of the mouth, a medium-small rounded chin",
    "lao-ba": "an elderly woman. Broad soft face, full slightly hanging cheeks, a wide round chin, two faint folds beside the nose, a large ear",
    "my-nam": "a handsome young man. Firm full cheeks down to the level of the mouth, then a short smooth curve into a medium-wide rounded chin",
    "nam-thuong": "an ordinary man of the people. Plain broad face, full cheeks, wide round jaw and a blunt chin",
    "ac-nam": "a middle-aged villain. Broad heavy face, almost as wide at the jaw as at the eyes, a strong square jaw with softly rounded corners",
    "lao-ong": "an old man. Broad full face with a wide soft jaw, the beard covers the chin and the lower cheeks",
}
CHINH = ("nhi-su-ty", "dai-su-huynh", "tieu-su-muoi", "nguyen-anh", "phan-dien")
NET = "#46424a"


def cong(ds, n=12):
    p = np.array(ds, float)
    t = np.linspace(0, 1, n, endpoint=False)[:, None]
    ra = []
    for i in range(len(p)):
        a, b, c, d = (p[(i + j) % len(p)] for j in (-1, 0, 1, 2))
        ra.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t**2 + (3 * b - a - 3 * c + d) * t**3))
    return [tuple(q) for q in np.concatenate(ra)]


def lop():
    im = Image.new("RGBA", (W, HH))
    return im, ImageDraw.Draw(im)


def mang(d, ds, mau, muot=True):
    q = cong(ds) if muot else ds
    d.polygon(q, fill=mau)
    d.line(q + q[:2], fill=NET, width=4)


def ve_dau(v, so):
    im, d = lop()
    E, R, cam = so["mat"] * H, so["dau"] * H, Y0 + H
    m, c = so["ma"] * H, so["cam"] * H
    X = lambda x: X0 + x
    chop, cao = v["chop"], so["toc"] * H
    vanh, dinh_non = R, cao
    if chop == "non":  # R và toc đo cái nón; tóc bên dưới cỡ thường
        R, cao = 1.4 * H, 0.3 * H
    xl = -0.1 * R
    mu = cao * {"bui": 0.72, "bui-cao": 0.72, "hai-bui": 0.78}.get(chop, 1)
    tron = lambda x, y, rx, ry, mau=v["toc"]: mang(d, [(X(x) + rx * np.cos(t), y + ry * np.sin(t)) for t in np.linspace(0, 2 * np.pi, 10, endpoint=False)], mau)
    dinh = Y0 - cao
    if chop in ("bui", "bui-cao"):
        r = (cao - mu) * 0.5 + 22
        tron(xl + R * 0.5, dinh + r, r * (1.25 if chop == "bui" else 1.9), r)
    if chop == "hai-bui":
        for x in (0.17, 0.83):
            tron(xl + R * x, dinh + 58, 56, 58)
    if chop != "troc":
        mang(d, [(X(xl + 0.03 * R), cam - 0.42 * H), (X(xl), Y0), (X(xl + 0.1 * R), Y0 - 0.62 * mu), (X(xl + 0.32 * R), Y0 - 0.95 * mu), (X(xl + 0.55 * R), Y0 - mu), (X(xl + 0.8 * R), Y0 - 0.82 * mu), (X(xl + 0.96 * R), Y0 - 0.4 * mu), (X(xl + R), Y0 + 0.04 * H), (X(xl + 0.98 * R), cam - 0.42 * H), (X(xl + 0.86 * R), cam - 0.2 * H), (X(0.9 * E), cam - 0.3 * H), (X(0.3 * E), cam - 0.5 * H)], v["toc"])
    if chop == "duoi":
        mang(d, [(X(xl + 0.5 * R), Y0 - mu + 6), (X(xl + 0.52 * R), Y0 - mu - 34), (X(xl + 0.7 * R), Y0 - mu - 26), (X(xl + 0.7 * R), Y0 - mu + 16)], "#c9a552", False)
    E0, E = E, E * (0.95 if chop == "troc" else 1)  # sọ trọc thu lại ở ngang tai
    mang(d, [(X(E - 4), cam - 0.42 * H), (X(E + 26), cam - 0.45 * H), (X(E + 48), cam - 0.38 * H), (X(E + 40), cam - 0.26 * H), (X(E + 6), cam - 0.21 * H)], v["da"])
    E = E0
    g1, g2 = 0.5 * E, 0.48 * E
    if chop == "non":  # nón, mũ rộng vành phủ khối tóc
        g = xl + 0.5 * R
        non = [(X(g - 0.5 * vanh), Y0 + 0.05 * H), (X(g - 0.06 * vanh), Y0 - dinh_non), (X(g + 0.06 * vanh), Y0 - dinh_non), (X(g + 0.5 * vanh), Y0 + 0.05 * H), (X(g), Y0 - 0.02 * H)]
        mang(d, non, v["non"], False)
    mang(d, [(X(0.45 * E), Y0), (X(0.14 * E), Y0 + 0.08 * H), (X(0.01 * E), cam - 0.6 * H), (X(0), cam - 0.42 * H), (X(0.4 * (g1 - m / 2)), cam - 0.27 * H), (X(g1 - m / 2), cam - 0.155 * H), (X(g2 - c / 2), cam - 0.08 * H), (X(0.46 * E - 0.24 * c), cam - 0.012 * H), (X(0.46 * E), cam), (X(0.46 * E + 0.24 * c), cam - 0.014 * H), (X(g2 + c / 2), cam - 0.08 * H), (X(g1 + m / 2), cam - 0.155 * H), (X(0.6 * E + 0.4 * (g1 + m / 2)), cam - 0.27 * H), (X(E), cam - 0.42 * H), (X(0.99 * E), cam - 0.62 * H), (X(0.84 * E), Y0 + 0.07 * H)], v["da"])
    if v["mai"]:  # tóc mai hai bên
        for x, s in ((-0.025 * E, -1), (1.0 * E, 1)):
            mang(d, [(X(x - 6 * s), Y0 + 0.1 * H), (X(x + 12 * s), Y0 + 0.4 * H), (X(x + 6 * s), cam - 0.02 * H), (X(x - 4 * s), Y0 + 0.45 * H)], v["toc"])
    if v["mai"] == 2:  # mái thưa
        for x in (0.2, 0.34, 0.66, 0.8):
            mang(d, [(X((x - 0.08) * E), Y0 + 0.03 * H), (X((x + 0.07) * E), Y0 + 0.03 * H), (X((x + 0.03) * E), Y0 + 0.2 * H), (X((x + 0.01) * E), Y0 + 0.26 * H)], v["toc"])
    if v.get("rau"):
        mang(d, [(X(0.06 * E), cam - 0.26 * H), (X(0.16 * E), cam - 0.02 * H), (X(0.3 * E), cam + 0.2 * H), (X(0.46 * E), cam + 0.55 * H), (X(0.62 * E), cam + 0.2 * H), (X(0.86 * E), cam - 0.02 * H), (X(0.97 * E), cam - 0.26 * H), (X(0.74 * E), cam - 0.1 * H), (X(0.46 * E), cam - 0.07 * H), (X(0.2 * E), cam - 0.1 * H)], v["toc"])
    return im


def ve_sau(v, so, cao_than):
    im, d = lop()
    if v["chop"] == "duoi":  # đuôi ngựa buộc cao, buông sau đầu
        R = so["dau"] * H
        X, y = lambda a: X0 + (a - 0.1) * R, Y0 - so["toc"] * H - 70
        mang(d, [(X(0.5), y + 130), (X(0.6), y + 20), (X(0.8), y), (X(1.04), y + 70), (X(1.2), y + 280), (X(1.18), y + 560), (X(1.0), y + 700), (X(1.03), y + 460), (X(0.9), y + 230)], v["toc"])
    if v["sau"]:
        dai, r = v["sau"]
        R, cam = so["dau"] * H, Y0 + H
        x, r2, y = X0 - 0.1 * R + 0.54 * R, r * R / 2, cam + dai * cao_than
        mang(d, [(x - 0.8 * r2, Y0 - 0.1 * H), (x, Y0 - 0.22 * H), (x + 0.8 * r2, Y0 - 0.1 * H), (x + r2, cam), (x + r2, y), (x + 0.6 * r2, y - 40), (x + 0.2 * r2, y + 6), (x - 0.25 * r2, y - 40), (x - 0.6 * r2, y + 6), (x - r2, y - 30), (x - r2, cam)], v["toc"])
    return im


def ve_than(v, so, cao_than):
    im, d = lop()
    R, cam, B = so["dau"] * H, Y0 + H, cao_than
    x = X0 + 0.54 * so["mat"] * H
    P = lambda a, b: (x + a * R, cam + b * B)
    va, ta, ga = so["vai"] / 2, so["tay"] / 2, so["vay"] / 2
    for s in (-0.17, 0.12):
        mang(d, [P(s - 0.13, 0.985), P(s - 0.05, 0.945), P(s + 0.12, 0.93), P(s + 0.14, 0.99), P(s, 1.0)], "#33333a")
    d.rectangle([*P(-0.13, -0.09), *P(0.13, 0.06)], fill=v["da"])
    mang(d, [P(-0.14, -0.03), P(-0.7 * va, 0.035), P(-va, 0.13), P(-0.86 * va, 0.3), P(-0.62 * va, 0.42), P(-0.8 * ga, 0.66), P(-ga, 0.86), P(-1.03 * ga, 0.95), P(0, 0.965), P(1.03 * ga, 0.95), P(ga, 0.86), P(0.8 * ga, 0.66), P(0.62 * va, 0.42), P(0.86 * va, 0.3), P(va, 0.13), P(0.7 * va, 0.035), P(0.14, -0.03)], v["ao"])
    mang(d, [P(-0.6 * va, 0.4), P(0.6 * va, 0.4), P(0.62 * va, 0.47), P(-0.62 * va, 0.47)], v["vien"], False)
    for s in (-1, 1):
        if v["tay"] == "hong":
            mang(d, [P(s * 0.72 * va, 0.05), P(s * va, 0.13), P(s * ta, 0.3), P(s * 0.98 * ta, 0.4), P(s * 0.8 * va, 0.46), P(s * 0.6 * va, 0.42), P(s * 0.82 * ta, 0.33), P(s * 0.74 * va, 0.22)], v["ao"])
            d.ellipse([*P(s * 0.62 * va - 0.05, 0.39), *P(s * 0.62 * va + 0.05, 0.46)], fill=v["da"], outline=NET, width=4)
        else:
            mang(d, [P(s * 0.72 * va, 0.05), P(s * va, 0.13), P(s * ta, 0.34), P(s * 0.92 * ta, 0.5), P(s * 0.5 * ta, 0.6), P(s * 0.12, 0.47), P(s * 0.1, 0.4), P(s * 0.6 * va, 0.33), P(s * 0.7 * va, 0.2)], v["ao"])
    if v["tay"] != "hong":
        d.ellipse([*P(-0.1, 0.385), *P(0.1, 0.475)], fill=v["da"], outline=NET, width=4)
    mang(d, [P(-0.15, -0.03), P(-0.05, -0.03), P(0.14, 0.34), P(0.04, 0.36)], v["vien"], False)
    mang(d, [P(0.05, -0.03), P(0.15, -0.03), P(-0.04, 0.38), P(-0.14, 0.36)], v["vien"], False)
    return im


def dung(ten):
    v = VAI[ten]
    dich = {k: L.giua(v["loai"], k) for k in L.GOI}
    so = dict(dich)
    for _ in range(6):  # đường cong phình hơn điểm neo: đo rồi bù cho tới khi đúng số
        dau = ve_dau({**v, "mai": 0, "rau": 0}, so)
        do, moc, _ = L.do_dau(dau, v["loai"])
        B = (dich["so"] - 1) * (moc[1] - moc[0])
        than = ve_than(v, so, B)
        do |= L.do_than(than, *moc, 0)
        for k in do:
            so[k] *= (dich[k] / do[k]) ** 0.8
    print("---", ten, L.LOAI[v["loai"]]["ten"])
    dat = L.in_ra(v["loai"], do)
    return dat, ve_sau(v, so, B), than, ve_dau(v, so), so


def bop_gau(than, bop):
    a = np.asarray(than.convert("RGBa")).astype(float)
    h, w = a.shape[:2]
    he = np.interp(np.arange(h) / h, [0.45, 0.82], [1, bop])
    x = np.arange(w) - w / 2
    for i in range(h):
        if he[i] < 1:
            a[i] = np.stack([np.interp(x / he[i], x, a[i, :, k], 0, 0) for k in range(4)], 1)
    return Image.fromarray(a.round().astype(np.uint8), "RGBa").convert("RGBA")


def lap(ten, dau, sau, than, mat=None, sat=0.03):
    """Lắp ba mảnh rời (ảnh thật hay khung đều được) theo chỗ đặt trong khung, phóng thân cho đúng số đầu, đo cả người. mat: ảnh mặt để thử, None nếu đầu đã có mặt."""
    v, k = VAI[ten], json.loads((RA / "khung.json").read_text(encoding="utf8"))[ten]
    do, (dinh, cam, R), (trai, E, cao) = L.do_dau(dau, v["loai"])
    if v.get("thang"):  # đầu chính diện: tóc mai cắt rời hai mép má, đo lại bề ngang ở hàng trên tai
        a = np.asarray(dau).astype(int)[round(cam - 0.6 * cao)]
        xs = np.nonzero((a[:, :3].min(1) > 150) & (a[:, 0] > a[:, 2] + 4) & (a[:, 3] > 200))[0]
        trai, E = xs[0], xs[-1] - xs[0]
        do["mat"] = E / cao
    if v["chop"] == "troc":  # H của đầu trọc là cả sọ; mặt chỉ chiếm phần dưới, lấy vậy cho bằng cỡ mặt vai khác
        cao *= 0.72
    ma = L.LOAI[v["loai"]]["ma"][0] * 1.01
    if "ma" in do and v["chop"] != "troc" and 1.001 < ma / do["ma"]:  # máy hay vẽ mặt thon hơn mẫu: nới ngang cả đầu tối đa 8%
        noi = min(1.08, ma / do["ma"])
        dau = dau.resize((round(dau.width * noi), dau.height), Image.LANCZOS)
        print(f"    nới ngang đầu {noi:.2f}")
        do = {k: x * (1 if k == "toc" else noi) for k, x in do.items()}
        R, trai, E = R * noi, trai * noi, E * noi
    f = 300 / cao  # mọi vai cùng cỡ mặt
    dau = dau.resize((round(dau.width * f), round(dau.height * f)), Image.LANCZOS)
    dinh, cam, R, trai, E, cao = (x * f for x in (dinh, cam, R, trai, E, cao))
    dich = L.giua(v["loai"], "so") * (cam - dinh) - (cam - dinh)  # từ cằm xuống đế giày
    than = than.crop(than.getbbox())
    to = dich / (than.height * (1 - sat) - L.co_ao(than))
    rong = than.width * to
    giua_vai = L.do_than(than.resize((round(rong), round(than.height * to)), Image.LANCZOS), dinh, cam, R, cam - (L.co_ao(than) + sat * than.height) * to)
    keo = min(1.12, max(1, L.LOAI[v["loai"]]["vai"][0] * 1.03 / giua_vai["vai"]))  # vai hẹp hơn mẫu: nới ngang tối đa 12%, hơn nữa thì phải vẽ lại
    than = than.resize((round(rong * keo), round(than.height * to)), Image.LANCZOS)
    y = cam - L.co_ao(than) - sat * than.height
    do |= L.do_than(than, dinh, cam, R, y)
    bop = max(0.9, min(1, L.LOAI[v["loai"]]["vay"][1] * 0.98 / do["vay"]))  # gấu áo xòe quá: bóp dần từ eo xuống tối đa 10%
    if bop < 1:
        than = bop_gau(than, bop)
        do |= L.do_than(than, dinh, cam, R, y)
    print("---", ten, f"thân phóng {to / f:.2f} so với đầu, nới ngang {keo:.2f}, bóp gấu {bop:.2f}")
    dat = L.in_ra(v["loai"], do)
    if v["chop"] != "troc":
        dat &= L.in_net("tóc", L.do_net(dau, R, True), L.NET_TOC)
    dat &= L.in_net("áo", L.do_net(than, R, False), L.NET_AO)
    X, Y = CAM
    cx = trai + (0.5 if v.get("thang") else 0.46) * E
    giay = lambda: Image.new("RGBA", GIAY)
    o = dict(sau=giay(), than=giay(), dau=giay(), mat=giay())
    if sau and k["sau"]:
        a, b, c, e = (z * R for z in k["sau"])
        if v.get("thang"):  # tóc sau nằm giữa đầu
            a, c = (a - c) / 2, (c - a) / 2
        o["sau"].alpha_composite(sau.crop(sau.getbbox()).resize((round(c - a), round(e - b)), Image.LANCZOS), (round(X + a), round(Y + b)))
    o["than"].alpha_composite(than, (round(X + (0 if v.get("thang") else k["than"] * R) - than.width / 2), round(Y + y - cam)))
    o["dau"].alpha_composite(dau, (round(X - cx), round(Y - cam)))
    khung_mat = L.o_mat(X - cx + trai, Y + (28 if v["chop"] == "troc" else 0), E * (0.9 if v["chop"] == "troc" else 1), cao)  # đầu trọc: hạ mặt cho lông mày khỏi đè chỏm tóc
    if mat:
        kieu = "chuan" if v["mat"] is None else "ve"  # mặt tự vẽ phủ cả khuôn mặt, không cắt sát nét
        mat = mat if kieu == "chuan" else mat.crop(mat.getbbox())
        x, y_mat, w, h = (round(z) for z in L.vua_o(khung_mat[kieu], mat.width / mat.height))
        o["mat"].alpha_composite(mat.resize((w, h), Image.LANCZOS), (x, y_mat))
    o = lop_them(ten, o, X, Y, X - cx + trai, E)
    im = Image.new("RGBA", GIAY, NEN_LAP)
    for x in o.values():
        im.alpha_composite(x)
    for ten_lop, x in o.items():  # chạm mép là hình đã bị xén
        h = x.getbbox()
        if h and (h[0] == 0 or h[1] == 0 or h[2] == GIAY[0] or h[3] == GIAY[1]):
            print("HỎNG ", f"lớp {ten_lop} chạm mép khung {GIAY}, hình bị xén: nới GIAY, CAM")
            dat = False
    h = o["than"].getbbox()
    neo = dict(loai=L.LOAI[v["loai"]].get("goc", v["loai"]), bieu=v["bieu"], dinh=round(Y - (cam - dinh)), dat=h[3], trai=h[0], phai=h[2], mat=khung_mat)
    return dat, im, o, neo


def lop_them(ten, o, X, Y, trai, E):
    """Lớp phụ vẽ riêng: `<vai>-canh.png` (cánh, sau cùng), `<vai>-mang.png` (mạng che, trên mặt). Trả các lớp theo thứ tự dưới lên."""
    canh, mang = (THU / f"{ten}-{k}.png" for k in ("canh", "mang"))
    ra = {}
    if canh.exists():  # ảnh có hai cánh, gốc ở mép phải; mặt nhìn trái nên lưng ở bên phải: lật lại
        ra["canh"] = Image.new("RGBA", GIAY)
        im = Image.open(canh).convert("RGBA")
        tren, duoi = (im.crop(h) for _, h in sorted(L.manh(im), key=lambda m: m[1][1]))
        def dan(c, f, x, y, lat, len_tren):  # (x, y) là gốc cánh
            c = c.resize((round(c.width * f), round(c.height * f)), Image.LANCZOS)
            c = c.transpose(Image.FLIP_LEFT_RIGHT) if lat else c
            ra["canh"].alpha_composite(c, (round(x if lat else x - c.width), round(y - c.height if len_tren else y)))
        dan(tren, 0.45, X - 60, Y + 90, False, True)  # cánh bên kia, chỉ ló đầu cánh
        dan(duoi, 0.7, X + 110, Y + 190, True, False)
        dan(tren, 0.66, X + 40, Y + 130, True, True)
    ra |= {k: o[k] for k in ("sau", "than", "dau", "mat")}
    if mang.exists():  # mép trên ngay dưới mắt, rộng hơn mặt một chút, mờ để thấy miệng
        c = Image.open(mang).convert("RGBA")
        c = c.crop(c.getbbox())
        w = 1.08 * E
        c = c.resize((round(w), round(c.height * w / c.width)), Image.LANCZOS)
        c.putalpha(c.getchannel("A").point(lambda a: round(a * 0.82)))
        ra["mang"] = Image.new("RGBA", GIAY)
        ra["mang"].alpha_composite(c, (round(trai - 0.04 * E), round(Y - 142)))
    return ra


def mat_thu(ten):
    o = VAI[ten]["mat"]
    if o is None:
        return Image.open(O.parent / "mat-ve/nu-lanh/nu-lanh-nhat-1.png").convert("RGBA")
    return Image.open(THU / "mat-thu-loai.png").convert("RGBA").crop((o * 400, 0, o * 400 + 400, 300))


def mot(ten):
    if ten not in VAI:
        sys.exit(f"chưa có vai '{ten}' trong VAI. Có: {', '.join(VAI)}")
    return VAI[ten]


def kiem(ten, dau=None, xuat=False):
    v = mot(ten)
    im = Image.open(THU / f"{ten}.png").convert("RGBA")
    ds = [im.crop(h) for _, h in L.manh(im)]
    can = 3 if v["sau"] or v["chop"] == "duoi" else 2
    if len(ds) != can:
        print(f"HỎNG cần đúng {can} mảnh rời ({'đầu, tóc sau, thân' if can == 3 else 'đầu, thân'}), ảnh có {len(ds)}")
        return False
    rieng = Image.open(dau).convert("RGBA") if dau else None
    if rieng and np.asarray(rieng)[0, 0, 3] > 0:
        print("HỎNG ảnh đầu còn nền, tách bằng tach-nen.py trước")
        return False
    co_mat = dau and "-mat" in Path(dau).stem
    dat, ra, o, neo = lap(ten, rieng or ds[0], ds[1] if can == 3 else None, ds[-1], None if co_mat else mat_thu(ten))
    ra.convert("RGB").save(THU / f"{ten}-lap.png")
    print("ảnh ghép:", THU / f"{ten}-lap.png")
    if xuat:
        kho_mat = json.loads((O.parent / "mat-ti-le.json").read_text(encoding="utf8"))
        bieu = v.get("bieu") if isinstance(v.get("bieu"), dict) else {}
        if thieu := [b for b in BIEU if b not in bieu] + [m for m in bieu.values() if m not in kho_mat]:
            sys.exit(f"hồ sơ {ten} chưa đủ: thiếu {thieu}. Mỗi vai cần {BIEU}, mặt phải có trong mat-ti-le.json (mieng.py ghi)")
        if co_mat:
            sys.exit("xuất cần đầu trống, không phải đầu có mặt")
        ghi(ten, {k: o[k] for k in o if k != "mat" and o[k].getbbox()}, neo)
    return dat


def ghi(ten, lop_anh, neo=None):
    LOP.mkdir(parents=True, exist_ok=True)
    for k, x in lop_anh.items():
        x.save(LOP / f"{ten}-{k}.png", optimize=True)
    if neo:
        j = LOP / "neo.json"
        d = json.loads(j.read_text(encoding="utf8")) if j.exists() else {}
        d[ten] = {k: x for k, x in d.get(ten, {}).items() if k in ("goc", "dang")} | neo  # xuất lại không mất các góc đã thêm
        j.write_text(json.dumps(d, indent=1), encoding="utf8")
    print("đã xuất", ten, list(lop_anh), "vào", LOP, "| còn dòng HỎNG ở trên thì vẽ lại, hoặc nói rõ với người dùng vì sao chấp nhận")


def them_dang(ten, dang, anh):
    mot(ten)
    if not (LOP / f"{ten}-dau.png").exists():
        sys.exit(f"chạy xuat {ten} trước")
    than = Image.open(anh).convert("RGBA")
    if np.asarray(than)[0, 0, 3] > 0:
        sys.exit("ảnh thân còn nền, tách bằng tach-nen.py trước")
    dat, _, o, _ = lap(ten, Image.open(LOP / f"{ten}-dau.png").convert("RGBA"), None, than)
    ghi(ten, {f"than-{dang}": o["than"]})
    return dat


def them_goc(ten, goc, anh):  # đầu ở góc khác, tính lại ô mặt cho đúng đầu đó
    v = mot(ten)
    j = LOP / "neo.json"
    neo = json.loads(j.read_text(encoding="utf8"))
    if ten not in neo:
        sys.exit(f"chạy xuat {ten} trước")
    dau = Image.open(anh).convert("RGBA")
    if np.asarray(dau)[0, 0, 3] > 0:
        sys.exit("ảnh đầu còn nền, tách bằng tach-nen.py trước")
    _, (_, cam, _), (trai, E, cao) = L.do_dau(dau, v["loai"])
    f = 300 / cao
    dau = dau.resize((round(dau.width * f), round(dau.height * f)), Image.LANCZOS)
    x0, y0 = CAM[0] - (trai + (0.5 if goc == "chinh-dien" else 0.46) * E) * f, CAM[1] - cam * f
    giay = Image.new("RGBA", GIAY)
    giay.alpha_composite(dau, (round(x0), round(y0)))
    neo[ten].setdefault("goc", {})[goc] = None if goc == "nghieng" else L.o_mat(x0 + trai * f, CAM[1], E * f, 300)
    ghi(ten, {f"dau-{goc}": giay}, neo[ten])


def don(ten):  # đơn đặt hình: ảnh đính kèm và prompt, dán thẳng vào ChatGPT hoặc Gemini, hoặc giao nho-ve.sh
    v = mot(ten)
    if "ta" not in v:
        sys.exit(f"vai {ten} chưa có 'ta': tả nhân vật bằng tiếng Anh, chép cách viết của ba-chu-quan")
    cam_mau = ("green", "jade", "teal") if nen_vai(v) == "#00ff00" else ("pink", "magenta")  # màu gần nền thì tách nền xong thành xám
    if trung := [m for m in cam_mau if m in v["ta"].lower()]:
        sys.exit(f"'ta' có màu {trung} trùng nền {nen_vai(v)}: đổi màu món đó, hoặc đổi màu áo chính để lệnh chọn nền khác")
    dau = "HEAD WITH THE HAIR THAT GROWS ON TOP: face, ear, fringe, crown of the head, bun or knot, ornaments and one or two loose locks. No long hair hanging down behind it, no neck."
    sau = "BACK HAIR alone: the hair that falls behind the head and back, one complete loose piece, also drawn where the head will cover it. No skin, no ear, no ornament. Darker than the hair on top, because it lies in the shade."
    than = "BODY without head and without hair. At the top a very short, wide skin-coloured neck rises from the layered collar."
    if v["chop"] == "troc":
        dau = "BALD HEAD: face, ear and a smooth round skull, all skin. No hair, no hat, no neck."
    ds = [dau, sau, than] if v["sau"] or v["chop"] == "duoi" else [dau, than]
    chu = (RA / "mau-prompt.txt").read_text(encoding="utf8").format(
        so_manh={2: "TWO", 3: "THREE"}[len(ds)], cac_manh="\n".join(f"{i}. {x}" for i, x in enumerate(ds, 1)),
        mat=v.get("ta_mat") or TA_MAT[L.LOAI[v["loai"]].get("goc", v["loai"])], da=v["da"], ta=v["ta"], nen={"#ff00ff": "magenta #ff00ff", "#00ff00": "green #00ff00"}[nen_vai(v)])
    if v["chop"] == "troc":
        chu = re.sub(r"^HAIR, .*?\n\n", "", chu, flags=re.S | re.M).replace("the hair bulges out behind the ear on the right", "the skull is round behind the ear on the right")
    d = O.parents[2] / "out/dat-hinh" / ten
    d.mkdir(parents=True, exist_ok=True)
    (d / "prompt.txt").write_text(chu, encoding="utf8")
    Image.open(RA / f"{ten}.png").save(d / "1-dinh-kem.png")
    Image.open(RA / "mau-net.png").save(d / "2-dinh-kem.png")
    print("đơn đặt hình:", d)


DON = """Create one landscape 3:2 picture: EXACTLY {so} separate paper-doll parts of one character for our 2D xianxia web cartoon, side by side, with clear empty space between them. Nothing touches the edge.

IMAGE 1 is the layout guide: copy position, size, pose and outline of each part. It is flat on purpose, replace it with a finished drawing.
IMAGE 2 is the sample from our own series (small, blurry stills): redraw THIS character clean and sharp. Leave out its background, face, other people and all lettering.
IMAGE 3 is a finished character of the series: match its line and its amount of detail, not its clothes.
IMAGE 4 shows finished hands of the series, enlarged: draw the hands like these.

Theo mẫu ở IMAGE 2:
- Giảm nhẹ độ bão hòa màu.
- Giảm tương phản giữa vùng sáng và vùng tối.
- Giảm độ dày nét viền.
- Giữ phần lớn chi tiết theo mẫu.

THE PARTS, left to right. I stack them like paper dolls.
{manh}

The face is COMPLETELY EMPTY: no eyes, eyebrows, nose, mouth or blush. Skin {da}. Head three-quarters to the left. FACE SHAPE, copy the width and the outline of the cheeks and chin exactly from IMAGE 1, not slimmer: {mat}. The hair must not cover the sides of the face.
COLLAR: the two crossed bands in IMAGE 1 are only a marker. Draw a normal robe collar: the left side of the robe closes over the right side in ONE diagonal band that ends in the belt or sash. No X shape.

HANDS, draw them with special care. In IMAGE 1 the hands are only round place markers: keep their position, not their shape. {tay} Exactly TWO hands. Each hand has four fingers and one thumb, never more; fingers hidden behind the other hand or inside the sleeve are simply not drawn. The fingers lie close together, clearly separated by thin tapered lines, slim, with soft rounded tips, all bending the same natural way. Each hand is about half as wide as the face is high at most, comes straight out of its own sleeve, and the wrist joins the arm without a gap. No fused fingers, no extra fingers, no mitten, no claw, no long nails, no object in the hands.

DIFFERENT from the sample (where they disagree, this text wins): {ta}

BACKGROUND: fully transparent PNG. If you cannot make it transparent: one perfectly flat solid {nen}, also between the strands. No shadow, ground, glow, text or watermark.
"""


TAY = {  # tả tay theo kiểu tay của khung, và chỗ cắt bàn tay mẫu từ thu/phu-2/<vai>.png
    "truoc": ("Pose: both hands rest folded in front of the belly, one hand lies loosely over the other; the front hand shows its back and four fingers, of the rear hand only a few finger tips are visible.", [("hong-y", (1170, 395, 1320, 505))]),
    "hong": ("Pose: one hand on each side of the waist, resting on the belt, seen from the back: four fingers point forward toward the buckle, the thumb is behind the waist and hidden or shows only its tip. The two hands mirror each other.", [("toc-bac", (1350, 280, 1600, 390))]),
}


def ref_tay(kieu):
    anh = []
    for ten, hop in TAY[kieu][1]:
        im = Image.open(THU / f"{ten}.png").convert("RGBA").crop(hop)
        nen = Image.new("RGBA", im.size, "white")
        nen.alpha_composite(im)
        anh.append(nen.convert("RGB").resize((round(im.width * 600 / im.height), 600), Image.LANCZOS))
    B, x = Image.new("RGB", (sum(a.width + 20 for a in anh) - 20, 600), "white"), 0
    for a in anh:
        B.paste(a, (x, 0))
        x += a.width + 20
    return B


def cat_ref(ten):  # ghép các khung mẫu của vai thành một ảnh ref, tọa độ cắt (khung 640x360) ở ref-mau.json
    import subprocess
    tam = O.parents[2] / "out/tam/ref"
    tam.mkdir(parents=True, exist_ok=True)
    anh = []
    for ma, hop in json.loads((O / "ref-mau.json").read_text(encoding="utf8"))[ten]:
        (v, t), p = ma.split("-"), tam / f"{ma}.png"
        if not p.exists():
            subprocess.run(["ffmpeg", "-v", "error", "-ss", t, "-i", str(O.parents[2] / f"videoexample_{v}.mp4"), "-frames:v", "1", "-y", str(p)], check=True)
        im = Image.open(p).convert("RGB").crop(hop)
        anh.append(im.resize((round(im.width * 900 / im.height), 900), Image.LANCZOS))
    B, x = Image.new("RGB", (sum(a.width + 20 for a in anh) - 20, 900), "white"), 0
    for a in anh:
        B.paste(a, (x, 0))
        x += a.width + 20
    return B


def goi(ds):  # gói cho người dùng tự vẽ: 1 khung, 2 khung mẫu cắt từ phim, 3 nét chuẩn, prompt
    ra = O.parents[2] / "out/nhan-vat-can-ve"
    ra.mkdir(parents=True, exist_ok=True)
    for ten in ds:
        v = mot(ten)
        ve(ten)
        cu = [p for p in ra.glob(f"[0-9][0-9]-{ten}") if p.is_dir()]
        so = max([int(p.name[:2]) for p in ra.glob("[0-9][0-9]-*")] or [0]) + 1
        d = cu[0] if cu else ra / f"{so:02d}-{ten}"
        d.mkdir(exist_ok=True)
        for p in list(d.glob("xem-mau*")) + list(d.glob("2-ref-net.png")):  # gói kiểu trước
            (d / "cu").mkdir(exist_ok=True)
            p.replace(d / "cu" / p.name)
        dau = "BALD HEAD: face, ear, round skull and the few tufts named below. No neck." if v["chop"] == "troc" else "HEAD with the hair, hat and ornaments that sit on top, and one or two loose locks. No long hair hanging behind it, no neck."
        sau = "BACK HAIR alone: the hair that falls behind the head, one complete loose piece, also drawn where the head will cover it. No skin, no ornament. A little darker."
        than = "BODY without head and without hair, down to the shoes. At the top a very short, wide skin-coloured neck rises from the collar."
        cac = [dau, sau, than] if v["sau"] or v["chop"] == "duoi" else [dau, than]
        nen = {"#ff00ff": "magenta #ff00ff", "#00ff00": "green #00ff00"}[nen_vai(v)]
        (d / "prompt.txt").write_text(DON.format(so={2: "TWO", 3: "THREE"}[len(cac)], manh="\n".join(f"{i}. {x}" for i, x in enumerate(cac, 1)), da=v["da"], mat=TA_MAT[L.LOAI[v["loai"]].get("goc", v["loai"])], tay=TAY[v["tay"]][0], ta=v["ta"], nen=nen), encoding="utf8")
        Image.open(RA / f"{ten}.png").save(d / "1-hinh-dang.png")
        cat_ref(ten).save(d / "2-ref-mau.png")
        Image.open(RA / "mau-net.png").save(d / "3-ref-net.png")
        ref_tay(v["tay"]).save(d / "4-ref-tay.png")
        print("gói:", d)


def to(ten_to, ds):  # mỗi vai một cột: đầu ở trên, thân dưới bên trái, tóc sau dưới bên phải
    manh = []
    for ten in ds:
        mot(ten)
        ve(ten)
        _, sau, than, dau, _ = dung(ten)
        manh.append([x.crop(x.getbbox()) if x.getbbox() else None for x in (dau, than, sau)])
    cot = 1536 // len(ds)
    k = min([940 / (max(d.height for d, *_ in manh) + max(t.height for _, t, _ in manh))] + [(cot - 60) / (t.width + (s.width if s else 0)) for _, t, s in manh])
    nen_to = "#ff00ff" if any(nen_vai(VAI[t]) == "#ff00ff" for t in ds) else "#00ff00"
    N = Image.new("RGBA", (1536, 1024), nen_to)
    y2 = 28 + round(max(d.height for d, *_ in manh) * k) + 26
    nho = lambda x: x.resize((round(x.width * k), round(x.height * k)), Image.LANCZOS)
    for i, (d, t, s) in enumerate(manh):
        d, t, s = nho(d), nho(t), nho(s) if s else None
        ho = (cot - t.width - (s.width if s else 0)) // (3 if s else 2)
        N.alpha_composite(d, (i * cot + (cot - d.width) // 2, y2 - 26 - d.height))
        N.alpha_composite(t, (i * cot + ho, y2))
        if s:
            N.alpha_composite(s, (i * cot + 2 * ho + t.width, y2))
    ta = []
    for c, ten, (_, _, s) in zip("LEFT MIDDLE RIGHT".split(), ds, manh):
        v = VAI[ten]
        ta.append(f"""{c} COLUMN, {3 if s else 2} parts: HEAD on top, BODY below{" and BACK HAIR to the right of the body" if s else " (no separate back hair)"}. Face shape: {TA_MAT[L.LOAI[v["loai"]].get("goc", v["loai"])]}. Skin {v["da"]}. {v["ta"]}""")
    p = (RA / "mau-prompt.txt").read_text(encoding="utf8").replace("\r\n", "\n")
    p = p.replace("It shows EXACTLY {so_manh} separate paper-doll parts of one character, side by side, with clear empty space between them.", "It shows the separate paper-doll parts of THREE DIFFERENT characters, one character per column, with clear empty space between all parts. EXACTLY {so_manh} parts in the whole picture.")
    a, b = p.index("THE PARTS, left to right"), p.index("FACE SHAPE,")
    p = p[:a] + """THE PARTS. I stack them like paper dolls, so no part may touch another one.
- HEAD WITH THE HAIR THAT GROWS ON TOP: face, ear, fringe, crown of the head, bun or knot, ornaments and loose locks. No long hair hanging down behind it, no neck.
- BODY without head and without hair. At the top a very short, wide skin-coloured neck rises from the layered collar.
- BACK HAIR, only where named: the hair that falls behind the head and back, one complete loose piece. No skin, no ornament. A little darker than the hair on top.

""" + p[b:]
    p = p.replace("{so_manh}", str(sum(3 if s else 2 for *_, s in manh))).replace("{mat}", "described per character below").replace(" Skin {da}, a well-drawn ear.", " A simple ear.").replace("{ta}", "\n\n".join(["THREE characters, clearly different from each other."] + ta)).replace("{nen}", nen_to)
    assert "{" not in p, re.findall(r"\{\w+\}", p)
    d = O.parent.parent.parent / "out" / "dat-hinh" / ten_to
    d.mkdir(parents=True, exist_ok=True)
    (d / "prompt.txt").write_text(p, encoding="utf8", newline="\n")
    N.convert("RGB").save(d / "1-dinh-kem.png")
    Image.open(RA / "mau-net.png").save(d / "2-dinh-kem.png")
    print("đơn đặt hình:", d)


def tach_to(anh, ds):
    im = Image.open(anh).convert("RGBA")
    assert np.asarray(im)[0, 0, 3] == 0, "ảnh còn nền, tách bằng tach-nen.py trước"
    a, cot = np.asarray(im), im.width / len(ds)
    cua = [[] for _ in ds]
    for m, h in L.manh(im):
        cua[min(len(ds) - 1, int((h[0] + h[2]) / 2 // cot))].append((m, h))
    for ten, c in zip(ds, cua):
        v = VAI[ten]
        can = 3 if v["sau"] or v["chop"] == "duoi" else 2
        if len(c) != can:
            print(f"HỎNG {ten}: cần {can} mảnh, thấy {len(c)}")
            continue
        c.sort(key=lambda x: x[1][1])
        dau, duoi = c[0], sorted(c[1:], key=lambda x: x[1][0])
        rong = []
        for m, h in [dau, *duoi[1:], duoi[0]]:  # kiem cần: đầu, tóc sau, thân
            rong.append(Image.fromarray(np.dstack([a[..., :3], a[..., 3] * m]).astype(np.uint8)).crop(h))
        ra = Image.new("RGBA", (sum(x.width for x in rong) + 40 * (can + 1), max(x.height for x in rong) + 80))
        x = 40
        for g in rong:
            ra.alpha_composite(g, (x, 40))
            x += g.width + 40
        ra.save(THU / f"{ten}.png")
        print("đã chia", ten)


def nen_vai(v):  # áo ngả xanh lá, lam lục thì nền hồng tím, còn lại nền xanh lá
    if v.get("nen"):  # tóc trùng nền thì chọn tay
        return v["nen"]
    r, g, b = (int(v["ao"][i : i + 2], 16) for i in (1, 3, 5))
    return "#ff00ff" if g >= r and g >= b - 6 else "#00ff00"


def ve(chi=None):
    hang, dat = [], True
    j = RA / "khung.json"
    cho = json.loads(j.read_text(encoding="utf8")) if j.exists() else {}
    for ten in [chi] if chi else VAI:
        ok, sau, than, dau, so = dung(ten)
        dat &= ok
        R, xc, cam = so["dau"] * H, X0 + 0.46 * so["mat"] * H, Y0 + H
        s = sau.getbbox()
        cho[ten] = dict(sau=s and [(s[0] - xc) / R, (s[1] - cam) / R, (s[2] - xc) / R, (s[3] - cam) / R], than=0.08 * so["mat"] * H / R)
        hang.append((ten, sau, than, dau))
    j.write_text(json.dumps(cho, indent=1), encoding="utf8")
    B = Image.new("RGBA", (320 * len(hang), 760), "#5f8f86")
    for i, (ten, *g) in enumerate(hang):
        sau, than, dau = (x.crop(x.getbbox()) if x.getbbox() else None for x in g)
        if chi or ten in CHINH:
            ds = [x for x in (dau, sau, than) if x]
            k = min((1536 - 60 * (len(ds) + 1)) / sum(x.width for x in ds), 940 / max(x.height for x in ds))
            nen = Image.new("RGBA", (1536, 1024), nen_vai(VAI[ten]))
            ho = (1536 - sum(x.width for x in ds) * k) / (len(ds) + 1)
            x = ho
            for m in ds:
                m = m.resize((round(m.width * k), round(m.height * k)), Image.LANCZOS)
                nen.alpha_composite(m, (round(x), 42))
                x += m.width + ho
            nen.convert("RGB").save(RA / f"{ten}.png")
        rieng = ten == "nhi-su-ty"
        ok, im, *_ = lap(ten, D.gan_mat(D.ve()) if rieng else g[2], sau, than, None if rieng else mat_thu(ten))
        dat &= ok
        khac = Image.fromarray((np.asarray(im.convert("RGB")).astype(int) - (95, 143, 134)).any(2))
        o = im.crop(khac.getbbox())
        o = o.resize((round(o.width * 0.44), round(o.height * 0.44)), Image.LANCZOS)
        B.paste(o, (i * 320 + 160 - o.width // 2, 745 - o.height))
    if not chi:
        B.convert("RGB").save(RA / "bang-loai.png")
    assert dat, "có khung chưa đạt tiêu chí loại"


if __name__ == "__main__":
    lenh, *b = sys.argv[1:] or ["het"]
    if lenh == "het":
        ve()
    elif lenh == "ve" and len(b) == 1:
        mot(b[0])
        ve(b[0])
        don(b[0])
    elif lenh in ("kiem", "xuat") and len(b) in (1, 2):
        sys.exit(not kiem(*b, xuat=lenh == "xuat"))
    elif lenh == "dang" and len(b) == 3:
        sys.exit(not them_dang(*b))
    elif lenh == "goi" and b:
        goi(b)
    elif lenh == "to" and len(b) == 4:
        to(b[0], b[1:])
    elif lenh == "tach-to" and len(b) == 4:
        tach_to(b[0], b[1:])
    elif lenh == "goc" and len(b) == 3:
        them_goc(*b)
    else:
        sys.exit(__doc__)
