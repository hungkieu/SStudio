# Kế hoạch studio phim gấu

Trạng thái: **đã chốt 29/12/2026, đang làm giai đoạn 2.** Đã có khung mẫu, prompt 6 ảnh và database biểu cảm tham khảo. Chưa có ảnh nhân vật, giọng hay máy dựng. Quy trình chung vẫn là 7 bước ở `videos/README.md`, file này chỉ ghi phần khác đi cho phim gấu.

## 1. Mục tiêu

Làm được nhiều tập phim hài kiểu đầu gấu trúc (沙雕动画), tập sau rẻ hơn tập trước vì dùng lại kho.

Ba nguyên tắc:

1. **Kịch bản gọi tài nguyên, không làm tài nguyên để dành.** Chỉ vẽ thứ có trong bảng bóc tách của một kịch bản đã duyệt.
2. **Tập phim là dữ liệu, không phải code.** Mỗi tập là một danh sách cảnh ghi ai, ở đâu, mặt gì, tư thế gì, máy quay cỡ nào. Một máy dựng chung đọc danh sách đó.
3. **Duyệt thứ rẻ trước thứ đắt.** Chữ, rồi giọng, rồi nhịp, rồi mới tới hình.

## 2. Các bộ phận

Một agent làm hết, nhưng mỗi vai có đầu ra riêng và một điểm duyệt.

| Bộ phận | Đầu ra | Nằm ở | Bạn duyệt |
|---|---|---|---|
| Biên kịch | `SPEC.md`, `script.md` | Thư mục tập | Truyện, câu thoại |
| Trợ lý đạo diễn | Bảng bóc tách trong `TASKS.md` | Thư mục tập | Không cần |
| Thiết kế nhân vật | Đầu, mặt, thân theo tư thế | `shared/phim/` | Bảng mẫu nhân vật |
| Bối cảnh, đạo cụ | Nền, đồ vật | `shared/phim/` | Bảng mẫu |
| Lồng tiếng | Giọng từng vai, `vo.json` | `assets/vo/` của tập | Nghe |
| Đạo diễn, dựng | `tap.ts` (danh sách cảnh) | Thư mục tập | Xem trong Remotion Studio |
| Hậu kỳ | Phụ đề, nhạc, tiếng động, bản xuất | `out/` của tập | Bản cuối |
| Pháp lý | `SOURCES.md` | Kho và từng tập | Khi có nguồn chưa rõ |

## 3. Kho phim

```
shared/phim/
  README.md      cách dùng, luật thêm đồ (viết ở giai đoạn 3)
  kho.ts         danh mục: id, tên, một câu tả. Agent chỉ đọc file này để chọn
  NhanVat.tsx    lắp tóc sau, thân, đầu, mặt, tóc trước theo điểm cổ
  SanKhau.tsx    máy dựng: đọc danh sách cảnh, đặt nền, nhân vật, máy quay, phụ đề
  than/<nhân vật>/<tư thế>.png   thân không đầu, kèm điểm cổ trong kho.ts
  dau/  mat/  nen/  dao-cu/  hieu-ung/     hình vẽ
  nhat-ky-anh.csv   log từng lượt tạo ảnh (mục 10)
  nghiem-thu.md     bảng kết quả nghiệm thu (mục 9)
  SOURCES.md     nguồn, giấy phép
```

- **Danh mục là `kho.ts`, không phải `catalog.json`.** Tập phim ghi sai tên hoặc gọi đồ chưa có thì `npm run lint` báo lỗi ngay, không cần thêm script kiểm.
- **Biểu cảm tham khảo nằm trong SQLite** (`shared/phim/tham-khao/bieu-cam.db`), nạp và tìm bằng skill `tach-fla`. Kho phim thật vẫn dùng `kho.ts`, vì chỉ TypeScript mới để `npm run lint` bắt được tên sai trong tập phim.
- **Bảng mẫu** là một composition `phim-bang-mau` trong Remotion Studio, bày toàn bộ kho để bạn xem một lần. Không làm thêm trang trong `docs`.
- **Nhạc và tiếng động** để ở `shared/assets/audio/` như hiện nay, không lập kho thứ hai.

