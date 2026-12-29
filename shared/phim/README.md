# Kho phim gấu

Kế hoạch: `docs/PHIM-GAU.md`. Cách dựng hình và số đo: `docs/PHIM-GAU-HINH.md`.

**Tạo nhân vật, tạo hoạt ảnh:** làm theo skill `nhan-vat-phim-gau` (`.claude/skills/nhan-vat-phim-gau/SKILL.md`). File này giữ số đo, luật vẽ và danh sách kho.

## Viết kịch bản

`PROMPT-KICH-BAN.md` là prompt giao cho agent biên kịch ngoài repo. Kịch bản trả về đã ghi sẵn vai và cảm xúc cho từng câu, chép thẳng vào `script.md` của tập.

## Thêm hình mới: nhân vật, quần áo, mũ, đạo cụ

**ChatGPT vẽ, agent không tự vẽ thay bằng code.** Hình vẽ bằng code chỉ được làm khung mẫu hoặc hình tạm. Muốn làm khác thì hỏi người dùng trước. Đúng thứ tự, không bỏ bước:

1. **Chốt mô tả** với người dùng: ai, mặc gì, đội gì, đeo gì.
2. **Agent vẽ khung nháp** thành mảnh rời: đầu, tai, tóc trước, tóc sau, thân từng dáng. Thân là khung xương, chưa có quần áo: đủ khớp cổ, vai, khuỷu, cổ tay, hông, gối, cổ chân, tỉ lệ 2,9 đầu. Dáng cơ bản ở `khung/ve-xuong.py`, dáng hành động ở `khung/ve-bo.py` (ghi góc từng xương), nhân vật phụ có tóc ở `khung/ve-vo-luong-tong.py`, ra `khung/<nhân vật>/`. **DỪNG: người dùng duyệt khung xương.** Đạo cụ, mũ thì bỏ qua bước này.
3. **Agent viết prompt** ở `PROMPTS-<NHÂN VẬT>.md`, theo mẫu `PROMPTS-HA-NHAN.md`: đính kèm khung xương, quần áo tả bằng chữ. Agent không phác quần áo. **DỪNG: đưa người dùng khung và prompt.**
4. **ChatGPT vẽ bộ mảnh đầu tiên** của một vai. Agent lắp thử, đặt cạnh Hà Nhân trên nền thật. **DỪNG: người dùng ưng mới làm các ảnh còn lại.** Không vẽ nhân vật liền một khối.
5. **Agent lắp:** kiểm nền trong suốt, chuẩn màu, canh cổ và vai, ghi `nhat-ky-anh.csv`, chụp bảng mẫu. **DỪNG: người dùng duyệt bảng mẫu.**

**Cách nhờ ChatGPT vẽ** (người dùng chốt 29/12/2026): đưa mẫu hình, rồi yêu cầu bốn dòng dưới. Áp dụng cho nhân vật, đồ vật và nền; ghi thêm thứ cần đổi so với mẫu nếu có.

```text
- Giảm nhẹ độ bão hòa màu.
- Giảm tương phản giữa vùng sáng và vùng tối.
- Giảm độ dày nét viền.
- Giữ phần lớn chi tiết theo mẫu.
```

**Màu và nét của hình mới** (người dùng chốt 29/12/2026, sau khi bản sặc sỡ bị chê gắt và đầu vai phụ chưa đẹp như mẫu). Prompt mới dùng lại hai đoạn `COLOUR` và luật đầu, tóc trong `khung/phu-2/PROMPT.txt`, không viết lại từ đầu:

