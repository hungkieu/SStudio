# Kịch bản và video

Mỗi video một thư mục `videos/<kênh>/NNNN-<slug>/`. **Viết kịch bản trước, dựng hình sau:** chỉ dựng hình khi người dùng yêu cầu. Người dùng đọc kịch bản ở preview `docs` (`http://localhost:8091/scripts/`). Trang đó đọc thẳng thư mục này, không cần bước dựng.

## Tạo kịch bản mới

1. **Chọn kênh** (người dùng nói rõ, không thì hỏi): một thư mục `videos/<kênh>/` có `CHANNEL.md`. Đọc `CHANNEL.md` trước, nó cho mặc định về mạng xã hội, thông số, giọng, phong cách. Kênh mới: tạo thư mục slug không dấu và `CHANNEL.md` theo mẫu bên dưới.
2. **Đặt tên thư mục:**
   - `NNNN`: số lớn nhất trong `videos/<kênh>/` cộng 1, đủ 4 chữ số (`0001`). Mỗi kênh đánh số riêng.
   - `slug`: tiếng Việt không dấu, kebab, 2–5 từ (`gia-vang-2026`).
3. **Tạo đúng 3 file** theo mẫu bên dưới: `SPEC.md`, `script.md`, `TASKS.md`. Chưa tạo `Video.tsx`, `assets/`. `Nền tảng` trong SPEC lấy từ bảng mạng xã hội của kênh.
4. **Chủ đề cần nghiên cứu, giải thích kiến thức, hoặc video dài:** dùng skill `knowledge-storytelling`. Hồ sơ thêm (`research.md`, `story-map.md`, `ledger.json`, `review.md`) để cùng thư mục, theo bảng "Hồ sơ trong repo" của skill.
5. **Kiểm:** `curl -s localhost:8091/api/videos` (preview `docs` phải đang chạy) thấy thư mục mới với đúng `id` (`<kênh>/NNNN-<slug>`), `channel`, `title`, `fields`, `status: "kichban"`.
6. **Dừng và báo người dùng duyệt** trên trang. Góp ý thì sửa `script.md`, ghi chú duyệt vào `TASKS.md`.

## Mẫu CHANNEL.md

Trang lấy tên kênh từ dòng `# `. Thư mục trong `videos/` không có `CHANNEL.md` thì trang bỏ qua.

```md
# <Tên kênh>

- Trạng thái: Đang đăng | Sắp mở
- Chủ đề: <…>
- Khán giả: <…>
- Ngôn ngữ: Tiếng Việt
- Giọng đọc: <…>
- Phong cách hình: <…>

## Mạng xã hội

| Mạng | Định dạng | Thông số | Ghi chú |
|---|---|---|---|
| YouTube | Video dài | 1920×1080, 16:9, … | Thumbnail, mốc chương |
```

Một video đăng nhiều mạng: một thư mục, nhiều composition trong `Video.tsx` (id `<slug>-<tiktok|shorts|youtube|facebook>`), mỗi mạng một file xuất theo bảng thông số trong `AGENTS.md`.

## Mẫu SPEC.md

Trang đọc dòng `# ` (tiêu đề) và mọi dòng `- Tên: giá trị`. Thẻ hiện `Tóm tắt`, `Nền tảng`, `Thời lượng`, nên giữ đúng ba tên này.

```md
# <Tiêu đề video>

- Tóm tắt: <một câu, dưới 100 ký tự>
- Nền tảng: TikTok | Shorts | YouTube
- Thời lượng: 45s
- Ngôn ngữ: Tiếng Việt
- Hook: <chữ hoặc hình 1–2 giây đầu>
- CTA: <…>
- Theme: <…>

## Mục tiêu

<Người xem hiểu hoặc làm gì sau video.>
```

## Mẫu script.md

```md
# Kịch bản: <Tiêu đề>

<!-- block:B01 -->
## B01 · 0:00–0:03 · Hook
- **Lời:** <lời đọc>
- **Hình:** <cần thấy gì; dùng shot thì ghi id, ví dụ shot `chart-line`; ghi nguồn tư liệu>
- **Chữ:** <chữ trên màn hình>
- **Âm thanh:** <nhạc, hiệu ứng, khoảng lặng>
```

- Mỗi cụm một marker `<!-- block:Bxx -->` trên dòng riêng (công cụ patch của skill dùng marker này). Giữ ID khi sửa hoặc dời cụm.
- Hình tả điều người xem cần thấy, chưa cần góc máy. Shot chọn từ `shared/shots/catalog.json`.
- Bỏ dòng không dùng. Số liệu phải có nguồn.

