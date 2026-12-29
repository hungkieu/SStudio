---
name: nhan-vat-phim-gau
description: Tạo nhân vật và tạo hoạt ảnh nhân vật cho phim gấu (kênh phim-gau, Hà Nhân, sư tỷ, dân làng…), từ đọc phim mẫu, vẽ khung, viết prompt Gemini/ChatGPT, tách nền, chấm, lắp lớp, tới cho nhân vật cử động trong Remotion và so với mẫu. Dùng mỗi khi người dùng muốn thêm hoặc sửa nhân vật, vai phụ, quần áo, tóc, khuôn mặt, dáng, góc đầu; gửi ảnh vừa vẽ (nền xanh lá, hồng tím) để lắp; muốn nhân vật ngồi, bò, đánh, nhún, nói, diễn một hành động hoặc hành động thương hiệu; hay chê hình "chưa giống mẫu", "cứng", "xấu", kể cả khi không nói chữ "nhân vật" hay "hoạt ảnh". Không dùng để tách file .fla (skill tach-fla) hay viết kịch bản (skill knowledge-storytelling).
---

# Nhân vật và hoạt ảnh phim gấu

Nhân vật là **các lớp ảnh rời xếp chồng**, không phải một tấm hình. Cả chuỗi việc dưới đây phục vụ điều đó: lớp tách đúng thì cử động bằng vài dòng code, tách sai thì phải vẽ lại.

| Người dùng muốn | Bắt đầu ở |
|---|---|
| **Vai phụ mới, đứng, ai cũng được** (kể cả nhân vật chưa từng nghĩ tới) | "Đường ngắn cho vai mới" ngay dưới |
| Dáng mới (ngồi, bò, đánh), góc đầu mới, Hà Nhân | Phần A, bước 1 |
| Vừa gửi ảnh đã vẽ | Phần A, bước 5 |
| Nhân vật cử động, diễn một cảnh | Phần B |
| Chê hình hoặc chuyển động | "Khi bị chê" |

Đặt sẵn, chạy từ gốc repo (Python hệ thống không có numpy):

```bash
PY="E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8"
XEM=.claude/skills/nhan-vat-phim-gau/scripts/xem.py
```

**Tra mẫu bằng thư viện, không quét lại video:** 214 khung của năm phim mẫu đã gắn nhãn (biểu cảm, loại vai, góc, dáng, đồ mặc, bố cục, đông người, đồ vật, nền, hiệu ứng), mỗi khung có một câu "học gì".
```bash
$PY shared/phim/mau.py tim "bóng che mắt" "mỹ nhân"     # đủ các từ; ra ghi chú và bảng ảnh out/tam/mau.png
$PY shared/phim/mau.py nhan                             # có những nhãn nào
```
Tìm không ra mới mở video, xem xong thì thêm một dòng vào `shared/phim/mau.csv` để lần sau khỏi tìm lại. Video mẫu là kênh của anh người dùng, được phép dùng (29/12/2026): cắt mặt, đính kèm khung mẫu làm ref đều được.

Tìm trong kho trước khi vẽ: bảng "Có gì trong kho" ở `shared/phim/README.md`, dáng và góc ghép được ngay ở `shared/phim/GOC-DANG.md`. Đổi góc đầu, xoay nằm, vật che phía trước, khoác thêm một lớp áo thường đủ, vì phim mẫu cũng có rất ít dáng.

## Đường ngắn cho vai mới

Đã chạy trọn với bà chủ quán (`ba-chu-quan`, chép mục đó làm mẫu). Từ một câu tả của người dùng tới nhân vật biết nói trong Remotion.

**Thứ tự bắt buộc: hồ sơ nhân vật đủ trước, vào cảnh sau.** Hồ sơ gồm thân, đầu, bộ biểu cảm, các góc đầu và dáng mà kịch bản cần. Cảnh chỉ gọi được thứ có trong hồ sơ, gọi thứ khác là báo lỗi. Đừng gắn nhân vật vào cảnh rồi mới tìm mặt, chỉnh vị trí mặt.

