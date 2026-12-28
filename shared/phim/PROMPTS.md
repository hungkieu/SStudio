# Prompt ảnh nhân vật (ChatGPT)

Lượt thử giai đoạn 2, 6 ảnh. Tiêu chí đạt: mục 9, `docs/PHIM-GAU.md`.

## Cách làm

1. Mở **chat mới**. Đính kèm khung `khung/dung.png`, dán prompt 1, làm ảnh 1 trước.
2. **Ưng ảnh 1 rồi mới làm tiếp**, trong cùng chat, đúng thứ tự. Năm ảnh sau lấy ảnh 1 làm chuẩn về nét, màu, cỡ.
3. Mỗi ảnh đính kèm đúng khung ghi ở đầu mục, rồi dán nguyên khối prompt.
4. Tải PNG gốc, không chụp màn hình, lưu đúng tên vào `shared/phim/thu/`. Làm lại thì giữ bản hỏng, thêm đuôi `-l1`, `-l2` để ghi log.
5. Cả nhóm xong thì nhắn agent một lần. Agent cắt nền, đo, ghi `nhat-ky-anh.csv`, `nghiem-thu.md`.

Nền trong suốt thật (người dùng chọn 29/12/2026), agent khỏi cắt nền. Gửi thẳng vào chat cho agent cũng giữ được nền trong suốt (đã kiểm với ảnh 1 lượt 2), nhưng bị nén WebP, nên PNG gốc vẫn tốt hơn. Đừng chụp màn hình.

Lỗi hay gặp, nhắn lại trong chat:

| Lỗi | Nhắn |
|---|---|
| Đầu nhỏ đi, người cao lên | `The head is too small. Keep the total height exactly 2.9 heads, as in the attached guide.` |
| Đầu lại tròn như quả bóng | `The head is still a circle. Trace the outline in the attached guide: narrow flat top, heavy wide cheeks low down, broad flat chin.` |
| Nét bóng bẩy, giống nhãn dán | `Too polished. Flat colours, plain even black line, no shine, no gradients.` |
| Còn chấm màu, nét đứt của khung | `Remove the guide marks: no dots, no dashed circle.` |
| Nền ca rô hoặc nền trắng giả trong suốt | `The background is not really transparent. Export a PNG with a real alpha channel, no checkerboard, no white.` |
| Lệch cỡ so với ảnh 1 | `Same scale as the first image. Overlay the attached guide and match it.` |

## Nhân vật thử

Gấu nhân viên văn phòng, dùng luôn được cho truyện "quan huyện KPI": đầu gấu trắng hình bánh bao (đỉnh hẹp, má phình, cằm bè), tai đen úp hai góc trán, **một chỏm ba sợi tóc dựng trên đỉnh và tai bên phải ảnh hơi gập** để có nét riêng. Sơ mi xanh dương nhạt, cà vạt đỏ sẫm đeo lệch, quần xám than, giày đen, thẻ nhân viên trống. Mặt để trống, biểu cảm lắp sau.

## 1. `1-nhan-vat.png`: nhân vật chuẩn

Đính kèm `khung/dung.png`.

```text
The attached picture is a proportion guide (a grey mannequin). Draw an original cartoon character over it, portrait 2:3, matching the guide's size, position, pose and proportions exactly.

Proportions matter most: the whole character is 2.9 heads tall. The head alone is 34 to 35 percent of the total height, still clearly oversized. The shoulders are narrower than the head. Short arms, short legs, small body.

Character: an office worker with a big panda-like head on a human body.
- HEAD SHAPE, very important: NOT a circle and NOT an oval. It is shaped like a soft steamed bun: a narrower, slightly flat top, then widening downwards into big heavy cheeks, widest at about two thirds of the way down, and a broad flat chin. Turned three-quarters to the left, so it is not symmetrical. Follow the outline in the guide.
- Plain white, with one flat light grey crescent of shade along the back edge of the head (right side of the picture), as in the guide.
- Ears: two big solid black ovals sitting ON the two upper corners of the forehead, overlapping the front of the head outline, not sticking up from the top. The ear on the right side of the picture is slightly folded.
- One stubborn tuft of three short black hairs stands up on the very top.
- FACE COMPLETELY EMPTY: a smooth blank white surface. No eyes, no eye patches, no nose, no mouth, no eyebrows.
- Clothes: light blue office shirt with rolled-down sleeves, a dark red tie hanging slightly crooked, charcoal grey trousers, plain black shoes, a blank white ID card on a dark cord around the neck.
- Hands: simple human hands, five fingers, pale off-white like the head.

Pose: standing still, the whole body clearly turned three-quarters to the left side of the picture, both shoes pointing left, the shirt buttons and tie left of the middle of the torso as on the guide line. Arms hanging relaxed and slightly away from the body, so there is clear empty space between each arm and the torso.

Style: cheap deadpan web cartoon. Even black outline of one medium width, flat colours, at most one simple darker tone for folds. No gradients, no shine, no texture, no soft shading. Not a mascot, not a sticker, not kawaii, not a logo.

Background: fully transparent, a PNG with a real alpha channel. No ground, no shadow, no checkerboard pattern, no white glow around the outline.
Do not draw the guide marks: no dots, no thin grey guide lines on the face or chest, no mannequin. No text, no numbers.
```