### Cấu tạo nhân vật

Đơn vị chính là **tư thế**: mỗi tư thế một ảnh thân không đầu, tay vẽ liền. Đứng, quỳ, ngồi, đấm, đá đều lắp chung một cái đầu.

| Phần | Quy tắc |
|---|---|
| Đầu | Luôn rời. Góc chính là góc chéo, lật ngang để quay hướng kia. Góc ngang và lưng chỉ vẽ khi kịch bản cần |
| Mặt | Lắp vào đầu góc chéo. 3 khẩu hình: ngậm, hé, mở. Cần ghi hướng mặt và điểm giữa hai mắt (`bieu-cam.db` chưa có hai trường này) |
| Tóc | Hai lớp trước và sau. Nhìn từ trước, đuôi tóc nằm sau thân; nhìn từ lưng thì nằm trước thân |
| Thân | Mỗi bộ đồ là một thân hoàn chỉnh, không mặc chồng. Ba dáng: áo ngắn với quần, áo thụng tay rộng, vest công sở. Cùng dáng thì đổi màu và phụ kiện để ra vai khác |
| Tay rời | Ngoại lệ, chỉ khi kịch bản có câu cần tay cử động: thêm một ảnh thân thiếu tay đó và một ảnh nguyên cánh tay, xoay quanh vai |

- **Tỉ lệ khóa: cao 2,9 đầu** (người dùng chọn 29/12/2026, theo phim mẫu; trước đó là 2,5). Đầu chiếm 34–35% chiều cao, vai không rộng hơn đầu, giống nhau ở mọi nhân vật.
- **Đầu gấu hình bánh bao, không tròn** (người dùng nhắc 29/12/2026): đỉnh hẹp hơi phẳng, má phình to nhất ở 2/3 dưới, cằm bè, lệch theo hướng nhìn. Tai úp lên hai góc trán, phía sau đầu có mảng bóng xám. Đường viền chuẩn: `VIEN_DAU` trong `ve-khung.py`.
- Tay ngắn không với tới mặt: ôm đầu, che miệng, vuốt cằm là tư thế vẽ riêng, tay nằm trước đầu.
- Xếp hai người theo bề rộng đầu, không theo bề rộng thân.
- **Chiêu thức** gồm 2–3 ảnh tư thế đổi hẳn (không chuyển mượt), cộng hiệu ứng, tiếng động, rung máy. Hiệu ứng để riêng cho mọi nhân vật dùng chung. Chỉ vẽ cho nhân vật chính với một bộ đồ. Ví dụ người dùng nêu:
  - **Nắm đấm to:** lấy đà, đấm, giữ. Nắm đấm là lớp riêng để phóng to.
  - **Đá xoay người:** lấy đà, vệt xoay, chạm.
- **Thứ tự tạo nhân vật:**
  1. **Khung trước:** hình người mẫu trơn đúng tỉ lệ 2,9 đầu, đánh dấu cổ, vai (`shared/phim/khung/`, vẽ bằng `ve-khung.py`, số đo ở `khung.json`). Khung này thay cho khung xương nhiều khớp, vì thân chỉ xoay và nghiêng cả khối.
  2. **ChatGPT vẽ theo khung** (prompt ở `shared/phim/PROMPTS.md`): một ảnh nhân vật chuẩn để chốt nét, màu, tỉ lệ; sau đó từng tư thế không đầu (vẽ đủ cổ và cổ áo), và đầu riêng với mặt để trống.
  3. **Canh lại điểm cổ, vai** trên ảnh nhận được, vì ChatGPT không theo khung chính xác từng pixel.
  4. Tư thế đặc biệt và chiêu thức làm sau cùng, khi nhân vật thường đã đạt.

Trần cho tập thử: 2 đầu, 10 mặt, 3 bộ đồ, 6 tư thế, 2 nền, 4 đạo cụ. Bóc tách kịch bản ra ít hơn thì làm ít hơn.

### Luật của kho