**Xem kho trước, đừng vẽ trùng:** `phim-kho-vai` (vai phụ), `phim-kho-do` (tay, đồ vật, hình nộm), `phim-ha-nhan` (dáng Hà Nhân). Đồ vật, tay cận cảnh vẽ gộp 6 tới 12 món một tờ, khai tên trong `lap-do.py`. Dáng Hà Nhân mới vẽ gộp 6 dáng một tờ, khai điểm cổ trong `HANH_DONG` ở `lap-ha-nhan.py`; tay phải nằm trước mặt thì khai thêm `truoc`.

Cần nhiều vai một lúc: khai hết vào `VAI`, rồi `ve-vai.py to <tờ> <vai> <vai> <vai>` gộp ba vai một tờ, nhờ vẽ một lượt, `tach-to` chia lại rồi `xuat` từng vai. Nét đủ cho cảnh trung và toàn; vai hay lên cận mặt thì vẽ riêng bằng `ve`.


1. **Khai vai.** Thêm một mục vào `VAI` trong `shared/phim/khung/ve-vai.py`:
   - `loai`: loại gần nhất trong tám loại (bảng ở `shared/phim/README.md`). Không vừa loại nào (trẻ con, người béo, đội nón) thì lấy loại gần nhất rồi đổi vài khoảng số bằng `rieng=dict(so=(2.0, 2.25), …)`, nói rõ là ước lượng. Thú, quái vật không có đầu người thì đi Phần A.
   - `chop` (`bui`, `bui-cao`, `hai-bui`, `duoi`, `troc` đầu trọc, `non` đội nón kèm màu `non="#…"`, `None`), `sau` (tóc sau dài, rộng; `None` là không có), `mai`, `rau`, `tay` (`truoc` chắp trước, `hong` chống hông).
   - `ao`, `vien`, `toc`, `da`: một màu áo chính rõ, khác các vai sẽ đứng cùng cảnh.
   - `bieu`: hồ sơ biểu cảm, tên gọi trong cảnh -> tên mặt trong kho. Đủ `thuong, cuoi, gian, hoang` mới xuất được; đọc kịch bản xem vai này còn cần gì (`buon`, `khinh`…) rồi thêm. Ưu tiên bộ tự vẽ ở `shared/phim/mat-ve/`: `nu-*` (mỹ nhân), `hiep-*` (nam trẻ), `ba-*` (lão bà, dì), `dan-*` (dân thường, lão ông, tướng: mực loang kiểu meme). Thiếu thì tìm bằng skill `tach-fla`. Không dùng bộ `ha-nhan` (chụp từ người thật).
   - `ta`: tiếng Anh, một dòng tính cách và vóc người, rồi gạch đầu dòng cho HEAD, BACK HAIR nếu có, BODY. Thêm một chi tiết nhìn là nhớ (miếng vá trên tạp dề). Kiểu tay trong `ta` phải khớp `tay` của khung. Thiết kế mới hoàn toàn, không theo tên nhân vật có sẵn.
2. **Dựng khung và đơn.** `$PY shared/phim/khung/ve-vai.py ve <vai>`, phải toàn ĐẠT. Ra `shared/phim/khung/phu-2/<vai>.png` và `out/dat-hinh/<vai>/`. Mở khung ra xem.
   **DỪNG: gửi khung và lời tả cho người dùng duyệt**, trừ khi họ đã bảo làm một mạch.
3. **Vẽ.** Người dùng tự dán đơn vào ChatGPT hoặc Gemini, hoặc nhờ thẳng (chạy nền, từng món một, tính vào hạn mức ChatGPT của người dùng):
   `bash .claude/skills/nhan-vat-phim-gau/scripts/nho-ve.sh out/dat-hinh/<vai>`
   Từ 29/12/2026 **người dùng tự vẽ vai**: thêm tọa độ cắt khung mẫu của vai vào `shared/phim/khung/ref-mau.json` (khung 640x360, tránh phụ đề và người bên cạnh), chạy `ve-vai.py goi <vai> …` rồi đưa thư mục `out/nhan-vat-can-ve/`. `nho-ve.sh` chỉ dùng khi người dùng bảo nhờ máy vẽ.
