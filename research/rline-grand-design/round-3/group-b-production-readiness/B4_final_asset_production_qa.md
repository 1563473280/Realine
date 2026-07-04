# B4 Final Asset Production and QA Flow

## 最终建议

R!line 的最终素材生产线只服务一个主版本：**Quiet Writing Instrument with Pixel Spine / 带像素状态脊线的静默写作器具**。

B4 的最终裁决是：Rika 只用于候选探索，手工修复负责把候选重绘为可控像素证据，Remotion 只验证运动阈值和透明导出，产品运行时优先使用透明 PNG bit 与 sprite strip。任何素材进入 R!line 之前，必须先证明四件事：不移动正文、不抢输入焦点、不把像素变成装饰身份、不污染透明边缘。

最终生产顺序固定为：

```text
asset request -> Rika/reference intake -> candidate grading -> manual redraw/repair -> pixel QA -> Remotion threshold check -> transparent export QA -> real UI overlay QA -> runtime approval or archive
```

主编辑区只接收 `RUNTIME_APPROVED` 的极小状态资产。Rika 原图、Remotion 影片、128x128 母版、未修复候选、宣传变体素材，都不得直接进入主编辑界面。

## 生产角色边界

| 环节 | 负责内容 | 允许产物 | 不允许产物 |
| --- | --- | --- | --- |
| Rika | 探索状态形状、负面样例、低频视觉方向 | `REFERENCE_ONLY`、`FIXABLE_CANDIDATE`、少量 `CANDIDATE_PASS` | 最终 UI 图、主编辑区运行时素材、不可追溯来源素材 |
| 手工修复 | 重绘、降噪、裁切、透明清理、像素对齐、sprite strip 打包 | 透明 PNG bit、固定 cell sprite strip、修复日志 | 美化原图但保留噪声、模糊缩放、含背景图层的产物 |
| Remotion | 验证帧数、时长、alpha、缓动、与正文非重叠、低动效降级 | PNG 序列、透明 WebM 检查样、ProRes 审阅样、阈值报告 | 作为产品实现依赖的长视频、电影化宣传镜头、主编辑区常驻动效 |
| 运行时 | 使用已批准的静态 bit 或短 sprite strip 显示状态 | `RUNTIME_APPROVED` 资产包 | Rika 原图、Remotion 源视频、gif 预览、宣传素材 |

## 素材分级

| 分级 | 定义 | 进入下一步条件 |
| --- | --- | --- |
| `REFERENCE_ONLY` | 只提供方向、反例或提示词修订依据 | 记录原因后归档；不得进入修复生产 |
| `FIXABLE_CANDIDATE` | 语义可用但有噪声、尺寸、alpha、边缘或装饰问题 | 手工重绘后重新检查 |
| `CANDIDATE_PASS` | 通过技术初筛，但尚未通过真实 UI 验收 | 进入 Remotion 阈值验证和透明导出检查 |
| `PROTOTYPE_PASS` | 可用于 Round 3 原型演示 | 仍需真实编辑器叠加验收 |
| `RUNTIME_APPROVED` | 可进入产品运行时 | 完整通过资产、动效、透明、可访问性和主编辑区非侵入检查 |
| `REJECTED` | 违反主方向或无法修复 | 仅作为负面样例归档 |

分级不能跳级。Rika 输出最高只能到 `CANDIDATE_PASS`；必须经过手工修复和真实 UI QA 后才可能成为 `RUNTIME_APPROVED`。

## 现有四个候选素材处理

| 素材 | 最终裁决 | 处理方式 | 允许位置 | 禁止位置 |
| --- | --- | --- | --- | --- |
| `companion_glyph_REFERENCE_ONLY` | 归档为参考和禁入例证 | 不修复、不导出、不升级；只保留“不要把像素做成常驻陪伴物”的评审依据 | 设计评审、提示词负面示例、Steam 变体的边界讨论 | 主编辑区、光标旁、Pixel Spine、AI 入口、保存状态 |
| `save_mark_FIXABLE_CANDIDATE` | 手工重绘后进入 MVP | 重绘为保存中、已保存、失败 fallback 三组；删除图标化外框、庆祝感、贴纸感；输出 12x12 与 16x16 静态帧，保存中可有 3-6 帧 strip | L2 Pixel Spine、顶部固定状态槽、失败时联动错误详情入口 | 正文行内、弹窗、toast、覆盖当前句的大图 |
| `srt_timeline_tick_CANDIDATE_PASS` | 裁切验证后进入 MVP | 保留 tick 语义，切成 1x1、2x2、3x3 bit 组合；验证当前 cue、重叠错位、0.1s 吸附反馈 | SRT 竖向时间轴、当前字幕左缘短暂锚点 | 普通 Markdown 正文、视频剪辑轨道、波形、拖拽剪刀式控件 |
| `format_tab_badge_FIXABLE_CANDIDATE` | 降徽章化后延期 | 重绘为模式确认 bit，而不是格式品牌图标；MVP 可用文本格式标签替代 | L3 模式边缘、tab 内短暂切换确认 | 正文 margin、首屏卖点、改变 tab 宽度的动态图 |