- **Ít chi tiết như mẫu.** Tóc là một mảng gần phẳng chia bởi 5–8 nét cắt ngang, không vẽ từng sợi; áo một màu, 2–5 nét, thêm một tầng tối nhẹ. `ve-vai.py kiem` đếm nét (`loai.py`), nhưng vẫn phải đặt cạnh khung mẫu mà nhìn.
- **Nền trầm, người nổi.** Áo mỗi vai có một màu chính rõ, nhìn là nhận ra trên nền nâu tối, không gắt; hạ cả áo lẫn nền thì nhân vật chìm. Nền đo bằng `ve-phu-2.py canh`: sáng 34–60, rực 10–28, vùng tối từ 15% (khoảng 10–90% của 239 khung `videoexample_3`: sáng 32–60, rực 10–28).
- **Đầu là chỗ vẽ kỹ nhất, áo giữ đơn giản.** Tóc nâu đen hoặc bạc, nhiều sợi mảnh chạy theo chiều chải, bóng mềm, vài sợi rơi trước trán, ngọn thon; không vẽ thành mảng nhọn to như tóc giả. Da hơi ấm, tai có nét trong. Nét trong tóc bằng một phần ba nét viền.
- **Ba mảnh, ba lớp:** tóc sau ở dưới cùng, rồi thân, rồi đầu kèm tóc trên đầu (mái, búi, trang sức, vài sợi rơi). Mặt để trống. Không tô lót tóc bằng code (người dùng chốt 29/12/2026).
- **Dáng mặt theo loại vai** (mục "Loại vai và số đo hình dạng"): chỉ đại mĩ nhân và ác nữ mặt thon, loại khác má đầy hơn. Loại nào cũng cong mềm vào cằm tròn, không thẳng thành tam giác. Chỉ Hà Nhân có đầu gấu (người dùng chốt 29/12/2026).
- **Vai nữ** (soi 9 nhân vật nữ trong ba phim mẫu, 29/12/2026): tóc phồng cao trên trán, phần tóc trên chân tóc cao hơn nửa mặt; chân tóc là một vòm gọn có chóp ở đường rẽ; tóc ôm sát má; búi nhiều cuộn, hoa cài hai bên lệch nhau; tóc sau thẳng, hẹp không quá bề ngang đầu; vai hẹp hơn đầu; đai thắt nút có dải buông.
- **Đầu quay ba phần tư thật** (đo ở nữ mẫu 3, 29/12/2026): mặt chỉ rộng khoảng 65–70% bề ngang đầu và lệch về phía nhìn; tóc phồng ra sau tai; tai nằm trong đường viền đầu; hàm phía gần cong mềm từ tai xuống cằm, má đầy tới ngang miệng, cằm nhỏ nhưng bo tròn (vát thẳng thì thành nhọn, người dùng chê 29/12/2026). Mặt chiếm trên 80% thì đầu thành quả bóng nhìn thẳng. Không tô mảng cam quanh má. Khung mẫu: `khung/ve-dau-nu.py`.
- **Chấm trước khi gửi:** khung và ảnh mọi vai phụ phải qua `ve-vai.py` (đầu và vóc người, theo loại). Người dùng chê điểm nào mà lệnh chưa bắt được thì đo điểm đó ở mẫu, thêm vào lệnh, rồi mới sửa hình.
- **Mặt tự vẽ** ở `mat-ve/` (có trong git, đều nói được): `nu-*` 8 mặt cho nhị sư tỷ, mỹ nhân; `hiep-*` 4 mặt nam trẻ; `ba-*` 4 mặt lão bà; `dan-*` 4 mặt mực loang cho dân thường, lão ông, tướng. Tiểu sư muội dùng bộ `nu-mat-do` mắt to, má hồng. Thêm mặt: `khung/ve-mat-nu.py`, xong chạy `mieng.py`. Mắt sắc, đuôi mắt và mày kéo qua viền mặt, đè lên tóc mai (người dùng chốt 29/12/2026).
- **Thước khoảng cách trên mặt** (`THUOC` trong `khung/loai.py`, đo 9 mặt vẽ và 7 mặt meme ở mẫu 3, 4; người dùng nhắc 29/12/2026). Tính theo bề ngang mặt E và chiều cao mặt H, chiều cao đo từ cằm:

  | Kiểu | Bề ngang một mắt | Khe giữa hai mắt | Tâm mắt | Đầu mũi | Miệng |
  |---|---|---|---|---|---|
  | Mặt vẽ | 0,35 E | 0,23 E | 0,46 H | 0,27 H | 0,16 H |
  | Mặt meme | 0,25 E | 0,09 E | 0,64 H | 0,41 H | 0,24 H |

  Mắt tới miệng khoảng 0,36 E, xa hơn là mặt dài và già. Chính diện và ba phần tư gần như cùng thước; cúi, ngửa thì xoay đầu và trượt cả ô mặt; nghiêng hẳn vẽ riêng. Máy xếp sẵn, cảnh không tính lại.