4. **Nhận.** Chép `ket-qua.png` thành `shared/phim/thu/phu-2/gemini-<vai>.png`, rồi:
   ```bash
   $PY shared/phim/tach-nen.py shared/phim/thu/phu-2/gemini-<vai>.png shared/phim/thu/phu-2/<vai>.png
   $PY shared/phim/khung/ve-vai.py xuat <vai>
   ```
   Lệnh chấm cả hình dạng lẫn **số nét tóc, áo** (mẫu chỉ khoảng chục lọn tóc, áo gần như một màu), tự nới vai và bóp gấu tối đa 12% và 10%, ghi lớp vào `shared/phim/gau/vai/`. Còn HỎNG thì sửa `ta` hoặc khung, vẽ lại tối đa hai lần, rồi báo số thật.
   Rồi **đặt cạnh phim mẫu ở cùng cỡ đầu** trước khi khen hay gửi ai. ĐẠT mà chưa so mẫu thì chưa xong: bà chủ quán bản đầu đạt mọi số hình dạng nhưng tóc vẽ từng sợi, tay áo đánh bóng, bị chê ngay.
   ```bash
   ffmpeg -v error -ss 3415 -i videoexample_3.mp4 -frames:v 1 -y out/tam/mau.png    # lão bà; 3635 nam và lão ông; 1875 ác nam; 4405 mỹ nhân
   $PY $XEM khung phim-vai-<vai> out/tam/vai.png 10 41 90 110 --mau out/tam/mau.png --cot 2
   npx remotion still src/index.ts phim-ho-so-<vai> out/tam/ho-so.png --scale=0.6    # hồ sơ: ngậm, há, cúi, ngửa, các góc thêm
   ```
   Mặt không phải chỉnh tay: `xuat` tính sẵn ô chữ nhật chung (`O_MAT` trong `loai.py`), mặt nào cũng tự vào ô đó. Mặt lệch thì sửa ô hoặc số đo đầu, đừng vá trong cảnh.
   **DỪNG: gửi bảng hồ sơ cho người dùng duyệt** rồi mới đưa nhân vật vào cảnh.
5. **Cho cử động.** Cảnh thử `phim-vai-<vai>` tự có trong Studio, không phải viết gì; bảng chụp ở bước 4 đã gồm đứng yên, nói, giật mình, quay sang phải. Soi theo bước A5 và B4: cổ có hở, mặt có nằm giữa, màu nào bị xám, viền có mảnh hơn Hà Nhân. Dùng trong phim: `<Vai ten="<vai>" cao={860} mat="gian" nhin="cui" />` ở `shared/phim/Vai.tsx` (`mat` là tên trong hồ sơ).
   **Góc đầu:** ba phần tư là mặc định; quay phải là `lat`; cúi, ngửa là `nhin`, tự tính. Chính diện và nghiêng hẳn cần vẽ thêm một cái đầu: `ve-vai.py goc <vai> chinh-dien|nghieng <ảnh đầu đã tách nền>`. Chính diện thì ô mặt tính lại theo đầu mới; nghiêng hẳn thì mẫu vẽ mặt liền với đầu (một mắt), nên xin máy vẽ luôn cả mặt.
   Cần dáng khác: đặt vẽ thêm riêng phần thân, rồi `ve-vai.py dang <vai> <tên dáng> <ảnh thân đã tách nền>`.
6. **Ghi lại** như bước A7.

## Phần A. Tạo nhân vật