## 2. `2-dau.png`: đầu rời

Đính kèm `khung/dau.png`.

```text
Same character, same line, same colours and same scale as the first image. Square 1:1 picture.

Draw ONLY the head, separated from the body, matching the size and position of the head in the attached guide. The head is a complete closed shape: the chin is fully drawn, with no neck, no collar and no body underneath.
- HEAD SHAPE, very important: NOT a circle and NOT an oval. It is shaped like a soft steamed bun: a narrower, slightly flat top, then widening downwards into big heavy cheeks, widest at about two thirds of the way down, and a broad flat chin. Turned three-quarters to the left, so it is not symmetrical. Follow the outline in the guide.
- Plain white, with one flat light grey crescent of shade along the back edge of the head (right side of the picture), as in the guide.
- Ears: two big solid black ovals sitting ON the two upper corners of the forehead, overlapping the front of the head outline, not sticking up from the top. The ear on the right side of the picture is slightly folded.
- The tuft of three short black hairs on top.
FACE COMPLETELY EMPTY: smooth blank white. No eyes, no eye patches, no nose, no mouth.

Background: fully transparent, a PNG with a real alpha channel. The white and pale parts stay solid. No checkerboard, no white glow. No shadow, no guide lines, no dots, no text.
```

## 3. `3-dung.png`: thân đứng, không đầu

Đính kèm `khung/dung-khong-dau.png`.

```text
Same character, same clothes, same line, same colours and same scale as the first image. Portrait 2:3.

Draw ONLY the body WITHOUT the head, matching the attached guide exactly in size, position and pose. A separate head will be placed later where the dashed circle is, so leave that area empty and transparent.
This is a clean paper-doll part, not an injury: draw a complete short off-white neck rising out of the shirt collar, with a smooth rounded top. The whole collar, front and back, the tie knot and both shoulders must be fully drawn, because the head will only cover part of them.
Standing still, turned three-quarters to the left, both arms attached, hanging relaxed and slightly away from the torso. Five fingers on each hand.

Background: fully transparent, a PNG with a real alpha channel, also between the arms and the torso and between the legs. The white and pale parts of the figure stay solid. No shadow, no checkerboard, no white glow. Do not draw the dots or the dashed circle. No text.
```

## 4. `4-ngoi.png`: thân ngồi, không đầu

Đính kèm `khung/ngoi-khong-dau.png`.

```text
Same character, same clothes, same line, same colours and same scale as the first image. Portrait 2:3.

Draw ONLY the body WITHOUT the head, matching the attached guide exactly in size and position. Leave the dashed circle area empty and transparent, a separate head will be placed there later.
Clean paper-doll part: a complete short off-white neck with a smooth rounded top, the whole shirt collar, tie knot and shoulders fully drawn.
Pose: sitting cross-legged on the floor, turned three-quarters to the left, back straight, one hand resting on each knee. The shirt, tie, trousers and shoes are the same as before. Shoulders and torso are the same width as in the standing pose, do not enlarge the figure to fill the picture.

Background: fully transparent, a PNG with a real alpha channel. The white and pale parts stay solid. No checkerboard, no white glow. No floor, no chair, no shadow. Do not draw the dots or the dashed circle. No text.
```

## 5. `5-dung-thieu-tay.png`: thân đứng, thiếu tay bên trái ảnh

Đính kèm `khung/dung-thieu-tay.png`.

```text
Same as the standing headless body you just made: same pose, clothes, line, colours, size and position. Portrait 2:3. Only one thing changes.

Remove the whole arm on the LEFT side of the picture, sleeve and hand included. This is a paper-doll part and a separate arm will be placed BEHIND the torso later, so the left edge of the shirt must be a clean, complete outline from the shoulder down to the waist. No stump, no sleeve opening, no hole, no wound.
The arm on the RIGHT side of the picture stays exactly the same.

Background: fully transparent, a PNG with a real alpha channel. The white and pale parts stay solid. No checkerboard, no white glow. No shadow. Do not draw the dots or the dashed circle. No text.
```

## 6. `6-tay.png`: tay rời, ba kiểu

Đính kèm `khung/tay.png`. Ba tay trong một ảnh để giữ đúng cỡ và độ dày nét của thân: vẽ một tay thì ChatGPT hay phóng to cho kín khung.

```text
Same character, same light blue shirt sleeve, same line, same colours and same scale as the body. Landscape 3:2.

Draw three separate loose arms in a row, matching the size and position of the three grey arms in the attached guide. They are paper-doll parts for the arm on the left side of the picture. The empty space around them is intentional, do not enlarge them.
Each arm is one complete piece from shoulder to fingers: the shoulder end is on the right, closed and smoothly rounded, covered by the shirt sleeve. The arm reaches to the left, elbow bent as in the guide, sleeve down to the wrist, pale off-white human hand.
1. Left arm: index finger pointing to the left, other fingers folded.
2. Middle arm: open hand, five fingers spread, palm facing the viewer.
3. Right arm: closed fist, knuckles to the left.
The sleeves are the same in all three.

Background: fully transparent, a PNG with a real alpha channel. The white and pale parts stay solid. No checkerboard, no white glow. No body, no shadow, no dots, no text.
```
