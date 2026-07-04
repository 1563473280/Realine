# B5 Pixel Asset Production & Motion Prototype Plan

## 1. 设计标题

**R!line Pixel Asset Production & Motion Prototype Plan：让像素只在状态改变的一瞬醒来**

本计划服务于 B 组 Pixel Motion System。目标不是扩展一套庞大的像素素材库，而是建立一条克制的生产路线：先判定哪些像素资产具有真实交互语义，再决定手工像素、Rika 候选生成、或 Remotion 动效原型验证的边界。

## 2. 对理念的理解

R!line 的像素不是复古装饰，而是 bit/code 的最小可见单位。它应该像编辑器里的状态脉冲：在保存、格式切换、字幕时间线定位、灵感被捕捉的一瞬间出现，然后退回安静。

颜色语义需要保持清晰：

- Cream 是 silence：主编辑区的底色与留白，不承担高频动画。
- Graphite / Silver 是 structure：网格、刻度、标签、边界和信息架构。
- Halo Cyan 是 motion：只用于正在发生的状态变化、过渡和轻量反馈。
- Bianchi Blue 是 awakening：用于新建、唤醒、聚焦、灵感被捕捉的关键瞬间。

因此，像素运动系统的判断标准是：每一颗像素是否能回答“此刻系统发生了什么”。如果不能回答，就不进入生产。

## 3. 像素素材分级

### 必须有

1. **save_mark_FIXABLE_CANDIDATE**
   - 用途：保存状态反馈，覆盖 dirty / saving / saved / conflict 四类状态。
   - 生产方式：手工控制为主，Rika 输出只可作为参考。保存反馈直接影响用户信任，形状、帧数和状态差异必须精确。
   - 修复方向：去除多余装饰，把它收敛为 16x16 主 glyph 与 24x24 高密度版本；Halo Cyan 只在 saving 期间做 6-10 帧微脉冲，saved 回到 Graphite / Silver。

2. **srt_timeline_tick_CANDIDATE_PASS**
   - 用途：SRT 模式的时间刻度、句段边界、当前字幕定位。
   - 生产方式：可进入生产候选，但仍需透明度、像素对齐、缩放和多密度显示验证。
   - 控制重点：刻度应是结构语言，不是装饰线。常规 tick 用 Silver，当前定位可短暂使用 Halo Cyan，编辑焦点可用 Bianchi Blue 点亮一帧或两帧。

3. **format_tab_badge_FIXABLE_CANDIDATE**
   - 用途：md / json / txt / srt 等格式 tab 的小型识别徽记。
   - 生产方式：手工控制最终版，Rika 可探索图形隐喻但不能直接出最终像素。
   - 修复方向：每种格式保留一个 12x12 或 16x16 单义 glyph，避免彩色贴纸感。默认态 Graphite / Silver，当前激活态可使用 Bianchi Blue 的单点唤醒。

4. **caret_awake_pixel**
   - 用途：键盘流中的焦点确认，出现在光标获得焦点、跳转命令完成、搜索定位完成的瞬间。
   - 生产方式：必须手工控制。
   - 规格：1-4 px 的短程光标邻近像素，不做循环，不形成拖尾。

5. **motion_bit_primitives**
   - 用途：作为所有微动效的基础帧，包括 1px dot、2px dash、4px corner、8px halo step。
   - 生产方式：必须手工控制。
   - 说明：这是系统级资产，不是可见装饰包。它为 Remotion 验证与实际 UI 实现提供统一运动颗粒。

### 可选

1. **companion_glyph_REFERENCE_ONLY**
   - 用途：作为 R!line 气质、陪伴感、一期一会灵感感的视觉参考。
   - 生产方式：Rika 可继续生成方向图，但 Round 1 不进入主编辑生产。
   - 使用边界：可用于欢迎页、空白文档边缘、命令面板的低频提示，但不进入正文编辑区域。

2. **session_glint**
   - 用途：新建文档、恢复上次写作、保存快照成功时的一次性觉醒闪烁。
   - 生产方式：Remotion 先验证，再决定是否手工出 sprite strip。
   - 风险：如果出现频率过高，会破坏 silence。

3. **json_fold_pixel**
   - 用途：JSON 折叠层级的像素化结构指示。
   - 生产方式：手工控制。
   - 条件：只有在 JSON 编辑视图被纳入 Round 2 验证时才推进。