### 1. Chốt vai
Xác định một trong tám loại vai (mỹ nhân, nữ thường, ác nữ, lão bà, mỹ nam, nam thường, ác nam, lão ông). Mỗi loại có khoảng số riêng cho mặt lẫn vóc người ở `shared/phim/khung/loai.py`; bảng đọc ở README mục "Loại vai và số đo hình dạng". Chỉ Hà Nhân có đầu gấu và nằm ngoài tám loại, xem `shared/phim/HA-NHAN.md`.

### 2. Đọc mẫu theo đường viền
```bash
$PY $XEM luoi <ảnh mẫu> out/tam/luoi.png [x0 y0 x1 y1]     # phóng to một nhân vật, kẻ lưới tọa độ
```
Làm đủ năm bước ở mục "Đọc một dáng" trong `GOC-DANG.md`: đi theo viền, gọi tên từng khối, xếp dưới lên, tìm khối gây cười, chia lớp. Viết ra danh sách lớp trước khi vẽ nét nào. Nhìn lướt rồi vẽ theo trí nhớ là nguyên nhân của phần lớn lần làm lại: dáng xổm từng bị gộp lưng với mông thành một khối.

Được bám sát thiết kế và đính kèm khung mẫu làm ref; khung mẫu không đưa vào git. **Hà Nhân** đã duyệt bản áo đen `ha-nhan-4` theo mẫu 3; dáng mới thì xuất gói từ `khung/ve-goi-ha-nhan.py`, người dùng tự vẽ, prompt cho phiên mới ở `videos/phim-gau/PROMPT-PHIEN-MOI.md`.

### 3. Vẽ khung
- **Vai mới:** xem "Đường ngắn cho vai mới".
- **Dáng, góc mới:** thêm một hàm vào `shared/phim/khung/ve-goc.py` bằng lớp `Giay`. Mọi lớp của một dáng vẽ trên cùng một khung, chung điểm gốc (như `XOM`), để chồng lên là khớp.
- Phần bị che phải vẽ dài thêm, lúc nhún mới không hở.
- Đầu, tóc sau, thân luôn rời nhau. Tóc dính áo thì không điều khiển được.
- Lấy mã màu từ hình đã duyệt. Máy vẽ chép y màu và cả dấu phác thừa trong khung.

Khung là hình nháp. Hình thật do máy vẽ ảnh làm, đừng tự vẽ thay bằng code.

**DỪNG: gửi khung cho người dùng duyệt**, kèm điểm còn kém mẫu.

### 4. Viết prompt
**Nhờ ChatGPT vẽ: luôn đính kèm mẫu hình rồi yêu cầu đúng bốn dòng này** (người dùng chốt 29/12/2026). Mẫu là khung phim mẫu có thứ cần vẽ (`mau.py tim`), hoặc hình đã có cần chỉnh nét. Thứ cần đổi so với mẫu ghi thêm dưới bốn dòng, càng ngắn càng tốt; đừng thay mẫu bằng một đoạn tả dài.

```text
- Giảm nhẹ độ bão hòa màu.
- Giảm tương phản giữa vùng sáng và vùng tối.
- Giảm độ dày nét viền.
- Giữ phần lớn chi tiết theo mẫu.
```

Chép khối gần nhất rồi sửa: `shared/phim/khung/goc/PROMPT-GEMINI.md` (dáng, lớp rời) hoặc `shared/phim/khung/phu-2/PROMPT-GEMINI.md` (nền); vai phụ thì `ve-vai.py ve` tự ra prompt. Một prompt tốt có đủ:
- không món nào trên người trùng màu nền, kẻo tách nền xong hóa xám;
- đúng số mảnh, thứ tự, khoảng trống giữa các mảnh;
- ảnh 1 là khung (giữ đường viền), ảnh 2 là hình đã duyệt (giữ màu, nét, độ hoàn thiện);
- mỗi mảnh tả **hình viền** và những phần *không* được vẽ thêm;
- nền phẳng một màu không có trong nhân vật: `#00ff00`, hoặc `#ff00ff` khi có màu xanh lá, nâu, da.

