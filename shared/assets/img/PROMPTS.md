# Ảnh cắt giấy dùng chung (tạo bằng ChatGPT, bộ đầu cho video 0001)

Cách làm: mỗi ảnh một lượt chat (hoặc nhiều ảnh trong cùng một cuộc chat để giữ phong cách). Dán **Phong cách chung** rồi dán dòng **Vật** của ảnh đó. Tải về dạng PNG, đặt đúng tên file vào thư mục này (`shared/assets/img/`), rồi thêm mục vào `../catalog.json`. Studio tự nạp lại, cảnh dùng ảnh thay mảnh giấy tạm. Ảnh nào chưa có thì video vẫn chạy với mảnh giấy ghi tên.

Lưu ý: lượt đầu ChatGPT có lúc vẽ người cầm vật. Thêm "object only, no people, no hands" nếu ảnh ra người, và soát cả bộ trước khi dùng.

- Nền trong suốt cho mọi vật. Riêng `ngo-lang.png` là nền cảnh 16:9 kín khung.
- Không chữ, không số, không logo trên ảnh. Chữ và số liệu do video tự đặt.
- Ảnh do AI tạo: ghi trong `assets/SOURCES.md` của video dùng ảnh để bật nhãn khi đăng.
- Ảnh hỏng hoặc lệch phong cách: tạo lại, ghi đè cùng tên.

## Phong cách chung (dán đầu mỗi prompt)

```text
Handmade paper cut-out collage illustration. Layered craft paper with visible fibre texture, slightly rough cut edges with a thin off-white paper border, soft drop shadow under each layer, flat shapes, no gradients, no black ink outlines. Muted palette only: brick red #A83436, slate blue #2C5EB1, pale blue #92A5C1, warm paper beige #E9E0CF, ivory #F4EFE3, charcoal #26282D, light field green #A5D7A9, leaf green #4E8A5C, mustard #C29A22. Absolutely no text, letters, numbers, logos, flags or state emblems. Single object only, no people, no hands. Single subject, centered, three-quarter front view, generous empty margin, transparent background, PNG.
```

## Ưu tiên 1: dùng nhiều nhất

| File | Khổ | Vật (dán sau phong cách chung) |
|---|---|---|
| `so-do.png` | 1:1 | A closed red booklet like a land-use certificate, plain red paper cover with a simple ivory rectangle in the middle, slightly tilted, no emblem, no writing. |
| `nha-lang.png` | 1:1 | A small Vietnamese rural house, one storey, tiled charcoal roof, ivory walls, slate blue door and window, a little porch. |
| `to-tra-gia.png` | 4:3 | A blank torn ivory paper note pinned with a small mustard pin, used as a price slip, nothing written on it. |
| `cay-ca-phe.png` | 3:4 | A mature coffee shrub with dense leaf-green leaves and clusters of brick red coffee cherries. |
| `bau-ca-phe.png` | 3:4 | A young coffee seedling in a small black plastic nursery bag of soil, four to six leaves. |
| `may-bom.png` | 1:1 | A small farm water pump with a slate blue engine body and a coiled hose spraying a little water. |
| `manh-dat.png` | 5:2 | A top-down patch of farmland cut from paper: rectangular plot of light field green with rows, a beige dirt edge, seen from above, wide format. |
| `ro-day.png` | 1:1 | A round woven bamboo basket full of brick red coffee cherries. |
| `ro-trong.png` | 1:1 | The same round woven bamboo basket, empty. |
| `tien-xu.png` | 1:1 | A stack of three mustard paper coins, plain faces with no symbols. |
| `tui-tien.png` | 1:1 | A tied beige cloth money bag, slightly bulging, plain with no symbols. |
| `kinh-lup.png` | 1:1 | A magnifying glass with a charcoal handle and pale blue lens. |

## Ưu tiên 2: cảnh làng, vườn, ngân hàng

| File | Khổ | Vật |
|---|---|---|
| `ngo-lang.png` | 16:9, nền kín | A Vietnamese village lane background, wide shot: low walls, bamboo, a gate on the left side, dirt path running along the bottom third, sky pale blue, leave the lower middle open for characters, no people. Full-bleed background, no transparency. |
| `nha-bac.png` | 1:1 | An older Vietnamese village house with a wooden double door at the front, tiled roof, a potted plant beside the door. |
| `khoa.png` | 1:1 | A mustard padlock hanging closed. |
| `vali.png` | 1:1 | A small slate blue travel suitcase with a handle. |
| `ve-xe.png` | 4:3 | A blank ivory bus ticket stub with a torn perforated edge, no writing. |
| `manh-rau.png` | 5:3 | A small vegetable plot with rows of leafy greens on beige soil, seen from a low three-quarter angle. |
| `quay-ngan-hang.png` | 4:3 | A plain bank counter desk with a glass partition and a small bell, ivory and slate blue, no logo. |
| `dien-thoai.png` | 9:16 | A charcoal smartphone seen from the front with a blank pale ivory screen. |
| `con-dau.png` | 1:1 | A round wooden rubber stamp with a brick red ink pad. |
| `vuon-kho.png` | 4:3 | A dry garden patch: cracked beige soil, a few drooping pale green plants. |
| `gieng.png` | 1:1 | A round village well made of stacked brick red bricks, with a wooden crossbar and a hanging bucket. |
| `co-dai.png` | 4:3 | An unused overgrown plot: tall wild grass tufts on beige soil. |
| `thi-tran.png` | 4:3 | A small cluster of town shophouses, two or three storeys, ivory and pale blue facades, seen from the front. |
| `hop-dong.png` | 3:4 | Two sheets of ivory paper stapled together with two small brick red signature marks at the bottom, no readable text, lines of grey bars instead of writing. |
| `bien-ban.png` | 3:4 | A single ivory paper sheet with grey bars instead of writing and two red thumbprint marks at the bottom. |
| `cay-ngan-ngay.png` | 4:3 | Short-season crops: a neat row of young corn and leafy vegetables. |
| `lich.png` | 3:4 | A tear-off wall calendar block, blank pages, a brick red top binding, no numbers. |
| `dong-ho.png` | 1:1 | A round mustard alarm clock with two bells, plain face with only tick marks. |

