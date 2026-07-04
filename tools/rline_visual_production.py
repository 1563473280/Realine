"""R!line visual production helper.

Creates real UI mockup PNGs and submits Rika pixel asset experiments.
API keys are read only from RIKA_API_KEY and are never written to outputs.
"""

from __future__ import annotations

import argparse
import base64
import json
import os
import time
import urllib.error
import urllib.request
from dataclasses import dataclass
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "research" / "rline-visual-production"
ASSET_OUT = OUT / "assets"
MOCKUP_OUT = OUT / "mockups"
BASE_URL = "https://api.rika-ai.com/v1/api"

COLORS = {
    "cream": (248, 242, 232, 255),
    "cream2": (255, 252, 246, 255),
    "graphite": (48, 52, 55, 255),
    "graphite2": (75, 82, 86, 255),
    "silver": (154, 170, 171, 255),
    "silver2": (205, 211, 210, 255),
    "halo": (143, 239, 242, 255),
    "blue": (51, 214, 242, 255),
    "warm": (180, 104, 72, 255),
    "green": (106, 135, 96, 255),
    "transparent": (0, 0, 0, 0),
}

NEGATIVE = (
    "no readable letters, no mascot, no anime, no cyberpunk, no neon bloom, "
    "no pixel font, no fake UI text, no black background, no gradients, "
    "no glossy 3D, no blur, no decorative wallpaper, no celebration effect"
)


@dataclass(frozen=True)
class RikaSpec:
    name: str
    prompt: str
    seed_kind: str
    motion_type: str = "idle"
    length: int = 17


RIKA_SPECS = [
    RikaSpec(
        "cursor_awaken_bit",
        "native pixel art tiny cursor awakening state bit for a quiet writing instrument UI, graphite stem, one restrained bianchi blue pixel, halo cyan micro pulse, transparent candidate, minimal technical evidence",
        "cursor",
    ),
    RikaSpec(
        "srt_role_tick_stack",
        "native pixel art SRT role timeline tick stack, vertical graphite time spine, small role color beads, halo cyan current timestamp, calm subtitle writing UI marker, functional not decorative",
        "srt",
    ),
    RikaSpec(
        "capture_glint",
        "native pixel art capture glint for fleeting idea saved into margin scratch, tiny paper corner, one blue confirmation pixel, calm humane writing software, minimal",
        "capture",
    ),
    RikaSpec(
        "recovery_thread",
        "native pixel art recovery thread mark, quiet undo and restore state for writing app, graphite thread, silver archive notch, small cyan path, no warning icon",
        "recovery",
    ),
    RikaSpec(
        "margin_ai_fold",
        "native pixel art folded margin intelligence mark, not a chat bot, no face, tiny graphite bracket with cyan processing bit, collapsible side note symbol for writing app",
        "margin",
    ),
    RikaSpec(
        "srt_snap_tick_minimal",
        "native pixel art minimal SRT snap tick, one vertical graphite time line, one cyan snap notch, one tiny role bead, extremely quiet subtitle writing UI marker, functional timing evidence",
        "srt_snap_min",
    ),
    RikaSpec(
        "line_continuity_node",
        "native pixel art continuity node for an uninterrupted writing line, cyan line passes through one small square pixel joint, calm writing software state mark, minimal humane technology",
        "line_node",
    ),
    RikaSpec(
        "icon_exclamation_fallback",
        "native pixel art tiny R line exclamation fallback icon, cyan exclamation and small halo fragment on cream tile, readable at 16 and 32 pixels, no face",
        "icon_fallback",
    ),
    RikaSpec(
        "recover_margin_thread_refined",
        "native pixel art refined recovery thread in page margin, graphite restore path with silver anchor and one cyan confirmation pixel, quiet undo without modal interruption",
        "recovery_refined",
    ),
]


def font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        "C:/Windows/Fonts/msyh.ttc",
        "C:/Windows/Fonts/segoeui.ttf",
        "C:/Windows/Fonts/simhei.ttf",
    ]
    for path in candidates:
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return ImageFont.load_default()


def rect(draw: ImageDraw.ImageDraw, box, fill, outline=None, width: int = 1) -> None:
    draw.rounded_rectangle(box, radius=6, fill=fill, outline=outline, width=width)


def line_text(draw: ImageDraw.ImageDraw, xy, text: str, size: int, fill="graphite") -> None:
    draw.text(xy, text, font=font(size), fill=COLORS[fill])


