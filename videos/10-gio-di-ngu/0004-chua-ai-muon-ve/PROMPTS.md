# Giao việc tạo tranh: Chưa ai muốn về

File này dành cho agent tạo ảnh (Codex). Đọc hết phần "Quy tắc" trước khi tạo ảnh đầu tiên.

## Việc cần làm

Tạo 23 tranh thủy mặc cho một video nhạc, mỗi tranh một file PNG, lưu đúng thư mục và đúng tên trong bảng.

| Loại | Thư mục lưu (tính từ gốc repo `E:\Git\studio-v2`) | Số ảnh |
|---|---|---|
| Vật rời trên giấy trống | `videos/10-gio-di-ngu/0004-chua-ai-muon-ve/assets/vat/` | 10 |
| Cảnh kín khung | `videos/10-gio-di-ngu/0004-chua-ai-muon-ve/assets/canh/` | 13 |

Ảnh mẫu, đã được duyệt, **chỉ đọc, không ghi đè**:

| File | Dùng để giữ |
|---|---|
| `videos/10-gio-di-ngu/0004-chua-ai-muon-ve/assets/chieu.png` | Nét vẽ, màu giấy, thuyền, đèn, người nam, người nữ |
| `videos/10-gio-di-ngu/0004-chua-ai-muon-ve/assets/trang.png` | Màu đêm, trăng, sương đêm |

## Quy tắc

1. Dùng công cụ tạo ảnh có sẵn. **Không** vẽ thay bằng SVG, canvas, Python hay ghép ảnh. Không có công cụ tạo ảnh thì dừng và báo người dùng. Không gọi API có khóa hay dịch vụ trả phí khi người dùng chưa đồng ý.
2. Mỗi ảnh: đưa ảnh mẫu ghi ở mục "Mẫu" vào làm ảnh tham chiếu, dán **Phong cách chung** (V hoặc C) rồi dán prompt của ảnh đó.
3. Tạo theo đúng thứ tự trong file. Tạo `nam.png` và `nu.png` trước, vì các ảnh sau dùng hai ảnh này làm mẫu nhân vật.
4. Khổ ngang là 16:9, dọc là 2:3, lấy độ phân giải lớn nhất công cụ cho phép (cạnh dài từ 1536 px). Không ra được 16:9 thì dùng khổ ngang gần nhất và giữ mọi chi tiết quan trọng trong vùng 16:9 ở giữa. Không kéo giãn, không phóng to ảnh nhỏ.
5. Mở xem từng ảnh sau khi tạo, đối chiếu mục "Kiểm từng ảnh". Chưa đạt thì tạo lại, tối đa 3 lần, rồi giữ bản tốt nhất và ghi vào báo cáo.
6. File đã có sẵn trong thư mục đích thì bỏ qua, không ghi đè.
7. Chỉ thêm ảnh vào hai thư mục trên. Không sửa code, không sửa file khác, không commit.

## Nhân vật (giống nhau ở mọi ảnh)

- **Người nam:** ngoài hai mươi, dáng gầy, tóc đen búi củ tỏi đơn giản, không râu, áo rộng xám sẫm trơn.
- **Người nữ:** ngoài hai mươi, dáng mảnh, tóc đen dài thả sau lưng, nửa búi bằng một cây trâm trơn, áo rộng sáng màu trơn, cổ chéo kín đáo.
- Mặt chỉ gợi bằng vài nét mực mảnh.

## Phong cách chung V (cho vật rời, thư mục `vat`)

```text
Match the reference images exactly in medium and brushwork: traditional East Asian ink wash painting (shui-mo) on warm ivory xuan paper, soft wet ink gradients, a few confident dry brush strokes, restrained palette of black ink, diluted grey and warm ivory. Vermilion is allowed only on the paper lantern.
One isolated subject only. The background is completely plain flat ivory paper from edge to edge: no scenery, no mist, no wash, no glow, no cast shadow. Clean, continuous, clearly visible ink outline around the whole subject. Generous empty paper around it, except where the prompt says it is cut off by an edge.
No text, no calligraphy, no seal stamp, no signature, no border, no frame.
```

## Phong cách chung C (cho cảnh kín khung, thư mục `canh`)

