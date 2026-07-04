from __future__ import annotations

import base64
from io import BytesIO
from pathlib import Path

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter, ImageOps


ROOT = Path(__file__).resolve().parents[1]
BRAND_DIR = ROOT / "assets" / "brand"
SIZES = (1024, 512, 256, 128, 64, 48, 32, 24, 16)


def find_source() -> Path:
    downloads = Path.home() / "Downloads"
    candidates = sorted(
        downloads.glob("ChatGPT Image*.png"),
        key=lambda path: path.stat().st_mtime,
        reverse=True,
    )
    if not candidates:
        raise FileNotFoundError("No ChatGPT Image*.png file found in Downloads.")
    return candidates[0]


def rounded_mask(size: int, radius: int) -> Image.Image:
    mask = Image.new("L", (size, size), 0)
    draw = Image.new("L", (size, size), 0)
    from PIL import ImageDraw

    painter = ImageDraw.Draw(draw)
    painter.rounded_rectangle((0, 0, size - 1, size - 1), radius=radius, fill=255)
    mask.paste(draw)
    return mask


def crop_icon_tile(source: Path) -> Image.Image:
    sheet = Image.open(source).convert("RGBA")
    # Crop the app-icon tile from the lower center of the supplied brand sheet.
    # Coordinates are tied to the 1254x1254 design board and scaled for safety.
    w, h = sheet.size
    scale_x, scale_y = w / 1254, h / 1254
    box = tuple(
        int(value)
        for value in (
            500 * scale_x,
            760 * scale_y,
            760 * scale_x,
            1020 * scale_y,
        )
    )
    icon = sheet.crop(box)
    icon = ImageOps.fit(icon, (1024, 1024), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))
    icon = ImageEnhance.Sharpness(icon).enhance(1.12)
    icon = icon.filter(ImageFilter.UnsharpMask(radius=1.2, percent=75, threshold=3))
    return icon


def glyph_masks(icon: Image.Image) -> tuple[Image.Image, Image.Image]:
    arr = np.asarray(icon.convert("RGBA"), dtype=np.float32)
    r, g, b, alpha = arr[..., 0], arr[..., 1], arr[..., 2], arr[..., 3]
    lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
    mx = np.maximum.reduce([r, g, b])
    mn = np.minimum.reduce([r, g, b])
    sat = np.divide(mx - mn, mx, out=np.zeros_like(mx), where=mx != 0)

    accent_alpha = np.clip((sat - 0.18) / 0.35, 0, 1)
    accent_alpha *= (g > 120) & (b > 120) & (r < 150) & (alpha > 20)

    line_alpha = np.clip((210 - lum) / 75, 0, 1)
    line_alpha *= (accent_alpha < 0.05) & (alpha > 20)

    line = Image.fromarray((line_alpha * 255).astype("uint8"), "L")
    accent = Image.fromarray((accent_alpha * 255).astype("uint8"), "L")
    line = line.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(0.35))
    accent = accent.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(0.25))
    return line, accent


def build_master(source: Path) -> Image.Image:
    icon = crop_icon_tile(source)
    line_mask, accent_mask = glyph_masks(icon)
    combined = Image.fromarray(
        np.maximum(np.asarray(line_mask), np.asarray(accent_mask)).astype("uint8"),
        "L",
    )

    outline = combined.filter(ImageFilter.MaxFilter(17)).filter(ImageFilter.GaussianBlur(2.2))
    out = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))

    white_guard = Image.new("RGBA", (1024, 1024), (255, 252, 246, 230))
    white_guard.putalpha(outline)
    out.alpha_composite(white_guard)

    graphite = Image.new("RGBA", (1024, 1024), (44, 48, 52, 255))
    graphite.putalpha(line_mask)
    out.alpha_composite(graphite)

    bianchi = Image.new("RGBA", (1024, 1024), (51, 214, 242, 255))
    bianchi.putalpha(accent_mask)
    out.alpha_composite(bianchi)

    bbox = combined.getbbox()
    if bbox:
        crop = out.crop(bbox)
        side = max(crop.size)
        padded = Image.new("RGBA", (side, side), (0, 0, 0, 0))
        padded.alpha_composite(crop, ((side - crop.size[0]) // 2, (side - crop.size[1]) // 2))
        glyph = ImageOps.contain(padded, (900, 900), Image.Resampling.LANCZOS)
        out = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
        out.alpha_composite(glyph, ((1024 - glyph.size[0]) // 2, (1024 - glyph.size[1]) // 2))

    return out


def data_uri(image: Image.Image) -> str:
    buffer = BytesIO()
    image.save(buffer, format="PNG", optimize=True)
    encoded = base64.b64encode(buffer.getvalue()).decode("ascii")
    return "data:image/png;base64," + encoded


def main() -> None:
    BRAND_DIR.mkdir(parents=True, exist_ok=True)
    source = find_source()
    master = build_master(source)
    master.save(BRAND_DIR / "rline-icon-master.png")

    pngs = []
    for size in SIZES:
        resized = master.resize((size, size), Image.Resampling.LANCZOS)
        path = BRAND_DIR / f"rline-icon-{size}.png"
        resized.save(path, optimize=True)
        pngs.append(resized)

    # Pillow stores all supplied sizes in one Windows icon.
    master.save(BRAND_DIR / "rline.ico", sizes=[(size, size) for size in SIZES])
    (BRAND_DIR / "rline-icon-64.data-uri.txt").write_text(
        data_uri(master.resize((64, 64), Image.Resampling.LANCZOS)),
        encoding="ascii",
    )
    (BRAND_DIR / "SOURCE.txt").write_text(
        f"Generated from: {source}\n"
        "Method: extracted transparent high-contrast glyph from the app icon tile. "
        "Graphite/white guard carries the linework; Bianchi Blue carries the brand spark.\n",
        encoding="utf-8",
    )
    print(f"Generated R!line assets in {BRAND_DIR}")


if __name__ == "__main__":
    main()