def create_main_editor_mockup(path: Path) -> None:
    img = Image.new("RGBA", (1600, 1000), COLORS["cream"])
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, 1600, 56), fill=COLORS["cream2"])
    d.line((0, 56, 1600, 56), fill=COLORS["silver2"], width=1)
    d.rectangle((0, 0, 64, 1000), fill=(244, 239, 231, 255))
    d.line((64, 56, 64, 1000), fill=COLORS["silver2"], width=1)
    line_text(d, (92, 18), "R!line", 24)
    line_text(d, (174, 23), "MD", 12, "warm")
    for i, y in enumerate((92, 150, 208), start=1):
        fill = COLORS["cream2"] if i != 2 else (235, 230, 220, 255)
        rect(d, (14, y, 50, y + 46), fill)
        line_text(d, (29, y + 11), str(i), 16, "graphite")
        if i == 2:
            d.rectangle((30, y + 36, 35, y + 40), fill=COLORS["blue"])
    d.text((1450, 20), "写   分栏   览", font=font(14), fill=COLORS["graphite2"])
    d.rectangle((840, 56, 841, 944), fill=COLORS["silver2"])
    content_x = 168
    line_text(d, (content_x, 132), "今天我想把一个念头先放下来。", 28)
    line_text(d, (content_x, 190), "不要急着命名，也不要急着整理。", 22, "graphite2")
    line_text(d, (content_x, 232), "只要光标还在这里，句子就没有离开。", 22, "graphite2")
    d.rectangle((content_x - 18, 134, content_x - 13, 162), fill=COLORS["blue"])
    d.rectangle((content_x - 28, 244, content_x - 23, 249), fill=COLORS["halo"])
    # Right quiet preview
    rect(d, (1030, 128, 1320, 330), (252, 250, 246, 220), outline=COLORS["silver2"])
    line_text(d, (1060, 158), "边缘状态", 14, "silver")
    d.rectangle((1062, 195, 1248, 198), fill=COLORS["silver2"])
    d.rectangle((1062, 224, 1190, 227), fill=COLORS["halo"])
    d.rectangle((1192, 222, 1198, 229), fill=COLORS["blue"])
    line_text(d, (1060, 258), "已保存到本地", 16, "graphite2")
    d.line((100, 944, 1540, 944), fill=COLORS["silver2"], width=1)
    line_text(d, (110, 960), "已保存    42 字    当前页 2/3", 13, "silver")
    path.parent.mkdir(parents=True, exist_ok=True)
    img.convert("RGB").save(path)


def create_srt_timeline_mockup(path: Path) -> None:
    img = Image.new("RGBA", (1600, 1000), COLORS["cream"])
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, 64, 1000), fill=(244, 239, 231, 255))
    d.rectangle((820, 70, 821, 920), fill=COLORS["silver2"])
    line_text(d, (92, 54), "角色 2 · SRT", 18)
    line_text(d, (140, 142), "我听见远处的钟声。", 28)
    line_text(d, (930, 54), "竖向时间线", 18)
    # Time spine
    d.rectangle((914, 110, 918, 880), fill=COLORS["silver2"])
    for i, label in enumerate(("00:00.0", "00:01.0", "00:02.0", "00:03.0", "00:04.0")):
        y = 120 + i * 170
        d.line((900, y, 932, y), fill=COLORS["silver"], width=1)
        line_text(d, (826, y - 8), label, 12, "silver")
    roles = [("角色1", COLORS["warm"], 970), ("角色2", COLORS["blue"], 1210), ("角色3", COLORS["green"], 1450)]
    for name, color, x in roles:
        d.ellipse((x, 92, x + 12, 104), fill=color)
        line_text(d, (x + 18, 88), name, 13, "graphite2")
    blocks = [
        (970, 130, 1180, 292, COLORS["warm"], "你好，镜头开始。"),
        (1210, 214, 1510, 410, COLORS["blue"], "我听见远处的钟声。"),
        (970, 455, 1170, 590, COLORS["warm"], "停一下。"),
        (1450, 360, 1570, 530, COLORS["green"], "风把门推开。"),
    ]
    for x1, y1, x2, y2, color, text in blocks:
        fill = (color[0], color[1], color[2], 38)
        outline = color
        rect(d, (x1, y1, x2, y2), fill, outline=outline, width=2)
        line_text(d, (x1 + 16, y1 + 18), text, 17, "graphite")
        line_text(d, (x1 + 16, y2 - 34), "00:00.8 -> 00:02.1", 12, "silver")
    d.rectangle((80, 920, 1520, 924), fill=COLORS["silver2"])
    d.rectangle((260, 916, 620, 928), fill=COLORS["blue"])
    line_text(d, (260, 940), "← / →  0.1s    快速连按 +1s    吸附后再次按键继续", 13, "silver")
    path.parent.mkdir(parents=True, exist_ok=True)
    img.convert("RGB").save(path)