- **Tên:** kebab không dấu, tả đúng hình (`mat-tu-dac`, `do-quan-huyen`). Không đánh số kiểu `mat-12`.
- **Vào kho khi nào:** nhân vật chính vào ngay. Nền và đạo cụ chỉ dùng một tập thì để trong thư mục tập, tập thứ hai cần tới mới chuyển vào kho.
- **Khóa sau khi dùng:** món đã có mặt trong tập đã đăng thì không đổi hình. Muốn khác thì thêm id mới. Nhờ vậy dựng lại tập cũ vẫn ra đúng như cũ.
- **Nguồn:** không có giấy phép rõ ràng thì không vào kho.

## 4. Tập phim là dữ liệu

Thời gian lấy từ `vo.json`, không ghi cứng giây:

```ts
{ cau: "B02-1", nen: "cong-duong", may: "hai-nguoi", ai: "quan", mat: "tu-dac", the: "dung" },
{ cau: "B02-2", ai: "linh", mat: "ngo-ngac" },
{ cau: "B02-3", ai: "quan", mat: "tuc-gian", dong: "ruon", vi: "ép lính trả lời" },
```

- **Mặc định đứng yên.** Không ghi `dong` thì nhân vật chỉ mấp máy miệng và chớp mắt, người đang nghe cũng đứng yên. Động tác gắn vào đúng một câu, xong tự về đứng yên.
- **Động tác là thực đơn, không phải phong cách:**

  | `dong` | Chuyển động | Dùng khi | Không dùng khi |
  |---|---|---|---|
  | `lac-dau` | Đầu lắc lư quanh cổ, 4 độ | Đắc ý, nói say sưa | Câu thoại bình thường |
  | `ruon` | Thân skew 8 độ về trước quanh bàn chân, đầu đi theo | Ép hỏi, háo hức | Chỉ để cảnh đỡ tĩnh |
  | `lui` | Như `ruon`, nghiêng về sau 7 độ, vào nhanh hơn | Sợ, sốc | Đang nghe bình thường |
  | `tay` | Tay rời xoay quanh vai, độc lập với thân | Chỉ vào thứ gì, nhấn một chữ | Mỗi lần nói |

  Độ lớn trên là mức vừa, người dùng chọn 29/12/2026 sau khi xem cảnh thử; nhịp và các động tác khác sẽ nghiên cứu thêm sau. Tay rời lúc nghỉ hạ 115 độ để khuất sau lưng.

  Người dùng lưu ý (29/12/2026): đưa các chuyển động này vào prompt thì agent dễ hiểu thành lúc nào cũng phải làm. Vì vậy ví dụ và prompt mẫu cũng phải có phần lớn câu không có động tác.

- **Lint báo lỗi** khi `dong` thiếu `vi`, một vai làm hai động tác cùng lúc, hoặc lặp một động tác ở hai câu liền nhau. Không đặt chỉ tiêu phần trăm cảnh có động tác.
- Trước khi dựng, agent in bảng các câu có động tác kèm lý do để người dùng gạch câu thừa.
- **Máy quay** có 4 cỡ: toàn, trung, cận, hai người. Thêm cỡ mới phải nói được lý do trong một câu (luật góc quay ở `videos/README.md`).
- **Miệng** tự mấp máy theo mốc chữ của đúng vai đang nói. Cách tính lấy từ `mieng()` ở `videos/10-gio-di-ngu/0006-hai-con-meo/Canh.tsx`.
- **Cảnh đặc biệt** (vòng quay, bảng hệ thống) vẫn viết riêng được, nhưng tối đa 2 cảnh mỗi tập 60 giây.
- **Trần mỗi tập 60 giây:** 10–15 cảnh, 2–3 vai có thoại.

## 5. Giọng

Mỗi vai một giọng cố định qua mọi tập, ghi trong bảng phân vai ở `shared/phim/README.md`: vai, file mẫu, engine, tốc độ, ai cho phép dùng.