Rồi xếp thành đơn để người dùng dán vào ChatGPT hoặc Gemini, mỗi món một thư mục có sẵn ảnh đính kèm và prompt:
```bash
$PY .claude/skills/nhan-vat-phim-gau/scripts/dat-hinh.py <file prompt .md> out/dat-hinh-<việc> "<tên mục>" "<tên mục>"
```
Biết là thiếu hình thì **đặt hình trước khi dựng**, đừng chỉ báo thiếu. Người dùng bỏ ảnh gốc vào chính thư mục của món đó; ảnh dán vào chat bị thu nhỏ còn khoảng 1248 điểm. Agent chép về đường dẫn ghi trong `DOC-TRUOC.txt`. `nho-ve.sh` nhận cùng thư mục đó. Dịch vụ có phí thì hỏi trước.

### 5. Nhận ảnh: tách, chấm, lắp
```bash
$PY shared/phim/tach-nen.py <ảnh vào> <ảnh ra.png>
$PY shared/phim/khung/ve-vai.py kiem <vai> [ảnh đầu riêng]     # vai phụ: đầu và vóc người theo loại
$PY shared/phim/khung/ve-goc.py mong <mảnh.png>                # lớp mông của dáng xổm
$PY shared/phim/khung/ve-phu-2.py canh <tên nền>               # nền: khổ, độ sáng, độ rực, vùng tối, ghép Hà Nhân đứng thử
```
Cắt lớp cho một dáng: viết `shared/phim/lap-<dáng>.py` theo `lap-chum-dau.py`. File đó đã có sẵn, nạp lại mà dùng: `dat` (phóng mảnh khớp hộp của khung, báo tỉ lệ lệch), `vien` (viền ngoài đều), `da_trang`, `ao_ha_nhan`, `doi_ao` (đổi màu, giữ đậm nhạt), `xoa_dom`.

Rồi nhìn bằng mắt, đặt cạnh hình đã duyệt. Lệnh chấm không thấy mấy lỗi này:
- màu áo khác nhau giữa các dáng của cùng một người;
- viền mảnh hơn viền của nhân vật đứng cạnh;
- da hồng trong khi Hà Nhân da trắng;
- bàn tay (người dùng dặn 29/12/2026): cắt riêng từng bàn tay, phóng to, đếm ngón; dính ngón, thừa ngón, cổ tay hở khỏi tay áo là vẽ lại, đừng lắp;
- chữ lạ, đốm chép từ khung.

Lệch màu, viền, da thì sửa bằng code. Sai hình thì sửa prompt, vẽ lại.

### 6. Mặt mới tự vẽ
Thiếu biểu cảm thì thêm một tờ 4 mặt trong `shared/phim/khung/ve-mat-nu.py` (`MAT`, `BO`) và một mục trong `khung/mat-nu/PROMPT-GEMINI.md`, xếp đơn bằng `dat-hinh.py`, nhờ `nho-ve.sh`, rồi `ve-mat-nu.py tach <tờ> <ảnh>` và `mieng.py`. Hai mắt, mũi, miệng ngậm, miệng há là mảnh rời, máy đặt lại theo `THUOC`: bề ngang mắt, khe giữa hai mắt, độ cao mắt, mũi, miệng đo từ phim mẫu. Vì vậy ảnh vẽ chỉ cần đẹp và rời mảnh, không cần đúng khoảng cách.

### 7. Ghi lại
Một dòng vào `shared/phim/nhat-ky-anh.csv`, bảng kho trong README, và `assets/SOURCES.md` của tập dùng nó (ảnh AI tạo, bật nhãn AI khi đăng).

## Phần B. Hoạt ảnh nhân vật

### 1. Chọn khuôn, đừng viết mới nếu đã có