def create_steam_board(path: Path) -> None:
    img = Image.new("RGBA", (1920, 1080), COLORS["cream"])
    d = ImageDraw.Draw(img)
    line_text(d, (90, 70), "R!line", 54)
    line_text(d, (90, 142), "打开，落字，继续。", 30, "graphite2")
    rect(d, (90, 220, 880, 860), COLORS["cream2"], outline=COLORS["silver2"])
    rect(d, (960, 220, 1830, 860), COLORS["cream2"], outline=COLORS["silver2"])
    line_text(d, (140, 270), "Keyboard-first writing desk", 24)
    line_text(d, (140, 330), "Markdown · TXT · JSON · SRT", 20, "graphite2")
    d.rectangle((150, 430, 650, 435), fill=COLORS["silver2"])
    d.rectangle((150, 470, 740, 475), fill=COLORS["silver2"])
    d.rectangle((150, 510, 600, 515), fill=COLORS["silver2"])
    d.rectangle((132, 430, 137, 458), fill=COLORS["blue"])
    line_text(d, (1010, 270), "Pixel spine = technical evidence", 24)
    for i, (label, color) in enumerate((("save", COLORS["blue"]), ("sync", COLORS["halo"]), ("srt", COLORS["warm"]), ("recover", COLORS["green"]))):
        y = 350 + i * 82
        d.rectangle((1030, y, 1034, y + 52), fill=COLORS["silver2"])
        d.rectangle((1044, y + 18, 1062, y + 36), fill=color)
        line_text(d, (1090, y + 14), label, 20, "graphite2")
    line_text(d, (90, 940), "Not a pixel-art editor. Not an AI chat room. A quiet instrument for uninterrupted writing.", 24, "graphite2")
    path.parent.mkdir(parents=True, exist_ok=True)
    img.convert("RGB").save(path)


def create_mockups() -> dict[str, str]:
    MOCKUP_OUT.mkdir(parents=True, exist_ok=True)
    paths = {
        "main_editor": MOCKUP_OUT / "round1_main_editor_quiet_spine.png",
        "srt_timeline": MOCKUP_OUT / "round1_srt_vertical_timeline.png",
        "steam_board": MOCKUP_OUT / "round1_steam_presentation_board.png",
    }
    create_main_editor_mockup(paths["main_editor"])
    create_srt_timeline_mockup(paths["srt_timeline"])
    create_steam_board(paths["steam_board"])
    return {k: str(v) for k, v in paths.items()}


def encode_image(path: Path) -> str:
    return "data:image/png;base64," + base64.b64encode(path.read_bytes()).decode("ascii")