- MCP Studio chỉ nhận **một giọng mẫu cho mỗi dự án**, nên mỗi vai một dự án.
- `scripts/vo-mcp.mjs` hiện cho dự án sau **thay cả cụm** của dự án trước, nên hai vai nói trong cùng một cụm sẽ mất lời một vai. Cần sửa để ghép theo từng câu và ghi thêm trường `ai` vào `vo.json`.
- `script.md` ghi tên vai đầu mỗi câu thoại. Trang thu âm chưa hiểu cách ghi này, chỉ sửa nếu bạn tự thu.
- Nguồn giọng: bạn tự thu nhiều kiểu, hoặc người quen đồng ý cho dùng. Không clone người nổi tiếng hay giọng trong phim khác.
- Có thể tạo cả F5-TTS lẫn VieNeu-TTS trên máy này. Chất lượng khi diễn hài chưa thử.

## 6. Bản quyền

- Ba file `.fla` ở gốc repo (`矢量沙雕表情`, `大眼女表情-深红`, `ha-nhan`) và phim mẫu trên YouTube **chỉ để tham khảo**, tới khi có giấy phép rõ ràng. Không đưa hình, tiếng, truyện hay lời của chúng vào kho. `ha-nhan` trùng tên nam chính của phim mẫu, nên càng không dùng làm nhân vật.
- Đã tách 106 biểu cảm từ ba file đó làm mẫu tra cứu: `shared/phim/tham-khao/README.md`. Dùng để chọn cảm xúc và xem cách vẽ mắt, miệng, không chép nét.
- Mặt trong `矢量沙雕表情.fla` trông như đồ lại từ ảnh người thật. Bộ mặt của mình vẽ mới, không theo gương mặt ai.
- Giọng và ảnh do AI tạo: ghi trong `SOURCES.md` của tập, bật nhãn khi đăng.

## 7. Lưu trữ

| Loại | Nằm ở | Git |
|---|---|---|
| Code, hình SVG, kịch bản, `vo.json` | Repo | Có |
| Giọng, nhạc, bản xuất | `assets/vo/`, `shared/assets/audio/`, `out/` | Không |
| Giọng mẫu, dự án giọng | `E:\Git\MCP\data`, `E:\tts-studio` | Không |
| Đồ tham khảo | `shared/phim/tham-khao/`, file `.fla` ở gốc repo | Chỉ database và README |

Đo ngày 29/12/2026:

- **Ổ C từng chỉ còn 2,2 GB trống** vì file tạm render và bundle thử. Từ 29/12/2026 file tạm nằm ở `out/tam/` trên ổ E (`remotion.config.ts`). Ổ E còn 169 GB.
- **Chưa thấy cơ chế sao lưu nào** cho media và giọng mẫu, dù `AGENTS.md` có ghi là sao lưu ngoài git. Mất ổ E là mất giọng của mọi vai.

Đề xuất: sau mỗi tập, chép giọng mẫu, `assets/` và bản xuất cuối sang một ổ khác. File tạm trong `out/` không cần giữ.

## 8. Lộ trình và ngân sách token

Mỗi giai đoạn một phiên mới. Token tính phần viết ra, ước lượng từ các video cũ, chưa phải số đo của phim gấu.

| # | Giai đoạn | Xong khi | Token viết ra |
|---|---|---|---|
| 1 | Kịch bản tập thử 60–90 giây | **DUYỆT:** đọc thấy buồn cười, chưa cần hình | 10–15 nghìn |
| 2 | Thử nhân vật, 6 ảnh: nhân vật chuẩn, đầu gấu, thân đứng, thân ngồi, thân đứng thiếu một tay, tay rời (ba kiểu trong một ảnh) | **DUYỆT:** nhìn ra đúng chất phim, không giống phim người khác | 15–25 nghìn |
| 3 | Bóc tách, làm kho và máy dựng | **DUYỆT:** bảng mẫu, lint sạch | 50–85 nghìn |
| 4 | Phân vai, sửa ghép giọng, tạo giọng | **DUYỆT:** nghe phân biệt được từng vai | 10–20 nghìn |
| 5 | Dựng, phụ đề, xuất, kiểm | **DUYỆT:** bản cuối, `kiem-xuat.mjs` đạt | 35–55 nghìn |
| | **Tổng tập đầu** | | **120–200 nghìn** |