- **Nét chuẩn của vai phụ là `hong-y`, `toc-bac`, `ac-nu`**, người dùng tự vẽ và gửi ngày 29/12/2026. `khung/phu-2/mau-net.png` là ảnh đó, `mau-prompt.txt` tả đúng nét đó: tóc cuộn từng lọn to, áo một màu với nếp dài, không hoa văn. **Người dùng tự vẽ các vai**: chạy `ve-vai.py goi <vai>…`, đưa thư mục `out/nhan-vat-can-ve/`, không tự nhờ ChatGPT vẽ vai. Mỗi gói có khung, ref cắt từ phim mẫu (tọa độ ở `khung/ref-mau.json`, vai mới thì thêm một dòng), ảnh nét chuẩn, prompt. 12 vai cũ đã vẽ lại và 9 vai mới (`quy-toc`, `di-nhan`, `tinh-linh`, `hoa-khoi`, `lao-non`, `dau-linh`, `soi-do`, `nguoi-ban`, `nha-hoan`) đã vào kho, người dùng duyệt 29/12/2026. Đầu vẽ chính diện (thấy hai tai) thì thêm `thang=True` vào hồ sơ. Hà Nhân bản 3 (`bo="ha-nhan-3"`, mới có dáng đứng) đã bị chê, xem dưới.
- **Gọi mặt trong phim mới bằng `anhMieng`**, không dùng `anhMat`: bốn mặt bị ghi nhầm khung ngậm, há, trong đó có `liec-lanh-moi-mim`. `anhMat` giữ nguyên cho video 001 đã chốt.
- **Hà Nhân mới (`ha-nhan-4`):** người dùng vẽ gói 1 ngày 29/12/2026, đúng mẫu: `thu/ha-nhan-4/goi-1.png` (đầu, đầu nhìn sau, thân khoanh tay áo khoác đen). Gói 2 vẽ lại đã khớp áo. **Đã lắp** bằng `lap-ha-nhan-4.py`: `<Gau bo="ha-nhan-4" than="dung / khoanh-tay / quay-lung / dang-tay">`, xem `phim-thu-khoe`, `phim-thu-khinh-cong`, `phim-ho-so-ha-nhan`. **Người dùng duyệt 29/12/2026: phim mới dùng bộ này.** Gói 3 (chỉ tay, chắp tay, giơ tay, tát) và gói 4 (ngồi, quỳ, bò) chờ vẽ. Gói 2 vẽ lần đầu bị lệch áo, cất làm thân dùng chung: `thu/than-chung/ao-xam-{sau-lung,quay-lung,dang-tay}.png`, để cho vai khác (người dùng chốt), đổi màu áo bằng code được, còn thiếu đầu.
- **Bảy dáng gói 3, 4 của `ha-nhan-4`** (ChatGPT vẽ 29/12/2026): `chi-tay`, `gio-tay` (giơ tay lấy đà), `tat` (tay quét ngang, cũng dùng cho đẩy chưởng), `chap-tay`, `ngoi-thien`, `quy`, `bo`. Xem cả 17 dáng ở `phim-ha-nhan-4`. Tay của `tat` ở ngang vai: muốn chạm má thì hạ người kia xuống, xem `CaiTat`.
- **Hà Nhân bản 3 (`ha-nhan-3`) bị người dùng chê xấu** (29/12/2026): đầu nhọn trên phình dưới, tai như hai hòn bi, mũ cao, áo xanh to nặng. Vẽ lại sát Hà Nhân của video mẫu 3: đầu vuông tròn, tai bầu mọc từ góc đầu, mũ thấp ôm đầu có cọng cỏ, áo đen gọn. Gói cho người dùng vẽ: `khung/ve-goi-ha-nhan.py`, ra `out/nhan-vat-can-ve/00-ha-nhan-*`. Đã thay bằng `ha-nhan-4`.
- **Bộ mặt mực loang `hn-*` đã bị người dùng loại** (29/12/2026): tả bóng mềm như ảnh thật, quá nhiều chi tiết so với nét của phim. Không dùng lại, không vẽ mặt theo lối đó. Ảnh gốc ở `thu/mat-nu/mat-hn-*.png`. Thay bằng **27 mặt `m-*`** cắt từ video mẫu (`m-cuoi-nhech` cắt từ hai ảnh người dùng gửi, `thu/mat-nu/cuoi-nhech-*.png`) (`mat-ve/mau/`, `khung/cat-mat-mau.py`), xem ở `phim-ho-so-ha-nhan`, gọi bằng `anhMieng("m-tu-dac", mo)`, khớp `bo="ha-nhan-4"`. Cả 27 mặt nói được: 11 mặt trong `MOT` chỉ có một dáng miệng thì khung nói là chính ảnh đó bẻ cong riêng vùng miệng (`be_mieng`). **Nhép miệng chỉ đổi hình miệng hoặc bẻ, xoay vùng miệng; mắt, mũi giữ nguyên hình, chỉ đi theo cú gật đầu** (người dùng chỉ ra ở phim mẫu, 29/12/2026): thiếu khung há thì bẻ ảnh có sẵn, không vẽ mặt mới.
- **Hồ sơ trước, cảnh sau:** vai nào cũng phải đủ `thuong, cuoi, gian, hoang` và được duyệt ở `phim-ho-so-<vai>` rồi mới vào cảnh.
- **Tra mẫu:** `mau.py tim "<từ>"`, 214 khung gắn nhãn trong `mau.csv`. Ảnh ở `tham-khao/mau/`, ngoài git, mất thì `mau.py lay`.
- **Cổ:** cằm che gần hết cổ, đè lên mép cổ áo; hở cổ thì đầu như cắm que. `ve-vai.py kiem` tự đặt cằm theo cổ áo và phóng thân cho đúng số đầu của loại (người dùng góp ý 29/12/2026).
- Thêm mảnh cho bộ đã vẽ kiểu cũ (dáng, tay của Hà Nhân áo lam) thì giữ kiểu cũ để khớp mảnh. Bộ áo mới, vai mới, nền mới, đồ mới theo kiểu này.

Chỉ đổi màu một bộ áo ChatGPT đã vẽ thì làm bằng code được (`lap-thu.py`), không cần ảnh mới.

## Loại vai và số đo hình dạng

Mọi vai trừ Hà Nhân đều thuộc một trong tám loại. Số đo ở `khung/loai.py` là nguồn duy nhất: `khung/ve-vai.py` dựng khung từ đó và chấm ảnh thật bằng đúng số đó. Đo trên `videoexample_3`, 29/12/2026. Bảng dưới chỉ để đọc.

