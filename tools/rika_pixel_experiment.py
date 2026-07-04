"""Rika AI pixel experiment helper for R!line.

This script creates small local pixel-art start/end frames and can optionally
submit one experiment to the Rika API when RIKA_API_KEY is set.

Generated Rika outputs are candidates only, not production sprites.
"""

from __future__ import annotations

import argparse
import base64
import json
import os
import time
import urllib.request
from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "pixel-experiments"
BASE_URL = "https://api.rika-ai.com/v1/api"

COLORS = {
    "cream": (248, 242, 232, 255),
    "cream_soft": (255, 252, 246, 255),
    "graphite": (48, 52, 55, 255),
    "graphite_soft": (86, 93, 96, 255),
    "silver": (154, 170, 171, 255),
    "silver_soft": (200, 210, 210, 255),
    "halo": (143, 239, 242, 255),
    "blue": (51, 214, 242, 255),
    "blue_dim": (51, 214, 242, 170),
    "transparent": (0, 0, 0, 0),
}

NEGATIVE = (
    "cyberpunk neon, oversaturated glow, kawaii mascot, chibi, anime face, "
    "sakura, zen circle, lotus, shrine, monk symbols, corporate 3D icon, "
    "glossy vector, soft blur, gradients, photorealism, excessive cuteness, "
    "harsh sci-fi HUD, black void background, unreadable tiny text, fake pixel filter"
)

EXPERIMENTS = {
    "companion_breath": {
        "prompt": (
            "native pixel art companion glyph breathing animation for a calm writing app, "
            "quiet human-tech presence, cream graphite silver halo cyan bianchi blue, "
            "subtle idle motion, no face, no mascot, no neon"
        ),
        "motion_type": "idle",
        "length": 17,
    },
    "quiet_save": {
        "prompt": (
            "native pixel art quiet saved feedback animation, cream document tile settling "
            "into graphite archive slot, silver structure, one bianchi blue confirmation "
            "pixel, calm reliable local-first writing software"
        ),
        "motion_type": "idle",
        "length": 17,
    },
    "srt_breath_tick": {
        "prompt": (
            "native pixel art SRT subtitle timeline marker animation, precise timestamp tick, "
            "cream cap graphite stem silver rail halo cyan anchor bead, minimal editor UI, "
            "functional not decorative"
        ),
        "motion_type": "idle",
        "length": 17,
    },
}


def base_canvas() -> Image.Image:
    return Image.new("RGBA", (64, 64), COLORS["transparent"])


def save_scaled(img: Image.Image, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    img.resize((128, 128), Image.Resampling.NEAREST).save(path)


def rect(draw: ImageDraw.ImageDraw, box, color: str) -> None:
    draw.rectangle(box, fill=COLORS[color])


def companion_frame(active: bool) -> Image.Image:
    img = base_canvas()
    d = ImageDraw.Draw(img)
    if active:
        for box in [(17, 12, 46, 13), (14, 15, 49, 16), (13, 18, 50, 20)]:
            rect(d, box, "halo")
    rect(d, (22, 18, 41, 20), "silver")
    rect(d, (19, 21, 44, 25), "graphite")
    rect(d, (17, 26, 46, 39), "graphite")
    rect(d, (20, 40, 43, 44), "graphite")
    rect(d, (23, 24, 40, 39), "cream")
    rect(d, (27, 28, 31, 32), "silver_soft")
    rect(d, (34, 27, 36, 37), "blue" if active else "blue_dim")
    rect(d, (34, 40, 36, 42), "blue" if active else "silver")
    rect(d, (16, 30, 18, 36), "silver")
    rect(d, (45, 30, 47, 36), "silver")
    return img


def save_frame(active: bool) -> Image.Image:
    img = base_canvas()
    d = ImageDraw.Draw(img)
    y = 18 if not active else 25
    rect(d, (22, y, 42, y + 16), "cream")
    rect(d, (25, y + 3, 39, y + 4), "silver_soft")
    rect(d, (25, y + 8, 37, y + 9), "silver")
    rect(d, (17, 42, 47, 45), "graphite")
    rect(d, (19, 46, 45, 49), "graphite_soft")
    rect(d, (22, 39, 42, 41), "silver")
    if active:
        rect(d, (44, 35, 46, 37), "blue")
        rect(d, (47, 32, 47, 32), "halo")
    return img


def srt_tick_frame(active: bool) -> Image.Image:
    img = base_canvas()
    d = ImageDraw.Draw(img)
    rect(d, (30, 10, 33, 54), "graphite")
    rect(d, (27, 8, 36, 11), "cream")
    rect(d, (24, 54, 39, 56), "silver")
    rect(d, (18, 31, 45, 31), "silver_soft")
    if active:
        rect(d, (28, 27, 35, 34), "halo")
        rect(d, (30, 29, 33, 32), "blue")
    else:
        rect(d, (30, 29, 33, 32), "silver")
    return img


def create_frames() -> dict[str, dict[str, str]]:
    frames = {}
    makers = {
        "companion_breath": companion_frame,
        "quiet_save": save_frame,
        "srt_breath_tick": srt_tick_frame,
    }
    for name, maker in makers.items():
        start = OUT / name / "start.png"
        end = OUT / name / "end.png"
        save_scaled(maker(False), start)
        save_scaled(maker(True), end)
        frames[name] = {"start": str(start), "end": str(end)}
    return frames


def encode_image(path: Path) -> str:
    data = path.read_bytes()
    return "data:image/png;base64," + base64.b64encode(data).decode("ascii")


def request_json(url: str, payload: dict | None, api_key: str, method: str) -> dict:
    body = None if payload is None else json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=body,
        headers={"Content-Type": "application/json", "X-API-Key": api_key},
        method=method,
    )
    with urllib.request.urlopen(req, timeout=60) as res:
        return json.loads(res.read().decode("utf-8"))


