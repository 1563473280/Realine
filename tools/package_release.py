"""Create a portable Windows release ZIP for R!line.

The PyInstaller build still emits Marginalia.exe for local compatibility.
The release package presents the product as Rline.exe inside the ZIP.
"""

from __future__ import annotations

import hashlib
import json
import os
import shutil
import zipfile
from datetime import datetime, timezone


VERSION = "0.1.0"
PRODUCT = "Rline"
PLATFORM = "win-x64"

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DESKTOP = os.path.join(os.path.expanduser("~"), "Desktop")
PACKAGE_NAME = f"{PRODUCT}-{VERSION}-{PLATFORM}"
RELEASE_ROOT = os.path.join(HERE, "release")
STAGE_DIR = os.path.join(RELEASE_ROOT, PACKAGE_NAME)
ZIP_PATH = os.path.join(DESKTOP, f"{PACKAGE_NAME}.zip")
EXE_SRC = os.path.join(HERE, "Marginalia.exe")
ICON_SRC = os.path.join(HERE, "assets", "brand", "rline.ico")


def sha256(path: str) -> str:
    digest = hashlib.sha256()
    with open(path, "rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def write_text(path: str, content: str) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="\n") as handle:
        handle.write(content)


def stage_release() -> dict:
    if not os.path.exists(EXE_SRC):
        raise FileNotFoundError(
            f"Built exe not found at {EXE_SRC}. Run: python build.py"
        )
    if not os.path.exists(ICON_SRC):
        raise FileNotFoundError(
            f"R!line icon not found at {ICON_SRC}. Run: python tools/generate_rline_assets.py"
        )

    if os.path.exists(STAGE_DIR):
        shutil.rmtree(STAGE_DIR)
    os.makedirs(STAGE_DIR, exist_ok=True)

    exe_dest = os.path.join(STAGE_DIR, "Rline.exe")
    shutil.copy2(EXE_SRC, exe_dest)
    shutil.copy2(ICON_SRC, os.path.join(STAGE_DIR, "rline.ico"))

    metadata = {
        "product": "R!line",
        "version": VERSION,
        "platform": PLATFORM,
        "built_at_utc": datetime.now(timezone.utc).isoformat(),
        "entrypoint": "Rline.exe",
        "source_exe": os.path.basename(EXE_SRC),
        "source_exe_sha256": sha256(EXE_SRC),
        "package": os.path.basename(ZIP_PATH),
        "notes": [
            "Portable one-file Windows build.",
            "Requires Microsoft Edge WebView2 Runtime on the target machine.",
        ],
    }

    write_text(
        os.path.join(STAGE_DIR, "README.txt"),
        "\n".join(
            [
                "R!line portable preview",
                "======================",
                "",
                "Launch: Rline.exe",
                "",
                "This is an early desktop writing build focused on Markdown, TXT, JSON, and SRT writing flows.",
                "The application is packaged as a single PyInstaller executable with the editor HTML embedded.",
                "",
                "System requirement:",
                "- Windows 10/11",
                "- Microsoft Edge WebView2 Runtime",
                "",
                "Keyboard notes:",
                "- Ctrl+1..9 switches writing type slots.",
                "- Ctrl+Up / Ctrl+Down moves the left page selector.",
                "- Ctrl+Enter opens the selected page or creates one on +.",
                "- Ctrl+Delete deletes the selected page after confirmation.",
                "- In SRT mode, Up/Down selects blocks and Left/Right adjusts duration.",
                "",
                f"Version: {VERSION}",
            ]
        )
        + "\n",
    )
    write_text(
        os.path.join(STAGE_DIR, "VERSION.json"),
        json.dumps(metadata, ensure_ascii=False, indent=2) + "\n",
    )
    write_text(
        os.path.join(STAGE_DIR, "THIRD_PARTY_NOTICES.txt"),
        "\n".join(
            [
                "Third-party notices",
                "===================",
                "",
                "This preview package is built with:",
                "- Python",
                "- pywebview",
                "- PyInstaller",
                "- Microsoft Edge WebView2 Runtime on the target machine",
                "",
                "The embedded HTML references Google Fonts families:",
                "- Source Serif 4",
                "- Inter",
                "- JetBrains Mono",
                "",
                "If the target machine is offline, browser and system fallback fonts are used.",
            ]
        )
        + "\n",
    )
    return metadata


def write_zip() -> str:
    os.makedirs(DESKTOP, exist_ok=True)
    if os.path.exists(ZIP_PATH):
        os.remove(ZIP_PATH)

    with zipfile.ZipFile(ZIP_PATH, "w", compression=zipfile.ZIP_DEFLATED) as archive:
        for root, _, files in os.walk(STAGE_DIR):
            for filename in files:
                full_path = os.path.join(root, filename)
                rel_path = os.path.relpath(full_path, RELEASE_ROOT)
                archive.write(full_path, rel_path)
    return ZIP_PATH


def main() -> None:
    metadata = stage_release()
    zip_path = write_zip()
    size_mb = os.path.getsize(zip_path) / (1024 * 1024)
    print(json.dumps({
        "zip": zip_path,
        "size_mb": round(size_mb, 2),
        "entrypoint": metadata["entrypoint"],
        "version": VERSION,
    }, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