def seed_image(spec: RikaSpec) -> Image.Image:
    img = Image.new("RGBA", (128, 128), COLORS["cream"])
    d = ImageDraw.Draw(img)
    k = spec.seed_kind
    if k == "cursor":
        d.rectangle((61, 28, 66, 92), fill=COLORS["graphite"])
        d.rectangle((68, 70, 73, 77), fill=COLORS["blue"])
        d.rectangle((54, 45, 78, 48), fill=COLORS["halo"])
    elif k == "srt":
        d.rectangle((62, 18, 66, 110), fill=COLORS["graphite"])
        for y, color in ((38, COLORS["warm"]), (62, COLORS["blue"]), (86, COLORS["green"])):
            d.rectangle((54, y, 74, y + 7), fill=color)
        d.rectangle((42, 62, 88, 65), fill=COLORS["halo"])
    elif k == "capture":
        d.rectangle((38, 38, 84, 86), fill=COLORS["cream2"])
        d.rectangle((38, 38, 84, 42), fill=COLORS["graphite"])
        d.rectangle((48, 56, 75, 59), fill=COLORS["silver"])
        d.rectangle((86, 76, 92, 82), fill=COLORS["blue"])
    elif k == "recovery":
        d.rectangle((38, 64, 88, 68), fill=COLORS["graphite"])
        d.rectangle((38, 68, 42, 84), fill=COLORS["silver"])
        d.rectangle((84, 48, 88, 68), fill=COLORS["silver"])
        d.rectangle((54, 48, 76, 52), fill=COLORS["halo"])
        d.rectangle((50, 44, 56, 50), fill=COLORS["blue"])
    elif k == "margin":
        d.rectangle((42, 32, 46, 96), fill=COLORS["graphite"])
        d.rectangle((46, 32, 76, 36), fill=COLORS["graphite"])
        d.rectangle((46, 92, 76, 96), fill=COLORS["silver"])
        d.rectangle((80, 58, 86, 64), fill=COLORS["halo"])
        d.rectangle((88, 62, 92, 66), fill=COLORS["blue"])
    elif k == "srt_snap_min":
        d.rectangle((62, 22, 66, 106), fill=COLORS["graphite"])
        d.rectangle((48, 62, 82, 65), fill=COLORS["halo"])
        d.rectangle((57, 78, 71, 84), fill=COLORS["green"])
        d.rectangle((66, 60, 72, 66), fill=COLORS["blue"])
    elif k == "line_node":
        d.rectangle((18, 61, 110, 66), fill=COLORS["halo"])
        d.rectangle((59, 54, 72, 67), fill=COLORS["blue"])
        d.rectangle((64, 67, 69, 74), fill=COLORS["silver"])
    elif k == "icon_fallback":
        d.rectangle((50, 24, 60, 70), fill=COLORS["blue"])
        d.rectangle((50, 82, 60, 93), fill=COLORS["blue"])
        d.arc((32, 24, 96, 58), 190, 350, fill=COLORS["halo"], width=5)
        d.rectangle((72, 28, 78, 34), fill=COLORS["halo"])
    elif k == "recovery_refined":
        d.rectangle((34, 70, 92, 74), fill=COLORS["graphite"])
        d.rectangle((34, 74, 38, 90), fill=COLORS["silver"])
        d.rectangle((88, 52, 92, 74), fill=COLORS["silver"])
        d.rectangle((48, 56, 84, 60), fill=COLORS["halo"])
        d.rectangle((80, 48, 88, 56), fill=COLORS["blue"])
    return img


def request_json(url: str, payload: dict | None, api_key: str, method: str) -> dict:
    body = None if payload is None else json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=body,
        headers={"Content-Type": "application/json", "X-API-Key": api_key},
        method=method,
    )
    with urllib.request.urlopen(req, timeout=90) as res:
        return json.loads(res.read().decode("utf-8"))