## Mẫu TASKS.md

```md
# Việc cần làm

- [ ] Duyệt kịch bản
- [ ] Tư liệu cần tìm hoặc quay: <…>
- [ ] Thu giọng (trang `/thu-am/`), nghe duyệt
- [ ] Dựng hình
- [ ] Xuất và kiểm (ffprobe, loudness)

## Ghi chú duyệt
```

## Trạng thái (trang tự suy, không ghi tay)

| Trạng thái | Khi nào |
|---|---|
| Ý tưởng | Chỉ có `SPEC.md` |
| Kịch bản | Có `script.md` |
| Đang dựng | Có `Video.tsx` |
| Đã xuất | `out/` có mp4 |

## Dựng hình (chỉ khi người dùng yêu cầu)

Trang có nút "Copy lệnh dựng hình". Lệnh đó trỏ về mục này: làm tiếp từ bước 2 của mục "Quy trình làm một video".

- `Video.tsx` trong thư mục video. Đăng ký composition trong `src/Root.tsx`, trong thư mục kênh rồi thư mục video (`<Folder name="<kênh>"><Folder name="NNNN-<slug>">`), id `<slug>-<tiktok|shorts|youtube|facebook>` (khớp tên file xuất trong `AGENTS.md`).
- Dùng lại trước: shot ở `shared/shots/`, easing ở `shared/motion.ts`.
- File riêng của video vào `assets/`, nguồn và giấy phép ghi `assets/SOURCES.md`.
- Thông số, bố cục 9:16, kiểm trước khi báo xong: theo `AGENTS.md`.

## Quy trình làm một video (7 bước)

Bước có **DỪNG** thì báo người dùng duyệt rồi mới làm tiếp. Xong bước nào tick trong `TASKS.md` của video. Không render bản dựng thô để duyệt (tốn token, tốn máy): người dùng nghe thẳng audio ở bước 4 và xem trong Remotion Studio (`npm run dev`) ở bước 5.

