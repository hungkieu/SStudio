"""Cắt nền Gray Earth theo cấu hình bbox dùng chung với đường bao SVG."""

import argparse
import json
from pathlib import Path

import numpy as np
import rasterio
from PIL import Image
from rasterio.enums import Resampling
from rasterio.windows import from_bounds

SCRIPT = Path(__file__).resolve().parent
ASSETS = SCRIPT.parent / "shared/shots/map/assets"


def cut(src, bbox, size):
    west, south, east, north = bbox
    width, height = (pixel * 2 for pixel in size)

    def read(left, right, columns):
        return src.read(
            1,
            window=from_bounds(left, south, right, north, src.transform),
            out_shape=(height, columns),
            resampling=Resampling.bilinear,
        )

    if east <= 180:
        return read(west, east, width)
    # Ô Alaska bao gồm cả dải Aleutian ở phía tây kinh tuyến 180°.
    seam = round(width * (180 - west) / (east - west))
    return np.concatenate(
        (read(west, 180, seam), read(-180, east - 360, width - seam)), axis=1
    )


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("tif", help="GeoTIFF Gray Earth, giữ tệp TFW bên cạnh.")
    parser.add_argument("panel", nargs="?", help="Tên khung nếu chỉ tạo một ảnh.")
    args = parser.parse_args()
    panels = json.loads((SCRIPT / "map-hatch-presets.json").read_text(encoding="utf-8"))
    if args.panel and args.panel not in panels:
        parser.error(f"Không có khung {args.panel}.")

    with rasterio.open(args.tif) as src:
        if not (src.bounds.left <= -179.9 and src.bounds.right >= 179.9
                and src.bounds.bottom <= -89.9 and src.bounds.top >= 89.9):
            parser.error("Ảnh phải có tọa độ địa lý -180…180°, -90…90°.")
        for name, panel in panels.items():
            if args.panel and args.panel != name:
                continue
            data = cut(src, panel["bbox"], panel["size"])
            if data.dtype != np.uint8 or np.ptp(data) == 0:
                raise ValueError(f"Nền {name} phải là ảnh xám 8-bit có dữ liệu.")
            Image.fromarray(data).save(ASSETS / f"nen-{name}.jpg", quality=92)
            print(f"{name}: {data.shape[1]} × {data.shape[0]}")


if __name__ == "__main__":
    main()