| Cần | Dùng |
|---|---|
| Biết câu này dựng cảnh gì, góc nào, có cảnh cũ dùng lại không | `$PY shared/phim/tra-canh.py tim "<câu lời>"`, cảnh sẵn ở `shared/phim/CanhSan.tsx` |
| Hai người nói, qua vai, cận, đập bàn | `<Phim>` trong `shared/phim/canh.tsx`, chỉ khai dữ liệu |
| Hà Nhân, người áo công sở | `<Gau>`: rướn, lùi, gật, lật đầu, tay rời |
| Vai phụ kiểu mới (có trong `gau/vai/neo.json`) | `<Vai>`: nói, gật, `gocDau`, `dauY` thụt cổ, `nhun`, `gio`, `bongMat`, `lat`, `dang` |
| Vai phụ kiểu cũ của Vô Lượng Tông | `<VaiPhu>`: `gio`, `bongMat`, `kiem`; thay dần bằng `<Vai>` |
| Cả bọn ngồi xổm | `<Xom>` trong `shared/phim/ChumDau.tsx` |
| Miệng nói | `anhMat`, `vongNoi` trong `shared/phim/mat.ts`; tìm mặt bằng skill `tach-fla` |
| Cú đánh, đá, ném | `useDon()` trong `canh.tsx` |
| Dáng mới nhiều lớp | Chép cách của `Xom` |

Cảnh mới trong tập phim thì viết 3 cách dựng rồi bốc trước (README, mục "Nghĩ 3 cách dựng rồi bốc").

### 2. Viết nhịp bằng chữ trước
Mỗi nhịp một dòng: giây, ai làm gì, lớp nào động, chỗ nào gây cười, người xem **chưa** được thấy gì. Ví dụ ở mục "chụm đầu" trong `GOC-DANG.md`. Nhịp đúng rồi mới tới làm đẹp; dùng khung nháp để duyệt nhịp cũng được.

### 3. Cho lớp cử động
Mọi lớp dùng chung một điểm neo, mỗi lớp một `transform`. Số đo từ phim mẫu, tính ở 30 khung/giây:

| Kiểu | Cách làm |
|---|---|
| Nhấp nhổm, run, lắc | Nhảy theo nấc 3 khung, đọc từ một dãy số; **không** chuyển động mượt |
| Nói | Vòng 8 khung: miệng mở 3, khép 5, đầu gật khoảng 1 độ. Thân và người nghe đứng yên |
| Ra đòn | Lấy đà khoảng 9–13 khung, đòn 2–5 khung, đứng hình khoảng 1 giây |
| Ngẩng, giật mình | Giữ 3 khung, bật trong 6 khung, `ease.out`, mặt đổi sau cùng |
| Đổi mặt, lật đầu | Đổi tức thì, không nối |
| Khói, bụi | Hai hình đổi nhau mỗi 4 khung, chồng cụm to nhỏ, vài cục văng ra |
| Máy quay | Trôi 0,6–1,5% bề rộng mỗi giây, một hướng suốt cảnh |

- **Phần chạm đất đứng im,** phần trên mới nhún. Chân trượt là lộ ngay.
- **Khối gây cười trễ hơn thân một nấc** và lắc thêm chiều riêng.
- **Nhiều người thì lệch nhịp nhau** (`lech`), kẻo thành tập thể dục.
- Mặc định đứng yên. Động tác nào cũng phải có lý do trong câu chuyện.
- Quay lưng thì không có mặt. Cắt cảnh sang mặt trước, đừng lật tại chỗ.

Đăng ký `Composition` trong `src/Root.tsx`. Số chi tiết và mười cách dựng: `docs/PHIM-GAU-HINH.md`.

### 4. Xem và so mẫu
```bash
$PY $XEM khung <id> out/tam/xem.png 26 60 63 190 --mau <ảnh mẫu>   # vài khung chính, mẫu ở ô cuối
$PY $XEM khung <id> out/tam/xem.png 171-195/3                      # một đoạn liên tiếp, xem chuyển động
npm run lint
```
Soi lần lượt: dáng đọc ra ngay không, người có nổi khỏi nền không, ai che mặt ai, vật gì chạm mép khung, viền và màu có đều giữa các lớp, chân có đứng im. Phụ đề và chi tiết quan trọng nằm trong vùng an toàn (`AGENTS.md`).

