# Prompt ảnh cho ChatGPT

Mở **chat mới** (chat cũ sẽ kéo về nét cũ), đính kèm `assets/mau/mau-net.png`, làm ảnh 1 trước. Ưng ảnh 1 rồi mới làm tiếp trong cùng chat đó, đúng thứ tự. Tổng cộng 20 ảnh. "Reference sheet" trong các prompt sau là ảnh 1. Ảnh nào lệch nét thì đính kèm lại `mau-net.png` và nhắn: "Too polished. Go back to the loose, plain drawing style of the attached frames."

`mau-net.png` là 6 khung của video gốc, của người khác: chỉ để ChatGPT xem nét, không dùng lại nhân vật, không đưa vào video, không vào git.

## 1. `hai-meo-2.png`: hai nhân vật, theo nét video gốc

Bản đầu `hai-meo.png` bị loại (người dùng, 27/12/2026): nét quá dày và tròn trịa, đối xứng, nhìn thẳng, mắt long lanh, giống nhãn dán hơn là phim. Bản mới `assets/meo/hai-meo-2.png` đã có, so với khung gốc thì đạt nét (27/12/2026).

```text
The attached board shows six frames from a cheap, deadpan web cartoon. Use it ONLY as a drawing style reference. Do not copy its characters: no man with a topknot, no person in an animal hood, no foxes.

Draw one new frame that could come from the same cartoon, landscape 3:2, with two original cat characters standing apart and looking at each other, full body visible.

Match these things from the board exactly:
- Line: thin, plain black line of one constant width, drawn quickly by hand. Slightly uneven curves, some corners left angular, some lines that do not quite close. Not smooth, not thick, not vector-perfect.
- Shapes: big plain head, small simple body standing upright like a person, short straight tube legs, arms hanging down, round mitten paws with no toes. A little lopsided, never symmetrical.
- View: three-quarter view, never straight from the front.
- Face: very few marks, small and far apart. Mouth is one short straight line. Eyes are flat ovals.
- Colour: flat, muted, large empty areas. No shading, no highlights, no gradient on the characters.
- Background: only a soft vertical gradient from white at the top to pale sandy beige at the bottom. Nothing else.

LEFT, male cat "Den": solid flat black, big heavy head and round lazy body, about twice as wide as the other cat. Lines inside the black body are thin light grey. Eyes: flat white ovals cut off by a straight heavy eyelid, each with one thin vertical slit pupil. Short thick tail. Completely unimpressed.

RIGHT, female cat "Tam The": small and slim, plain white, one muted orange patch over one ear and one black patch over the other ear, long tail with muted orange and black bands. Eyes: tall solid black ovals with one thin eyelid line above, no sparkle. A thin dull red cord around her neck. Slightly raised brow, curious, one small fang.

This is NOT a mascot, NOT a sticker, NOT a logo, NOT kawaii, NOT a children's book. No thick outlines, no big shiny eyes, no blush, no text.
```

## 2. `den-hat.png`: mèo đen hát, ba khung miệng

Lưu vào `assets/meo/sprite/den-hat.png`.

```text
Using exactly the same black male cat and the same drawing style as the reference sheet, make a sprite sheet, the way 2D games store animation frames.

Layout: one landscape 3:2 image, exactly 6 frames in a grid of 3 columns x 2 rows, all cells equal squares. The cat sits upright like a person on an invisible ledge, short legs hanging down in front, body and face turned three-quarters to the right, full body visible.
Top row, eyes half-closed: 1 mouth closed, 2 mouth slightly open, 3 mouth wide open.
Bottom row, eyes fully closed: 4 mouth closed, 5 mouth slightly open, 6 mouth wide open.

Only the mouth and eyelids change. Body, head, ears, tail, size and position are identical in every cell. Leave empty space around the cat so nothing touches or crosses a cell edge.
Background: one solid flat green (#00FF00) everywhere. No grid lines, no borders, no shadows, no green on the cat, no text, no numbers.
```

## 3. `tam-the-hat.png`: mèo tam thể hát

Lưu vào `assets/meo/sprite/tam-the-hat.png`.

