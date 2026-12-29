# Prompt cho Gemini: góc mặt, dáng mới, hành động thương hiệu

Cách dùng: dán nguyên khối, đính kèm đúng thứ tự, tải ảnh gốc, lưu đúng tên. Tách nền bằng `tach-nen.py`. Xếp theo thứ tự nên vẽ. Bảng dùng khi nào: `shared/phim/GOC-DANG.md`.

## 1. Hà Nhân ngồi xổm, tách lớp, và khói (đã vẽ)

- Đính kèm: 1. `shared/phim/khung/goc/ha-nhan-xom.png`, 2. `shared/phim/thu/ha-nhan-2/than-lap.png`
- Lưu: `shared/phim/thu/goc/gemini-ha-nhan-xom.png`
- Nhận ảnh: tách nền, cắt mảnh mông rồi chạy `ve-goc.py mong <ảnh>`; hỏng dòng nào thì vẽ lại.

```text
Create one landscape 3:2 picture for my own original 2D cartoon set in a Chinese xianxia world, in the look of a polished donghua chibi. It shows EXACTLY FIVE loose parts: three in the upper row, two in the lower row, with clear empty space between them. IMAGE 1 is a measured layout guide: copy exactly the position, size, view angle, proportions and above all the OUTER CONTOUR of every part. Its flat shapes are placeholders, replace them with a finished drawing. IMAGE 2 is the main character: keep his navy robe, lighter blue bands, black sash, black cloth shoes, outline thickness and flat clean finish. Do not draw his head, hat or neck.

These are CUT-OUT LAYERS of one squatting man seen from BEHIND, leaning forward, for paper-doll animation. They will be stacked later. Draw each layer complete and alone, never join them, never add a missing body part.

UPPER ROW, LEFT TO RIGHT:
1. THE SEAT. The comic highlight of the picture: a big plump bottom under tight cloth, pushed up towards the viewer. The contour must read at once: two round lobes at the top with a clear notch between them and one short crease running down from the notch, then the side line pinches in at the black sash, then the short jacket skirt flares out and ends in a wide lighter blue hem that sags in the middle. Wider than tall. No back, no shoulders, no arms, no legs. Modest, fully clothed, funny. One lighter blue patch with clumsy stitches sits on the right lobe.
2. SHOULDER AND ARM. Only the strip of the shoulders that shows above the seat, with a short wide sleeve on the right, a bare forearm and a round fist pointing right and up. Navy cloth, a narrow lighter blue cuff. The left part of the strip is plain cloth, it will be hidden behind the seat.
3. FEET. Two short white trouser legs and two black cloth shoes with thin white soles, heels in, toes splayed far outward. Nothing above them.
LOWER ROW: 4 and 5. Two different puffs of comic fight dust, wide cloud shapes, off-white with soft light-grey inner shade, thin outline. Same size, different bumps, so that switching between them looks like boiling dust.

CLOTH AND LINE: even black outline, inner lines one third as thick, soft folds, one darker tone per area, clear but not neon colours, no embroidery. Hands have five well-drawn fingers.

BACKGROUND: one perfectly flat solid green #00ff00, also between strands and limbs. No shadow, ground, glow, text or watermark. Original design, not a character from any existing work.
```

## 2. Dân làng ngồi xổm, tách lớp (đã vẽ)

- Đính kèm: 1. `shared/phim/khung/goc/dan-lang-xom.png`, 2. `shared/phim/thu/ha-nhan-2/than-lap.png`
- Lưu: `shared/phim/thu/goc/gemini-dan-lang-xom.png`
- Nhận ảnh: tách nền, cắt mảnh mông rồi chạy `ve-goc.py mong <ảnh>`; hỏng dòng nào thì vẽ lại.

```text
Create one landscape 3:2 picture for my own original 2D cartoon set in a Chinese xianxia world, in the look of a polished donghua chibi. It shows EXACTLY FOUR loose parts in a 2 by 2 grid, with clear empty space between them. IMAGE 1 is a measured layout guide: copy exactly the position, size, view angle, proportions and above all the OUTER CONTOUR of every part. Its flat shapes are placeholders, replace them with a finished drawing. IMAGE 2 shows the main character of the same series: match only its outline thickness and clean finish. Do not draw him.

These are CUT-OUT LAYERS of one squatting man seen from BEHIND, leaning forward, for paper-doll animation. They will be stacked later. Draw each layer complete and alone, never join them, never add a missing body part.

1. TOP LEFT. THE SEAT. The comic highlight of the picture: a big plump bottom under tight cloth, pushed up towards the viewer. The contour must read at once: two round lobes at the top with a clear notch between them and one short crease running down from the notch, then the side line pinches in at the black sash, then the short jacket skirt flares out and ends in a wide dark brown hem that sags in the middle. Wider than tall. No back, no shoulders, no arms, no legs. Modest, fully clothed, funny. Plain earth-brown jacket #a4825f, no patch.
2. TOP RIGHT. SHOULDER AND ARM. Only the strip of the shoulders that shows above the seat, with a short wide sleeve on the right, a bare forearm and a round fist pointing right and up. The same earth-brown cloth, a dark brown cuff. The left part of the strip is plain cloth, it will be hidden behind the seat.
3. BOTTOM LEFT. A villager's head seen from behind and slightly from the right, no face: large and round, dark brown hair with fine combed strands, a small upright bun tied with cloth, a twisted brown cloth band around the head, on the right one ear and a narrow strip of cheek.
4. BOTTOM RIGHT. The same view of an old man's head: silver-white hair with fine grey strands, a bun with a dull purple ribbon whose end hangs to the left and two wooden pins, one ear and a narrow strip of cheek on the right.

CLOTH AND LINE: even black outline, inner lines one third as thick, soft folds, one darker tone per area, clear but not neon colours, no embroidery. Hands have five well-drawn fingers.

BACKGROUND: one perfectly flat solid magenta #ff00ff, also between strands and limbs. No shadow, ground, glow, text or watermark. Original design, not a character from any existing work.
```