4. **md_heading_anchor_pixel**
   - 用途：Markdown 标题跳转、锚点定位时的短暂反馈。
   - 生产方式：手工控制。
   - 条件：需要先确认它不会和正文层级视觉冲突。

### 禁止

1. 主编辑区内持续循环的像素雨、漂浮点阵、装饰扫描线。
2. 与状态无关的 mascot、宠物、陪伴角色常驻动画。
3. 大面积 Halo Cyan 或 Bianchi Blue 背景呼吸动画。
4. 把 Cream 背景切碎的高对比像素纹理。
5. 自动生成后未经过透明度、像素对齐、帧基线检查的 sprite sheet。
6. 只表达“酷”“复古”“赛博”的图形，不表达编辑状态或文档结构的图形。
7. 在正文输入期间抢占注意力的保存烟花、格式切换爆闪、字幕时间线跑马灯。

## 4. Rika 生成策略与 prompt 模板

Rika 在本系统中只承担 **候选探索** 和 **方向参考**，不直接交付最终 UI 像素。所有进入主编辑区的关键资产都必须被手工复绘或至少逐像素修正。

### 适合 Rika 的任务

- companion_glyph_REFERENCE_ONLY 的造型方向探索。
- format_tab_badge_FIXABLE_CANDIDATE 的图形隐喻探索。
- save_mark_FIXABLE_CANDIDATE 的低频状态草图探索，但最终保存状态必须手工重绘。
- session_glint 或 awakening micro-scene 的动势参考。

### 不适合 Rika 的任务

- 主编辑区光标、保存、选区、输入反馈的最终帧。
- SRT 时间刻度的生产帧。
- 8px、12px、16px 级别的最终 glyph。
- 需要严格对齐网格、基线和透明边缘的 sprite sheet。

### 生成流程

1. 每次生成只围绕一个资产名和一个状态，不混合多个 UI 场景。
2. 输出只标记为 `workflow_candidate` 或 `reference_only`。
3. 记录 provider、模型、prompt、negative prompt、seed、尺寸、用途、人工修正意见。
4. 通过人工审查后，进入手工复绘或修复，不直接放入产品。
5. 任何带背景、假透明棋盘格、模糊边缘、缩放污染的结果只能作为参考图。

### Prompt 模板：companion_glyph_REFERENCE_ONLY

```text
Asset: companion_glyph_REFERENCE_ONLY
Purpose: visual reference for a quiet writing companion, not production UI art
Style: restrained pixel-art glyph, minimal silhouette, editorial writing tool mood, no mascot cuteness, no fantasy creature, no decorative noise
Palette: Cream background reference, Graphite and Silver structure, very limited Halo Cyan motion hint, one tiny Bianchi Blue awakening point
Composition: centered 64x64 concept glyph, transparent-looking clean edge, strong silhouette readable at 16px after manual redraw
Motion idea: calm idle presence, no loop required, one-frame awakening hint
Negative prompt: noisy pixels, neon cyberpunk, game mascot, facial detail, particle rain, glow overload, checkerboard background, fake transparency, blurry scaling, gradients, complex costume
Output intent: reference only for manual simplification map
```

### Prompt 模板：save_mark_FIXABLE_CANDIDATE

```text
Asset: save_mark_FIXABLE_CANDIDATE
Purpose: save state mark for a keyboard-first writing editor
States to explore: dirty, saving, saved, conflict
Style: tiny functional pixel glyph, 16x16 target, readable at 1x, quiet structure-first design
Palette: Graphite and Silver default, Halo Cyan only for saving motion, Bianchi Blue only for a brief success awakening accent
Shape constraints: no badge sticker, no large icon container, no decorative sparkle field, no text
Motion idea: 6 to 10 frame micro pulse around the same silhouette, no layout shift
Negative prompt: large floppy disk icon, skeuomorphic save button, confetti, thick glow, rounded app icon, fake 3D, blurry antialiasing, background texture
Output intent: fixable candidate for hand-authored final frames
```

### Prompt 模板：format_tab_badge_FIXABLE_CANDIDATE

