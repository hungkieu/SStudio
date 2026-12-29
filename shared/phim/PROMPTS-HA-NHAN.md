# Prompt ảnh Hà Nhân (ChatGPT)

Nhân vật chính, dáng và quần áo theo ảnh mẫu người dùng gửi 29/12/2026: áo khoác dài xanh xám mở vạt, áo trong xám vạt chéo, ngọc bội ở lưng, mũ rơm vành rộng, hai tay chắp sau lưng. Lỗi hay gặp và câu nhắn sửa: bảng ở `PROMPTS.md`.

Chỉ dùng `net-mau.png`, các file `xuong-*.png` và thư mục `bo/` trong `khung/ha-nhan/`. Các file `1-` tới `6-` ở ngay thư mục đó là phác của mẫu cũ (áo xanh tay thụng, mũ rơm), không đính kèm.

Nét riêng người dùng chốt 29/12/2026, ảnh nào có mũ cũng phải đủ: **dải vải xanh đậm quanh chóp và ba sợi tóc chọc thủng đỉnh mũ.**

## Cách làm

1. **Ảnh 1, nhân vật chuẩn: xong** (lượt 2, người dùng dùng làm chuẩn từ 29/12/2026), `thu/ha-nhan/1-nhan-vat.webp`. Prompt giữ bên dưới để khi cần làm lại.
2. **Các ảnh còn lại: một prompt trọn gói**, `khung/ha-nhan/bo/PROMPT.txt`, cho ChatGPT chạy ngay trong repo (người dùng dùng cách này, 29/12/2026). Nhắn đúng một câu: `Đọc và làm theo shared/phim/khung/ha-nhan/bo/PROMPT.txt`. Nó tự đọc khung, tự lưu `G1.png` tới `G9.png` vào `thu/ha-nhan/`, tự chạy `kiem-bo.py`.
3. Ảnh nào hỏng thì nhắn `Làm lại G5: ...`. Bản hỏng giữ lại, đuôi `-l1`, `-l2`.
4. Xong thì agent soát, ghi `nhat-ky-anh.csv`, chạy `lap-ha-nhan.py` để cắt và kéo thân. **Đã đủ G1–G9 (29/12/2026).** Vẽ thêm dáng vẫn theo khung 2,9 đầu, đừng dặn vẽ lùn: script tự kéo.

Khung vẽ bằng `khung/ve-bo.py`; thêm dáng thì ghi góc xương vào `DANG` ở đó. Điểm cổ, vai từng dáng nằm trong `bo/bo.json`, dùng khi cắt và lắp.

| Ảnh | Dáng, trái sang phải |
|---|---|
| G1 | Đầu đội mũ góc chéo; đầu nhìn từ sau |
| G2 | Tay chắp sau lưng; thiếu một tay; quay lưng |
| G3 | Ngồi xếp bằng; ngồi đọc hoàng lịch |
| G4 | Vái chào; khoanh tay; đứng đờ |
| G5 | Giật lùi giơ hai tay; bước nửa chừng thì khựng |
| G6 | Ngồi co ro; nhún vai |
| G7 | Chạy trốn; đi rón rén |
| G8 | Đấm thẳng; đá cao |
| G9 | Ba tay rời: chỉ, xòe, nắm đấm |

## 1. `1-nhan-vat.png`: nhân vật chuẩn

Đính kèm `net-mau.png` (nét, cách tô, đầu gấu), rồi `xuong-1-nhan-vat.png` (khung xương, tỉ lệ), rồi `xuong-2-dau-mu.png` (dáng mũ, vẽ bằng `khung/ve-mu.py`).