| Loại | Má ở mức miệng | Gần cằm | Tóc trên trán | Khối tóc rộng | Số đầu | Vai | Tay áo | Gấu áo |
|---|---|---|---|---|---|---|---|---|
| Đại mĩ nhân `mi-nhan` | 0,57–0,63 | 0,36–0,42 | 0,45–0,80 | 1,20–1,42 | 2,55–2,85 | 0,76–0,95 | 0,88–1,08 | 1,00–1,25 |
| Nữ bình thường `nu-thuong` | 0,69–0,79 | 0,48–0,57 | 0,50–0,80 | 1,35–1,60 | 2,45–2,75* | 0,76–1,00* | 0,90–1,15* | 0,95–1,20* |
| Ác nữ `ac-nu` | 0,61–0,69 | 0,43–0,51 | 0,55–0,80 | 1,30–1,65 | 2,65–2,95* | 0,88–1,05 | 1,00–1,40* | 1,00–1,30* |
| Lão bà `lao-ba` | 0,74–0,82 | 0,54–0,62 | 0,60–1,25 | 1,40–1,60 | 2,60–2,85 | 1,05–1,25 | 1,25–1,45 | 1,10–1,35 |
| Mỹ nam `my-nam` | 0,69–0,79 | 0,50–0,61 | 0,50–0,90 | 1,35–1,60 | 2,95–3,25 | 0,95–1,12 | 1,05–1,35 | 0,90–1,20 |
| Nam bình thường `nam-thuong` | 0,74–0,95 | 0,56–0,78 | 0,45–0,70 | 1,30–1,55 | 2,60–2,95* | 0,80–1,20 | 1,15–1,42 | 0,95–1,30* |
| Ác nam `ac-nam` | 0,88–1,00 | 0,72–0,90 | 0,55–0,80 | 1,50–1,80 | 2,75–3,00 | 0,85–1,05 | 1,08–1,30 | 0,95–1,20 |
| Lão ông `lao-ong` | chưa đo, râu che | chưa đo, râu che | 0,50–0,85 | 1,35–1,60 | 2,60–2,95 | 0,88–1,10 | 1,10–1,35 | 1,00–1,25 |

Bốn cột đầu tính theo chiều cao mặt (chân tóc tới cằm). Vai, tay áo, gấu áo tính theo bề ngang khối tóc. Số đầu là cao cả người chia cho đỉnh tóc tới cằm. Dấu * là ước lượng, mẫu không có cảnh trọn thân của loại đó. Các số còn lại đọc bằng mắt trên lưới, một tới ba khung mỗi loại.

Phần lệnh không đo được, nhìn bằng mắt:

| Loại | Mắt, mày | Da, chi tiết | Áo, dáng | Vai của mình |
|---|---|---|---|---|
| Đại mĩ nhân | Mắt dài sắc, mày mảnh tràn qua viền mặt | Da sứ, má ửng, miệng nhỏ | Vai hẹp, đai thắt, tà buông | Nhị sư tỷ |
| Nữ bình thường | Mắt tròn hơn, mày ngắn | Má đầy, ít trang sức | Áo gọn, một hai phụ kiện | Tiểu sư muội |
| Ác nữ | Mắt hẹp xếch, mi trên sụp, viền mắt tím | Da trắng lạnh, tóc tím hoặc đen, hoa văn trên mặt | Đỏ đen, tay áo rộng, trang sức sắc nhọn | Chưa có |
| Lão bà | Mắt thường, mày thưa | Da ngả đào, tai to có khuyên, tóc búi căng một khối | Người dày, vai rộng, áo khoác ngoài | Bà chủ quán, lão bà |
| Mỹ nam | Mày đậm xếch, mắt hẹp | Da sứ, tóc mái rẽ, đuôi ngựa | Vai ngang bề rộng đầu, chân dài | Đại sư huynh, thiên kiêu |
| Nam bình thường | Mắt nhỏ, mày ngắn | Da đào, tóc búi gọn | Áo một màu xám, xanh | Đệ tử, người qua đường |
| Ác nam | Mày nhíu, mắt hẹp, nếp mũi sâu | Hàm vuông, da sậm, râu hoặc tóc xám | Áo tối, khối nặng | Phản diện `phan-dien` |
| Lão ông | Mày bạc, mắt nhỏ | Da đào, râu tóc trắng dài | Tay áo rộng, tay chắp trước bụng | Lão tổ Nguyên Anh |

- Thêm vai: chọn loại, thêm một mục vào `VAI` trong `ve-vai.py`, chạy `ve-vai.py ve <vai>`. Không vẽ tay tỉ lệ mới.
- Nhận ảnh: `tach-nen.py`, rồi `ve-vai.py kiem <vai>`. Còn dòng HỎNG thì chưa gửi người dùng.
- Mẫu không có bà lão tóc bạc. Loại lão bà đo từ một phụ nữ trung niên (áo cam), thêm tóc bạc và nếp nhăn là lựa chọn của mình.

## Góc mặt, dáng, đồ mặc

`GOC-DANG.md`: bảng góc mặt, dáng, đồ mặc theo hoàn cảnh, cái nào ghép được ngay, cái nào phải xin hình; hành động thương hiệu "chụm đầu" (`ChumDau.tsx`). Khung ở `khung/goc/`, vẽ bằng `khung/ve-goc.py`, prompt ở `khung/goc/PROMPT-GEMINI.md`. Dáng mới: đọc đường viền, tách lớp theo mục "Đọc một dáng" trước khi vẽ. Một đoạn thoại không để cùng một góc mặt quá ba cảnh liền.

## Tra cảnh theo tình huống

Gặp một câu lời, tra sổ trước khi nghĩ cách mới. `PY="E:/Git/F5-TTS/.venv/Scripts/python.exe -X utf8"`:

```bash
$PY shared/phim/tra-canh.py tim "phi chu bay tới"                      # các cách dựng, góc máy, cảnh sẵn; khung mẫu ở out/tam/canh.png
$PY shared/phim/tra-canh.py tap videos/phim-gau/NNNN-<slug> --ghi      # tra cả tập theo vo.json, ghi nháp dung-canh.md
$PY shared/phim/tra-canh.py so | thieu | kiem                          # danh sách tình huống | hình còn thiếu | kiểm sổ
```

Mỗi cách ghi rõ mức:

- **sẵn** (`san:phi-chu-toan`): gọi component trong `CanhSan.tsx`, đổi mốc giây, mặt, vai. Xem hết ở `phim-canh-san`, từng cảnh ở `phim-san-<tên>`.
- **ghép**: đủ nền, đồ, dáng trong kho, phải viết cảnh.
- **thiếu** (`thieu:…`): phải xin hình trước.
- **ưu tiên thấp** (cột `uu_tien` ghi `thấp`): người dùng chấm chưa đẹp, xếp cuối và khó bốc trúng. 13 cảnh `HanhDong.tsx` đang ở mức này (29/12/2026). Làm cảnh cùng tình huống đẹp hơn thì để trống cột đó là tự đứng trước.

Gợi ý không phải lệnh: câu nào có ý hay hơn thì thay, sổ khớp nhầm thì bỏ. Dùng lại một cảnh trong cùng tập thì đổi góc, mặt hoặc nền. Dựng xong một cách mới đáng dùng lại: đưa vào `CanhSan.tsx` và `SAN`, thêm dòng `san:` trong `tinh-huong.csv`, chạy `kiem`.

**Một bối cảnh, nhiều chỗ đặt máy.** Đặt người một lần trong `<SanKhau>`, đổi `may={[x, y, phóng]}` là ra cảnh toàn, nửa người, riêng từng người. Mẫu 5 dựng 10 phút bằng 6 bối cảnh như vậy.

## Nghĩ 3 cách dựng rồi bốc

Làm ở đầu bước 5 (phân nhịp hình) của `videos/README.md`, trước khi mở code. Mục đích: khỏi dựng theo cách đầu tiên nghĩ ra, các tập khỏi giống nhau.

1. **Viết `dung-canh.md`** trong thư mục tập (nháp bằng `tra-canh.py tap … --ghi`, rồi sửa): mỗi cảnh đúng 3 cách, mỗi cách một câu, 3 góc khác nhau. Mẫu và danh sách góc ở đầu `chon-canh.py`, ví dụ `videos/phim-gau/0001-gioi-thieu/dung-canh.md`.
2. **Cách nào cũng phải dùng được thật:** cùng kể đúng câu đang đọc, dựng được với hình đang có hoặc sẽ xin. Không viết cho đủ số, vì cách nào cũng có thể trúng. Ba cách phải khác ý, không chỉ đổi cỡ khung.
3. **Bốc:** `python -X utf8 shared/phim/chon-canh.py videos/phim-gau/NNNN-<slug>`. Hai cảnh liền nhau không trùng góc.
4. **Đọc lại cả chuỗi vừa bốc.** Cảnh nào gãy mạch thì `--lai <số cảnh>`, ghi lý do vào `TASKS.md`. Người dùng muốn cách nào thì đổi dấu `[x]` bằng tay, lần bốc sau giữ nguyên.
5. **Dựng đúng cách có `[x]`.** File này thay bảng phân nhịp trong `TASKS.md`.

## Viết một đoạn phim

Cả đoạn là một mảng dữ liệu đưa vào `<Phim>`. Mẫu: `ThuThoai.tsx`, 6 cảnh trong 50 dòng.

```ts
{ goc: "qua-vai", dai: 84, ai: "phai", giat: 26, cau: [
  { tu: 0, noi: [3, 26], mat: "gian-meo-mat", chu: "Mặt trời à?" },
  { tu: 26, noi: [26, 78], mat: "quat-lech-may", chu: "Bật đèn bàn lên mà nhìn!" },
] }
```

| `goc` | Dùng khi | Tùy chọn riêng |
|---|---|---|
| `toan` | Mở đoạn, cho thấy ai ở đâu | `matNghe`: mặt người nghe |
| `qua-vai` | Thoại dài, người nghe quay lưng | `giat`: khung máy lao vào mặt, chỉ cho cao trào |
| `can` | Phản ứng, im lặng, một chữ ngắn | `rung`: rung lúc vào cảnh, chỉ khi sốc |
| `dap-ban` | Cú đập, mỗi đoạn tối đa một lần | |

- `ai` là người nói hoặc người đập: `trai` hay `phai`. Ai ở bên nào thì giữ nguyên suốt đoạn.
- `noi` là lúc miệng chạy, chỉ dùng cho câu nhân vật tự nói. Giọng kể chuyện thì không ai mấp máy, kể cả khi lời kể nói về chính người đó và dùng chung giọng. Đổi ý thì thêm một câu mới với `mat` khác, cần thì `latDau`.
- Máy trôi, gật đầu, tiếng vút, tiếng đập có sẵn trong khuôn, không khai báo. Thân và người nghe luôn đứng yên.
- Cú mạnh khác (đạp cửa, ném đồ): dùng lại `useDon()` trong `canh.tsx` để giữ nhịp lấy đà 13 khung, ra đòn 3 khung, đứng hình.