1. **Kịch bản, ý tưởng.** `SPEC.md`, `script.md`, `TASKS.md` theo mục "Tạo kịch bản mới". **DỪNG: duyệt kịch bản.**
2. **Thumbnail + Title.** Làm 3 phương án title và 2–3 thumbnail, hỏi người dùng một lần. Thumbnail là `<Still id="<slug>-thumb">` 1280×720 trong `Video.tsx`, xem bằng `npx remotion still … --scale=0.5`. Title chốt ghi vào dòng `# ` của `SPEC.md`, ý thumbnail chốt ghi dòng `- Thumbnail:`. **DỪNG: chọn title, thumbnail.**
3. **Lời.** Sửa lời thoại trong `script.md` cho khớp lời hứa của title và thumbnail (hook ở cụm đầu trả đúng câu hỏi của title). Viết để đọc thành tiếng: số, năm, ký hiệu viết bằng chữ như sẽ đọc ("ngàn", không "nghìn"). Chữ nước ngoài chỉ phiên âm theo `scripts/phien-am.json` (người dùng đã nghe duyệt); chữ khác để nguyên tiếng Anh hoặc nói bằng tiếng Việt ("lạm phát" thay CPI). Cách đọc mới thì nghe thử rồi người dùng duyệt mới thêm vào bảng.
4. **Audio.** Đọc giọng chính thức theo `SPEC.md` dòng `- Giọng đọc:`. Mặc định là giọng thật của người dùng, tự thu; chỉ dùng giọng máy khi spec ghi rõ. Kết quả luôn giống nhau dù làm cách nào: mỗi cụm một file `assets/vo/Bxx.m4a`, thời gian từng câu ở `assets/vo.json`: `[{ block, i, text, start, dur, words? }]` (`start` tính trong file của cụm).
   - **Tự thu (mặc định):** agent báo người dùng mở `http://localhost:8091/thu-am/#v=<kênh>/NNNN-<slug>` (preview `docs`, mở bằng Chrome/Safari vì pane trong app chặn micro). Người dùng đọc liền một lượt dài theo màn nhắc chữ: `↓` khi sang câu, `↑` đọc lại câu vấp. Trang cắt thành `out/vo-rec/Bxx-ii.wav` tại chỗ lặng gần mốc bấm, cụm đủ câu tự ghép ra `assets/vo/Bxx.m4a` (giọng −16 LUFS) và cập nhật `vo.json`, chưa có mốc từng chữ. Thu xong (hoặc lúc nghỉ) bấm **Ghép lại + nhận dạng** để có mốc chữ: nhận dạng nặng (~9 GB RAM, gần hết GPU 8 GB mỗi lượt) nên chỉ chạy khi bấm, lần lượt từng cụm. Agent không đo tay, không chạy `vo-mcp.mjs`.
   - **Nhận dạng giọng** (cần máy Windows bật và `scripts/asr.py` đã có trên đó qua `win.sh push`): khi ghép, PhoWhisper-medium trên Windows nghe lại từng cụm, `vo.json` có thêm `words: [{ w, s, e }]` (chữ theo kịch bản, mốc giây trong file cụm). Chữ đọc khác kịch bản có `ok: false, heard`, trang gạch vàng. Windows tắt thì vẫn ghép, chỉ thiếu `words`; bật máy rồi bấm "Ghép lại các cụm đủ câu" để bổ sung.
   - **Sửa lời khi đang thu:** người dùng sửa cụm ngay trên trang (phím `E`, ghi thẳng `script.md`, cả Lời, Hình, Chữ). Câu đổi lời sau khi thu hiện "lời đã đổi": thu lại, hoặc "Giữ bản thu" nếu chỉ sửa chữ cho khớp điều đã đọc. Hồ sơ skill (`ledger.json`, `story-map.md`) không tự cập nhật: lời đổi nhiều thì agent đối chiếu lại trước bước 5.
   - **Giọng clone** (spec ghi rõ): tạo trên MCP Studio (Windows), mỗi câu một clip tên `Bxx-ii`, ghép bằng `node scripts/vo-mcp.mjs videos/<kênh>/NNNN-<slug> <project_id> [project_id ...]`. Sửa vài câu thì sửa lời clip và tạo lại trên dashboard; viết lại cả cụm (số câu đổi) thì tạo dự án mới chỉ gồm các cụm đó và ghi thêm id vào lệnh ghép, dự án sau thay cả cụm của dự án trước.
   - **Audio xong thì đưa ngay vào Remotion Studio:** `Video.tsx` có composition `<slug>-youtube` (hoặc đích của video) phát các cụm nối nhau theo `vo.json`, khung tạm hiện cụm và câu đang đọc (ví dụ video 0007). Bước 5 thay khung tạm bằng nhịp hình.
   - Người dùng nghe thẳng các file (trên trang thu âm: phím `B` phát cả cụm, chữ chạy theo). Góp ý thì sửa lời và đọc lại đúng cụm đó, không đọc lại cả bài. **DỪNG: nghe duyệt audio.**
5. **Phân nhịp hình, dựng khung, chuyển cảnh, camera.**
   - Bảng phân nhịp trong `TASKS.md`, mục `## Phân nhịp hình`: mỗi cụm chia nhịp 5–15 giây theo câu trong `vo.json`; có `words` thì nhịp được cắt giữa câu, đúng chữ cần nhấn. Mỗi nhịp ghi: câu từ–tới, hình gì, loại (shot có sẵn kèm id / shot mới / hình riêng của video / tư liệu thật kèm nguồn).
   - `Video.tsx`: mỗi nhịp một `Sequence`, thời điểm tính từ `vo.json`, không ghi cứng giây. Hình chưa làm thì để khung tạm ghi chữ mô tả. Đặt chuyển cảnh giữa các cụm, camera chỉ bay trong một cụm (luật ở `shared/motion.ts`).
   - Hình lặp lại qua nhiều cụm thì dựng một lần, thay props theo cụm.
   - Nhịp dài (nhiều chục nhịp) nên giữ ở `beats.ts` trong thư mục video làm nguồn duy nhất, `Video.tsx` đọc từ đó; in bảng cho `TASKS.md` bằng `node scripts/beats-table.mjs videos/<kênh>/NNNN-<slug>`. Ví dụ: video 0001. Video giọng TTS liền một file dùng khung chung `shared/beatVideo.tsx` (Sequence theo nhịp, khung tạm, nhạc nền, chuyển cảnh giữa cụm), ví dụ `10-gio-di-ngu/0002`.
   - **DỪNG: người dùng xem trong Studio, duyệt nhịp hình.**