```text
Asset: format_tab_badge_FIXABLE_CANDIDATE
Purpose: compact file-format badge glyphs for md, json, txt, srt tabs
Style: systematic pixel glyph family, each badge shares the same grid and stroke logic
Palette: Graphite and Silver default, Bianchi Blue active state, Halo Cyan only during format switch transition
Grid: explore 16x16 concept, must be reducible to 12x12 by hand
Family logic: md as writing structure, json as nested braces, txt as plain line, srt as timed caption tick
Negative prompt: colorful stickers, labels with readable text, emoji style, app-logo set, high-detail icons, inconsistent perspective, gradients, glow fields
Output intent: visual metaphor exploration before manual glyph system
```

### Prompt 模板：session_glint

```text
Asset: session_glint
Purpose: one-time awakening glint when a writing session is created or restored
Style: small pixel motion reference, quiet and fast, like one bit becoming visible
Palette: Cream field, Graphite structure nearby, Halo Cyan movement, single Bianchi Blue peak
Motion idea: 8 frames maximum, starts invisible, appears as one point, resolves into silence
Negative prompt: fireworks, stars, magical burst, particle cloud, lens flare, bokeh, constant loop, decorative background
Output intent: motion reference for Remotion timing test
```

## 5. Remotion 或其它动效原型的验证清单

Remotion 适合验证时间、节奏、状态转译和透明导出，不适合替代最终像素审查。原型应把每个动效放在真实 UI 背景和真实尺寸附近测试。

### Composition 设置

- 预览尺寸：1920x1080 desktop、1440x900 laptop、390x844 mobile narrow reference。
- 帧率：30 fps 用于 Remotion 时间验证；像素 sprite 源帧可按 12 fps 或 15 fps 节拍采样。
- 时间表达：使用 `useCurrentFrame()` 与 `useVideoConfig().fps`，以秒定义持续时间再换算帧。
- 插值：使用明确 frame range 与 clamp；UI 入口可用 `Easing.bezier(0.16, 1, 0.3, 1)`，退出可更快更短。
- 禁用：CSS transition、CSS animation、Tailwind animation class 作为最终渲染依据。

### 验证清单

- **语义匹配**：动效是否只在状态改变时出现；是否能被一句状态语义解释清楚。
- **静默恢复**：动效结束后是否回到 Cream / Graphite / Silver 的安静状态。
- **键盘流干扰**：连续输入 30 秒时，主编辑区是否没有无关循环动画。
- **尺寸可读**：在 1x、2x、系统缩放 125% 下，16x16 与 12x12 glyph 是否仍可辨认。
- **像素完整性**：Remotion 预览不得使用模糊缩放；导入 sprite 时使用 nearest-neighbor 显示策略。
- **节奏上限**：保存、切换、定位类反馈控制在 120-360 ms；session awakening 可扩展到 500-700 ms，但必须低频。
- **颜色预算**：Halo Cyan 与 Bianchi Blue 每次只承担一个状态重点，不同时大面积出现。
- **透明检查**：alpha 边缘无白边、无棋盘格、无隐藏背景色。
- **Reduced Motion**：降低动态模式下保留单帧状态变化，取消脉冲和拖尾。
- **多格式上下文**：md/json/txt/srt 模式下同一运动语法保持一致，但图形语义各自清楚。
- **截图盲测**：静止帧能读出结构，运动帧能读出状态，停在任意帧都不显得像装饰噪音。

### 建议原型片段

1. `SaveMarkStateMatrix`：四种保存状态并排，测试 16x16 与 24x24。
2. `SrtTimelineTickDensity`：三种时间线密度，测试当前字幕定位与编辑边界。
3. `FormatTabSwitch`：md/json/txt/srt tab 切换，测试 badge 激活与 Halo Cyan 过渡。
4. `CaretAwakeJump`：命令跳转到正文位置时的一次性像素醒来。
5. `QuietWritingThirtySeconds`：模拟持续写作，确认主编辑区无无关动效。

## 6. 透明背景、尺寸、帧率、导出规格

### 透明背景

- 所有生产资产使用 PNG RGBA。
- 使用 straight alpha。
- 完全透明像素的 RGB 值归零。
- 禁止白底、Cream 烘焙底、假棋盘格透明。
- 禁止抗锯齿模糊边缘；像素边缘必须清晰。

### 尺寸