```text
Three pictures are attached. Picture A (office worker) is an existing character from my own cartoon: copy its line weight, flat colouring and head shape exactly. Picture B is a skeleton guide: coloured bones and joints inside a pale grey body. Match B's size, position, pose and proportions exactly. Every shoulder, elbow, hip, knee and ankle must sit on its joint. Dashed bones are hidden behind the back. Do not draw the bones, joints or grey body. Picture C is the hat guide: copy the shape of the hat and how it sits on the head.

Draw one original cartoon character, portrait 2:3: the same panda-headed person as A, now a wandering young disciple in a Chinese immortal-cultivation (xianxia) story.

- Proportions: 2.9 heads tall. The head alone is 34 to 35 percent of the height, measured without the hat. Shoulders narrower than the head.
- Head: identical to A. A steamed-bun shape, not a circle: narrow flat top, heavy cheeks low down, broad flat chin, turned three-quarters to the left, one flat grey crescent of shade on the right. Black ears on the upper corners of the forehead, the right one slightly folded.
- FACE COMPLETELY EMPTY: smooth blank white. No eyes, no nose, no mouth, no eyebrows, no blush.
- Hat: an old golden-brown straw hat with a stiff brim, NOT a soft bucket hat. Copy its shape from the hat guide. Its flat pieces: (1) a narrow crown, lighter yellow-brown (#cf8e2c), with one rounded peak left of the middle, a dip, then a flat shelf and a steep right side; it stands clearly above the brim and ends before the right ear; (2) a thick front band of brim, golden brown (#b07404), running across the top of the forehead; (3) a short rounded brim lobe on the left, separated from the front band by a small notch, ending beside the ear; (4) a big rounded brim lobe hanging down behind the head on the right, to about the middle of the head. One flat colour on the brim, no second rim line. Both black ears are in FRONT of the brim. Three tiny black worn specks, short darker straw flecks (#7d5200) following the edge of the brim, no big white holes. (5) A dark navy cloth band (#2f4560) wraps around the bottom of the crown, just above the brim. (6) Three short curved black hairs poke out through the very top of the peak, as if they broke through the straw.
- Outer coat: a long open coat, dark slate blue (#475569), reaching the middle of the shins. It hangs open at the front from collar to hem, showing the robe underneath. A narrow flat band of the same blue runs down each front edge, marked by one extra line. Plain wide sleeves. No trim, no pattern.
- Inner robe: plain light grey (#b3b3b3) cross-collared robe, slightly longer than the coat. The collar is a wide band of darker grey. The flap on the RIGHT side of the picture crosses over the other one, so the collar reads like the letter y. A narrow grey cloth belt.
- A small round pale jade ring hangs from the front of the belt on a black cord, with a short red tassel.
- White cloth leg wraps with a few vertical lines, visible between the robe hem and the shoe on the right leg. Black cloth ankle boots with thin dark soles.

Pose: standing relaxed like an old master out for a stroll, whole body turned three-quarters to the left, feet slightly apart, both shoes pointing left. BOTH HANDS ARE CLASPED BEHIND THE BACK: the elbows push the sleeves outward on both sides like two rounded handles, and no hand is visible.

Style: cheap deadpan web cartoon. Even black outline of one medium width, flat colours, one darker tone for a few simple folds. No gradients, no shine, no texture, no soft shading. Not a mascot, not a sticker, not kawaii.

Background: fully transparent, a PNG with a real alpha channel. No ground, no shadow, no checkerboard, no white glow. No text.
```

### Sửa mũ của ảnh 1 (lượt 1 sai dáng mũ)

Nhắn tiếp trong chat đang có ảnh 1, đính kèm `xuong-2-dau-mu.png`.

```text
Keep the whole picture exactly as it is: same head, ears, clothes, pose, size, position and transparent background. Change ONLY the hat. The hat is wrong: it looks like a soft bucket hat. The attached picture is the hat guide: copy its shape and how it sits on the head, scaled to this head.

The hat: an old golden-brown straw hat with a stiff brim, NOT a soft bucket hat. Copy its shape from the hat guide. Its flat pieces: (1) a narrow crown, lighter yellow-brown (#cf8e2c), with one rounded peak left of the middle, a dip, then a flat shelf and a steep right side; it stands clearly above the brim and ends before the right ear; (2) a thick front band of brim, golden brown (#b07404), running across the top of the forehead; (3) a short rounded brim lobe on the left, separated from the front band by a small notch, ending beside the ear; (4) a big rounded brim lobe hanging down behind the head on the right, to about the middle of the head. One flat colour on the brim, no second rim line. Both black ears are in FRONT of the brim. Three tiny black worn specks, short darker straw flecks (#7d5200) following the edge of the brim, no big white holes. (5) A dark navy cloth band (#2f4560) wraps around the bottom of the crown, just above the brim. (6) Three short curved black hairs poke out through the very top of the peak, as if they broke through the straw.

Remove the old hat completely. FACE STAYS EMPTY. Same even black outline and flat colours. Export a PNG with a real alpha channel, no checkerboard, no white glow, no shadow, no text.
```