Khối 1 và 2 đủ cho hành động thương hiệu. Áo ông lão là áo dân làng đổi màu bằng code, chân dùng chung lớp chân ở khối 1.

## 3. Hà Nhân: ba dáng khác

- Đính kèm: 1. `shared/phim/khung/goc/ha-nhan-dang.png`, 2. `shared/phim/thu/ha-nhan-2/than-lap.png`
- Lưu: `shared/phim/thu/goc/gemini-ha-nhan-dang.png`

```text
Create one landscape 3:2 picture for my own original 2D cartoon set in a Chinese xianxia world, in the look of a polished donghua chibi. It shows EXACTLY THREE loose bodies WITHOUT HEAD of the same man: two in the upper row, one at the lower left, with clear empty space between them. IMAGE 1 is a measured layout guide: copy exactly the position, size, view angle, proportions and above all the OUTER CONTOUR of every part. Its flat shapes are placeholders, replace them with a finished drawing. IMAGE 2 is the main character: keep his navy robe, lighter blue bands, grey inner robe, black sash, black cloth shoes, outline thickness and flat clean finish. Do not draw his head, hat or neck.

1. TOP LEFT: squatting, seen from the FRONT, knees wide apart, both hands hanging between the knees.
2. TOP RIGHT: crawling on hands and knees, seen from the side, moving left. Three clearly separate masses in the contour: low shoulders, a dip at the back, then a big round bottom as the highest point, with the sash between back and bottom and the hem trailing behind.
3. LOWER LEFT: upper body only, seen from the front, leaning with both elbows wide apart on an invisible ledge, hands folded on top of each other. The lower edge is cut straight. Do not draw the ledge.

CLOTH AND LINE: even black outline, inner lines one third as thick, soft folds, one darker tone per area, clear but not neon colours, no embroidery. Hands have five well-drawn fingers.

BACKGROUND: one perfectly flat solid green #00ff00, also between strands and limbs. No shadow, ground, glow, text or watermark. Original design, not a character from any existing work.
```

## 4. Nhị sư tỷ: ba góc đầu

- Đính kèm: 1. `shared/phim/khung/goc/nhi-su-ty-goc.png`, 2. ảnh đầu ba phần tư mới, khi đã đạt; chưa có thì **khoan vẽ**, kẻo ba góc ra ba người khác nhau
- Lưu: `shared/phim/thu/goc/gemini-nhi-su-ty-goc.png`

```text
Create one landscape 3:2 picture for my own original 2D cartoon set in a Chinese xianxia world, in the look of a polished donghua chibi. It shows EXACTLY THREE loose heads of the same young woman, seen from three sides, with clear empty space between them. IMAGE 1 is a measured layout guide: copy exactly the position, size, pose, view angle, proportions and outlines of every part. Its flat shapes are placeholders, replace them with a finished drawing. IMAGE 2 is the same woman: keep her hair colour #2a2528, the looped coils on the crown, the white magnolia with two leaves, the small blossom, the silver pin, her porcelain skin #fdf1ea and the drawing quality. Do not draw her body.

LEFT TO RIGHT:
1. FRONT VIEW, symmetrical face looking straight at the viewer. Wide at the eyes, cheeks softly full down to the mouth, small ROUNDED chin. Two long narrow eyes with pointed upper lashes, cool half-lowered lids, luminous grey-blue iris, thin tapered eyebrows that run over the hair, tiny nose, small closed mouth, light blush. Hair hugs the cheeks, one long thin lock on each side.
2. TRUE SIDE VIEW facing left. Only one eye, drawn as a narrow side-view wedge. Smooth forehead, a slim nose with a small raised tip that stands out clearly, two small lips, rounded chin, jaw rising softly to the ear. The hair is deep behind the ear.
3. BACK VIEW, no face: the coils, a silver butterfly clip in the middle of the back of the head, both flowers half visible at the sides, and the long straight hair falling to the waist, slimmer than the head, ending in several thin tips.

HAIR is the most finely drawn part: many fine tapered strand lines that follow the combing, overlapping groups of strands, a soft broken highlight only a little lighter than the hair. Never flat plastic slabs. Heads 1 and 2 have no long hair hanging behind and no neck.

CLOTH AND LINE: even black outline, inner lines one third as thick, soft folds, one darker tone per area, clear but not neon colours, no embroidery. Hands have five well-drawn fingers.

BACKGROUND: one perfectly flat solid magenta #ff00ff, also between strands and limbs. No shadow, ground, glow, text or watermark. Original design, not a character from any existing work.
```