Từ tập 2 chỉ còn giai đoạn 1, bóc tách phần thiếu, 4 và 5: khoảng 40–70 nghìn.

Giai đoạn 2 chạy trước giai đoạn 1 được, vì chỉ thử cách lắp nhân vật, chưa cần truyện. "Xong" nghĩa là đạt tiêu chí ở mục 9.

**Điểm dừng lỗ:**

- Giai đoạn 2 sau 3 vòng vẫn không đạt: dừng, báo số đo và hai hướng khác để bạn chọn.
- Tập 2 tốn hơn một nửa tập đầu: kho chưa đạt mục đích, dừng làm tập mới để sửa kho.

Sau tập thử, thay cột ước lượng bằng số đo thật.

## 9. Nghiệm thu

Mỗi giai đoạn chỉ có hai kết cục: **đạt thì báo cáo kèm bằng chứng, chưa đạt thì tự phân tích và sửa.**

### Vòng tự sửa

1. **Đo** hết tiêu chí của giai đoạn.
2. **Chưa đạt:** ghi số đo, nguyên nhân và dấu hiệu cho thấy đúng là nguyên nhân đó. Sửa một thứ mỗi lần, để biết thứ gì có tác dụng.
3. **Đo lại.** Trước khi báo đạt, đo lại toàn bộ một lượt, không chỉ mục vừa sửa.
4. **Cùng một nguyên nhân hỏng hai lần:** đổi cách làm, không vá tiếp.
5. **Tối đa 3 vòng.** Hết 3 vòng thì dừng, báo chưa đạt, kèm số đo từng vòng và hai hướng để người dùng chọn.

Luật để không tự chấm nương tay:

- Tiêu chí chốt trước khi làm. Agent không được nới ngưỡng hay bỏ mục. Thấy tiêu chí sai thì nêu ra, người dùng quyết.
- Mục loại **Bạn** thì agent không được tự ghi đạt, chỉ ghi "chờ bạn".
- Không có bằng chứng thì ghi "chưa kiểm", không ghi "đạt".
- Việc agent không tự làm được (tạo lại ảnh ChatGPT, thu giọng) thì gom thành một danh sách, kèm prompt đã sửa, gửi một lần.

### Tiêu chí

Loại: **Máy** đo bằng lệnh. **Mắt** là agent xem ảnh và kèm ảnh đó. **Bạn** là người dùng quyết.