def download(url: str, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    req = urllib.request.Request(url, headers={"User-Agent": "RlineVisualProduction/0.1"})
    with urllib.request.urlopen(req, timeout=180) as res:
        dest.write_bytes(res.read())


def submit_with_retry(payload: dict, api_key: str, retries: int, delay: int) -> dict:
    last_error = None
    for attempt in range(retries + 1):
        try:
            return request_json(f"{BASE_URL}/generate", payload, api_key, "POST")
        except urllib.error.HTTPError as exc:
            last_error = exc
            if exc.code != 429 or attempt >= retries:
                raise
            print(json.dumps({"status": "rate_limited", "attempt": attempt + 1, "sleep": delay}, ensure_ascii=False))
            time.sleep(delay)
    raise last_error  # type: ignore[misc]


def submit_rika_batch(names: list[str], interval: int, max_wait: int, submit_delay: int, retries: int, batch_name: str) -> dict:
    api_key = os.environ.get("RIKA_API_KEY")
    if not api_key:
        raise SystemExit("RIKA_API_KEY is required")
    selected = [spec for spec in RIKA_SPECS if spec.name in names]
    batch_dir = ASSET_OUT / batch_name
    batch_dir.mkdir(parents=True, exist_ok=True)
    jobs = []
    for spec in selected:
        asset_dir = batch_dir / spec.name
        asset_dir.mkdir(parents=True, exist_ok=True)
        start = asset_dir / "start.png"
        end = asset_dir / "end.png"
        seed = seed_image(spec)
        seed.save(start)
        seed.save(end)
        payload = {
            "image_base64": [encode_image(start), encode_image(end)],
            "params": {
                "prompt": spec.prompt + ", negative: " + NEGATIVE,
                "pixel_size": "128",
                "motion_type": spec.motion_type,
                "length": spec.length,
                "use_end_image": True,
            },
        }
        created = submit_with_retry(payload, api_key, retries=retries, delay=max(submit_delay, 20))
        jobs.append({"name": spec.name, "gen_id": created.get("gen_id"), "request": created, "dir": str(asset_dir)})
        if submit_delay:
            time.sleep(submit_delay)
    started = time.time()
    pending = {job["gen_id"]: job for job in jobs if job.get("gen_id")}
    while pending:
        for gen_id, job in list(pending.items()):
            info = request_json(f"{BASE_URL}/jobs/{gen_id}", None, api_key, "GET")
            status = info.get("status")
            print(json.dumps({"asset": job["name"], "gen_id": gen_id, "status": status}, ensure_ascii=False))
            if status in {"succeeded", "failed"}:
                job["job"] = info
                pending.pop(gen_id)
        if pending and time.time() - started > max_wait:
            for gen_id, job in list(pending.items()):
                job["job"] = {"status": "timeout", "gen_id": gen_id}
                pending.pop(gen_id)
        if pending:
            time.sleep(interval)
    for job in jobs:
        asset_dir = Path(job["dir"])
        outputs = []
        for i, item in enumerate(job.get("job", {}).get("output_images", []), start=1):
            url = item.get("url")
            if not url:
                continue
            out = asset_dir / f"rika_output_{i}.png"
            download(url, out)
            outputs.append(str(out))
            extract_contact_frames(out, asset_dir / "frames")
        job["downloaded_outputs"] = outputs
        (asset_dir / "manifest.json").write_text(json.dumps(job, ensure_ascii=False, indent=2), encoding="utf-8")
    sheet = make_rika_contact_sheet(batch_dir, jobs)
    manifest = {"batch_name": batch_name, "jobs": jobs, "contact_sheet": str(sheet)}
    (batch_dir / "batch_manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    return manifest


def extract_contact_frames(sheet: Path, frame_dir: Path) -> list[Path]:
    frame_dir.mkdir(parents=True, exist_ok=True)
    img = Image.open(sheet).convert("RGBA")
    w, h = img.size
    cols, rows = 4, 2
    cell_w, cell_h = w // cols, h // rows
    paths = []
    for idx in range(8):
        col, row = idx % cols, idx // cols
        frame = img.crop((col * cell_w, row * cell_h, (col + 1) * cell_w, (row + 1) * cell_h))
        path = frame_dir / f"frame_{idx + 1:02d}.png"
        frame.save(path)
        paths.append(path)
    return paths


def make_rika_contact_sheet(batch_dir: Path, jobs: list[dict]) -> Path:
    thumbs = []
    labels = []
    for job in jobs:
        img_path = next((Path(p) for p in job.get("downloaded_outputs", []) if Path(p).exists()), None)
        if not img_path:
            continue
        img = Image.open(img_path).convert("RGBA").resize((384, 192), Image.Resampling.NEAREST)
        thumbs.append(img)
        labels.append(job["name"])
    if not thumbs:
        out = batch_dir / "rika_round1_contact_sheet.png"
        Image.new("RGB", (600, 120), COLORS["cream"]).save(out)
        return out
    w, h = 460, 250
    sheet = Image.new("RGBA", (w * 2, h * ((len(thumbs) + 1) // 2)), COLORS["cream"])
    d = ImageDraw.Draw(sheet)
    for idx, img in enumerate(thumbs):
        x = (idx % 2) * w + 38
        y = (idx // 2) * h + 48
        sheet.alpha_composite(img, (x, y))
        d.text((x, y - 28), labels[idx], font=font(18), fill=COLORS["graphite"])
    out = batch_dir / "rika_round1_contact_sheet.png"
    sheet.convert("RGB").save(out)
    return out


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--mockups", action="store_true")
    parser.add_argument("--rika-round1", action="store_true")
    parser.add_argument("--assets", nargs="*", default=[spec.name for spec in RIKA_SPECS])
    parser.add_argument("--interval", type=int, default=20)
    parser.add_argument("--max-wait", type=int, default=600)
    parser.add_argument("--submit-delay", type=int, default=35)
    parser.add_argument("--retries", type=int, default=4)
    parser.add_argument("--batch-name", default="round1_rika_batch")
    args = parser.parse_args()

    result = {}
    if args.mockups:
        result["mockups"] = create_mockups()
    if args.rika_round1:
        result["rika"] = submit_rika_batch(
            args.assets,
            args.interval,
            args.max_wait,
            args.submit_delay,
            args.retries,
            args.batch_name,
        )
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