Thấy kém mẫu thì sửa điểm kém nhất rồi xem lại, tối đa 3 vòng, sau đó báo số đo và để người dùng chọn hướng. "Người dùng từng khen" không phải lý do để dừng. Riêng thứ họ đã nói chốt thì giữ nguyên.

Cho xem bằng Remotion Studio: `http://localhost:8080/<id>` (người dùng tự chạy, không tắt). Không xuất mp4 để xem thử.

## Khi bị chê

1. Mở lại mẫu, đo đúng điểm bị chê. Người dùng thường chỉ vào một triệu chứng, nguyên nhân có thể nằm ở lớp hoặc tỉ lệ khác.
2. Lệnh chấm chưa bắt được lỗi đó thì thêm vào lệnh, chạy trên bản cũ xem nó có báo HỎNG không.
3. Sửa ở nguồn (`loai.py`, khung, prompt), không vá riêng một ảnh.
4. Ghi luật vào README hoặc `GOC-DANG.md`, một câu kèm lý do.

| Đã bị chê | Gốc của lỗi | Tránh bằng |
|---|---|---|
| Hình phẳng, thiếu sức sống | Vẽ thay bằng code | Để máy vẽ ảnh vẽ |
| Màu quá gắt, nhân vật chìm | Cả nền lẫn người cùng rực | Nền trầm, mỗi vai một màu chính rõ |
| Cổ dài, đầu như cắm que | Hở cổ | Cằm đè lên cổ áo |
| Mặt tròn như quả bóng | Mặt rộng quá 80% bề ngang đầu | Quay ba phần tư, mặt 65–70% |
| Mặt quá nhọn | Hàm vát thẳng | Má đầy tới ngang miệng, cằm bo tròn |
| Quá chi tiết so với mẫu: tóc từng sợi, vải đánh bóng | Prompt đòi "finely drawn", ảnh mẫu nét đính kèm quá kỹ, chỉ chấm hình dạng | `mau-prompt.txt` giới hạn số nét, `mau-net.png`, số nét trong `ve-vai.py kiem`, đặt cạnh mẫu |
| Dáng thành một cục | Gộp khối | Đọc đường viền, tách lớp |
| Hà Nhân bản 3 xấu: đầu nhọn trên phình dưới, tai như hòn bi, áo xanh nặng | Vẽ khung theo trí nhớ, tả "steamed-bun", không đính kèm mẫu | Lấy điểm viền thẳng từ khung mẫu, đính kèm khung mẫu làm ref |
| Mặt mỗi cảnh một chỗ, phải chỉnh tay từng cảnh | Gắn vào cảnh rồi mới tìm mặt | Hồ sơ đủ trước, ô mặt chung tính lúc `xuat` |
| Mặt dài, hai mắt xa nhau, miệng tụt | Tin khoảng cách trong ảnh máy vẽ | `THUOC` trong `loai.py`: máy xếp lại mắt, mũi, miệng theo số đo của mẫu |
| Mặt kiểu tranh biếm họa, mũi to, nét đậm | Prompt đòi "comic", "exaggerated" | Hai kiểu mẫu dùng: nét mảnh, hoặc mực loang tỉnh bơ. Hài nằm ở vẻ nghiêm túc, không ở mũi to |
| Đứng im mà miệng há | Mặt mới chưa có trong `mieng.json` | Thêm mặt thì chạy `mieng.py`, xem hàng 1 của hồ sơ phải ngậm |

## Báo cáo

Gửi ảnh đặt cạnh mẫu. Nói rõ cái gì là khung, cái gì là hình thật, cái gì mới xem khung tĩnh, số nào là ước lượng, và còn kém mẫu ở đâu. Bản video đã chốt (tập 001) thì không sửa; người dùng muốn làm lại thì dựng bản mới ở thư mục khác, giữ bản cũ để so.
