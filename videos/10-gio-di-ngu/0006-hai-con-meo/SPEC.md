# Hai con mèo bên cửa sổ

- Tóm tắt: Rap đối đáp của hai con mèo, một con thích nằm yên, một con thích đi, cuối bài đổi chỗ cho nhau
- Nền tảng: TikTok (kênh 10 giờ đi ngủ), 1080×1920, 30 fps
- Thời lượng: 189,1 giây, bằng đúng bài hát (dài hơn 3 phút nên không đăng được Shorts)
- Ngôn ngữ: Tiếng Việt, giọng miền Tây, giữ nguyên lời người dùng gửi (bản 2, 27/12/2026)
- Hook: khung đầu đã có hai con mèo ngồi hai đầu bệ cửa, một con mặt lì; câu hát vào ngay
- CTA: không
- Theme: hoạt hình nét đen phẳng, nền chuyển từ trắng sang vàng đất. Lời hát font Cherry Bomb One (người dùng chọn 27/12/2026, `font.ts`), tên bài Roboto. Chữ "kikixii" nhỏ, mờ, trôi chậm quanh khung suốt bài
- Nhạc: 108 BPM nhưng trôi tới 0,25 giây ở đầu và cuối bài, nên dùng phách đo được (`nhip.json`), không dùng lưới cố định

Tên bài và tên video là tên tạm, chốt ở bước 2 của quy trình.

## Người dùng đã yêu cầu (27/12/2026)

- Làm theo kiểu của video mẫu `Download.mp4` (gốc repo, không vào git), với bài hát khác.
- Lời bài hát và prompt nhạc do người dùng gửi.
- Gà avatar của người dùng cũng nhảy trong đám hàng xóm (vẽ SVG ở `Nhay.tsx`, theo `assets/avatar/goc.png`).
- Mèo nam màu đen.
- Ảnh do ChatGPT tạo, agent viết prompt (`PROMPTS.md`). Code chỉ làm chữ, vệt nắng, chuyển khung theo nhạc.
- Dùng GIF các con mèo meme nổi tiếng, mỗi con nhảy theo nhịp. Dùng thẳng GIF đã xóa nền, không cần vẽ lại. Phần hình còn lại theo kiểu video mẫu.

## Học gì từ video mẫu

Mẫu dài 97 giây, khung 576×1024, khoảng 17 lần cắt cảnh.

| Mẫu làm | Mình làm |
|---|---|
| Nét đen đều, tô phẳng, vài màu, nền gần như trống | Giữ |
| Nhân vật đứng yên, chỉ miệng đổi giữa 2–3 hình khi nói | Giữ. Miệng mở đúng từng tiếng hát |
| Đổi tư thế là đổi hẳn, không có khung chuyển tiếp | Giữ. Đổi đúng phách |
| Cảnh hai người xen cận mặt; mặt lì được giữ lâu cho buồn cười | Giữ |
| Câu chốt: phóng cận, vạch tốc độ, mặt tối sầm, giọt mồ hôi | Giữ, chỉ dùng ở câu chốt |
| Lời nằm trong ô trắng bo góc, chữ đen đậm, dưới hình | Bỏ ô nền, chữ Cherry Bomb One đen viền trắng. Hát tới chữ nào chữ đó đổi màu: mèo đen xanh dương, Tam thể cam. Đoạn đối đáp thì lời lệch về phía con đang hát |
| Hình ngang nằm giữa hai dải đen | Bỏ. Vẽ kín khung dọc |

Chỉ học cách kể. Không dùng lại nhân vật, hình, lời thoại hay âm thanh của mẫu (mẫu là phim của người khác, có tên kênh trên hình).

## Đề xuất, chờ duyệt