def submit(experiment: str, api_key: str) -> dict:
    spec = EXPERIMENTS[experiment]
    exp_dir = OUT / experiment
    payload = {
        "image_base64": [
            encode_image(exp_dir / "start.png"),
            encode_image(exp_dir / "end.png"),
        ],
        "params": {
            "prompt": spec["prompt"] + ", negative: " + NEGATIVE,
            "pixel_size": "128",
            "motion_type": spec["motion_type"],
            "length": spec["length"],
            "use_end_image": True,
        },
    }
    data = request_json(f"{BASE_URL}/generate", payload, api_key, "POST")
    data["experiment"] = experiment
    return data


def download(url: str, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 RlinePixelExperiment/0.1",
            "Accept": "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8",
        },
        method="GET",
    )
    with urllib.request.urlopen(req, timeout=120) as res:
        dest.write_bytes(res.read())


def poll_and_download(experiment: str, gen_id: str, api_key: str, interval: int, max_wait: int) -> dict:
    started = time.time()
    exp_dir = OUT / experiment
    while True:
        job = request_json(f"{BASE_URL}/jobs/{gen_id}", None, api_key, "GET")
        status = job.get("status")
        if status == "succeeded":
            outputs = []
            for i, item in enumerate(job.get("output_images", []), start=1):
                url = item.get("url")
                if not url:
                    continue
                ext = ".png"
                if ".gif" in url.lower():
                    ext = ".gif"
                out_path = exp_dir / "rika_outputs" / f"output_{i}{ext}"
                try:
                    download(url, out_path)
                    outputs.append({"url": url, "path": str(out_path), "download": "ok"})
                except Exception as exc:
                    outputs.append({"url": url, "path": str(out_path), "download": "failed", "error": repr(exc)})
            job["downloaded_outputs"] = outputs
            return job
        if status == "failed":
            return job
        if time.time() - started > max_wait:
            return {"status": "timeout", "gen_id": gen_id, "last_job": job}
        print(json.dumps({"gen_id": gen_id, "status": status}, ensure_ascii=False))
        time.sleep(interval)


def write_manifest(name: str, manifest: dict) -> Path:
    path = OUT / name / "rika_manifest.json"
    path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    return path


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--create-frames", action="store_true")
    parser.add_argument("--experiment", choices=sorted(EXPERIMENTS), default="companion_breath")
    parser.add_argument("--submit", action="store_true")
    parser.add_argument("--poll", action="store_true")
    parser.add_argument("--gen-id")
    parser.add_argument("--interval", type=int, default=20)
    parser.add_argument("--max-wait", type=int, default=600)
    args = parser.parse_args()

    frames = create_frames() if args.create_frames or args.submit else {}
    if frames:
        print(json.dumps({"created_frames": frames}, ensure_ascii=False, indent=2))

    api_key = os.environ.get("RIKA_API_KEY")
    if args.submit or args.poll:
        if not api_key:
            raise SystemExit("RIKA_API_KEY is required for API calls.")

    if args.submit:
        created = submit(args.experiment, api_key)
        gen_id = created.get("gen_id")
        manifest = {"request": created, "frames": frames.get(args.experiment, {})}
        write_manifest(args.experiment, manifest)
        print(json.dumps({"experiment": args.experiment, "gen_id": gen_id}, ensure_ascii=False, indent=2))
        if args.poll and gen_id:
            job = poll_and_download(args.experiment, gen_id, api_key, args.interval, args.max_wait)
            manifest["job"] = job
            path = write_manifest(args.experiment, manifest)
            print(json.dumps({"manifest": str(path), "status": job.get("status")}, ensure_ascii=False, indent=2))
    elif args.poll:
        if not args.gen_id:
            raise SystemExit("--gen-id is required with --poll when not submitting.")
        job = poll_and_download(args.experiment, args.gen_id, api_key, args.interval, args.max_wait)
        path = write_manifest(args.experiment, {"job": job})
        print(json.dumps({"manifest": str(path), "status": job.get("status")}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