```text
Same sprite sheet rules, same grid, same solid green background, same drawing style. Now the calico female cat from the reference sheet, sitting upright like a person on an invisible ledge, short legs hanging down in front, body and face turned three-quarters to the left, full body visible, tail curved up.
Top row, eyes wide open: 1 mouth closed, 2 mouth slightly open, 3 mouth wide open.
Bottom row, eyes closed in a happy curve: 4 mouth closed, 5 mouth slightly open, 6 mouth wide open.
Only the mouth and eyes change. Everything else is identical in every cell.
```

## 4. `be-cua.png`: bệ cửa sổ, không có mèo

Lưu vào `assets/canh/be-cua.png`. Vệt nắng do code vẽ vì nó phải di chuyển.

```text
Same drawing style as the attached frames: thin plain hand-drawn black line, flat muted colours, very few lines, mostly empty. Portrait 2:3 background illustration, no characters.
Scene: a wide old wooden window seen straight on from inside the room. A long empty wooden sill runs across the full width of the image at about 60 percent of the height from the top, wide enough for two cats to sit far apart. Through the open window: a calm wide river in the Mekong Delta of southern Vietnam, one small wooden sampan far away, a low row of nipa palms on the far bank, and a big empty pale sky. The wall below the sill is plain. The upper third is almost empty.
Colours: soft white fading into warm sandy beige, muted brown wood, a little muted green for the palms.
No sunlight patch, no light rays, no shadows on the sill, no curtains, no plants, no text.
```

## 5. Các bảng tư thế còn lại

Dán khối chung này một lần, sau đó mỗi lượt nhắn một dòng trong bảng. Lưu vào `assets/meo/sprite/<tên>.png`.

```text
For all following images: use exactly the same two cats and the same drawing style as the reference sheet (same proportions, markings, thin uneven hand-drawn line, flat muted colours). Keep it plain and slightly lopsided, not polished, not cute, no toes on the paws. Whenever a cat sits, it sits upright like a person on an invisible ledge, short legs hanging down. Each image is a sprite sheet: landscape 3:2, exactly 6 frames in a grid of 3 columns x 2 rows, all cells equal squares, read left to right, top to bottom. The cat keeps the same size in every cell, with empty space around it so nothing touches or crosses a cell edge. Background: one solid flat green (#00FF00) everywhere. No grid lines, no borders, no shadows, no text, no numbers.
```

| Tên | Nhắn | Dùng ở |
|---|---|---|
| `den-nam` | Black cat lying flat on his belly, stretched out very long and wide like melted dough, facing the viewer. Top row, eyes half-closed: mouth closed, slightly open, wide open. Bottom row, eyes closed: mouth closed, slightly open, wide open. Only mouth and eyes change. | B02, B09, B15 |
| `den-can` | Extreme close-up of the black cat's face, front view, filling most of each cell. 1 mouth closed; 2 mouth slightly open; 3 mouth wide open; 4 eyes looking away to the side, mouth slightly open; 5 eyes suddenly wide open and round, mouth closed; 6 eyes closed, tiny soft smile. | B04, B05, B09, B13 |
| `den-tu-the` | Black cat, full body, six different poses: 1 sitting with his back to the viewer; 2 walking to the left, side view; 3 running to the right, exhausted, tongue out; 4 sitting, one eyebrow raised, everything else unimpressed; 5 hugging a small round yellow sun and a leafy branch to his chest, sly look; 6 sitting, looking down at his own open paw. | B04–B06, B10, B12, B16 |
| `tam-the-can` | Extreme close-up of the calico cat's face, front view, filling most of each cell. 1 mouth closed; 2 mouth slightly open; 3 mouth wide open; 4 frozen in shock, both cheeks bright red, mouth half open; 5 ears down, worried; 6 pouting, looking away, cheeks red. | B10, B13, B14, B17 |
| `tam-the-di` | Calico cat walking to the right upright on her two short legs like a person, side view, cheerful, tail up. Six consecutive frames of one walk cycle, frame 6 leads smoothly back into frame 1. | B06, B08, B11, B15 |
| `tam-the-tu-the-1` | Calico cat, full body, six different poses: 1 standing on two legs with a small cloth bundle on a stick, showing off one raised foot; 2 standing on two legs, one paw shading her eyes, looking far away; 3 telling a story, both paws waving, mouth wide open; 4 sitting, counting on her paw; 5 jumping up from sitting, all paws off the ground; 6 walking to the right but head turned sharply back to look behind her. | B02, B03, B08 |
| `tam-the-tu-the-2` | Calico cat, full body, six different poses: 1 arms crossed, body turned away, pretending not to care; 2 sitting with her back to the viewer; 3 sitting very still, tail curled around her waist, soft smile; 4 sitting, hugging her knees, bored and sad; 5 lying on her side, relaxed, eyes closed; 6 standing on two legs, pointing one paw to the left like a rapper. | B03, B05, B10, B12, B14–B17 |
| `tam-the-nhay` | Calico cat dancing on two legs, front view. Six consecutive frames of one bouncy dance loop: crouch, rise, paws up left, top of the jump, paws up right, land. Frame 6 leads smoothly back into frame 1. | B12 |
| `duoi` | Close-up of two tails only, no bodies: the short thick black tail stands upright in the middle, the long orange-and-black striped tail comes from the right. 1 not touching; 2 touching; 3 wrapped around the black tail once; 4 twice; 5 three times, loose; 6 three times, squeezed tight. The black tail does not move. | B14, B17 |