6. **Hoàn thiện hình + khớp âm thanh.** Thay khung tạm bằng hình thật theo từng cụm. **Dùng lại trước:** chọn ảnh cắt giấy, nhạc nền, nhân vật giấy, bản đồ trong `shared/assets/catalog.json` (xem ở `/shots/#asset`), đọc phần kinh nghiệm trong `shared/assets/README.md`. Thiếu vật thì agent viết prompt theo đoạn phong cách chung trong `shared/assets/img/PROMPTS.md`, người dùng tạo bằng ChatGPT và lưu vào `shared/assets/img/`, agent thêm mục vào catalog; cảnh đọc ảnh theo tên, thiếu ảnh thì vẽ tạm (ví dụ `videos/kinh-te-88/0001-gia-tri-so-do/scenes.tsx`). Nhân vật giấy chuyển động dùng `shared/shots/intro/paperPerson.tsx`. Shot dùng được cho video khác thì làm ở `shared/shots/` theo README ở đó. Số liệu trên hình đối chiếu `ledger.json`/`research.md`. Điểm nhấn hình rơi đúng câu đang đọc (có `words` trong `vo.json` thì rơi đúng chữ). Thêm nhạc nền, tiếng động có giấy phép (ghi `SOURCES.md`), nhạc hạ xuống khi có lời. Nhạc mới để ở `shared/assets/audio/` và ghi vào catalog. Xong cụm nào kiểm 2–3 khung của cụm đó (`npx remotion still … --scale=0.4`).
7. **Kiểm tra và xuất.** Video dài làm cả bước xuất trên máy Windows (`bash scripts/win.sh push` rồi `run`): render, chuẩn hóa loudness, mã hóa bản cuối; không render hay mã hóa trên Mac. Chuẩn hóa loudness, rồi kiểm bằng `node scripts/kiem-xuat.mjs <file>` (khổ khác mặc định thì thêm `--size=RxC` theo spec). Xuất thêm `out/<slug>-thumb.jpg`, phụ đề `out/<slug>.srt` từ `vo.json` (có `words` thì chia dòng theo mốc chữ, mỗi dòng phụ đề tối đa 2 dòng chữ) và `out/<slug>-youtube.txt` (title, mô tả có mốc chương, nguồn, ghi công nhạc, dòng ghi nội dung AI). Giọng AI ghi rõ trong `SOURCES.md` để bật nhãn khi đăng. **DỪNG: báo kết quả kiểm, người dùng tự đăng.**

## Kinh nghiệm xuất và kiểm (video 0001, 12/2026)

- **Tăng tốc cả video** (người dùng muốn nhanh hơn sau khi duyệt): render bình thường rồi xử lý bằng ffmpeg một lượt: hình `setpts=PTS/<k>,fps=30`, tiếng `atempo=<k>` (giữ cao độ). Loudness đo trên bản đã tăng tốc (`loudnorm` hai lượt: lượt 1 `print_format=json`, lượt 2 truyền `measured_*`, `linear=true`). Phụ đề và mốc chương chia thời gian cho `k`.
- **Remotion render ra `yuvj420p` (dải màu đầy)** dù đặt `--pixel-format=yuv420p`. Ở bước ffmpeg thêm `scale=in_range=pc:out_range=tv,format=yuv420p` và `-color_range tv`, rồi kiểm lại bằng `ffprobe` (`pix_fmt=yuv420p`, `color_range=tv`).
- Lệnh mẫu trên Windows (thư mục `out/` của video):
  `ffmpeg -i <slug>-youtube-raw.mp4 -filter_complex "[0:v]setpts=PTS/1.15,fps=30,scale=in_range=pc:out_range=tv,format=yuv420p[v];[0:a]atempo=1.15,loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=…:linear=true,aresample=48000[a]" -map [v] -map [a] -c:v libx264 -profile:v high -pix_fmt yuv420p -color_range tv -crf 18 -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart <slug>-youtube.mp4`
