# Vẽ lại 3 ảnh có cô gái: nét cưng chiều

File này dành cho agent tạo ảnh (Codex). Theo đúng mục "Quy tắc" trong `PROMPTS.md`: dùng công cụ tạo ảnh có sẵn, không vẽ thay bằng code, không sửa file khác, không commit.

Lý do vẽ lại: nụ cười há miệng bị cứng và sai nét, tay áo che miệng không thấy bàn tay, cằm hất cao. Bản mới **không cười thành tiếng**: môi khép, mắt mềm, hai người nhìn nhau trìu mến.

Lưu **tên mới**, không ghi đè ảnh cũ. Thư mục gốc: `videos/10-gio-di-ngu/0004-chua-ai-muon-ve/assets/`.

| Thứ tự | File lưu | Khổ | Ảnh tham chiếu đưa vào | Thay cho |
|---|---|---|---|---|
| 1 | `vat/nu-2.png` | dọc 2:3 | `vat/nu.png`, `vat/nam.png` | `vat/nu.png` |
| 2 | `vat/nu-diu-dang.png` | dọc 2:3 | `vat/nu-2.png` | `vat/nu-cuoi.png` |
| 3 | `canh/mua-2.png` | ngang 16:9 | `canh/mua.png`, `vat/nu-2.png`, `vat/nam.png` | `canh/mua.png` |

Mỗi ảnh tạo 3 bản, mở xem ở cỡ thật, giữ bản có khuôn mặt đẹp nhất. Chỉ lưu bản đã chọn.

## 1. `vat/nu-2.png`

```text
Traditional East Asian ink wash painting (shui-mo) on warm ivory xuan paper, same medium, brushwork and robe as the reference images. Soft wet ink gradients, a few fine confident brush lines, black ink, diluted grey and warm ivory only.

The same young woman in her early twenties, alone, large half-body portrait from the waist up, same size and position in the frame as in the reference. Side profile facing left. She looks at the man she loves, who is just outside the picture and slightly taller than her: her face is level with the chin relaxed, not lifted, only her gaze goes slightly upward. Soft half-lowered eyelid with fine lashes, lips closed in a small tender smile, a faint blush of diluted ink on the cheek. Delicate, natural profile: smooth forehead, small softly rounded nose, small rounded chin, slender neck. Long black hair falling down her back, half tied with one plain hairpin, a few loose strands near the cheek.

Plain pale robe with wide sleeves and a modest crossed collar. Both hands are hidden inside the sleeves, resting in her lap. The outline along the pale robe is dark and unbroken; the lines of the face are much thinner and lighter than the lines of the robe.

The figure is cut off by the bottom edge. Completely plain flat ivory paper behind her: no scenery, no mist, no glow, no shadow.
Do not paint: open mouth, teeth, laughter, visible hands, a second person, text, calligraphy, seal, signature, border.
```

## 2. `vat/nu-diu-dang.png`

```text
Traditional East Asian ink wash painting (shui-mo) on warm ivory xuan paper, same medium and brushwork as the reference image. Soft wet ink gradients, a few fine confident brush lines, black ink, diluted grey and warm ivory only.

The same young woman as in the reference, same face, same hairstyle, same hairpin, same plain pale robe, alone, large half-body portrait from the waist up. Three-quarter view facing left. Her head is tilted gently to one side, as if resting against someone who cherishes her. She looks back at him with warm, adoring eyes, softly narrowed but open, lips closed in a small shy smile, a faint blush of diluted ink on the cheeks. She feels loved and completely at ease. Both eyes are the same size and level with each other, the face is symmetrical and calm. The whole face is uncovered.

Both hands are hidden inside the wide sleeves, folded low at her waist. The outline along the pale robe is dark and unbroken; the lines of the face are much thinner and lighter than the lines of the robe.

The figure is cut off by the bottom edge. Completely plain flat ivory paper behind her: no scenery, no mist, no glow, no shadow.
Do not paint: open mouth, teeth, laughter, a sleeve or hand near the face, visible hands, a second person, text, calligraphy, seal, signature, border.
```

## 3. `canh/mua-2.png`

```text
Edit the first reference painting (the boat in the rain). Keep the composition, the boat, its size and position, the bamboo canopy, the hanging vermilion lantern, the hills, the mist, the reeds, the water rings, the muted moss green and grey colours and the brushwork exactly as they are. Change only the two people.

The same young man and young woman, a couple in their early twenties, sit close together at the mouth of the canopy, sheltering from the rain. His dark outer robe is draped like a shawl over both of them, covering her head and her shoulders. He bends his head toward her and looks down at her with a tender, doting expression, lips closed in a small smile. She leans against his shoulder and looks up at him, eyes soft and half open, lips closed in a small happy smile. They are quiet, warm and completely absorbed in each other.

Both are fully clothed. All hands are hidden inside sleeves or under the robe, no raised arms. The faces are small, so draw them with only a few very fine ink lines, natural and delicate. The boat is dry inside: no water around their bodies.
Do not paint: open mouths, teeth, laughter, kissing, visible hands, falling rain streaks, extra people, text, calligraphy, seal, signature, border.
```

## Kiểm từng ảnh

- [ ] Phóng to khuôn mặt: môi khép, không thấy răng, hai mắt cân, mũi và cằm tự nhiên.
- [ ] Không có bàn tay nào lộ ra, không có tay áo che mặt.
- [ ] Là cùng một cô gái ở cả ba ảnh: cùng kiểu tóc, cùng trâm, cùng áo.
- [ ] Hai ảnh trong `vat/`: nền trống trơn một màu, viền áo liền nét, cô gái quay mặt sang trái.
- [ ] `mua-2.png`: thuyền, đèn, núi trùng vị trí với `mua.png`.

Báo cáo khi xong: kích thước thật của từng ảnh, đã tạo mấy bản, còn chỗ nào chưa đạt.
