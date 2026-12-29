# Prompt tiếng động cho Suno Sounds

Suno: Create > Custom > chọn **Sounds**. BPM và Key để trống. Mỗi lần ra hai bản, tải cả hai (WAV nếu có), bỏ vào `shared/assets/audio/` theo tên dưới, thêm `-1`, `-2`.
Độ dài ghi trong prompt chỉ là gợi ý, dài hơn thì agent cắt. Người dùng dùng gói Pro. Nhận xong ghi nguồn (Suno Pro, ngày) vào `shared/assets/SOURCES.md` hoặc file nguồn của kho.

| Tên file | Loại | Dùng ở (giây của cảnh) |
|---|---|---|
| `sfx-tu-luc` | One Shot | tung chưởng 0,0–1,0; đấu khí 0,0 và 1,0 (lần hai chỉnh cao độ) |
| `sfx-luc-lao-toi` | One Shot | tung chưởng 1,0 và 1,8; đấu khí 0,55, 1,55, 2,0 |
| `sfx-no-chuong` **đã có, đã ghép** | One Shot | tung chưởng 2,0; đấu khí 2,8 |
| `sfx-dau-luc` | Loop | đấu khí 2,2–2,8 |
| `sfx-vo-khung` | One Shot | đấu khí 3,25; cảnh vỡ khung |
| `sfx-set-bung` | One Shot | ra mắt 0,6 |
| `sfx-set-chay` | Loop | ra mắt 0,6 tới hết |

## sfx-tu-luc

```text
Magical fire energy charging up in a warrior's palm, low rumble rising in pitch and intensity, crackling flames swirling inward, tense build-up that stops abruptly at the peak, close perspective, about 1.5 seconds, dry, no music, no melody, no voice
```

## sfx-luc-lao-toi

```text
Huge fireball rushing straight at the listener, fast roaring whoosh growing from distant to very close, deep bass and burning air, ends suddenly at full volume, under 1 second, dry, no music, no melody, no voice
```

## sfx-no-chuong

```text
Massive magical energy explosion, instant hard impact with deep sub bass punch, fiery blast and expanding shockwave sweeping across open ground, falling embers and debris in the tail, starts immediately, about 3 seconds, cinematic, no music, no voice
```

## sfx-dau-luc

```text
Two powerful energy beams colliding and grinding against each other, continuous unstable roar, fire on one side and electric ice on the other, trembling pressure, sizzling sparks, constant intensity, seamless loop, no music, no rhythm, no voice
```

## sfx-vo-khung

```text
Giant sheet of glass shattering violently, sharp crack at the very start, large shards flying outward and scattering, bright and crisp, about 1.5 seconds, dry, no music, no voice
```

## sfx-set-bung

```text
Sudden lightning strike very close, sharp electric crack at the very start followed by a short powerful thunder boom, majestic and intimidating, about 2 seconds, no rain, no music, no voice
```

## sfx-set-chay

```text
Electric arcs continuously crackling in a ring around a person, high voltage buzzing and snapping with a low steady hum, constant intensity, seamless loop, no thunder, no music, no rhythm, no voice
```

## Dùng cái này: gộp 6 tiếng chung một file

Người dùng chốt 29/12/2026: ưu tiên tiếng chung, dùng lại được nhiều cảnh, gộp một file cho đỡ tốn lượt tải. Ô prompt của Suno tối đa 500 ký tự. Các prompt riêng ở trên chỉ dùng khi một cảnh thật sự cần.

| Tiếng | Cảnh dùng |
|---|---|
| Kiếm chém | một chiêu, liên kích |
| Đấm trúng | tát, hất bay, liên kích |
| Người ngã | tát, một chiêu, hất bay |
| Sét đánh | ra mắt |
| Kính vỡ | vỡ khung, đấu khí |
| Tụ lực | tung chưởng, đấu khí, khí thế |

```text
Six separate sound effects, 1 second of total silence between each, in order: 1) sword slash, sharp metal swing; 2) hard punch impact; 3) heavy body falling on the ground, thud; 4) thunder strike, sharp crack and boom; 5) glass shattering; 6) energy power-up, low rumble rising in pitch. Each about 1 to 2 seconds, clean, dry, close, no music, no melody, no rhythm, no voice
```
