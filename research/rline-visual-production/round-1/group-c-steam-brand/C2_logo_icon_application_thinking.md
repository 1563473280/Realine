# C2 Logo 与应用图标落地板

## 输入与原则

- 输入稿：`C:\Users\ROG\Downloads\ChatGPT Image 2026年6月30日 23_31_50.png`
- 本轮只做视觉生产稿，不改 exe、不接入构建流程、不调用 Rika、不读取或写入 API key。
- PNG 落地板直接嵌入并裁切/缩放用户给的 logo 稿：完整 wordmark、头像 glyph、底部 app icon 概念都来自原图。
- 色彩语言：Cream / Graphite / Silver / Halo Cyan / Bianchi Blue。

## 落地场景

1. Windows app icon：展示 256 / 64 / 32 / 16 px 的真实缩放序列，并用放大观察区提示信息损耗。
2. 标题栏 logo：使用完整 R!line lockup，适合浅色标题栏；深色标题栏需加 cream 载体或改做反白版本。
3. 侧边栏小标：建议优先用头像 glyph 裁切，保留 halo 与叹号作为识别钩子，但在 24 px 以下要简化。
4. Steam capsule：小 capsule 上完整头像加 wordmark 会拥挤；更稳的是左侧 glyph + 右侧大号 R!line，副标题不进入最小胶囊。
5. 深浅背景：浅底表现最好；深底上 graphite 细线会丢失，必须增加 cream tile、银色反白描边或准备专用暗底版。

## 小 icon 风险

- 细线风险：头像轮廓和发丝线条接近 sketch 线，在 32 px 已开始粘连，在 16 px 基本变成灰色噪点。
- 头像复杂度：侧脸、头发、交叉符、halo、叹号同时出现，作为 16 px 系统图标信息量过高。
- 感叹号风险：青色叹号是最强识别点，64 px 可读，32 px 仍能看到，16 px 只剩一条青色竖点。
- halo 风险：halo 在 64 px 有品牌性，32 px 变成细青线，16 px 会断裂或与顶部留白混在一起。
- 底部 app icon 稿可作为 128/256 px 起点，但不宜直接无改动下采样到 16/32 px。

## 建议

- 制作三档应用图标源：256/128 px 保留完整 glyph；64/48/32 px 减少头发内线并加粗 halo/叹号；16 px 使用极简 `R!` 或只保留加粗叹号与外轮廓。
- 标题栏使用 wordmark，最小高度建议不低于 24 px；若窗口标题栏高度较小，改用 `R!line` 字标而非头像 glyph。
- Steam 小尺寸 capsule 不放 `WRITE YOUR WORLD.`，副标只在大 capsule 或商店页 banner 使用。
- 暗底必须准备独立版：graphite 线条转 Silver/Cream，Halo Cyan 与 Bianchi Blue 保持高亮但降低发光面积。

## 产物

- `C2_logo_icon_application_board.png`：真实应用场景落地板，包含 Windows icon、标题栏、侧边栏、Steam capsule、深浅背景与小尺寸风险标注。