**Sau khi sửa `Gau.tsx`, `mat.ts` hoặc `canh.tsx`:** đóng gói bằng `npx remotion bundle src/index.ts --out-dir out/tam/bundle`, rồi chạy `python shared/phim/kiem-dung-yen.py out/tam/bundle` (tiêu chí 3.4).

## Tính bố cục trước khi vẽ

Kích thước mọi món đồ, dáng Hà Nhân, vai, chữ bảng đo sẵn trong `kich-thuoc.json`. Thêm hình mới vào kho thì chạy lại `do-kich-thuoc.py`.

1. **Bảng tự nằm trong khung.** `BangTreo`, `BaoCong` đặt `x`, `y` lố mép thì tự kéo vào, đã trừ phần máy phóng và trôi của cả cảnh (`S`). Chữ dài hơn bảng thì tự nhỏ lại.
2. **Viết xong cảnh thì chạy ngay, trước khi chụp hình** (khoảng 2 giây cho cả tập, không mở trình duyệt):
   `node shared/phim/kiem-bo-cuc.mjs videos/phim-gau/NNNN-<slug> [B04 B05]`
   Chạy cả tập thì nó ghi luôn `out/<slug>.srt` theo giờ của video (cần `PHU_DE` trong `Video.tsx`, mẫu: 0003). Tập chia block thì chỉ dùng file này, vì mỗi block còn giữ thêm vài phần mười giây.
   Nó báo vật nào che mặt, che bảng, đè phụ đề, ra ngoài khung, kèm chỗ gần nhất nên dời tới. Sửa tới khi `đạt`.
3. **Độ ưu tiên**, cao được che thấp: phụ đề 4, mặt 3, bảng 2, đồ 1, thân người 0. Cố ý che mặt (cú đấm, mây che) thì thêm `uu={4}` vào `Giua` hoặc `Dat`; vật trang trí ai che cũng được thì `uu={0}`.
4. Mảnh vẽ mới muốn được kiểm thì có prop `rong` (coi là vuông), hoặc gắn `TenManh.khung = (p) => …` như `Do`, `BangHT`.

Không thấy: vật vẽ trong `<svg>`, vật trong bóng nghĩ, tay rời thân, biểu cảm sai, nền tối, hình không hợp lời. Mấy thứ này vẫn phải nhìn khung chụp.

## Có gì trong kho