Ảnh đơn, không chia ô. Lưu vào `assets/meo/sprite/giu-chan.png`, dùng ở B04, B05:

```text
One single image, landscape 3:2, not a grid. Same style, same solid green background. The calico cat strides away to the right, side view, cheerful, not noticing. The black cat sits behind her on the left and holds one of her hind feet with one paw, completely unimpressed face looking at the viewer.
```

## 6. Phông nền còn lại

Dán khối chung một lần, rồi nhắn từng dòng. Lưu vào `assets/canh/<tên>.png`.

```text
For all following images: portrait 2:3 background illustrations in the same drawing style as our window background: thin plain hand-drawn black line, flat muted colours, very few lines, mostly empty, soft white fading into warm sandy beige, muted brown and muted green. Setting: a quiet riverside village in the Mekong Delta, southern Vietnam. No animals, no people, no text, no shadows, no light rays. Keep the upper third almost empty. Keep the middle simple, because characters will be placed there.
```

| Tên | Nhắn | Dùng ở |
|---|---|---|
| `mai-nha` | Rooftops of a few simple village houses seen from the side, one long roof ridge crossing the full width at about 60 percent of the height, the river far below behind it. | B02, B07, B15 |
| `bo-song` | A flat dirt path along the river bank, seen straight from the side, crossing the full width at about 65 percent of the height, a few coconut trees far away. | B06, B08 |
| `dau-xom` | A village lane with a low hedge and an empty front yard, seen straight from the side, flat ground crossing the full width at about 65 percent of the height. | B08 |
| `do-ngang` | A long flat wooden river ferry seen from the side, filling the full width, its empty deck at about 65 percent of the height, a row of nipa palms on the far bank. | B11 |
| `duong-ve` | A bird's-eye map view: many thin winding dirt paths and small canals between fields and tiny roofs, all of them finally leading to one small house near the top centre with a single warm yellow window. | B11 |
| `hien-nha` | An empty wooden porch seen straight on, wide empty floor, two simple posts, the river behind. | B10 |

## Mèo meme nhảy theo nhịp

Dùng thẳng GIF, không cần ChatGPT. Đang có bốn con: `happy`, `vuong-mien`, `lac-lu`, `cap-doi`, cộng gà avatar vẽ bằng code.

Thêm con mới: lưu GIF vào `assets/gif/<tên>.gif`, ghi nguồn vào `assets/SOURCES.md`. Agent trải khung ra xem, chọn 6 khung đúng một vòng, thêm dòng vào `CON` trong `gom-gif.py` và `MEO` trong `Nhay.tsx`. GIF nền một màu (xanh, trắng) dễ tách nhất. Còn thiếu con xoay tít cho đoạn taiko cuộn: https://tenor.com/view/cat-spin-oiia-spinning-cat-oiia-very-fast-spin-oiia-fast-spinning-cat-gif-11002452809956994839 (0,4 MB, chưa tải).