```text
Match the reference images exactly in medium and brushwork: traditional East Asian ink wash painting (shui-mo) on xuan paper with subtle visible fibre, soft wet-on-wet ink gradients, a few confident dry brush strokes, large areas of empty space, mist dissolving the edges. Quiet, nostalgic, intimate mood. The painting fills the whole frame. A vermilion paper lantern, when present, is the only saturated warm colour.
No text, no calligraphy, no seal stamp, no signature, no border, no frame, no cherry blossoms, no birds.
```

---

## A. Vật rời · lưu vào `videos/10-gio-di-ngu/0004-chua-ai-muon-ve/assets/vat/`

### 1. `vat/nam.png` · dọc 2:3 · Mẫu: `chieu.png`

```text
The same young man as in the reference painting, alone, large half-body portrait from the waist up, filling most of the frame. Side profile facing right, chin slightly lifted, looking at someone just outside the picture with a faint warm smile. Black hair in a simple topknot with a few loose strands, no beard, plain dark grey robe with wide sleeves in broad wet brush strokes. Face drawn with only a few fine ink lines, gentle and understated. The figure is cut off by the bottom edge; clear empty paper above, left and right.
```

### 2. `vat/nu.png` · dọc 2:3 · Mẫu: `chieu.png`, `vat/nam.png`

```text
The same young woman as in the reference painting, alone, large half-body portrait from the waist up, filling most of the frame, at the same scale as the portrait of the young man. Side profile facing left, looking at someone just outside the picture, a soft laugh just beginning. Long black hair falling down her back, half tied with one plain hairpin, a few strands lifted by the wind. Plain pale flowing robe with wide sleeves and a modest crossed collar, light grey ink folds. Face drawn with only a few fine ink lines, gentle and understated. The outline along the pale robe must be dark and unbroken. The figure is cut off by the bottom edge; clear empty paper above, left and right.
```

### 3. `vat/nu-cuoi.png` · dọc 2:3 · Mẫu: `vat/nu.png`

```text
The same young woman, alone, large half-body portrait from the waist up, three-quarter view facing left, laughing with her eyes closed into soft curves, one long sleeve raised to half cover her mouth. Same hair, same hairpin, same plain pale robe with a modest crossed collar. The outline along the pale robe must be dark and unbroken. The figure is cut off by the bottom edge; clear empty paper above, left and right.
```

### 4. `vat/nu-mui-thuyen.png` · dọc 2:3 · Mẫu: `vat/nu.png`

```text
The same young woman, alone, full figure, seated on the ground with her legs folded under her robe, seen from behind and slightly from the right, her head turned a little so that only the edge of her cheek is visible. Long black hair falling straight down her back, half tied with one plain hairpin. The pale robe spreads softly around her. Very light, delicate ink, as if remembered in a dream, but the outline is still continuous. The whole figure is visible with empty paper on all sides. Do not paint a boat or a seat.
```

### 5. `vat/nam-nhin-trang.png` · dọc 2:3 · Mẫu: `vat/nam.png`

```text
The same young man, alone, full figure, seated on the ground with one knee raised and one arm resting on it, seen from behind and slightly from the left, his head lifted to look up at something high in the sky. Topknot, plain dark grey robe in broad wet ink strokes. Lonely but calm. The whole figure is visible with empty paper on all sides. Do not paint a moon, a boat or a seat.
```

### 6. `vat/den.png` · dọc 2:3 · Mẫu: `chieu.png`

```text
One large vermilion paper lantern, the same one that hangs at the bow of the boat in the reference, seen close up, hanging from the end of a thin curved bamboo pole that enters from the upper right corner. Soft vermilion wash with thin ribs showing through the paper, dark ink caps at top and bottom, a short tassel. The lantern is centred and fully visible. No characters or pattern on the lantern, no light glow.
```

### 7. `vat/mai-cheo.png` · ngang 16:9 · Mẫu: `chieu.png`

```text
One single long wooden oar, seen close up, lying diagonally from the upper right corner down to the lower left, the flat blade at the lower left end. Dark ink with dry brush wood grain, a few drops of water falling from the tip of the blade. The blade is fully visible; the handle is cut off by the upper right corner. Object only: no hands, no person, no boat, no water surface.
```

### 8. `vat/lau-lon.png` · dọc 2:3 · Mẫu: `chieu.png`

