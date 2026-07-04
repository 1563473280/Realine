"""Generate and post-process R!line static pixel asset candidates via Rika AI.

External outputs are workflow candidates only. Keep originals, cleaned alpha
variants, metadata, and a contact sheet for visual review.
"""

from __future__ import annotations

import argparse
import base64
import json
import os
import time
import urllib.error
import urllib.request
from collections import Counter, deque
from dataclasses import dataclass
from pathlib import Path
from typing import Iterable

from PIL import Image, ImageDraw


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "pixel-static-candidates"
BASE_URL = "https://api.rika-ai.com/v1/api"

RLINE_COLORS = {
    "cream": "#F8F2E8",
    "cream_soft": "#FFFCF6",
    "graphite": "#303437",
    "silver": "#9AAAAB",
    "halo_cyan": "#8FEFF2",
    "bianchi_blue": "#33D6F2",
}

RGBA = {
    "cream": (248, 242, 232, 255),
    "cream_soft": (255, 252, 246, 255),
    "graphite": (48, 52, 55, 255),
    "graphite_soft": (86, 93, 96, 255),
    "silver": (154, 170, 171, 255),
    "silver_soft": (200, 210, 210, 255),
    "halo_cyan": (143, 239, 242, 255),
    "bianchi_blue": (51, 214, 242, 255),
    "transparent": (0, 0, 0, 0),
}

NEGATIVE_PHRASE = (
    "No readable letters, no fake UI text, no anime face, no chibi mascot, "
    "no cyberpunk neon, no black void background, no gradients, no glossy 3D, "
    "no photorealism, no soft blur, no huge outline, no clutter."
)


@dataclass(frozen=True)
class AssetSpec:
    name: str
    endpoint: str
    prompt: str
    pixel_size: str = "128"
    style: str = "Retro"
    body_type: str | None = None
    domain_colors: tuple[str, ...] = (
        RLINE_COLORS["cream"],
        RLINE_COLORS["graphite"],
        RLINE_COLORS["silver"],
        RLINE_COLORS["halo_cyan"],
        RLINE_COLORS["bianchi_blue"],
    )


ASSETS = [
    AssetSpec(
        name="companion_glyph",
        endpoint="generate-character",
        body_type="Non-humanoid",
        prompt=(
            "Minimal non-humanoid companion glyph for a quiet writing app named R!line. "
            "Abstract single-line presence, small halo arc, tiny exclamation spark, "
            "calm humane technology, centered native pixel art icon, readable at 32px, "
            "cream graphite silver with halo cyan and bianchi blue accents. "
            + NEGATIVE_PHRASE
        ),
    ),
    AssetSpec(
        name="save_mark",
        endpoint="generate-item",
        prompt=(
            "Tiny saved-state pixel icon for calm writing software. Cream paper tile "
            "with graphite structure line, one bianchi blue confirmation pixel, a very "
            "subtle halo cyan spark, centered native pixel art UI asset. "
            + NEGATIVE_PHRASE
        ),
    ),
    AssetSpec(
        name="srt_timeline_tick",
        endpoint="generate-item",
        prompt=(
            "Minimal SRT subtitle timeline tick marker for a writing editor. Vertical "
            "graphite stem, small halo cyan bead, tiny role color dot, quiet cream rail, "
            "functional pixel UI icon, centered. "
            + NEGATIVE_PHRASE
        ),
    ),
    AssetSpec(
        name="format_tab_badge",
        endpoint="generate-item",
        prompt=(
            "Minimal blank document-format tab badge for a keyboard-first writing app. "
            "Small cream tab, graphite edge, four tiny abstract square indicators for "
            "different writing modes, halo cyan and bianchi blue used sparingly. "
            + NEGATIVE_PHRASE
        ),
    ),
]


def encode_image(path: Path) -> str:
    return "data:image/png;base64," + base64.b64encode(path.read_bytes()).decode("ascii")


def pixel_rect(draw: ImageDraw.ImageDraw, box: tuple[int, int, int, int], color: str) -> None:
    draw.rectangle(box, fill=RGBA[color])


def seed_canvas() -> Image.Image:
    return Image.new("RGBA", (128, 128), RGBA["cream"])