| Mã | Tiêu chí | Đạt khi | Loại | Bằng chứng |
|---|---|---|---|---|
| **1** | **Kịch bản** | | | |
| 1.1 | Độ dài | 200–350 tiếng cho 60–90 giây (giọng cũ đọc 3,4–4,6 tiếng mỗi giây) | Máy | Số tiếng |
| 1.2 | Quy mô | Tối đa 3 vai có thoại, 2 nền, 15 cảnh | Máy | Bảng đếm |
| 1.3 | Hook | Có xung đột hoặc điều lạ trong câu đầu | Mắt | Trích câu |
| 1.4 | Buồn cười, muốn xem tiếp | Bạn nói đạt | Bạn | |
| **2** | **Thử nhân vật** | | | |
| 2.1 | Nền trong suốt thật | 4 góc ảnh trong suốt, không viền trắng khi đặt trên nền đậm | Máy, Mắt | Số alpha, ảnh trên nền đậm |
| 2.2 | Tỉ lệ | Đầu 33–36% chiều cao ở tư thế đứng; cỡ đầu không đổi giữa các tư thế. Đo từ đỉnh sọ, không tính tai, tóc, mũ | Máy | Số đo từng ảnh |
| 2.3 | Đầu lắp vừa thân | Nghiêng −5, 0, +5 độ không hở cổ, trên nền hồng gắt | Mắt | 3 ảnh |
| 2.4 | Tay rời | Xoay −15, 0, +15 độ không lộ chỗ nối | Mắt | 3 ảnh |
| 2.5 | Lỗi vẽ | Đủ ngón, không chữ lạ, nét đều giữa các ảnh | Mắt | Bảng ghép mọi ảnh |
| 2.6 | Công tạo ảnh | Trung bình tối đa 3 lượt mỗi ảnh đạt | Máy | `nhat-ky-anh.csv` |
| 2.7 | Đúng chất phim, không giống nhân vật của ai | Bạn nói đạt | Bạn | |
| **3** | **Kho và máy dựng** | | | |
| 3.1 | Lint | `npm run lint` sạch | Máy | Kết quả lệnh |
| 3.2 | Bắt lỗi thật | Cố ý ghi sai tên mặt, thiếu `vi`, lặp động tác: cả ba đều bị báo | Máy | 3 thông báo lỗi |
| 3.3 | Đủ kho | Món nào trong bảng bóc tách cũng có trong bảng mẫu, và ngược lại | Máy, Mắt | Ảnh bảng mẫu |
| 3.4 | Mặc định đứng yên | Cảnh không ghi `dong`: hai khung cách 1 giây chỉ khác ở mắt và miệng, ngoài vùng mặt khác 0 pixel | Máy | Số pixel, ảnh so sánh |
| 3.5 | Nguồn | Món nào cũng có dòng trong `SOURCES.md`, không món nào ghi "chỉ để tham khảo" | Máy | Bảng đối chiếu |
| **4** | **Giọng** | | | |
| 4.1 | Đủ câu, đúng vai | Số câu trong `vo.json` bằng `script.md`, câu nào cũng có `ai` đúng | Máy | Bảng đếm |
| 4.2 | Đọc đúng chữ | Nhận dạng lại khớp từ 95% số tiếng; câu lệch được nghe lại | Máy | Danh sách câu lệch |
| 4.3 | Âm lượng đều | Các vai chênh nhau tối đa 2 LU | Máy | Số đo từng vai |
| 4.4 | Nghe phân biệt được vai, diễn đúng ý | Bạn nói đạt | Bạn | |
| **5** | **Bản xuất** | | | |
| 5.1 | Thông số | `node scripts/kiem-xuat.mjs` báo ĐẠT | Máy | Kết quả lệnh |
| 5.2 | Độ dài | Lệch spec tối đa 2 giây | Máy | Số giây |
| 5.3 | Đúng người nói | Chỉ vai đang nói mấp máy miệng, xem mỗi vai 2 câu | Mắt | Khung giữa câu |
| 5.4 | Chữ | Phụ đề tối đa 2 dòng, nằm trong vùng an toàn, không che mặt | Mắt | Mỗi cảnh một khung |
| 5.5 | Động tác | Câu nào có động tác cũng có lý do và đã qua người dùng soát | Máy | Bảng động tác |
| 5.6 | Bản quyền | `SOURCES.md` của tập đủ mọi món đã dùng | Máy | Bảng đối chiếu |
| 5.7 | Bản cuối | Bạn nói đạt | Bạn | |

### Báo cáo

Kết quả ghi vào `shared/phim/nghiem-thu.md`, ảnh bằng chứng để ở `out/nghiem-thu/gd<số>/` (không vào git). Mẫu, số liệu chỉ là ví dụ:

```md
## Giai đoạn 2 · <ngày> · ĐẠT phần máy và mắt, chờ bạn 2.7
| Mã | Kết quả | Số đo | Bằng chứng |
|---|---|---|---|
| 2.2 | Đạt ở vòng 2 | 34,3%, 34,9% | bang-do.png |

Đã sửa: vòng 1 đầu chỉ 28% vì prompt không ghi tỉ lệ. Thêm khung mẫu vào prompt, vòng 2 đạt.
Chưa kiểm: (ghi rõ, hoặc "không có")
```

## 10. Log

Chỉ ghi thứ giúp quyết định bước sau. Thứ máy đo được thì không ghi tay.