MVP 只推进 `save_mark` 与 `srt_timeline_tick` 的产品运行时版本；`format_tab_badge` 保留修复方案但不作为首批必要资产；`companion_glyph` 保持归档。

## MVP 生产范围

MVP 只生产以下资产：

| 资产 | 输出 | 尺寸 | 动效 | 验收重点 |
| --- | --- | --- | --- | --- |
| Save / Sync / Error bit | PNG 单帧 + 可选 sprite strip | 12x12、16x16 | 保存中最多 3-6 帧；完成态 600ms 内退场 | 用户能判断保存是否完成，正文不动 |
| Recovery bit | PNG 单帧 | 12x12 | 默认静态；可一次淡入 | 可见但不焦虑，不挡输入 |
| SRT tick set | PNG 单帧组合 | 1x1、2x2、3x3、4x16 cell | 跳转高亮不超过 360ms | 表达时间、当前 cue、重叠，不像剪辑软件 |
| Motion bit primitives | PNG 基元表 | 8x8、16x16 | 无独立动效 | 作为状态组合基础，不单独展示 |
| Reduced motion states | PNG 单帧 | 同上 | 无循环、无位移 | 语义不丢失 |

MVP 不生产角色、头像、陪伴物、像素背景、像素字体、宣传长动画、格式徽章家族完整套装、AI 生成中动画。

## 延期项

- `format_tab_badge` 家族化设计：等多格式表面稳定后再决定是否需要图形辅助。
- `session_glint` 新建或恢复闪烁：仅在保存/恢复信任回路稳定后评估。
- Steam / Motion Presentation Variant 的更强展示动效：只用于商店截图和短视频，不回流主产品。
- ProRes 4444 高质量合成包：仅用于宣传和剪辑审阅，不作为运行时依赖。
- Godot 渲染或更复杂动画系统：作为未来重构方向，不影响 MVP 资产规格。
- AI margin 相关动效：只保留边界，不承诺智能生成能力。

## 禁止项

- 禁止 Rika 原图直接进入主编辑区。
- 禁止未手工修复的候选进入产品运行时。
- 禁止 Remotion 输出视频作为主编辑区默认状态组件。
- 禁止 128x128 或 64x64 母版原尺寸放入主界面。
- 禁止白底、黑底、Cream 烘焙底、棋盘格假透明、色键透明。
- 禁止透明像素保留隐藏 RGB matte。
- 禁止模糊缩放、双线性缩放、发光边缘、渐变羽化。
- 禁止像素角色、陪伴物、头像、宠物、表情、聊天助理常驻。
- 禁止像素字体用于正文。
- 禁止扫描线、背景网格、粒子雨、庆祝烟花、成就徽章。
- 禁止保存、同步、导出、AI、模式切换导致当前句、光标、行高、列宽、滚动锚点移动。
- 禁止 SRT 素材出现波形、多轨、剪刀、素材库、播放头拖拽手柄等剪辑软件符号。

## 手工修复规则

手工修复不是润色候选图，而是把候选重绘为运行时状态证据。

必须执行：

- 从母版另存运行时 cell，不在产品中引用母版。
- 使用整数尺寸 cell：1x1、2x2、3x3、8x8、12x12、16x16、4x16。
- 使用 nearest-neighbor 缩放；导出前检查 100%、125%、150%、200% 系统缩放。
- 删除拟人化暗示、图标容器、贴纸外框、光晕、噪点和无语义装饰。
- 状态差异不得只靠颜色表达；必须同时有形状、位置或短文本证据。
- 完全透明像素的 RGB 清零。
- 每个 sprite strip 固定 cell、固定 baseline、固定帧数，不允许跨格像素。
- 保存、同步、错误、恢复、SRT tick 分别维护独立语义，不能用同一个闪点替代所有状态。