def seed_companion_glyph() -> Image.Image:
    img = seed_canvas()
    d = ImageDraw.Draw(img)
    pixel_rect(d, (34, 30, 92, 33), "halo_cyan")
    pixel_rect(d, (27, 35, 43, 38), "halo_cyan")
    pixel_rect(d, (82, 35, 98, 38), "halo_cyan")
    pixel_rect(d, (42, 50, 83, 54), "graphite")
    pixel_rect(d, (34, 55, 91, 78), "graphite")
    pixel_rect(d, (39, 61, 86, 82), "cream_soft")
    pixel_rect(d, (54, 63, 60, 69), "silver")
    pixel_rect(d, (69, 60, 74, 76), "bianchi_blue")
    pixel_rect(d, (69, 82, 74, 87), "bianchi_blue")
    pixel_rect(d, (43, 84, 82, 89), "graphite_soft")
    return img


def seed_save_mark() -> Image.Image:
    img = seed_canvas()
    d = ImageDraw.Draw(img)
    pixel_rect(d, (40, 35, 82, 83), "cream_soft")
    pixel_rect(d, (82, 35, 91, 44), "silver_soft")
    pixel_rect(d, (42, 35, 86, 39), "graphite")
    pixel_rect(d, (38, 39, 42, 85), "graphite")
    pixel_rect(d, (42, 84, 88, 88), "graphite")
    pixel_rect(d, (50, 51, 77, 54), "silver")
    pixel_rect(d, (50, 63, 72, 66), "silver_soft")
    pixel_rect(d, (86, 74, 91, 79), "bianchi_blue")
    pixel_rect(d, (94, 69, 96, 71), "halo_cyan")
    return img


def seed_srt_timeline_tick() -> Image.Image:
    img = seed_canvas()
    d = ImageDraw.Draw(img)
    pixel_rect(d, (63, 24, 67, 103), "graphite")
    pixel_rect(d, (44, 63, 86, 66), "silver_soft")
    pixel_rect(d, (54, 49, 76, 71), "halo_cyan")
    pixel_rect(d, (60, 55, 70, 65), "bianchi_blue")
    pixel_rect(d, (48, 29, 82, 34), "cream_soft")
    pixel_rect(d, (47, 102, 83, 106), "silver")
    pixel_rect(d, (82, 57, 89, 64), "graphite_soft")
    return img


def seed_format_tab_badge() -> Image.Image:
    img = seed_canvas()
    d = ImageDraw.Draw(img)
    pixel_rect(d, (34, 34, 88, 84), "cream_soft")
    pixel_rect(d, (34, 34, 82, 38), "graphite")
    pixel_rect(d, (34, 38, 38, 86), "graphite")
    pixel_rect(d, (38, 84, 91, 88), "graphite")
    pixel_rect(d, (82, 38, 91, 47), "silver_soft")
    for i, color in enumerate(("silver", "halo_cyan", "bianchi_blue", "graphite_soft")):
        x = 45 + i * 11
        pixel_rect(d, (x, 58, x + 5, 63), color)
    pixel_rect(d, (46, 72, 78, 75), "silver_soft")
    return img


SEED_MAKERS = {
    "companion_glyph": seed_companion_glyph,
    "save_mark": seed_save_mark,
    "srt_timeline_tick": seed_srt_timeline_tick,
    "format_tab_badge": seed_format_tab_badge,
}


def request_json(url: str, payload: dict | None, api_key: str, method: str) -> dict:
    body = None if payload is None else json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=body,
        headers={
            "Content-Type": "application/json",
            "X-API-Key": api_key,
            "User-Agent": "RlineStaticAssetCandidate/0.1",
        },
        method=method,
    )
    try:
        with urllib.request.urlopen(req, timeout=90) as res:
            return json.loads(res.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"HTTP {exc.code} {exc.reason}: {detail}") from exc


def download(url: str, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 RlineStaticAssetCandidate/0.1",
            "Accept": "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8",
        },
        method="GET",
    )
    with urllib.request.urlopen(req, timeout=180) as res:
        dest.write_bytes(res.read())


def color_distance(a: tuple[int, int, int], b: tuple[int, int, int]) -> int:
    return max(abs(a[0] - b[0]), abs(a[1] - b[1]), abs(a[2] - b[2]))


def edge_pixels(img: Image.Image) -> Iterable[tuple[int, int, int]]:
    rgba = img.convert("RGBA")
    w, h = rgba.size
    px = rgba.load()
    for x in range(w):
        for y in (0, h - 1):
            r, g, b, a = px[x, y]
            if a > 0:
                yield (r, g, b)
    for y in range(h):
        for x in (0, w - 1):
            r, g, b, a = px[x, y]
            if a > 0:
                yield (r, g, b)


def quantize_rgb(rgb: tuple[int, int, int], step: int = 8) -> tuple[int, int, int]:
    return tuple(int(round(v / step) * step) for v in rgb)