| Phần | Ở đâu | Làm gì |
|---|---|---|
| Khuôn cảnh, phụ đề, máy quay, tiếng | `canh.tsx` | Xem trên |
| Cảnh dựng sẵn, mảnh ghép cảnh | `CanhSan.tsx` | 27 cảnh: 6 cảnh phi chu, tin đồn, đoán thân phận, giáng trần, mua bán, được thưởng, sốc, bảng bay vào, nghĩ thầm, màn đen, tu luyện, vạch đếm năm, bảng nhiệm vụ, bảng chỉ số, cười sau lưng, chạy bộ, vòng tiến trình. Khung nhanh: `S` (nền), `HN`, `VP` (người theo cỡ xa, toan, vua, trung, gan, can, dac). Mảnh: `SanKhau`, `Tia`, `HaoQuang`, `CotSang`, `BongNghi`, `DamHong`, `NghiTham`, `PhiChu` |
| Hiệu ứng lực | `Luc.tsx` | Vẽ bằng shader trên card đồ họa, có khối như phần mềm 3D: `LuongLuc` (cầu lực ở tay và luồng khói lửa), `SongXungKich` (nổ, vỏ cầu, vòng sóng sát đất), `VongSet` (vòng sét sau lưng). Năm màu: `vang`, `do`, `tim`, `xanh`, `luc`. Mỗi cái là một canvas WebGL, một khung hình đừng quá 6 cái. **Dựng như mẫu: đánh từ xa, hai người không chung khung**; người ra chưởng một mình, lực lao về ống kính che kín khung, cắt sang chỗ kia, lực từ ngoài mép khung ập vào, lúc va chạm chỉ có lực (mẫu 4-3228, 3-3728, 4-3258). Xem: `phim-hd-tung-chuong`, `phim-hd-dau-khi`, `phim-hd-ra-mat` |
| Cảnh hành động | `HanhDong.tsx` | 14 cảnh: ra mắt cao nhân, tát, một chiêu, tung chưởng, đấu khí, khí thế, liên kích, vỡ khung, nổ hũ đan, rượt đuổi, hất bay, quỳ thua, đứng im đỡ hết, vụt chạy. Ai đánh, ai bị đánh là tham số (`danh`, `bi`): `"ha-nhan"` hoặc tên vai phụ; `luc` là giây đòn chạm. Xem: `phim-hanh-dong`, `phim-hd-<tên>`. Hiệu ứng dùng lẻ: `VetChem`, `NenMuc`, `No`, `KhoiBung`, `Khi`, `Chuong`, `SaoCham`, `NenTocDo`, `NutVo` |
| Sổ tình huống | `tinh-huong.csv`, tra bằng `tra-canh.py` | 42 tình huống, 150 cách dựng. Mục "Tra cảnh theo tình huống" |
| Đồ nghề dựng cả tập theo `vo.json` | `tap.tsx` | Mốc theo chữ (`mocTu`), nhịp (`useNhip`), đặt người (`Dat`), Hà Nhân và vai tự nhép đúng câu tự nói, bảng hệ thống `BangHT`, đá rơi `Roi`, ghép cảnh `GhepTap`. Mẫu: video 0002 |
| Nền tu tiên kiểu mới, phi chu | `canh/tu-tien/` | `nha-ngheo`, `bien-may`, `pho-cho`, `kiem-tong` (biển cổng trống), `nha-ngay`, `duong-nui`, `dan-phong`, `luyen-nguc`, `phi-chu.png` (người đứng sau lan can). Thêm nền: `khung/xuat-nen.py`. Mẫu dùng: `NenAnh`, `PhiChu` trong video 0002 |
| `Gau` | `Gau.tsx` | Nhân vật: 2 dáng, 3 tay rời, 2 bộ áo (áo sếp chỉ có dáng đứng), rướn, lùi, lắc, gật, quay đầu |
| Hà Nhân, nhân vật chính | `gau/ha-nhan/`, cắt bằng `lap-ha-nhan.py` | 22 dáng (có `bo`, `quy`, `nam`, `om-chan`, `nhay`, `chi-thang`), 3 tay rời, đầu trước và sau; tên dáng xem bảng mẫu `phim-ha-nhan`. Dáng bò, nằm tự xoay đầu theo thân; dáng nhảy có tay đè lên má. Cao 2,4 đầu. Tính cách, cách nói, mặt đặc trưng: `HA-NHAN.md`. Gọi `<Gau bo="ha-nhan" than="khoanh-tay">`, hoặc `ao="ha-nhan"` trong `<Phim>` |
| `Vai`, vai phụ kiểu mới | `Vai.tsx`, lớp ở `gau/vai/`, cắt bằng `khung/ve-vai.py xuat` | 24 vai, chọn ở bảng `phim-kho-vai`: nữ `nhi-su-ty`, `hong-y`, `hoa-khoi` (mạng che mặt, `mang={false}` là tháo), `tieu-su-muoi`, `nha-hoan`, `tinh-linh` (có cánh), `ac-nu`, `ba-chu-quan`, `lao-ba`; nam `dai-su-huynh`, `toc-bac`, `thien-kieu`, `nam-thuong`, `de-tu`, `lao-nong`, `nguyen-anh`, `tuong-quan`, `phan-dien`, `quy-toc`, `di-nhan`, `lao-non`, `dau-linh`, `soi-do`, `nguoi-ban`. Vai nào cũng có dáng đứng; `phan-dien`, `dai-su-huynh`, `soi-do` có thêm `dang="ra-don"` (chưởng, kiếm chỉ, đấm) và `dang="quy"`, xem `phim-dang-<tên>`, thêm vai khác bằng `khung/ve-dang-vai.py`. Hồ sơ biểu cảm: `phim-ho-so-<tên>`. Nói, gật, thụt cổ, nhún, tóc bay, bóng che mặt, quay phải, đổi dáng. Mỗi vai tự có cảnh thử `phim-vai-<tên>` (`ThuVai.tsx`). Thêm vai: skill `nhan-vat-phim-gau`, "Đường ngắn cho vai mới" |
| `VaiPhu`, nhân vật phụ kiểu cũ | `VaiPhu.tsx`, cắt bằng `lap-vo-luong-tong.py` | Đầu, tai, tóc trước, tóc sau, thân rời nhau. Tóc sau tự đung đưa nhẹ, `gio` cho tóc bay, `kiem` đặt góc kiếm, `bongMat` che nửa mặt. `loc` đổi màu áo và tóc. Dáng `lung-…` là nhìn từ sau. Gọi thẳng `<DaiSuHuynh>`, `<NhiSuTy>`, `<TieuSuMuoi>`, `<NguyenAnh>`, `<PhanDien>`, `<ThienKieu mau={70}>`, đủ dáng ghi ở kiểu của từng vai |
| Nền, đồ vật Vô Lượng Tông | `VoLuongTong.tsx`, cắt bằng `lap-vo-luong-tong.py` | 5 nền `NenTong`, `NenTroi`, `NenRung`, `NenPho`, `NenTruyen`; tiền cảnh `TienCanh`; đồ vật dùng trong `<svg>`: mai rùa, kiếm, sách, sao, la bàn, lò đan, đe, bùa, hồ lô, bàn, cờ, yêu thú |
| `anhMat`, `vongNoi` | `mat.ts` | Khung nào há miệng ghi ở `mieng.json`; kho có thêm mặt thì chạy lại `mieng.py`. Lấy mặt theo tên, nạp bộ `mat-nguoi`, `nam-phu`, `nu-mat-do`; vòng nói 8 khung |
| **Lời chào, lời kết của kênh** | `mo-ket/Intro.tsx`, `mo-ket/Outro.tsx` | Tập nào cũng gắn. Import `Intro`, `Outro` rồi cho vào đầu và cuối mảng `KHOI`, mẫu: `Video.tsx` của 0003. Xem riêng: `phim-intro`, `phim-outro`. Đổi lời: sửa `mo-ket/assets/loi.txt`, xóa wav cũ trong `mo-ket/out/giong/`, chạy `tao-giong.py` rồi `ghep-giong.py` với thư mục `shared/phim/mo-ket` |
| Khuôn một block | `khoi.tsx` | `locKhoi`, `dongKhoi`, `<ChieuKhoi>`. Mỗi tập có `khoi.ts` nhỏ gắn `vo.json` của mình |
| Xuất 1440p, 4K | `shared/PhongTo.tsx` | Dựng ở 1920×1080, bọc trong `<PhongTo>`, composition khổ 2560×1440. Chữ, viền vẽ lại nét thật; ảnh chỉ nét bằng ảnh gốc |
| Tạo giọng HoatNgon cho cả tập | `tao-giong.py` | Chỉ tạo câu còn thiếu, ghi theo lô. Câu sai từ 3 chữ trở lên không được vào tập, để riêng ở `out/giong/hong/` |
| Ghép giọng, mốc chữ, phụ đề | `ghep-giong.py` | Từ `assets/loi.txt` và wav từng câu ra `vo.json`, `Bxx.m4a`, `.srt`. Dò mốc theo lời có sẵn, 107 câu khoảng 50 giây; đổi vài câu thì chỉ dò lại mấy câu đó. Cuối lượt in câu nghi đọc thiếu |
| Tay cận cảnh, đồ vật, hình nộm hóng chuyện | `do/`, tra `do/kho.json`, cắt bằng `lap-do.py` | 24 món, chọn ở bảng `phim-kho-do`. Dùng `<Img src={anhDo("dua-hau")} />` từ `Kho.tsx`. Tag ghi mép nào phải đặt sát khung hình |
| Bốc cách dựng | `chon-canh.py` | Bốc ngẫu nhiên 1 trong 3 cách của mỗi cảnh trong `dung-canh.md`. Mục "Nghĩ 3 cách dựng rồi bốc" |
| Vai phụ nháp | `Nhap.tsx` | Khung xương đội đầu gấu, 9 dáng. Chỉ để duyệt nhịp khi vai mới chưa có ảnh ChatGPT |
| Mô tả, prompt hình Vô Lượng Tông | `PROMPTS-VO-LUONG-TONG.md` | Đã vẽ đủ 5 nền, đồ vật, 6 nhân vật phụ. Ảnh kiểm bằng `kiem-do-nen.py` |
| `VanPhong`, `Ban` | `VanPhong.tsx` | Nền văn phòng 2600×1300 và bàn làm việc |
| Điểm neo, chuẩn màu, đổi màu áo | `lap-thu.py` | Thêm bộ áo cùng kiểu bằng một dòng màu, không phải tạo ảnh mới |
| Khung mẫu, prompt | `khung/`, `PROMPTS.md` | Tạo dáng mới đúng tỉ lệ 2,9 đầu |
| Kiểm ảnh G1–G9 | `kiem-bo.py` | Nền trong suốt, số hình, cỡ so với khung, lỡ vẽ đầu. Ngón tay, quần áo phải nhìn |
| Mặt, nền, đồ vật | `tham-khao/` | Tìm bằng skill `tach-fla`: `kho.py tim`, `kho.py tim-mon`; mặt nên chọn trước có tag `hay dùng`. Quyền dùng: mục 6 của kế hoạch |