## Ưu tiên 3: giấy tờ, ý niệm, cảnh kết

| File | Khổ | Vật |
|---|---|---|
| `so-do-mo.png` | 4:3 | The same red booklet opened flat: left page a hand-drawn parcel map with a green plot and a thick boundary line, right page grey bars instead of writing. |
| `tin-rao.png` | 3:4 | A torn newspaper classifieds clipping with a small house drawing and grey bars instead of text. |
| `xap-giay.png` | 1:1 | A stack of old yellowed paper documents tied with a string. |
| `to-danh-sach.png` | 3:4 | An ivory checklist paper with five empty square checkboxes and grey bars instead of writing. |
| `so-tay-luat.png` | 1:1 | A thick closed rule book with a slate blue cover and a ribbon bookmark, no title. |
| `bua.png` | 1:1 | A wooden judge's gavel resting on a small round block. |
| `but-muc.png` | 1:1 | A fountain pen drawing a single brick red ink line. |
| `huy-chuong.png` | 1:1 | A mustard medal on a slate blue ribbon, plain face with no symbols. |
| `so-ghi-chep.png` | 3:4 | A researcher's clipboard with an ivory survey sheet, grey bars instead of text. |
| `phieu-khao-sat.png` | 3:4 | A household survey form on a clipboard, grey bars and tick boxes, no text. |
| `canh-dong.png` | 5:3 | Rolling farmland with rows of coffee shrubs and fruit trees on a hillside, wide view. |
| `cau-giay.png` | 4:1 | A long thin paper footbridge with simple railings, side view, very wide format. |
| `bang-gia.png` | 3:4 | A real estate price board on a wooden stake, blank ivory board, no text. |
| `nha-may.png` | 4:3 | A small factory building with a saw-tooth roof and one chimney, ivory and slate blue. |
| `tai-nguyen.png` | 1:1 | A pile of natural resources: a few logs, rocks and a small pool of water. |
| `nen-kinh-te.png` | 5:2 | A small town economy panorama: houses, a factory, fields and a road, wide format. |
| `xe-nong-san.png` | 2:1 | A small three-wheel farm truck loaded with baskets of produce, side view facing right. |

## Bộ video 0007 (lương tối thiểu): quán cơm, cửa hàng, xưởng

Dùng cho `videos/kinh-te-88/0007-luong-toi-thieu-mat-viec`, dùng lại được cho video về lao động, giá cả, doanh nghiệp nhỏ. Dán **Phong cách chung** ở trên rồi dán dòng **Vật**. Không chữ, không logo, không biển hiệu đọc được.

| File | Khổ | Vật (dán sau phong cách chung) |
|---|---|---|
| `quan-com.png` | 4:3 | A small Vietnamese street rice eatery front: a glass food display cabinet with metal trays, a low aluminium table with red plastic stools, a striped awning, plain blank signboard, no people. |
| `dia-com.png` | 1:1 | A plate of Vietnamese broken rice with a fried egg, a slice of grilled pork and cucumber slices, top three-quarter view. |
| `ket-tien.png` | 1:1 | A simple metal cash box with its drawer half open and a few plain paper banknotes inside, no symbols. |
| `cua-hang-an-nhanh.png` | 4:3 | A generic small American roadside fast food restaurant, one storey, flat roof, big front windows, an empty blank sign on a pole, no logo, no text. |
| `song-hai-bo.png` | 16:9, nền kín | Top-down view of a wide calm slate blue river running vertically through the middle, flat light green banks on both sides with a few small trees and thin beige roads, both banks left open for placing buildings, no buildings, no text. Full-bleed background, no transparency. |
| `xuong-may.png` | 4:3 | A small garment workshop seen from the front: a row of three sewing machines on wooden tables with rolls of fabric, a roller door, no people. |
| `thung-hang.png` | 1:1 | A stack of three plain cardboard shipping boxes on a wooden pallet, no labels. |
| `hop-ca.png` | 1:1 | A plain unlabelled tin can of tuna with the lid peeled half open. |
| `dao-nhiet-doi.png` | 5:2 | A small tropical island seen from the side: green hills, palm trees and a small harbour with a pier, wide format. |
| `phong-bi-luong.png` | 4:3 | A plain ivory pay envelope with a few plain paper banknotes peeking out of the top, no symbols. |
| `cua-hang-dong-cua.png` | 1:1 | A small shop front with its metal roller shutter pulled half down, ivory walls, blank signboard. |
| `can-thang-bang.png` | 1:1 | A simple mustard balance scale with two empty round pans, perfectly level. |