- **`win.sh run` chạy cmd**: chuỗi `move … && ffmpeg …` từng chết lặng ("cannot find the path"). Mỗi lần một việc, ghi ra tên file mới thay vì đổi tên rồi ghi đè. Lệnh dài chạy nền, log ra file trong `out/`.
- Render dài 23 phút (41.652 khung) trên Windows mất khoảng 30 phút; file thô 264 MB.
- **Kiểm code:** `npm run lint` chỉ quét `src/` và `shared/` (cộng `tsc` toàn repo), không quét eslint thư mục `videos/`. Bảng cảnh dạng `"B01-3": () => {…hook…}` bị `react-hooks/rules-of-hooks` báo nhầm nếu chạy eslint riêng; vẫn chạy đúng vì được dựng như component.
- **Xem nhiều ảnh:** `npx remotion ffmpeg` chỉ có bộ lọc `scale` (không `tile`, `pad`, `xstack`), máy không có PIL. Thu nhỏ bằng `sips -Z 140` rồi đọc từng ảnh; render khung kiểm bằng `npx remotion bundle --out-dir=out/tam/bundle` một lần rồi `npx remotion still out/tam/bundle … --scale=0.3`. Không để bundle, bản render thử ở scratchpad hay `/tmp` (đều nằm ở ổ C, mỗi bundle tới 600 MB): tháng 12/2026 chúng làm đầy ổ C. Xong việc thì xóa `out/tam/`.
- **Kiểm hình trước khi người dùng xem:** render khung ở giữa mỗi chuyển động (vật bay, chữ hiện) chứ không chỉ đầu nhịp; người dùng soát được lỗi đè chữ, nhịp trống và giật khi sang nhịp.

## Kinh nghiệm video nhạc (10-gio-di-ngu 0004, 0005, 12/2026)

- **Hỏi trước, đo sau.** Nhận bài hát thì hỏi người dùng một lần: tempo (BPM), khổ hình, muốn nhiều hay ít chuyển động. Người dùng tạo nhạc nên thường biết sẵn tempo (người dùng nhắc 27/12/2026). Ở 0005 agent không hỏi, phải đo tempo và sửa khổ hình, chuyển động giữa chừng.
- **Có BPM vẫn cần mốc phách đầu:** phách thứ k = mốc đầu + k × 60/BPM. Mốc đầu lấy từ tiếng trống hoặc tiếng đàn rõ đầu tiên. Nhạc đổi tempo hoặc người dùng không biết BPM thì đo bằng `librosa.beat.beat_track` (venv `E:\Git\F5-TTS\.venv`), ghi `nhip.json`. Số BPM librosa in ra chỉ là ước lượng (0005: in 95,7 nhưng khoảng cách phách thật ra khoảng 94,0), tính theo khoảng cách trung bình giữa các phách.
- **Đo âm lượng file gốc trước tiên.** Bài 0005 chỉ −37 LUFS. Tăng lên −14 LUFS và chặn đỉnh (`volume` + `alimiter`) rồi mới nhận dạng lời và dựng.
- **Mốc từng tiếng hát:** chạy `scripts/asr.py`, rồi khớp với lời người dùng gửi bằng edit distance; chữ hiện luôn lấy từ lời gửi, không lấy chữ máy nghe. Ba lỗi hay gặp:
  - Đoạn nói hoặc nhạc thưa ở cuối bài bị bỏ sót: cắt riêng khúc 6–24 giây rồi nhận dạng lại.
  - Tiếng đầu câu sau chỗ nghỉ bị gán quá sớm (vào lúc câu trước dứt): cách tiếng kế hơn 0,55 giây thì kéo về trước tiếng kế khoảng 0,27 giây.
  - Khúc cắt không có lời làm `asr.py` không in gì: đừng coi là lỗi của cả bài.
- **Chữ chạy vào theo nhịp:** cho câu dừng ở nửa phách gần tiếng đầu nhất, chạy trong 0,22 giây, bắt đầu sau khi câu trước hát xong. Bám nguyên phách dễ cắt mất tiếng cuối câu trước.
- **Đèn bật tắt:** một phách sáng, một phách tắt, không chớp nhanh hơn 3 lần mỗi giây.
- **Phụ đề hai dòng:** dùng `textWrap: "balance"` với từng tiếng là `span`, tránh rớt lẻ một chữ xuống dòng hai.
- **Màu ra đúng `yuv420p` ngay từ Remotion:** thêm `--color-space=bt709` khi render (0005 kiểm bằng ffprobe), khỏi đổi dải màu ở bước ffmpeg.
- **`tsconfig` chưa có `at`, `findLast`, `findLastIndex`:** dùng `filter` hoặc chỉ số mảng.
- Video đơn giản 2 phút 24 giây, 800×1200 render khoảng một phút trên Windows: render cả bài rồi trích khung nhanh hơn chụp từng still.

## Góc quay và hiệu ứng (video kể chuyện, video nhạc)