- `save_mark_FIXABLE_CANDIDATE` 最终规格：16x16 主版，24x24 高密度版，导出 2x / 3x nearest-neighbor。
- `srt_timeline_tick_CANDIDATE_PASS` 最终规格：4x16 tick cell、8x16 active tick cell、16x16 current caption marker。
- `format_tab_badge_FIXABLE_CANDIDATE` 最终规格：12x12 compact、16x16 standard，同一 1px stroke 规则。
- `caret_awake_pixel` 最终规格：8x8 micro cell 或 16x16 cell 内局部像素，不越过正文基线。
- `motion_bit_primitives` 最终规格：8x8、16x16 两组基础 cell。
- `companion_glyph_REFERENCE_ONLY` 参考规格：64x64 或 96x96，不作为主编辑区生产资产。

### 帧率与帧数

- 手工 sprite strip：12 fps 或 15 fps。
- Remotion 原型：30 fps。
- 保存 saving pulse：6-10 帧。
- saved 确认：3-6 帧后回静态。
- format switch：6-8 帧。
- caret awake：3-5 帧。
- session glint：8 帧以内。
- 常驻循环：主编辑区不允许；非主编辑区也需低频、可关闭。

### 导出

- 静态生产资产：`.png`，RGBA，透明背景。
- 动效生产资产：sprite strip `.png`，命名包含资产名、状态、尺寸、帧数。
- 预览：`.gif` 仅用于评审，不作为最终透明交付。
- 浏览器透明动效验证：WebM VP9 alpha，可用于原型评审。
- 剪辑软件透明评审：ProRes 4444，可选。
- 命名示例：`save_mark_saving_16px_8f.png`、`format_tab_badge_srt_active_16px.png`、`srt_timeline_tick_current_16px.png`。

## 7. 不该进入主编辑区的素材

- `companion_glyph_REFERENCE_ONLY` 不进入正文编辑区，不贴在光标旁，不作为常驻助手。
- Rika 生成的任何未手工复绘候选不进入主编辑区。
- session_glint 不在持续写作时出现，只可用于新建、恢复、捕捉完成等低频节点。
- format tab badge 只属于 tab 区，不进入正文 margin。
- SRT timeline tick 只属于 SRT 时间线或字幕结构视图，不进入普通 Markdown 正文。
- 保存反馈不应以大面积弹层、烟花或覆盖正文的形式出现。
- motion_bit_primitives 是系统基础，不作为独立装饰素材投放。

主编辑区允许的像素运动只有三类：光标附近的一次性觉醒、保存状态的可信反馈、选区或跳转完成的极短确认。它们都必须短、准、可关闭。

## 8. Round 2 推荐实验

1. **保存信任实验**
   - 比较三种 `save_mark`：静态状态切换、Halo Cyan 轻脉冲、Bianchi Blue 成功点亮。
   - 成功标准：用户能在不分心的情况下判断是否已保存。

2. **SRT 时间线密度实验**
   - 使用 `srt_timeline_tick_CANDIDATE_PASS` 测试 30 秒、3 分钟、30 分钟字幕文件。
   - 成功标准：tick 在密集状态下仍表达结构，不形成条纹噪音。

3. **格式徽记家族实验**
   - 修复 `format_tab_badge_FIXABLE_CANDIDATE`，验证 md/json/txt/srt 在 12x12 与 16x16 下的可辨识度。
   - 成功标准：无需文字标签也能辅助识别，但不抢 tab 标题。

4. **Companion 边界实验**
   - 使用 `companion_glyph_REFERENCE_ONLY` 做欢迎页、空白页、命令面板三种低频场景对比。
   - 成功标准：有陪伴感，但不会被误认为编辑区角色或常驻宠物。

5. **Motion Budget 实验**
   - 设置每分钟可见动效次数上限，比较 3 次、6 次、无限制三组。
   - 成功标准：6 次以内仍有反馈感；超过后用户开始感到噪音时应触发系统降噪策略。

6. **Reduced Motion 映射实验**
   - 将所有动效转换为单帧状态变化版本。
   - 成功标准：可访问性模式下语义不丢失，运动负担显著降低。

## 9. 自检

- 本文件只定义 B5 负责的 Pixel Asset Production & Motion Prototype Plan。
- 未改动同目录 B1、B2、B3 文档。
- 已覆盖设计标题、理念理解、像素素材分级、Rika 生成策略、prompt 模板、Remotion 验证清单、透明背景、尺寸、帧率、导出规格、主编辑区禁入素材、Round 2 推荐实验。
- 未写入任何接口密钥、令牌、账号凭据或真实调用参数。
- 未留下待办标记、待定标记或临时填充文本。
