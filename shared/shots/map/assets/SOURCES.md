# Nguồn bản đồ

| Tệp | Nguồn và quyền sử dụng |
| --- | --- |
| `nen-*.jpg` | Natural Earth Gray Earth 1:10 triệu, địa hình xám với mặt nước phẳng, bản 3.2.0. [Sản phẩm](https://www.naturalearthdata.com/downloads/10m-raster-data/10m-gray-earth/) · [Bản tải Gray Earth](https://naturalearth.s3.amazonaws.com/10m_raster/GRAY_LR_SR_W.zip) · [Phạm vi công cộng](https://www.naturalearthdata.com/about/terms-of-use/). |
| `hoa-ky.json`, `alaska.json`, `hawaii.json`, `trung-quoc.json` | Natural Earth Admin 0 Countries có cắt hồ, bản 5.1.2. Với mã CHN, script chỉ lấy đa giác đất liền và giữ các lỗ bên trong đa giác. Biển và tất cả các đảo, kể cả Hải Nam, chỉ xuất hiện trên nền; giữ đúng phạm vi này khi đổi ảnh nền, nguồn đường biên hoặc thêm biến thể. [GeoJSON nguồn](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_10m_admin_0_countries_lakes.geojson) · [Phạm vi công cộng](https://www.naturalearthdata.com/about/terms-of-use/). |
| `viet-nam.json` | Natural Earth Admin 0 Countries có cắt hồ, bản 5.1.2, mã VNM, cùng nguồn GeoJSON ở dòng trên. Natural Earth không gộp Hoàng Sa, Trường Sa vào VNM: video 0001 tự chấm hai quần đảo theo toạ độ các đảo chính trên lớp riêng. |
| `factory.svg`, `hard-hat.svg` | SVG từ Lucide bản 0.468.0. Giấy phép ISC kèm trong [LUCIDE-LICENSE.txt](LUCIDE-LICENSE.txt). [Trang thư viện](https://lucide.dev/icons/). |

Ảnh và viền ở EPSG:4326 dùng chung bbox theo thứ tự tây, nam, đông, bắc trong `scripts/map-hatch-presets.json`. Ô Alaska qua kinh tuyến 180° để gồm dải Aleutian. Ô Hawaii cho thấy cụm đảo chính. Hai khung chính dùng cùng tỷ lệ theo độ. Thẻ nhà máy và lao động là ký hiệu minh họa.

Để đổi quốc gia, thêm mã `ADM0_A3`, bbox và kích thước vào tệp cấu hình. Có thể thêm `selection` để chọn các đa giác trong một vùng hẹp hơn bbox, như khi tách Alaska ra ô riêng. Cắt ảnh và tạo SVG ở gốc repo rồi nạp cặp kết quả vào prop `data` của `MapHatch`. Tọa độ của thẻ tính theo khung chính 1080×1080, tọa độ đường bao của ô phụ tính theo chính kích thước ô đó.

```sh
python -m pip install rasterio pillow numpy
python scripts/cat-nen-map-hatch.py GRAY_LR_SR_W.tif
node scripts/tao-map-hatch.mjs countries-lakes.geojson
```

Giữ tệp TFW cạnh TIFF. Cả hai lệnh nhận tên khung ở đối số cuối để tạo một cặp riêng.
