# R!line / Realine

<p align="center">
  <img src="assets/readme/rline-immersive-writing-preview.png" alt="R!line / Realine immersive writing preview" width="100%">
</p>

一个为沉浸式写作而生的桌面编辑器。
A desktop writing editor built for immersion, continuity, and keyboard-first creation.

R!line 目前是早期预览版，核心目标不是做一个网页编辑器，而是把 Markdown、JSON、TXT、SRT 等不同写作类型放进同一个安静、可持续扩展的桌面写作环境中。产品哲学来自“一期一会”：灵感可能只出现一次，工具应该尽量不打断它。

R!line is an early preview. Its goal is not to become a web page editor, but to place Markdown, JSON, TXT, SRT, and future writing formats inside one quiet, extensible desktop writing environment. The product philosophy follows *ichi-go ichi-e*: an idea may visit only once, so the tool should avoid interrupting it.

## 当前功能 / Current Features

- 多类型写作槽位：当前支持 MD、TXT、JSON、SRT，后续规划 Steam BBCode、`.ink`、`.docx` 等格式。
- Keyboard-first workflow: `Ctrl+1..9` switches writing type slots; `Ctrl+Up/Down` moves the left page rail; `Ctrl+Enter` opens or creates pages; `Ctrl+Delete` deletes with confirmation.
- Markdown 写作：支持写、分栏、览、问等视图；编辑区和预览区同步渲染；支持常见 Markdown 工具按钮。
- JSON 写作：结构化树状展示、字段折叠、渐进式高亮，帮助用户把注意力放在当前字段、父级和子级上。
- TXT 写作：保持与 MD/JSON 一致的轻量写作体验。
- SRT 写作：面向角色和时间轴的字幕脚本写作；支持多角色页签、颜色区分、时间块选择、时间长度调整和 SRT 导出。
- AI Margin：独立“问”视图，可读取当前页面内容并给出写作建议；支持 OpenAI-compatible API；支持流式输出，并将思考过程与正文建议分区展示。
- 导入导出：支持读取和导出 MD、JSON、TXT、SRT；Markdown 可导出 HTML/PDF。
- 音频响应：底部像素音频响应条，支持幅度、速度、颜色调试；音频消散时以像素块方式衰减。
- 主题系统：白天/黑夜模式、写/览/问视图色彩 token，全局遵循 R!line 色彩宪章。
- 本地持久化：桌面版通过 pywebview bridge 保存应用状态；AI key 使用本地 secret 机制存储，避免明文留在前端 localStorage。
- Godot 迁移雏形：`godot_rline/` 中保留了后续原生化迁移的项目骨架、音频桥和基础测试。

## 设计原则 / Design Principles

- **Cream defines silence**：Cream 是留白与安静，不抢夺写作注意力。
- **Gray defines structure**：Graphite / Silver 用于层级、边界、文本和结构。
- **Cyan defines motion**：Halo Cyan 只在状态流动、音频、保存、时间轴等“正在发生”的地方出现。
- **Blue defines awakening**：Bianchi Blue 用于唤醒、光标、当前焦点和关键触发，避免大面积铺开。
- 像素不是装饰墙纸，而是“技术无侵入表达”：只在状态发生时给出微小、可读、可退场的证据。

## 快捷键 / Shortcuts

| Shortcut | Action |
| --- | --- |
| `Ctrl+1..9` | 切换写作类型槽位 / Switch writing type slots |
| `Ctrl+Up / Ctrl+Down` | 切换左侧页面 / Move through page rail |
| `Ctrl+Enter` | 打开当前页；在 `+` 页上创建新页 / Open page or create from `+` |
| `Ctrl+Delete` | 二次确认后删除页面 / Delete page with confirmation |
| `Ctrl+Mouse Wheel` | 缩放写作页面 / Zoom writing surface |
| SRT `Up / Down` | 选择字幕 block / Select subtitle block |
| SRT `Left / Right` | 调整当前 block 时长，带 0.1s 吸附 / Adjust block duration with 0.1s snap |
| SRT `Ctrl+R` | 修改当前角色名 / Rename current role |

## 项目结构 / Project Structure

```text
Marginalia.html        # Current single-file app runtime
build.py               # pywebview + PyInstaller desktop wrapper
assets/brand/          # R!line icon assets
assets/pixel-*         # Pixel-art experiments and candidates
docs/                  # Implementation notes, optimization logs, migration notes
godot_rline/           # Early Godot migration prototype
research/              # Design research and visual production records
tests/                 # Node-based regression and UI behavior checks
tools/                 # Packaging, icon generation, pixel asset helpers
```

## 运行与构建 / Run & Build

Requirements:

- Windows 10/11
- Python 3.12+
- Microsoft Edge WebView2 Runtime
- Optional for system-audio capture: `soundcard`, `numpy`

Install dependencies:

```powershell
pip install pywebview pyinstaller pillow soundcard numpy pywin32
```

Build the desktop executable:

```powershell
python build.py
```

Create a portable Windows ZIP on the Desktop:

```powershell
python tools/package_release.py
```

## 测试 / Tests

Run focused checks:

```powershell
node tests/check_marginalia_app.js
node tests/check_md_input_visibility.js
node tests/check_audio_bottom_pixel_visualizer.js
node tests/check_audio_settings_controls.js
```

Run all Node checks:

```powershell
Get-ChildItem tests/check_*.js | ForEach-Object { node $_.FullName }
```

Python syntax check:

```powershell
python -m py_compile build.py tools/package_release.py
```

## AI 配置 / AI Configuration

AI Margin accepts an OpenAI-compatible endpoint, model name, and API key. In the packaged desktop app, secrets are saved through the Python bridge instead of being kept as plain localStorage values. For development, `RLINE_AI_API_KEY` can be used as an environment variable.

## 发布说明 / Release Notes

This repository tracks source code, tests, documentation, and necessary design assets. Generated executables, release folders, local caches, and ZIP packages are intentionally ignored by Git. Use `python tools/package_release.py` to produce a portable build locally.
