# B5 Asset Pipeline and Remotion/Rika Prototype Plan / 资产管线与动效原型规格

## 设计决策摘要

B5 的结论是：Rika 只用于候选探索，手工修复负责把候选压缩为可控像素资产，Remotion 只验证运动阈值与透明输出，不替代产品实现。任何进入 R!line 的像素素材都必须先证明它能保持安静、可裁切、可退场，并且不会让正文版心移动。

资产管线采用四条硬规则：

1. 像素是状态证据，不是装饰、角色、品牌皮肤或主视觉。
2. Rika 输出默认不是最终素材，只能进入候选分级。
3. 主编辑区只允许运行时 bit 基元和极小状态组合，不允许整张候选图进入。
4. Remotion 原型必须测量帧数、持续时间、alpha、缓动、尺寸和与正文的非重叠关系。

## 资产分级

| 分级 | 定义 | 允许用途 | 禁止用途 | 进入下一步条件 |
| --- | --- | --- | --- | --- |
| REFERENCE_ONLY | 只能提供视觉方向、语义隐喻或反例 | 设计讨论、提示词修订、负面示例 | 进入产品、切片成图标、作为宣传截图核心 | 记录原因后归档 |
| FIXABLE_CANDIDATE | 构图或语义可用，但存在噪声、边缘、alpha、尺寸或状态语法问题 | 手工修复、重绘、降噪、裁切实验 | 直接放入 Remotion 或主界面 | 修复后重新 QA |
| CANDIDATE_PASS | 技术初筛通过，仍未完成产品级验收 | Remotion 动效验证、导出测试、视觉对比 | 直接作为最终资产 | 通过透明、尺寸、运动和非重叠 QA |
| PROTOTYPE_PASS | 可用于 Round 2/3 原型演示 | Remotion composition、局部交互 mock、透明导出 | 标记为生产最终稿 | 由 Round 3 决定是否进入实现 |
| RUNTIME_APPROVED | 可进入产品运行时 | L1/L2/L3 状态 bit、sprite strip、WebM/PNG 序列 | 被放大成装饰图、常驻主视觉 | 通过完整 QA 与可访问性映射 |

## 现有四个候选素材处理

| 素材名 | 当前分级 | 处理方式 | 可进入位置 | B5 决策 |
| --- | --- | --- | --- | --- |
| companion_glyph_REFERENCE_ONLY | REFERENCE_ONLY | 仅保留为“不要做常驻伴侣”的视觉反例；可抽取极少量非拟人化几何特征作为提示词禁区参考 | 不进入主编辑区、Pixel Spine 或 Remotion 主验证 | 归档，不修复，不导出，不升级 |
| save_mark_FIXABLE_CANDIDATE | FIXABLE_CANDIDATE | 手工重绘为 2-3 帧保存状态：Saving、Saved、Error fallback；去除图标化符号和庆祝感 | L2 Pixel Spine；失败态可联动 L3 文档级状态 | 修复后进入 Remotion `SaveCommitMicroLoop` |
| srt_timeline_tick_CANDIDATE_PASS | CANDIDATE_PASS | 保留 tick 语义，裁成 1x1、2x2、3x3 bit 组合；验证 120/180 ms 闪现与错位 amber 版本 | L2 左侧时间脊线；当前字幕行可短暂进入 L1 左缘 | 进入 Remotion `SrtTickAlignmentProbe` |
| format_tab_badge_FIXABLE_CANDIDATE | FIXABLE_CANDIDATE | 降低徽章感，删除标签式包边；重绘为模式切换确认 bit，持续 600 ms 后退场 | L3 模式边缘；不得贴近正文或改变 tab 宽度 | 修复后进入 Remotion `FormatSwitchBadgeFade` |

## Rika 生成规则

Rika 请求只允许描述状态 bit、边缘微动效和透明像素候选，不允许请求角色、宠物、头像、聊天助理、背景、海报或像素字体。

生成规格：

- 画布：64x64 或 128x128，透明背景优先。
- 风格：低饱和、硬边、无 glow、无大面积 Halo Cyan。
- 语义：save、sync、error、conflict、recovery、srt tick、format switch。
- 构图：中心内容不超过画布 40%；必须能裁成 16x16 以下运行时资产。
- 颜色：遵循 B1 状态矩阵，cyan 只用于同步和时间状态，amber 只用于等待、错位或恢复，red 只用于可恢复错误。
- 运动暗示：只生成关键帧候选，不生成不可控长动画。

生成记录必须包含：素材名、用途、源提示词、生成日期、候选分级、人工处理人、输出路径、许可或来源说明。不得记录外部服务凭据。

## Rika 筛选规则

候选进入手工修复前必须通过初筛：