`rướn`, `lùi`, `lắc đầu`, tay rời, dáng ngồi có trong `Gau` nhưng khuôn cảnh chưa mở ra. Thử riêng ở `ThuDongTac.tsx`.

## Thống kê (29/12/2026)

| Loại | Có | Đưa được vào video |
|---|---|---|
| Khuôn cảnh | 4 | 4 |
| Ảnh nhân vật đạt | 6 (tạo ít nhất 7 lượt) | 6, ghi nhãn AI |
| Mảnh đã xuất cho Remotion | 9 ảnh | 9 |
| Nền | 1 | 1 |
| Tiếng động | 2 | 2 |
| Mặt | 156 mặt, 307 khung hình, 20 cảm xúc | 130 theo quyết định của người dùng, giấy phép chưa rõ |
| Giọng đọc | 0 | 0 |

| Bộ mặt | Mặt | Hai khung khác miệng (nói được) | Dùng trong video |
|---|---|---|---|
| `mat-nguoi`: vector đen xám | 50 | 33 | Được, đang dùng |
| `nam-phu`: nam mắt nâu | 50 | 48 | Được, chưa thử lắp |
| `nu-mat-do`: nữ mắt đỏ | 30 | 29 | Được, chưa thử lắp |
| `ha-nhan`: ảnh chụp mặt người thật | 26 | 17 | Chưa, chờ người dùng nói rõ |

Trong `mat-nguoi`, các mặt bình thản, buồn, khó chịu, ngầu, mê mẩn không nói được; khinh bỉ có 4 mặt nhưng chỉ 1 mặt nói được.

## Còn thiếu, xếp theo mức chặn

1. **Giọng đọc** cho từng vai. Có giọng thì `tu`, `noi`, `dai` lấy từ `vo.json`, không gõ tay.
2. **Khác biệt giữa các vai:** người dùng chốt 29/12/2026: nhân vật phụ không có tai gấu, mỗi vai một kiểu tóc riêng. Mô tả ở `PROMPTS-VO-LUONG-TONG.md`, chưa vẽ.
3. **Chớp mắt:** chưa có khung nhắm mắt.
4. **Nền tu tiên** (sân tông môn, động phủ…), tùy kịch bản. Hiện chỉ có nền văn phòng.