| Log | Ghi gì | Ở đâu |
|---|---|---|
| Ảnh ChatGPT | Ngày, tên ảnh, lượt, khung đã đính kèm, đạt hay loại, lý do loại. Prompt nằm ở `PROMPTS.md` | `shared/phim/nhat-ky-anh.csv` |
| Góp ý của người dùng | Sửa gì, loại nào: truyện, hình, nhịp, giọng, động tác thừa | `TASKS.md` của tập, mục "Ghi chú duyệt" |
| Vòng tự sửa | Tiêu chí hỏng, nguyên nhân, đã đổi gì | `shared/phim/nghiem-thu.md` |
| Token | Token viết ra, đọc lại, số lượt mỗi giai đoạn | Máy đọc từ log phiên |
| Dùng lại | Tư thế, mặt dùng mấy lần, món nào chưa dùng | Máy đếm từ các `tap.ts` |

**Một lý do lặp lại hai lần thì sửa quy trình** (prompt mẫu, lint), không chỉ sửa món đó.

Sau mỗi tập ghi thêm: số ảnh mới, số vòng sửa, số động tác người dùng gạch, số phút người dùng ngồi tạo ảnh. Sau khi đăng 7 ngày: tỉ lệ giữ chân 3 giây đầu, thời gian xem trung bình, lượt chia sẻ (người dùng gửi). Rồi chốt một trong ba: làm tiếp, sửa quy trình, hoặc dừng.

## 11. Rủi ro

| Rủi ro | Cách xử lý |
|---|---|
| Truyện không buồn cười | Duyệt kịch bản đầu tiên, trước khi tốn token vào hình |
| Mặt vẽ bằng code bị vô hồn | Giai đoạn 2 chỉ thử 3 mặt, có phương án ChatGPT |
| Cảnh nào cũng lắc lư | Mặc định đứng yên, động tác phải có lý do (mục 4), kiểm bằng tiêu chí 3.4 |
| Các giọng na ná nhau | Thử mỗi vai một câu trước khi tạo cả tập |
| Kho phình to, đồ không ai dùng | Chỉ vẽ theo bảng bóc tách |

## 12. Đã chọn, và còn cần bạn quyết

Đã chọn, bạn đổi được:

- Kênh **10 giờ đi ngủ**, vì Kinh tế 88 đã có phong cách riêng.
- Tập thử **1080×1920, 30 fps**, vì 60–90 giây hợp TikTok, Shorts, Reels. Tập dài về sau làm 16:9. Kho vẽ theo lớp rời nên dùng được cho cả hai khổ.
- Truyện thử: nhân viên văn phòng bị sa thải, xuyên không làm quan huyện nghèo, đem KPI ra trị dân.

Cần bạn quyết, nhưng chưa chặn giai đoạn 1:

- [ ] Ai cho giọng các vai (trước giai đoạn 4).
- [ ] Sao lưu sang ổ nào (trước giai đoạn 5).

## 13. Việc cần làm

- [x] Duyệt kế hoạch này (29/12/2026)
- [ ] Giai đoạn 1: tạo thư mục tập, viết `SPEC.md`, `script.md`, `TASKS.md`
- [ ] Giai đoạn 2:
  - [x] Khung mẫu 2,9 đầu, prompt 6 ảnh
  - [x] Ảnh 1, nhân vật chuẩn: người dùng chốt lượt 2 (29/12/2026), `shared/phim/thu/1-nhan-vat.webp`
  - [x] Ảnh 2–6 (29/12/2026)
  - [x] Canh điểm cổ và vai, lắp thử với 3 mặt, nghiệm thu 2.1–2.5: đạt, xem `shared/phim/nghiem-thu.md`
  - [ ] Người dùng chấm chất phim (2.7) và cho biết số lượt tạo ảnh (2.6)
  - [x] Cảnh thử động tác `phim-thu-dong-tac` trong Studio (`shared/phim/ThuDongTac.tsx`)
  - [x] Mức động tác: người dùng chọn mức vừa (29/12/2026)
- [ ] Giai đoạn 3: bóc tách, `shared/phim/`, bảng mẫu, thêm một dòng vào bảng kho ở `AGENTS.md`
- [ ] Giai đoạn 4: bảng phân vai, sửa `scripts/vo-mcp.mjs`, tạo giọng
- [ ] Giai đoạn 5: `tap.ts`, dựng, xuất, kiểm
- [ ] Thêm hướng mặt và điểm giữa hai mắt vào `bieu-cam.db`
- [ ] Đo token thật, sửa mục 8
