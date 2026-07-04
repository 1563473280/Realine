"""Build visual contact sheets for R!line design-production rounds."""

from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[1]
PRODUCTION = ROOT / "research" / "rline-visual-production"

CREAM = (248, 242, 232)
PAPER = (255, 252, 246)
GRAPHITE = (42, 47, 50)
SILVER = (160, 170, 170)
HALO = (45, 204, 215)


def font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for candidate in (
        "C:/Windows/Fonts/msyh.ttc",
        "C:/Windows/Fonts/segoeui.ttf",
        "C:/Windows/Fonts/simhei.ttf",
    ):
        try:
            return ImageFont.truetype(candidate, size)
        except OSError:
            pass
    return ImageFont.load_default()


def fit_image(path: Path, size: tuple[int, int]) -> Image.Image:
    img = Image.open(path).convert("RGB")
    img.thumbnail(size, Image.Resampling.LANCZOS)
    canvas = Image.new("RGB", size, PAPER)
    x = (size[0] - img.width) // 2
    y = (size[1] - img.height) // 2
    canvas.paste(img, (x, y))
    return canvas


def build_sheet(round_name: str) -> Path:
    round_dir = PRODUCTION / round_name
    paths = sorted(
        p
        for p in round_dir.rglob("*.png")
        if "contact_sheet" not in p.name and "overview" not in p.name
    )
    out_dir = PRODUCTION / "mockups"
    out_dir.mkdir(parents=True, exist_ok=True)
    out = out_dir / f"{round_name}_overview_contact_sheet.png"
    md = out_dir / f"{round_name}_overview_index.md"

    cols = 3
    tile_w, tile_h = 520, 360
    label_h = 54
    margin = 42
    header_h = 116
    rows = max(1, (len(paths) + cols - 1) // cols)
    sheet = Image.new(
        "RGB",
        (margin * 2 + cols * tile_w + (cols - 1) * 24, header_h + rows * (tile_h + label_h + 28) + margin),
        CREAM,
    )
    draw = ImageDraw.Draw(sheet)
    draw.text((margin, 34), f"R!line {round_name} visual overview", font=font(34), fill=GRAPHITE)
    draw.text((margin, 78), f"{len(paths)} boards collected for director review", font=font(18), fill=SILVER)

    lines = [f"# R!line {round_name} visual overview", "", f"Collected PNG boards: {len(paths)}", ""]
    for idx, path in enumerate(paths):
        col = idx % cols
        row = idx // cols
        x = margin + col * (tile_w + 24)
        y = header_h + row * (tile_h + label_h + 28)
        draw.rounded_rectangle((x - 1, y - 1, x + tile_w + 1, y + tile_h + label_h + 1), radius=8, fill=PAPER, outline=(220, 216, 206))
        draw.rectangle((x, y, x + tile_w, y + 3), fill=HALO)
        thumb = fit_image(path, (tile_w, tile_h))
        sheet.paste(thumb, (x, y + 4))
        label = path.stem
        group = path.parent.name
        draw.text((x + 14, y + tile_h + 14), label[:48], font=font(16), fill=GRAPHITE)
        draw.text((x + 14, y + tile_h + 34), group, font=font(12), fill=SILVER)
        rel = path.relative_to(PRODUCTION)
        lines.append(f"- `{rel.as_posix()}`")

    sheet.save(out)
    md.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return out


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("round_name", nargs="?", default="round-1")
    args = parser.parse_args()
    print(build_sheet(args.round_name))


if __name__ == "__main__":
    main()