- 语义可读：缩到 12x12 或 16x16 时仍能区分状态。
- 非拟人：不能读成角色、眼睛、脸、手势或陪伴物。
- 非装饰：不能像贴纸、徽章、成就、品牌 logo 或庆祝动画。
- 可切片：主要形体能被裁成 1-3 枚 bit 或 2-4 帧 sprite。
- 可静默：动效即使停止在任一帧，也不产生错误状态误读。
- 可退场：完成态必须能在 600-1100 ms 内淡出。

未通过初筛的候选只能降为 REFERENCE_ONLY 或 REJECT，不进入 Remotion。

## 裁切与手工修复规则

手工修复目标不是“美化 Rika 图”，而是把候选重绘为运行时像素证据。

裁切规则：

- 母版保留 64x64 或 128x128，运行时输出必须另存为 16x16、12x12、8x8、6x6 或更小。
- L1 正文边缘资产最大 6x6 px。
- L2 Pixel Spine 单状态最大 12x12 px。
- L3 模式或标题栏资产最大 16x16 px。
- 所有缩放必须使用 nearest-neighbor，不允许双线性缩放。
- 透明边界外不得有 stray pixels。

手工修复规则：

- 重绘边缘，使透明像素 RGB 归零，避免白边或彩边。
- 删除拟人化暗示、表情、装饰光晕、徽章外框和品牌化轮廓。
- 将复杂形体拆成 bit 组合：点、短线、阶梯、双点交错、单帧 tick。
- 保留状态差异：错误、恢复、保存、同步不能只靠颜色区分。
- 每个状态至少提供静态帧；只有处理中状态允许循环，且循环不超过 6 秒。

## 透明处理规则

所有资产必须使用 straight alpha 的透明 PNG 作为中间格式。

透明检查：

- 文件必须为 RGBA。
- 背景必须是真透明，不接受白底、黑底、棋盘格或色键假透明。
- alpha 为 0 的像素必须清空隐藏 RGB，防止视频合成边缘污染。
- 边缘 alpha 可以用于硬边抗锯齿，但不得形成模糊 glow。
- PNG 序列、WebM、ProRes 均必须以透明 checker 测试和实际 R!line 背景测试各跑一次。

## Remotion 原型 composition 列表

所有 composition 使用 `useCurrentFrame()` 驱动，以 `fps` 换算秒数；禁止 CSS transition 或 CSS animation。

| Composition ID | 目标 | 尺寸 | FPS | 时长 | 测量项 | 输入资产 |
| --- | --- | --- | --- | --- | --- | --- |
| `SaveCommitMicroLoop` | 验证保存开始、完成、失败 fallback 的最小可见证据 | 320x180 | 60 | 90 frames | 300 ms saving 下限、700 ms saved 退场、2-3 帧步进、L2 非重叠 | `save_mark` 修复帧 |
| `SrtTickAlignmentProbe` | 验证 SRT tick 定位与错位提醒 | 640x240 | 60 | 120 frames | 120/180 ms tick、amber 错位保持、左缘距离、点击目标可见性 | `srt_timeline_tick` 切片 |
| `FormatSwitchBadgeFade` | 验证模式切换确认 bit 不改变 tab 或版心 | 480x160 | 60 | 72 frames | 180 ms 切换、600 ms 退场、L3 位置稳定 | `format_tab_badge` 修复帧 |
| `AlphaEdgeExportCheck` | 验证透明背景导出和边缘污染 | 256x256 | 60 | 60 frames | alpha、隐藏 RGB、WebM/ProRes 合成边缘 | 全部候选输出 |
| `ReducedMotionFallback` | 验证低动效降级 | 320x180 | 60 | 60 frames | 位移移除、透明度保留、静态语义可读 | save/srt/format 三组 |
| `SpineNonOverlapStress` | 验证多个状态同时出现时不侵入正文 | 960x540 | 60 | 180 frames | L1/L2/L3 距离、正文位移 0、最多 3 状态负载 | 修复后的状态 bit |

缓动建议：

- 普通进入：`cubic-bezier(0.16, 1, 0.3, 1)`。
- 退场：`cubic-bezier(0.45, 0, 0.55, 1)`。
- 错误首次提醒：只允许一次 alpha 闪烁，总长不超过 900 ms。
- 不使用 overshoot，不使用弹跳，不使用庆祝式 pop。

## 导出格式建议

| 格式 | 用途 | 参数建议 | 验收 |
| --- | --- | --- | --- |
| PNG 单帧 | 静态 bit、QA 对比、设计审阅 | RGBA、straight alpha、nearest-neighbor | 放大 800% 无模糊、透明像素无隐藏 matte |
| PNG 序列 | Remotion 帧检查、sprite strip 输入 | 每帧独立 RGBA，命名含 composition、状态、帧号 | 帧数与持续时间一致 |
| WebM | 浏览器内透明动效原型 | VP9 + alpha，image format png，60 fps | 在浅色与深色 R!line 背景上边缘干净 |
| ProRes | 高质量透明视频审阅或剪辑合成 | ProRes 4444，`yuva444p10le` | alpha 保真，无颜色偏移 |
| Sprite strip | 产品运行时首选动效格式 | 横向 strip，1 行 N 帧，固定 cell，透明 RGBA | cell 尺寸一致，无跨格像素 |