- Mặc định là góc thẳng, nền yên. Chỉ đổi khi nói được lý do trong một câu: "đổi để người xem thấy hoặc cảm được gì". Không nói được thì giữ nguyên.
- Lý do thường gặp: đổi cảm xúc, đổi người được chú ý, lộ ra điều bất ngờ, câu chốt.
- Chọn 3–4 khoảnh khắc đắt nhất của bài trước, dồn góc lạ và hiệu ứng mạnh vào đó. Các cảnh còn lại làm nền cho chúng.
- Ghi góc của các khoảnh khắc này trong kịch bản để người dùng duyệt trước khi xin ảnh.
- Không có số góc tối thiểu. Ít góc mà đúng chỗ tốt hơn nhiều góc.

## Kinh nghiệm dựng bằng CapCut (thử 12/2026, video thử đã bỏ)

Chỉ dùng khi người dùng chọn CapCut thay Remotion cho một video. Bản đầy đủ ở nhánh `backup/0003-can-bang-hoa-hoc` trên máy Windows.

- **Hình:** code hình để ở `capcut-source/` của video. Mỗi cụm render một MP4 vào `out/capcut/`, sau đó ghép trên timeline CapCut. Cách này giữ chữ và số đúng kịch bản mà vẫn sửa được từng clip. Xem khung mẫu trước khi render hết. Trước khi nhập, dùng `ffprobe` kiểm mọi clip cùng kích thước, cùng fps và đủ số khung.
- **Render trên Windows:** render nhiều worker làm đầy thư mục tạm ở ổ C. Trỏ thư mục tạm của tiến trình render sang ổ E.
- **CapCut Web qua MCP:** tải clip lên, lắp timeline rồi lưu, sau đó đọc lại bản lưu để đối chiếu số clip, thứ tự và mốc cắt. Đồng bộ sang Spaces của Desktop chưa được xác nhận.
- **CapCut Desktop 9.9:** thư mục dự án lấy từ `draft_root_path` (trên máy Windows là `E:/Capcut/CapCut Drafts`). Bản sao cần giữ khớp 4 file `draft_content.json`, `draft_meta_info.json`, `timeline_layout.json`, `Timelines/project.json`; timeline trong `Timelines/<id>/` phải khớp với timeline ở cấp thư mục dự án. Chép media vào trong thư mục dự án. Đường dẫn dạng `##_draftpath_placeholder_…_##` phải giải ra đường dẫn thật trước khi chép. Bản gốc có `.locked` thì tạo bản sao mang tên riêng. Kiểm `root_meta_info.json` có đúng tên, đường dẫn và thời lượng. Bước này chỉ xác nhận cấu trúc dự án, vẫn phải mở xem phát lại trong Desktop.
- **Giọng:** CapCut MCP không có TTS. Người dùng tự tạo giọng trong CapCut Desktop rồi tải MP3 về, ghi tên giọng thật vào `SOURCES.md`. Lời đưa vào TTS gộp thành đoạn văn, bỏ mã cụm Bxx.
- **Khớp hình với một file giọng liền:** giọng TTS CapCut ngắt đúng ở mọi dấu `. , : ?`, nên `python3 scripts/vo-align.py videos/<kênh>/NNNN-<slug>` canh câu thẳng từ `tts.txt` (mỗi cụm một đoạn) và `silencedetect`, ghi `assets/vo.json`, không cần nhận dạng giọng (video `10-gio-di-ngu/0001`: khớp 105/105). Giọng khác thì chạy nhận dạng tiếng Việt cục bộ để tìm câu mở đầu mỗi cụm, dùng `silencedetect` của ffmpeg tìm khoảng nghỉ gần đó, đặt điểm cắt trong khoảng nghỉ và làm tròn về khung hình. Track lời giữ nguyên, chỉ đổi tốc độ hoặc độ dài hình. Khi đổi tốc độ phải sửa cả tốc độ trên clip lẫn mục tốc độ mà clip tham chiếu.
- **Bài học:** viết kịch bản theo độ dài giọng thật ngay từ đầu. Bản thử phải ép hình 2:55 về 1:39,6 (nhanh khoảng 1,76 lần), làm cảnh công thức không đủ thời gian đọc.

## Giữ tài liệu cho chủ repo

Trang `docs/scripts/index.html` có mục **Hướng dẫn**, trang `docs/shots/index.html` có mục **Tài liệu** (phần quy trình làm một video). Đổi quy trình, mẫu file, tên trường SPEC hoặc cách suy trạng thái: **sửa cả hai trang trong cùng lần sửa.** Đổi cách suy trạng thái thì sửa `scripts/docs-server.mjs`.