- **Bối cảnh:** nhà bên sông miền Tây (ghe, đò ngang, dừa nước), theo lời bản 2.
- **Nam:** mèo đen (người dùng chốt), tròn, mắt trắng dẹt có con ngươi dọc, mí sụp, gần như không đổi nét mặt. Nét trong thân vẽ màu xám nhạt để không chìm vào màu đen. Đứng trong bóng thì chỉ còn thấy hai con mắt.
- **Nữ:** mèo tam thể, chủ yếu trắng để tách hẳn khỏi mèo đen, gọn, mắt bầu dục đen đặc, đuôi luôn động đậy. Đuôi nói thật thay cho miệng.
- **Hình xuyên suốt là vệt nắng trên bệ cửa.** Ở đoạn của nam, mèo đen cứ nhích dần ra khỏi nắng mà không ai giải thích. Đến câu của nữ "mà chỗ nhiều nắng anh chừa cho em" thì người xem mới hiểu. Cuối bài hai con cùng ngồi trong vệt nắng đó.
- **Cảnh cuối lặp lại đúng khung đầu**, nhưng lần này con đổi chỗ là mèo đen, và đuôi mèo đen ngắn quá quấn không nổi, đuôi cô quấn lại đủ ba vòng (trả lại câu "gió gì mà quấn tới ba vòng").
- **Tạo hình:** phải giống nét video gốc (người dùng yêu cầu 27/12/2026): nét mảnh vẽ tay hơi lệch, nhìn nghiêng ba phần tư, đầu to, thân nhỏ đứng thẳng như người, mặt rất ít nét, màu trầm, nhiều khoảng trống. Chuẩn là `assets/meo/hai-meo-2.png`; bản `hai-meo.png` bị loại. Ngồi thì ngồi như người, hai chân ngắn buông xuống mép bệ. Mèo đen to gần gấp đôi mèo tam thể.
- **Khớp miệng:** mỗi tư thế có ba khung miệng (ngậm, hé, mở), code chọn khung theo từng tiếng hát.
- **Mèo hàng xóm:** các con mèo meme ảnh thật đã xóa nền, viền trắng kiểu nhãn dán cho hợp với nền hoạt hình. Danh sách ở `PROMPTS.md`. Chỉ hiện ở đoạn nhạc không lời (sau B01, B07, B12), không hiện ở cảnh cuối.

## Cách làm hình

1. ChatGPT tạo ảnh: hai mèo chính theo từng tư thế (nền xanh, mỗi tư thế ba khung miệng), bệ cửa và vài phông nền, vài ảnh cận mặt cho câu chốt.
2. Script tách nền xanh thành PNG trong suốt.
3. Code ghép theo nhạc: đổi tư thế đúng phách, đổi khung miệng theo từng tiếng hát, cắt cận ở câu chốt. Vạch tốc độ, nền tối sầm, giọt mồ hôi, vệt nắng và ô lời đều vẽ bằng code.
4. Mèo meme: `gom-gif.py` xóa nền, chọn 6 khung một vòng, code chọn khung theo phách.

## Mục tiêu

Người xem cười vì hai con mèo cãi nhau, rồi muốn gửi cho người hay ngồi cạnh mình.

## Prompt nhạc (người dùng gửi)

```text
Vietnamese romantic storytelling rap duet, 108 BPM, fast-paced bouncy hip-hop groove, Japanese folk fusion, playful witty romance with subtle bittersweet undertones. Warm low male rap voice, bright charming female rap voice. Solo male first verse, solo female second verse, rapid alternating male and female dialogue in the final section. Crisp Vietnamese pronunciation, natural tonal contours, tight rhythmic delivery, internal rhymes, syncopated phrasing, short vowels, minimal singing. Distinct beat stops for spoken punchlines. Deep groovy bass, punchy kick and snare, tight shime-daiko rhythm, deep o-daiko accents, playful koto riffs, short shakuhachi responses. Immediate vocal entry, short instrumental transitions, dynamic flow changes, intimate spoken ending. Clean modern production, upfront dry vocals, cheerful yet nostalgic.
```