## Remotion 验证规格

Remotion 只做阈值验证和导出检查。所有 composition 必须使用帧计算驱动，标明 fps、尺寸、总帧数、输入资产和验收项。

| Composition ID | 目标 | 建议尺寸 | FPS | 总帧数 | 必测项 |
| --- | --- | --- | ---: | ---: | --- |
| `SaveCommitMicroLoop` | 保存中、已保存、失败 fallback 的可见性 | 320x180 | 60 | 90 | 保存中下限、完成退场、错误可辨认、正文非重叠 |
| `SrtTickAlignmentProbe` | SRT tick、当前 cue、重叠错位 | 640x240 | 60 | 120 | tick 密度、0.1s 吸附、点击目标、剪辑软件误读 |
| `AlphaEdgeExportCheck` | 透明边缘与隐藏 matte 检查 | 256x256 | 60 | 60 | 浅底、深底、透明 checker、边缘污染 |
| `ReducedMotionFallback` | 低动效和静态模式映射 | 320x180 | 60 | 60 | 移除位移和循环后语义仍清楚 |
| `SpineNonOverlapStress` | 多状态同时出现时的主界面压力 | 960x540 | 60 | 180 | 当前句位移 0、最多 3 个状态、Pixel Spine 不变侧栏 |

Remotion 不得引入远程服务调用，不得记录凭据，不得把动态表现做成产品身份。Remotion 输出通过后，只能证明阈值可行；最终运行时仍优先使用 PNG bit 或 sprite strip。

## 透明导出规格

| 格式 | 用途 | 参数 | 是否可进运行时 |
| --- | --- | --- | --- |
| PNG 单帧 | 静态 bit、QA、运行时状态 | RGBA、straight alpha、透明 RGB 清零 | 是 |
| Sprite strip PNG | 短动效运行时首选 | 横向 1 行 N 帧、固定 cell、RGBA | 是 |
| PNG 序列 | 帧级检查、Remotion 中间结果 | 每帧独立 RGBA、命名含帧号 | 否，除非重新打包 |
| WebM VP9 alpha | 浏览器透明动效原型检查 | png image format、VP9、alpha | 原型可用，产品不依赖 |
| ProRes 4444 | 剪辑审阅和宣传合成 | png image format、yuva444p10le、4444 | 否 |
| GIF | 快速评审预览 | 仅用于人眼浏览 | 否 |

透明导出必须在三种背景上检查：R!line Cream、深色审阅底、透明 checker。任一背景出现白边、黑边、彩边、虚假棋盘格或模糊 halo，即退回手工修复。

## 主编辑区准入规则

素材进入主编辑区前必须同时满足：

- 分级为 `RUNTIME_APPROVED`。
- 运行时尺寸不超过所属层级限制：L1 最大 6x6，L2 最大 12x12，L3 最大 16x16。
- 不进入正文排版流，只在 rail、Pixel Spine、SRT 时间轴或固定状态槽显示。
- 不遮挡 caret、选择区、输入法候选窗、当前句、SRT block 文本。
- 状态变化不改变正文列宽、行高、段距、滚动位置、tab 宽度。
- 开启低动效或静态模式后语义仍可读。
- 所有状态可用键盘或固定面板追溯原因，错误不能只有红点。

## QA 清单

### 资产 QA

- 文件为 RGBA 或明确支持 alpha 的透明视频。
- 运行时尺寸、cell 尺寸、sprite strip 帧宽完全一致。
- 800% 放大检查无 stray pixels、白边、彩边、模糊边缘。
- 完全透明像素无隐藏 RGB。
- 100%、125%、150%、200% 缩放下边缘不糊、不漂移。
- 12x12 或 16x16 下语义可读。
- 状态不只靠颜色区分。
- 文件命名包含资产名、状态、尺寸、帧数或版本。

### 动效 QA

- 保存完成 600ms 内退场。
- SRT 跳转高亮不超过 360ms。
- 错误闪烁最多 2 次，之后转静态。
- 循环只允许处理中状态，频率不超过 1Hz，超过 6 秒降为静态。
- 低动效模式下无位移、无呼吸、无循环。
- 任意单帧停住时不读成装饰噪音或错误状态。

### 主界面 QA