运行时优先级：静态 PNG bit > sprite strip > PNG 序列 > WebM。ProRes 只用于审阅和归档，不进入产品运行时。

## 主编辑区禁入素材

以下素材不得进入主编辑区：

- companion、头像、宠物、角色、拟人 glyph。
- 128x128 母版原图。
- 大面积 cyan、blue glow、扫描线、背景网格。
- 像素字体、像素化正文、像素段落背景。
- 徽章、奖章、贴纸、庆祝动画。
- 常驻 AI 入口或聊天形态。
- 会遮挡 caret、选择区、输入法候选窗或正文行盒的动效。
- 任何会改变正文版心、滚动位置、行高、段距或 tab 宽度的资产。

## QA 检查

资产 QA：

- 文件为 RGBA 透明 PNG 或明确支持 alpha 的透明视频。
- 尺寸为整数像素，运行时 cell 与导出 cell 完全一致。
- nearest-neighbor 缩放后边缘仍硬朗。
- 透明像素无隐藏 RGB 污染。
- 无 stray pixels、白边、彩边、模糊 glow。
- 12x12 或 16x16 缩放下语义仍可读。
- 状态不只依赖颜色区分。

动效 QA：

- 正文版心位移为 0。
- L1 最近文字距离不小于 6 px。
- L2 Pixel Spine 与正文最近距离建议为 18-28 px。
- 循环动效频率不超过 1 Hz，超过 6 秒降为静态。
- 保存完成 700 ms 内退场；同步完成 900 ms 内退场；导出成功 1100 ms 内退场；格式切换 600 ms 内退场。
- `prefers-reduced-motion` 下保留语义，移除位移和循环。

Remotion QA：

- 每个 composition 标注 fps、durationInFrames、width、height。
- 所有运动由帧计算驱动。
- PNG、WebM、ProRes 至少各导出一次 alpha 检查样。
- 同一素材在浅色 Cream 背景和深色审阅背景上都无边缘污染。
- 帧号、时长、退场时间与规格表一致。

## 风险

- Rika 候选如果直接进入产品，会把不可控噪声伪装成设计语言。
- FIXABLE_CANDIDATE 容易因修复成本过高而拖慢 Round 3，应优先修复 save、srt、format 三个最小场景。
- Remotion 原型可能变得过于电影化，因此 composition 只验证阈值，不制作宣传片式镜头。
- WebM alpha 在不同浏览器中的表现可能有差异，产品运行时不应依赖 WebM 作为唯一方案。
- 过多状态同时出现会让 Pixel Spine 变成侧栏，需要用 `SpineNonOverlapStress` 限制同时负载。

## 推进 Version A/B 的说明

对 Version A，本管线保护静默写作器具：资产不改变正文，不制造中心打断，不把保存、格式和 SRT 变成视觉表演。它让状态反馈成为信任基础设施，而不是新的工作区。

对 Version B，本管线把 Pixel Spine 变成可执行资产流程：候选有分级，修复有尺寸和 alpha 规则，Remotion 有明确测量项，导出有产品运行时优先级。它支持融合版本，不支持把像素扩展成独立主题皮肤。

## Round 3 推荐

Round 3 应制作一个 fused prototype：Quiet Writing Instrument with Pixel Spine。

推荐范围：

1. 只实现 `save_mark`、`srt_timeline_tick`、`format_tab_badge` 三组资产的修复版。
2. 先完成 Remotion 的六个 composition，并输出 PNG 序列、WebM、ProRes 和 sprite strip 检查包。
3. 在真实编辑器截图上叠加 Pixel Spine，验证正文位移为 0、状态不遮挡、低动效可用。
4. `companion_glyph_REFERENCE_ONLY` 保持归档，用作评审时的禁入例证。

Round 3 验收重点不是“像素是否好看”，而是“用户是否能继续写，并且信任系统已经工作”。

## 自检

- 已覆盖标题、设计决策摘要、资产分级、Rika 生成/筛选/裁切/透明处理规则、Remotion composition 列表、PNG/WebM/ProRes/sprite strip 导出建议、主编辑区禁入素材、QA 检查、风险、Version A/B 推进说明、Round 3 推荐。
- 已明确四个候选素材的处理方式：`companion_glyph_REFERENCE_ONLY` 归档，`save_mark_FIXABLE_CANDIDATE` 手工修复，`srt_timeline_tick_CANDIDATE_PASS` 进入 tick 验证，`format_tab_badge_FIXABLE_CANDIDATE` 降徽章化后验证。
- 未调用外部服务，未写入外部接口凭据或秘密信息。
- 文件内容完整，没有保留未完成标记或临时空槽。