```text
Three tall silvergrass reeds seen very close up, growing from the bottom edge and bending to the right in the wind, with large soft feathery plumes in pale silver grey, fine dry brush hairs, a few seeds drifting off. Long thin dark ink stems and two or three curved blades. The stems are cut off by the bottom edge; the plumes are fully visible.
```

### 9. `vat/am-tra.png` · ngang 16:9 · Mẫu: `chieu.png`

```text
A small plain clay teapot and two small plain tea cups standing close together on a simple low wooden tray, seen slightly from above. Dark brown-black ink wash, dry brush texture, no pattern. No steam, no hands, no table.
```

### 10. `vat/may.png` · ngang 16:9 · Mẫu: `chieu.png`

```text
One long horizontal drift of cloud painted in diluted grey ink wash, soft wet edges, thicker in the middle and thinning into fine wisps at both ends, a little empty paper showing through. For this image only, soft edges are wanted instead of an outline. The cloud does not touch any edge of the picture.
```

---

## B. Cảnh kín khung · lưu vào `videos/10-gio-di-ngu/0004-chua-ai-muon-ve/assets/canh/`

Tất cả khổ ngang 16:9.

### 11. `canh/ben-song.png` · Mẫu: `chieu.png` · lời "Mai ghé bến sông nào"

```text
Late afternoon, warm ivory paper tone. A small old wooden river landing with a few worn steps leading into calm misty water on the right side of the frame, one bare leaning willow above it. The left two thirds are open water and mist. No boat, no people, no lantern.
```

### 12. `canh/bac-dau.png` · Mẫu: `chieu.png` · lời "Khi tóc mình bạc như lau"

```text
An imagined far future, very pale and bright. A field of white silvergrass in the wind along a river bank. In the middle distance an elderly man and an elderly woman sit side by side on the bank, seen from behind, shoulders almost touching, looking at the river. Their hair is as white as the reeds: his in a small topknot, hers long and half tied with a plain hairpin. He wears a dark grey robe, she wears a pale robe. Small figures, much empty space above.
```

### 13. `canh/den-chai.png` · Mẫu: `chieu.png`, `trang.png` · lời "Đèn chài vừa chớm đỏ"

```text
Dusk turning into night, grey-blue ink washes with a last trace of warm ivory at the horizon. A wide misty river. Far away, five or six tiny fishing boats scattered along the horizon line, each with one small vermilion light just lit and a short soft reflection. No people visible, no moon. The lower half is calm dark water.
```

### 14. `canh/trang-non.png` · Mẫu: `trang.png` · lời "Trăng non vừa qua đồi"

```text
Early night in deep indigo ink. A thin pale crescent moon has just risen above the soft dark ridge of a hill on the right. Low mist lies along the foot of the hill and over the river. Large empty night sky on the left. No boat, no people, no lantern, no stars.
```

### 15. `canh/trang-nuoc.png` · Mẫu: `trang.png` · lời "Vỡ cả một khoảng trời", nền cho mái chèo

```text
Looking down at still dark river water that fills the whole frame, deep indigo ink with soft paper texture. In the exact centre, one very large round reflection of the full moon, pale ivory, whole and unbroken, about two thirds of the image height, with only very faint horizontal ripples across it. No boat, no oar, no people, no sky, no horizon, no plants.
```

### 16. `canh/song-dem-1.png` · Mẫu: `trang.png` · đoạn sáo và nhị

```text
Night river landscape in deep indigo ink and mist, no moon visible but soft moonlight on the water. Layered dark hills along the far bank, a line of reeds in the near left corner. The water line is a perfectly level horizontal line at 58 percent of the image height from the top. No boat, no people, no lantern, no stars.
```

### 17. `canh/song-dem-2.png` · Mẫu: `trang.png`, `canh/song-dem-1.png` · đoạn sáo và nhị, nối tiếp ảnh 16

```text
The next stretch of the same night river, further downstream, same colours and same light as the reference. The hills become lower and open into wide empty mist, one small old stone bridge very faint in the far distance. The water line is a perfectly level horizontal line at 58 percent of the image height from the top, matching the reference. No boat, no people, no lantern, no moon, no stars.
```

### 18. `canh/mua-song.png` · Mẫu: `chieu.png` · nền mưa cho "Như hôm mưa"

