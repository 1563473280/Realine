# R!line 静态像素资产候选评审

生成时间：2026-07-01  
工具：Rika AI API + 本地 Pillow 后处理  
目录：`C:\Users\ROG\Desktop\Marginalia_Project\assets\pixel-static-candidates`

## 1. API 行为记录

本轮先尝试直接调用 Rika 静态接口：

- `/generate-character`
- `/generate-item`

测试了以下 payload 形态：

- 无参考图，`image_base64: []`
- 无参考图，`image_base64: null`
- 带本地参考图
- Rika API 文档示例风格参数

结果均返回 `HTTP 500 Internal Server Error`。因此当前判断是：Character / Item 静态 API 在当前 key/API 路径下不可用或不稳定。

随后改用已验证可用的 `/generate` 动画接口作为 fallback：

- 每个资产先生成一张本地 seed 图。
- 将同一张 seed 同时作为 start/end reference。
- 使用 `motion_type: idle`、`length: 17`。
- 下载 sprite sheet 后切为 8 帧。
- 抽取第 4 帧作为静态候选。
- 本地做三档边缘连通背景移除：`t24 / t34 / t48`。
- 当前 selected 版本使用 `transparent_t34.png`。

注意：这是「静态候选」路线，不是最终生产像素稿。所有输出仍需人工 QA 和必要重绘。

## 2. 输出结构

每个资产目录包含：

- `seed.png`：本地参考种子图
- `sheet_1.png`：Rika 原始 sprite sheet
- `frames/frame_01.png` 到 `frames/frame_08.png`
- `frames_contact_sheet.png`：8 帧预览
- `original_1.png`：抽取的静态帧
- `transparent_t24.png`
- `transparent_t34.png`
- `transparent_t48.png`
- `preview_t*_cream.png`
- `preview_t*_checker.png`
- `manifest.json`

汇总图：

- `rika_static_contact_sheet.png`

已选候选：

- `selected\companion_glyph_REFERENCE_ONLY.png`
- `selected\save_mark_FIXABLE_CANDIDATE.png`
- `selected\srt_timeline_tick_CANDIDATE_PASS.png`
- `selected\format_tab_badge_FIXABLE_CANDIDATE.png`

## 3. 资产评审

### companion_glyph

路径：

- `companion_glyph\transparent_t34.png`
- `selected\companion_glyph_REFERENCE_ONLY.png`

结论：`REFERENCE_ONLY`

优点：

- 配色接近 R!line 色板。
- 背景移除稳定。
- 轮廓在 32px 左右仍能读。

问题：

- 语义偏「小屏幕 / 机械脸」，不够像 companion glyph。
- 过于具象，容易变成 mascot。
- halo 和感叹号的精神还不够自然。

下一轮 prompt 方向：

- 避免 `glyph` 被模型理解成表情图标。
- 改为 `abstract writing presence mark / punctuation spirit / haloed line mark`。
- 明确 `no face-like rectangle, no eyes, no screen, no robot`。

### save_mark

路径：

- `save_mark\transparent_t34.png`
- `selected\save_mark_FIXABLE_CANDIDATE.png`

结论：`FIXABLE_CANDIDATE`

优点：

- 结构清楚，像纸页/保存状态。
- 蓝色触发点克制，符合 Bianchi Blue 作为 awakening/cursor 的角色。
- 适合放在状态栏或保存反馈上。

问题：

- 仍然有一点通用文档 icon 感。
- 需要人工压缩轮廓，让它更像 R!line 内部语言，而不是软件通用图标。

建议：

- 可以进入二次像素重绘。
- 后续可做 16px / 24px / 32px 三档缩放测试。

### srt_timeline_tick

路径：

- `srt_timeline_tick\transparent_t34.png`
- `selected\srt_timeline_tick_CANDIDATE_PASS.png`

结论：`CANDIDATE_PASS`

优点：

- 语义最准确：时间线、tick、角色/节点都能读。
- 透明化后边缘干净。
- 和 SRT 页面底部时间线、右侧竖向时间轴都能关联。
- cyan/blue 的比例较好，不刺眼。

问题：

- 当前中心符号略像 plus，需要根据最终 UI 语境决定是否保留。
- 底座可再轻一点，避免和真实时间轴刻度混淆。

建议：

- 适合作为第一批进入应用试挂的候选。
- 先在 SRT 时间轴 hover/selected/current block 三个状态中测试。

### format_tab_badge

路径：

- `format_tab_badge\transparent_t34.png`
- `selected\format_tab_badge_FIXABLE_CANDIDATE.png`

结论：`FIXABLE_CANDIDATE`

优点：

- 结构清楚，文档标签感成立。
- 没有生成伪文字，这是好事。
- 适合做「文档类型抽象标记」方向。

问题：

- 四个小方块的语义还不够强，不能直接代表 MD/TXT/JSON/SRT。
- 当前更像通用文档 tab。

建议：

- 后续不要让 AI 生成字母。
- 用本地像素手工补四类抽象形态：段落、纯文本线、括号/键值、时间戳刻度。

## 4. 对 R!line 的结论

这次证明了一个实用路线：

> 即使 Rika 的静态接口不稳定，也可以用动画接口 + 本地 seed + 抽帧，把它当成静态像素候选生成器。

但也证明了另一个边界：

> Rika 更适合生成「方向候选」和「可修参考」，最终 UI 中的小像素资产还是需要 R!line 自己的像素 QA 和二次重绘。

最值得进入下一步的顺序：

1. `srt_timeline_tick`
2. `save_mark`
3. `format_tab_badge`
4. `companion_glyph`