def dominant_edge_colors(img: Image.Image, limit: int = 3) -> list[tuple[int, int, int]]:
    counts = Counter(quantize_rgb(rgb) for rgb in edge_pixels(img))
    return [rgb for rgb, _ in counts.most_common(limit)]


def remove_connected_background(
    img: Image.Image, threshold: int = 34
) -> tuple[Image.Image, dict]:
    rgba = img.convert("RGBA")
    w, h = rgba.size
    src = rgba.load()
    colors = dominant_edge_colors(rgba)
    if not colors:
        cleaned = rgba.copy()
        return cleaned, {"removed_pixels": 0, "edge_colors": []}

    mask = [[False] * w for _ in range(h)]
    q: deque[tuple[int, int]] = deque()

    def is_background(x: int, y: int) -> bool:
        r, g, b, a = src[x, y]
        if a == 0:
            return True
        return any(color_distance((r, g, b), bg) <= threshold for bg in colors)

    for x in range(w):
        for y in (0, h - 1):
            if is_background(x, y):
                q.append((x, y))
                mask[y][x] = True
    for y in range(h):
        for x in (0, w - 1):
            if not mask[y][x] and is_background(x, y):
                q.append((x, y))
                mask[y][x] = True

    while q:
        x, y = q.popleft()
        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= nx < w and 0 <= ny < h and not mask[ny][nx] and is_background(nx, ny):
                mask[ny][nx] = True
                q.append((nx, ny))

    out = rgba.copy()
    px = out.load()
    removed = 0
    for y in range(h):
        for x in range(w):
            if mask[y][x]:
                px[x, y] = (0, 0, 0, 0)
                removed += 1
    return out, {"removed_pixels": removed, "edge_colors": colors, "threshold": threshold}


def image_stats(img: Image.Image) -> dict:
    rgba = img.convert("RGBA")
    alpha = rgba.getchannel("A")
    bbox = alpha.getbbox()
    colors = rgba.getcolors(maxcolors=1_000_000) or []
    transparent = sum(count for count, color in colors if color[3] == 0)
    return {
        "size": list(rgba.size),
        "mode": img.mode,
        "has_alpha": img.mode == "RGBA" or "A" in img.getbands(),
        "alpha_bbox": list(bbox) if bbox else None,
        "transparent_pixels": transparent,
        "unique_colors": len(colors),
    }