```text
The same wide misty river on a rainy day, muted moss green and grey ink washes, heavy low cloud, blurred wet edges, both banks hidden. Many small rings on the water surface in the lower half. No boat, no people, no lantern. Do not paint falling rain streaks.
```

### 19. `canh/mua.png` · Mẫu: `chieu.png`, `vat/nam.png`, `vat/nu.png`, `canh/mua-song.png` · lời "Hai đứa cười nghiêng ngả"

```text
A closer view of the same boat from the side on a rainy day, the boat filling about two thirds of the width. The same young man and the same young woman sit close together at the mouth of the small woven bamboo canopy, soaked, leaning sideways with laughter; he holds one wide sleeve above her head as a poor umbrella. Shallow rainwater has gathered in the bottom of the boat. Both are fully clothed in the same plain robes. Faces only lightly suggested, clearly laughing. The unlit vermilion lantern hangs at the bow. Muted moss green and grey ink washes, heavy low mist, small rings on the water around the boat. Do not paint falling rain streaks.
```

### 20. `canh/mo-mui-thuyen.png` · Mẫu: `chieu.png` · lời "Thấy ai ngồi nơi mũi thuyền"

```text
A dream, almost white. View from inside the small wooden boat looking forward along its deck to the empty bow, which points into thick bright fog. The bow is in the lower centre of the frame. Very diluted grey ink, extremely low contrast, everything fading into white. A pale full moon barely visible high in the fog. The bow is empty: no people, no lantern. Leave clear empty space above the bow, where a seated figure will be added later.
```

### 21. `canh/trang-mot-minh.png` · Mẫu: `trang.png` (sửa từ ảnh này) · lời "chỉ trăng theo ta về"

```text
Edit the reference painting. Keep everything exactly the same: composition, moon, moon reflection, mountains, mist, reeds, boat, canopy, oar, glowing lantern, colours and brushwork. Remove the young woman and her reflection completely, leaving her place in the boat empty. The young man stays exactly where he is, his head slightly lowered. Make the night a little deeper and quieter.
```

### 22. `canh/song-hep.png` · Mẫu: `chieu.png` · lời "Sông nào có rộng đâu"

```text
Clear quiet morning, warm ivory paper tone, the mist has completely lifted. High view from a hill, looking down at a small, narrow river. Both grassy banks are clearly visible and surprisingly close to each other, only about three boat lengths apart. The same small wooden boat with its woven canopy floats in the middle of the narrow water, empty, seen from above and small in the frame. Reeds along both banks, a footpath on each side. The point of the picture is how small and narrow the river really is. No people.
```

### 23. `canh/ket.png` · Mẫu: `chieu.png`, `canh/song-hep.png` · đoạn nhạc kết

```text
Dawn, very pale warm ivory. The same small wooden boat, empty, tied with a rope to a short wooden post at the grassy river bank, on the right third of the frame. The vermilion lantern at the bow is no longer lit. Still water with a soft reflection, a few reeds. The left two thirds are almost empty paper and calm water. No people.
```

---

## Kiểm từng ảnh

- [ ] Đúng thư mục, đúng tên, là PNG, cạnh dài từ 1536 px, không kéo giãn.
- [ ] Không chữ, chữ Hán giả, con dấu, chữ ký, viền khung.
- [ ] Nét vẽ và màu giấy khớp `chieu.png` (cảnh ngày) hoặc `trang.png` (cảnh đêm).
- [ ] Đúng số người. Người nam và người nữ khớp mô tả ở mục "Nhân vật", nhìn là phân biệt được.
- [ ] Không có màu nóng rực nào ngoài đèn lồng.
- [ ] Ảnh trong `vat/`: nền trống trơn một màu, không sương, không bóng đổ, viền liền nét (trừ `may.png`).
- [ ] `nam.png` nhìn sang phải, `nu.png` nhìn sang trái, cỡ người ngang nhau.
- [ ] `song-dem-1.png` và `song-dem-2.png`: đường mặt nước cùng độ cao.
- [ ] `trang-mot-minh.png` trùng bố cục `trang.png`, chỉ mất người nữ.

## Báo cáo khi xong

Liệt kê: ảnh đã tạo và kích thước thật, ảnh phải tạo lại mấy lần, ảnh chưa đạt và lý do. Chưa mở xem ảnh nào thì ghi rõ "chưa kiểm".