- 触发保存、同步、错误、恢复、导出、SRT tick 时，当前句 x/y 坐标不变。
- 光标、选择区、输入法候选窗优先级高于任何像素状态。
- Pixel Spine 与正文最近距离满足主界面蓝图，不贴正文字符。
- 多状态同时出现时按严重度合并，不新增侧栏。
- 默认编辑截图第一眼仍是可写正文，不是像素展示页。
- SRT 面板只表达对白时间、角色、重叠、跳转和吸附。

### Remotion QA

- 每个 composition 标明 fps、durationInFrames、width、height。
- 所有运动由帧号计算，不依赖 CSS 动画。
- 输入资产通过 `staticFile()` 或本地公开资源引用。
- PNG、WebM、ProRes 检查样至少各出一次透明边缘报告。
- 浅底、深底、透明 checker 三种背景均无边缘污染。
- 导出帧数与规格表一致。

### 验收 QA

- 测试者能在 5 秒内区分保存完成、保存失败、恢复可用、SRT 当前 cue。
- 连续输入 10 分钟后，测试者不应主动描述像素为主要视觉对象。
- 开启静态模式后，保存、错误、恢复和 SRT 当前 cue 仍可辨认。
- 失败态必须能追溯原因和下一步动作。
- 所有进入主界面的素材都能从资产记录追溯来源、修复人、QA 结果和批准日期。

## 风险

| 风险 | 缓解方式 |
| --- | --- |
| Rika 候选噪声被误当成风格 | Rika 输出不得跳过分级和手工重绘 |
| 手工修复成本拖慢 MVP | MVP 只推进 save 与 SRT tick，format badge 延后 |
| Remotion 原型过于电影化 | composition 只验证阈值，不制作宣传镜头 |
| WebM alpha 浏览器差异 | 产品运行时不依赖 WebM，使用 PNG bit 或 sprite strip |
| Pixel Spine 状态过多变成侧栏 | 同屏最多 3 个状态组，按严重度合并 |
| 错误反馈过弱损害信任 | 错误保留静态状态和可追溯详情入口 |
| Steam 变体反向污染主产品 | 展示变体素材单独归档，默认界面不引用 |

## 依赖

- A1 Final Main Surface Blueprint：正文不动契约、边缘状态层、主编辑区准入位置。
- A4 Final Tokens and Motion Decision：Cream、Graphite、Silver、Halo Cyan、Bianchi Blue 的比例和动效边界。
- B1 Final Pixel State Dictionary：焦点、保存、同步、错误、恢复、导出、AI margin、SRT tick、写作深度语义。
- B3 Final SRT Timeline Spec：SRT tick、0.1s 吸附、重叠错位、点击跳转。
- B4 Save / Sync / Error / Export Trust Loop：失败态、恢复动作和导出状态文案。
- C1 Product Charter：器具是主体，像素是证据。
- C5 Usability Acceptance：最终可用性验收场景。

## 可直接进入实现的规格片段

```text
AssetIngress = Request -> CandidateGrade -> ManualRepair -> PixelQA -> RemotionCheck -> AlphaExportQA -> RealUIOverlayQA -> RuntimeApproval
RikaMaxGrade = CANDIDATE_PASS
RuntimePreferredFormats = PNG_SINGLE_FRAME | PNG_SPRITE_STRIP
RuntimeRejectedFormats = RIKA_RAW | REMOTION_VIDEO | GIF_PREVIEW | SOURCE_MASTER
MainEditorAssetMax = L1:6x6, L2:12x12, L3:16x16
TextLayoutMutationByAsset = forbidden
TransparentPixelRGB = 0,0,0 when alpha = 0
ReducedMotion = static semantic states
```

## 自检

- 已包含最终建议、生产角色边界、素材分级、四个既有候选裁决、MVP 范围、延期项、禁止项、手工修复规则、Remotion 验证、透明导出、主编辑区准入、QA 清单、风险、依赖和实现片段。
- 已明确 Rika 只做候选探索，手工修复负责运行时像素，Remotion 只做阈值和透明导出验证。
- 已明确透明 PNG、sprite strip、PNG 序列、WebM、ProRes、GIF 的用途和运行时边界。
- 已明确 `companion_glyph_REFERENCE_ONLY` 归档，`save_mark_FIXABLE_CANDIDATE` 手工重绘进 MVP，`srt_timeline_tick_CANDIDATE_PASS` 裁切验证进 MVP，`format_tab_badge_FIXABLE_CANDIDATE` 降徽章化后延期。
- 本文件未要求外部服务调用，未写入账号凭据、访问令牌、私有连接信息或临时空槽。