def save_preview_on_bg(img: Image.Image, path: Path, bg: str = "cream") -> None:
    rgba = img.convert("RGBA")
    w, h = rgba.size
    if bg == "checker":
        base = Image.new("RGBA", (w, h), (255, 252, 246, 255))
        d = ImageDraw.Draw(base)
        cell = max(4, w // 24)
        for y in range(0, h, cell):
            for x in range(0, w, cell):
                if (x // cell + y // cell) % 2:
                    d.rectangle((x, y, x + cell - 1, y + cell - 1), fill=(214, 222, 222, 255))
    else:
        base = Image.new("RGBA", (w, h), (248, 242, 232, 255))
    base.alpha_composite(rgba)
    base.convert("RGB").save(path)


def postprocess_image(original: Path, asset_dir: Path) -> dict:
    img = Image.open(original)
    meta = {"original": image_stats(img), "variants": {}}
    for threshold in (24, 34, 48):
        cleaned, info = remove_connected_background(img, threshold=threshold)
        variant = asset_dir / f"transparent_t{threshold}.png"
        cleaned.save(variant)
        save_preview_on_bg(cleaned, asset_dir / f"preview_t{threshold}_cream.png")
        save_preview_on_bg(cleaned, asset_dir / f"preview_t{threshold}_checker.png", bg="checker")
        meta["variants"][f"t{threshold}"] = {
            "path": str(variant),
            "preview_cream": str(asset_dir / f"preview_t{threshold}_cream.png"),
            "preview_checker": str(asset_dir / f"preview_t{threshold}_checker.png"),
            "cleanup": info,
            "stats": image_stats(cleaned),
        }
    return meta


def submit_asset(spec: AssetSpec, api_key: str) -> dict:
    params = {
        "prompt": spec.prompt,
        "pixel_size": spec.pixel_size,
        "style": spec.style,
        "domain_color": list(spec.domain_colors),
        "version": "2",
    }
    if spec.body_type:
        params["body_type"] = spec.body_type
    payload = {"image_base64": [], "params": params}
    return request_json(f"{BASE_URL}/{spec.endpoint}", payload, api_key, "POST")


def create_seed_images(selected: list[AssetSpec]) -> dict[str, str]:
    paths = {}
    for spec in selected:
        maker = SEED_MAKERS[spec.name]
        asset_dir = OUT / spec.name
        asset_dir.mkdir(parents=True, exist_ok=True)
        path = asset_dir / "seed.png"
        maker().save(path)
        paths[spec.name] = str(path)
    return paths


def submit_fallback_animation(spec: AssetSpec, api_key: str) -> dict:
    seed_path = OUT / spec.name / "seed.png"
    seed = encode_image(seed_path)
    payload = {
        "image_base64": [seed, seed],
        "params": {
            "prompt": (
                spec.prompt
                + " Static icon candidate, almost no motion, preserve silhouette, "
                + "centered on a plain cream background."
            ),
            "pixel_size": spec.pixel_size,
            "motion_type": "idle",
            "length": 17,
            "use_end_image": True,
            "bg_color": RLINE_COLORS["cream"],
            "strength_low": 0.45,
            "strength_high": 0.55,
        },
    }
    return request_json(f"{BASE_URL}/generate", payload, api_key, "POST")


def poll_jobs(jobs: list[dict], api_key: str, interval: int, max_wait: int) -> list[dict]:
    started = time.time()
    pending = {job["gen_id"]: job for job in jobs if job.get("gen_id")}
    finished: list[dict] = []
    while pending:
        for gen_id, job in list(pending.items()):
            info = request_json(f"{BASE_URL}/jobs/{gen_id}", None, api_key, "GET")
            status = info.get("status")
            print(json.dumps({"asset": job["asset"], "gen_id": gen_id, "status": status}, ensure_ascii=False))
            if status in {"succeeded", "failed"}:
                job["job"] = info
                finished.append(job)
                pending.pop(gen_id)
        if pending and time.time() - started > max_wait:
            for gen_id, job in pending.items():
                job["job"] = {"status": "timeout", "gen_id": gen_id}
                finished.append(job)
            break
        if pending:
            time.sleep(interval)
    return finished


def download_and_process(job: dict) -> dict:
    asset = job["asset"]
    asset_dir = OUT / asset
    asset_dir.mkdir(parents=True, exist_ok=True)
    downloaded = []
    for idx, item in enumerate(job.get("job", {}).get("output_images", []), start=1):
        url = item.get("url")
        if not url:
            continue
        if job.get("fallback_animation"):
            sheet = asset_dir / f"sheet_{idx}.png"
            download(url, sheet)
            frames = extract_sheet_frames(sheet, asset_dir / "frames")
            pick = frames[min(3, len(frames) - 1)]
            original = asset_dir / f"original_{idx}.png"
            Image.open(pick).save(original)
            downloaded.append(
                {
                    "url": url,
                    "sheet": str(sheet),
                    "frames": [str(frame) for frame in frames],
                    "selected_frame": str(pick),
                    "original": str(original),
                    "postprocess": postprocess_image(original, asset_dir),
                }
            )
        else:
            original = asset_dir / f"original_{idx}.png"
            download(url, original)
            downloaded.append(
                {
                    "url": url,
                    "original": str(original),
                    "postprocess": postprocess_image(original, asset_dir),
                }
            )
    job["downloaded_outputs"] = downloaded
    (asset_dir / "manifest.json").write_text(json.dumps(job, ensure_ascii=False, indent=2), encoding="utf-8")
    return job


def extract_sheet_frames(sheet_path: Path, frame_dir: Path) -> list[Path]:
    frame_dir.mkdir(parents=True, exist_ok=True)
    img = Image.open(sheet_path).convert("RGBA")
    w, h = img.size
    cols, rows = 4, 2
    cell_w, cell_h = w // cols, h // rows
    frames = []
    for row in range(rows):
        for col in range(cols):
            box = (col * cell_w, row * cell_h, (col + 1) * cell_w, (row + 1) * cell_h)
            frame = img.crop(box)
            path = frame_dir / f"frame_{row * cols + col + 1:02d}.png"
            frame.save(path)
            frames.append(path)
    return frames


def make_contact_sheet() -> Path:
    candidates = []
    for asset_dir in sorted(OUT.iterdir()) if OUT.exists() else []:
        if not asset_dir.is_dir():
            continue
        original = next(asset_dir.glob("original_*.png"), None)
        transparent = asset_dir / "transparent_t34.png"
        preview = asset_dir / "preview_t34_checker.png"
        if original and preview.exists():
            candidates.append((asset_dir.name, original, transparent, preview))

    thumb = 160
    pad = 18
    label_h = 28
    cols = 4
    rows = max(1, len(candidates))
    sheet_w = pad + cols * (thumb + pad)
    sheet_h = pad + rows * (thumb + label_h + pad)
    sheet = Image.new("RGB", (sheet_w, sheet_h), (248, 242, 232))
    draw = ImageDraw.Draw(sheet)

    headers = ["asset", "original", "transparent", "checker"]
    for col, label in enumerate(headers):
        draw.text((pad + col * (thumb + pad), 4), label, fill=(48, 52, 55))

    for row, (name, original, transparent, preview) in enumerate(candidates):
        y = pad + row * (thumb + label_h + pad)
        draw.text((pad, y), name, fill=(48, 52, 55))
        for col, path in enumerate((original, original, transparent, preview)):
            x = pad + col * (thumb + pad)
            yy = y + label_h
            if col == 0:
                continue
            im = Image.open(path).convert("RGBA")
            im.thumbnail((thumb, thumb), Image.Resampling.NEAREST)
            bg = Image.new("RGBA", (thumb, thumb), (255, 252, 246, 255))
            bg.alpha_composite(im, ((thumb - im.width) // 2, (thumb - im.height) // 2))
            sheet.paste(bg.convert("RGB"), (x, yy))
            draw.rectangle((x, yy, x + thumb - 1, yy + thumb - 1), outline=(154, 170, 171))

    out = OUT / "rika_static_contact_sheet.png"
    sheet.save(out)
    return out


def get_credits(api_key: str) -> dict:
    return request_json(f"{BASE_URL}/credits", None, api_key, "GET")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--credits", action="store_true")
    parser.add_argument("--submit", action="store_true")
    parser.add_argument("--poll", action="store_true")
    parser.add_argument("--fallback-animation", action="store_true")
    parser.add_argument("--postprocess-existing", action="store_true")
    parser.add_argument("--assets", nargs="*", default=[spec.name for spec in ASSETS])
    parser.add_argument("--interval", type=int, default=20)
    parser.add_argument("--max-wait", type=int, default=600)
    args = parser.parse_args()

    api_key = os.environ.get("RIKA_API_KEY")
    if (args.credits or args.submit or args.poll) and not api_key:
        raise SystemExit("RIKA_API_KEY is required for API calls.")

    OUT.mkdir(parents=True, exist_ok=True)

    if args.credits:
        print(json.dumps(get_credits(api_key), ensure_ascii=False, indent=2))

    selected = [spec for spec in ASSETS if spec.name in set(args.assets)]
    jobs = []
    if args.fallback_animation:
        seeds = create_seed_images(selected)
        print(json.dumps({"seed_images": seeds}, ensure_ascii=False, indent=2))

    if args.submit:
        for spec in selected:
            try:
                result = submit_fallback_animation(spec, api_key) if args.fallback_animation else submit_asset(spec, api_key)
                job = {
                    "asset": spec.name,
                    "endpoint": "generate" if args.fallback_animation else spec.endpoint,
                    "fallback_animation": args.fallback_animation,
                    "prompt": spec.prompt,
                    "params": {
                        "pixel_size": spec.pixel_size,
                        "style": spec.style,
                        "body_type": spec.body_type,
                        "domain_color": list(spec.domain_colors),
                    },
                    "request_result": result,
                    "gen_id": result.get("gen_id"),
                }
                jobs.append(job)
                print(json.dumps({"asset": spec.name, "gen_id": job["gen_id"]}, ensure_ascii=False))
            except Exception as exc:
                jobs.append({"asset": spec.name, "endpoint": spec.endpoint, "error": repr(exc)})
                print(json.dumps({"asset": spec.name, "error": repr(exc)}, ensure_ascii=False))
        (OUT / "submitted_jobs.json").write_text(json.dumps(jobs, ensure_ascii=False, indent=2), encoding="utf-8")

    if args.poll:
        if not jobs and (OUT / "submitted_jobs.json").exists():
            jobs = json.loads((OUT / "submitted_jobs.json").read_text(encoding="utf-8"))
        finished = poll_jobs(jobs, api_key, args.interval, args.max_wait)
        processed = [download_and_process(job) for job in finished if job.get("job", {}).get("status") == "succeeded"]
        failures = [job for job in finished if job.get("job", {}).get("status") != "succeeded"]
        summary = {"processed": processed, "failures": failures, "contact_sheet": str(make_contact_sheet())}
        (OUT / "summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
        print(json.dumps({"processed": len(processed), "failures": len(failures), "contact_sheet": summary["contact_sheet"]}, ensure_ascii=False, indent=2))

    if args.postprocess_existing:
        for asset_dir in OUT.iterdir():
            if not asset_dir.is_dir():
                continue
            for original in asset_dir.glob("original_*.png"):
                postprocess_image(original, asset_dir)
        print(json.dumps({"contact_sheet": str(make_contact_sheet())}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
