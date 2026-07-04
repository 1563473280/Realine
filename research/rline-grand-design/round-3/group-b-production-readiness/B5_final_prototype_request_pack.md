# B5 Final Prototype Request Pack

## Final Recommendation

R!line 的最终原型制作应只服务一个主方向：**Quiet Writing Instrument with Pixel Spine**。Rika 和 Remotion 都是生产辅助工具，不是产品身份，不进入真实主编辑界面，不制造像素主题皮肤。后续制作只生成可验证的静态像素资产、透明状态素材和短动效 composition，用来检验 Pixel Spine、SRT 时间轴、保存/恢复/导出信任回路是否成立。

制作优先级为：

1. 先做产品内可落地的最小状态证据：焦点、保存、同步、错误、恢复、导出、SRT tick、写作深度。
2. 再做 Remotion 中的低强度 UI 动效原型，验证正文不动、节奏克制、reduce motion 可降级。
3. 最后才做 Steam / Motion Presentation Variant，用于商店截图或短视频，不反向改变 MVP 默认界面。

硬性裁决：**工具是主体，像素是证据；Rika 产物必须经过裁切、降噪、尺寸验证、透明导出和真实 UI QA；Remotion composition 必须可静帧检查，不得依赖 CSS transition、动画类名或远程素材。**

## MVP Prototype List

| Prototype | Goal | Required Assets | Motion Needed | MVP Acceptance |
| --- | --- | --- | --- | --- |
| P1 Pixel Spine State Strip | 验证全局状态词典在边缘槽位中可辨认且不抢正文 | 1x1、1x2、2x2 像素点；save/sync/error/recovery/export 状态组；透明 PNG/SVG 源文件 | save 480ms 脉冲、sync 900ms 步进、error 160ms x2、recovery 1600ms 低速呼吸 | 触发状态时当前句、光标、列宽、行高、滚动锚点不移动 |
| P2 Quiet Commit Loop | 验证保存、同步、失败、恢复的信任回路 | 右下状态槽、顶部短状态文字、错误详情入口、恢复入口像素 | 保存成功一次性点亮；同步低强度循环；失败转 error；恢复保持静态可见 | 不出现成功 toast，不自动弹窗，不抢键盘焦点 |
| P3 SRT Writing Timeline | 验证 SRT 是写作时间线而不是剪辑软件 | 纵向 tick、当前 cue 锚点、重叠错位双点、0.1s snap、+1s 微调标记 | 点击跳转 360ms 高亮；重叠状态静态错位；当前 cue 低强度定位 | 不出现波形、轨道、播放头拖柄、关键帧、素材库 |
| P4 Writing Depth Residual | 验证写作深度只表达系统仍在接住文本 | rail 余温点阵、当前行旁 1-2px halo、commit 点亮 | 输入后 1200ms 内衰减；默认低 alpha；reduce motion 静态化 | 不形成大面积背景、不评价文本质量、不游戏化 |
| P5 Reduce Motion / Static Mode | 验证所有动效可降级且状态仍可理解 | 每个状态的静态帧；文字/ARIA 状态清单；对照帧 | normal、reduced、static 三档对比 | reduced 无呼吸/闪烁/循环；static 无过渡但状态可辨 |
| P6 Steam Motion Variant | 只用于外部展示“不中断写作” | 真实写作表面截图、透明像素状态素材、短镜头标题卡 | 6-10 秒短视频，低强度局部动效 | 第一眼仍是写作表面，不把像素或 AI 当卖点 |

## Static Pixel Assets To Generate And Verify

所有静态资产必须导出为透明背景，文件名使用语义命名，不写入账户、访问凭据、远程 URL 或生成服务信息。

| Asset ID | File Target | Size | Color Token | Purpose | Verification |
| --- | --- | ---: | --- | --- | --- |
| `pixel-focus-caret-echo` | `public/rline/pixel/focus-caret-echo.png` | 1px/2px variants | `focus-blue` / `color.time.bianchi` | 编辑器、rail、SRT block 焦点归属 | 100%、125%、150%、200% 缩放不糊、不偏移 |
| `pixel-save-pulse-2dot` | `public/rline/pixel/save-pulse-2dot.png` | max 8x2 | `commit-green` or `color.state.halo` | 本地保存完成 | alpha 不超过 0.64，静态帧仍可识别 |
| `pixel-sync-step-3dot` | `public/rline/pixel/sync-step-3dot.png` | max 8x2 | `sync-cyan` / `color.state.halo` | 后台同步进行中 | 循环低强度，不像加载主动画 |
| `pixel-error-block` | `public/rline/pixel/error-block.png` | 2x2, group max 6px | `error-red` / `color.error` | 保存/导出/同步失败 | 不只靠颜色，需配合错误入口或文本状态 |
| `pixel-recovery-echo` | `public/rline/pixel/recovery-echo.png` | max 10px high | `recovery-amber` or halo static | 可恢复快照存在 | 首屏仍可写，不阻塞输入 |
| `pixel-export-progress-4dot` | `public/rline/pixel/export-progress-4dot.png` | max 12x2 | `export-violet` | 导出进行中/完成 | 失败时明确转 error，不保留成功假象 |
| `pixel-ai-margin-presence` | `public/rline/pixel/ai-margin-presence.png` | 1x1 or 1x2 | `ai-lilac` | 未来 AI margin 存在标记 | 只做入口存在，不承诺生成能力 |
| `pixel-srt-tick-set` | `public/rline/pixel/srt-tick-set.png` | 1x1 tick set | `timeline-gray`, selected `focus-blue` | 时间点、当前 cue、重叠错位 | 只表达时间、角色、重叠和跳转 |
| `pixel-depth-residue` | `public/rline/pixel/depth-residue.png` | 1px rail pattern | `depth-ink` / `color.state.halo.soft` | 写作余温 | alpha 0.08-0.18，不能变成主题背景 |

## Rika Prompt Pack

以下 prompts 是后续制作请求，不在本文档中调用 API。每条 prompt 只生成透明像素资产或极短序列帧，不生成完整 UI，不生成角色 mascot，不生成装饰背景。

### Rika Global Constraints

```text
Project: R!line Quiet Writing Instrument with Pixel Spine
Style: minimal technical evidence, transparent background, 1 CSS px logic, quiet desktop writing tool
Do not create: mascot, character, game UI, decorative pixel art, full-screen background, cyberpunk glow, stickers, badges, celebratory effects, AI assistant avatar
Output: transparent PNG spritesheet or individual PNG frames
Color discipline: use semantic state colors only; low alpha; no gradients except barely visible writing-depth residue
Scale: base 1x, also verify at 2x; single state block must not exceed 2x2; state group must not exceed 12x12
QA: crop to exact bounding box, remove noise, preserve hard pixel edges, transparent background, no anti-aliased blur
```

### Prompt R1 Focus / Caret Echo

```text
Create a transparent pixel asset set for a quiet writing app focus indicator.
Asset: 1px vertical dot column and single caret echo dot, hard-edged pixel style, no glow, no decoration.
Use low-intensity focus blue. Variants: editor focus, rail focus, SRT block focus.
Each variant must fit within 1-2 CSS px visual logic and a 12x12 maximum group box.
The indicator should read as technical focus evidence, not as a cursor replacement.
```

### Prompt R2 Save / Sync / Commit Evidence

```text
Create transparent pixel sprites for save and sync evidence in a quiet writing tool.
Save: two-dot short pulse, frames from visible to faded, total visual footprint under 8px wide.
Sync: three-dot step sequence, low alpha, calm progression, no spinner, no loading bar.
Style: hard pixel edges, no glow bloom, no UI panel, no text.
The result must work as tiny edge evidence while the main text remains visually dominant.
```

### Prompt R3 Error / Recovery Evidence

```text
Create transparent pixel sprites for error and recovery states.
Error: compact 2x2 red block, optional two-frame short blink, serious but not alarming.
Recovery: vertical three-dot echo, amber/halo low intensity, slow breathing sequence.
No modal, no warning triangle, no exclamation icon, no large badge.
The assets must communicate persistent technical status in a margin slot.
```

### Prompt R4 SRT Timeline Ticks

```text
Create a transparent pixel tick set for a vertical SRT writing timeline.
Include default tick, selected tick, overlap double-tick offset by 2px, jump-highlight tick.
The set must feel like a writing timeline for dialogue timing, not a video editor.
Do not include waveform, tracks, playhead handle, scissors, keyframes, filmstrip, or transport controls.
Use neutral gray for default, focus blue for selected, restrained red only for blocking overlap.
```

### Prompt R5 Writing Depth Residue

```text
Create minimal transparent pixel residue assets for writing depth feedback.
The asset should be a sparse 1px rail-side warmth pattern and a 1-2px current-line halo fragment.
It must be barely visible, calm, non-decorative, and suitable for long writing sessions.
No heatmap, no score meter, no aura, no large blue background, no emotional visualization.
Provide idle, writing, commit, recoverable, and error-compatible variants.
```

### Prompt R6 Steam / Motion Presentation Variant Assets

```text
Create transparent pixel evidence overlays for a public demo of R!line.
The overlays may be slightly more legible than product-default assets, but must remain secondary to the writing surface.
Include save pulse, SRT jump highlight, recovery echo, and export dots.
No mascot, no pixel-art theme skin, no celebratory animation, no AI character.
These assets are for marketing motion only and must not redefine the product UI.
```

## Remotion Composition Pack

Remotion requests must use local assets from `public/` through `staticFile()` and `<Img />`. Animations must be driven by `useCurrentFrame()` and `interpolate()` with explicit frame ranges. CSS transitions, CSS animations, Tailwind animation classes, remote images, API calls and generated secrets are forbidden.

| Composition ID | Size / FPS / Duration | Purpose | Inputs | Motion Spec | Output |
| --- | --- | --- | --- | --- | --- |
| `RlinePixelStateStillSet` | 1440x900 stills | 静态核验所有状态帧 | pixel assets, neutral UI mock | no animation | PNG stills for QA |
| `RlineQuietCommitLoop` | 1440x900, 30fps, 6s | 保存/同步/错误/恢复信任回路 | editor mock, save/sync/error/recovery pixels | save 0.48s pulse; sync 0.9s step; error 0.16s x2; recovery static/slow | MP4 + selected stills |
| `RlineSrtTimelineInteraction` | 1440x900, 30fps, 8s | SRT 点击跳转、0.1s snap、重叠错位 | SRT panel mock, timeline ticks | jump highlight 0.36s; no tracks/waveform; focus returns to block | MP4 + frame 0/90/180 stills |
| `RlineWritingDepthLowMotion` | 1440x900, 30fps, 6s | 写作余温低强度验证 | editor mock, depth residue pixels | alpha 0.08-0.18, decay within 1.2s | MP4 + static comparison |
| `RlineReduceMotionComparison` | 1440x900, 30fps, 9s | normal/reduced/static 三档对照 | same states in three columns or sequential scenes | reduced max 120ms fade; static no loop | MP4 + accessibility stills |
| `RlineSteamMotionVariant` | 1920x1080, 30fps, 8s | 外部展示“不中断写作” | real-feeling writing surface, transparent pixel overlays | restrained editorial timing, no product layout mutation | MP4/GIF candidate |

### Composition C1: `RlinePixelStateStillSet`

```text
Render one still per state: Focus, Save, Sync, Error, Recovery, Export, AIMargin, SRTTick, WritingDepth.
Each still must show the state in its real edge slot beside a quiet writing surface.
The current sentence, caret, line height, column width and scroll anchor must be identical across stills.
Include dark/light checks only if existing product tokens support them; do not invent themes.
```

### Composition C2: `RlineQuietCommitLoop`

```text
Scene 1: user types in the editor; body text remains fixed.
Scene 2: save evidence appears as a two-dot pulse for 480ms.
Scene 3: sync evidence uses a three-dot low-alpha step for 900ms.
Scene 4: simulated failure changes only the edge status to error.
Scene 5: recovery marker appears without modal interruption.
No toast, no celebratory state, no camera zoom, no layout shift.
```

### Composition C3: `RlineSrtTimelineInteraction`

```text
Scene 1: SRT right panel opens in a reserved/overlay task area without moving the active sentence.
Scene 2: vertical timeline tick is selected; the matching subtitle block receives focus.
Scene 3: 0.1s snap evidence appears as a restrained tick change.
Scene 4: +1s quick adjust appears only while SRT block or timeline has focus.
Scene 5: overlap shows offset double dots, not a track conflict UI.
Forbidden visuals: waveform, multi-track timeline, transport controls, draggable playhead, scissors, keyframes.
```

### Composition C4: `RlineWritingDepthLowMotion`

```text
Show continuous typing with a rail-side pixel residue that warms subtly and decays within 1200ms.
The visible writing surface remains calm: no paragraph glow, no heatmap, no score, no progress meter.
The composition must include a static-mode frame where the same information is represented without motion.
```

### Composition C5: `RlineReduceMotionComparison`

```text
Demonstrate the same Save, Sync, Error, Recovery, SRTTick and WritingDepth states in three modes.
Normal: low-intensity motion within product timing limits.
Reduced: no breathing, no looping, no repeated blink; only short fade or static swap.
Static: no animation; state is conveyed by position, shape, color and short text/ARIA equivalent.
```

### Composition C6: `RlineSteamMotionVariant`

```text
Create an 8-second public demo where the first read is a quiet writing instrument.
The motion may sequence save, SRT jump, recovery and export evidence, but the editor remains the hero.
Pixel evidence can be slightly clearer for compression, yet must stay under the product identity threshold.
No AI promise, no generated text miracle, no mascot, no pixel theme page, no dramatic intro card.
```

## Acceptance Criteria

### Product Acceptance

1. 正文不动：任一原型触发焦点、保存、同步、错误、恢复、导出、SRT tick、写作深度时，当前句 x/y、光标、行高、列宽、滚动锚点保持不变。
2. 键盘不中断：状态变化不抢焦点，不弹出阻塞层，不覆盖 `Ctrl/Cmd + A/C/X/V/Z/Y/S/F` 等基础编辑肌肉记忆。
3. 像素是证据：5 秒静态观察内可以区分错误、恢复、同步中、保存完成，但测试者不应把像素描述为主视觉对象。
4. SRT 不像剪辑软件：所有 SRT 原型只表达时间、角色、重叠、跳转、0.1s snap、+1s 微调。
5. AI 不进入 MVP 承诺：只允许 `AI margin presence` 作为未来入口存在标记，不出现生成、聊天、改写、补全文案。

### Asset QA

1. 所有 Rika 资产透明背景、精确裁切、无噪点、无模糊边缘、无多余发光。
2. 单个状态块不超过 2x2 CSS px，单个状态组不超过 12x12 CSS px。
3. 100%、125%、150%、200% 缩放下像素不糊、不漂移、不压正文。
4. 所有资产必须有 normal 与 static 可用帧；循环状态必须能停在静态可辨状态。
5. 文件命名只包含语义、状态和尺寸，不包含服务商、账号、访问凭据、临时 URL。

### Remotion QA

1. 每个 composition 至少输出关键 still，用于检查文字位置、状态位置、色彩和透明资产。
2. 动画只使用 `useCurrentFrame()`、`useVideoConfig()`、`interpolate()` 和显式 easing；不得使用 CSS transition、CSS animation 或 Tailwind animation class。
3. 本地图片使用 `public/` + `staticFile()` + `<Img />`；不得依赖远程素材或运行时 API。
4. 30fps 下所有时长与帧数可复算：480ms 约 14-15 帧，900ms 约 27 帧，360ms 约 11 帧，1200ms 约 36 帧。
5. reduce motion 与 static mode composition 必须通过人工逐帧检查：无呼吸、无闪烁、无循环、无正文位移。

## Deferred Items

- 真实调用 Rika、Remotion 渲染服务或任何外部生成 API。
- Godot 渲染重构、粒子系统、shader 化像素脊线。
- AI-as-margin 的生成、改写、聊天、自动摘要、自动补全原型。
- 完整 block graph 可视化、段落级版本轨迹、多人协作冲突 UI。
- SRT 视频预览、音频波形、多轨编辑、关键帧、素材库、自动对齐。
- DOCX/PDF/ASS/VTT 等非 MVP 格式的独立动效演示。
- 复杂主题系统、皮肤市场、像素艺术品牌页。

## Forbidden Items

- 禁止把 Rika/Remotion 资产直接放进真实主编辑 UI 当默认视觉。
- 禁止生成像素角色、mascot、贴纸、庆祝动画、装饰边框、满屏背景。
- 禁止任何会移动当前句、光标、正文列宽、行高、滚动位置的状态动画。
- 禁止成功 toast、自动弹窗、全屏加载、保存完成庆祝反馈。
- 禁止 SRT 波形、轨道、播放头拖柄、剪刀、关键帧、视频预览控件。
- 禁止 AI 作为首屏卖点、主按钮、聊天入口或正文改写按钮。
- 禁止在文档、prompt、composition props 或文件名中写入接口凭据、账号、私有 URL、远程服务凭据。
- 禁止用颜色作为唯一状态表达；错误、恢复、保存和 SRT 当前项必须有位置、形状或文本/ARIA 等辅助证据。

## Risks

| Risk | Mitigation |
| --- | --- |
| Rika 输出过于装饰化，削弱 quiet writing 定位 | prompts 明确透明、小尺寸、无角色、无装饰；所有资产进入 UI 前做裁切和真实界面 QA |
| Remotion 展示变成宣传片语言，反向影响产品默认强度 | 将 Steam variant 单列，标明只用于外部展示，不回流 MVP |
| 写作深度被误解为情绪评分或游戏化 | 只表达输入余温和系统可用性，不出现等级、分数、热力图 |
| SRT timeline 滑向剪辑软件 | 验收中禁止 waveform、轨道、playhead、关键帧，只保留写作时间线 |
| reduce motion 后状态不可见 | 每个状态必须有静态帧、文本/ARIA 等非动效证据 |
| 像素过弱导致用户不信任保存/恢复 | 保存、错误、恢复状态配合固定槽位与短文本入口，不只靠边缘点 |
| 压缩后像素素材丢失 | Steam variant 允许略增强对比，但仍不得改变产品内默认比例 |

## Dependencies

- A1 Final Main Surface Blueprint：正文不动契约、边缘状态层、右侧任务面板位置。
- A3 Final Multiformat and SRT Surface：SRT 时间轴、0.1s snap、+1s、重叠、跳转边界。
- A4 Final Tokens and Motion Decision：Cream / Graphite / Silver / Halo Cyan / Bianchi Blue token 与 motion timing。
- A5 Final Accessibility and Usability：reduce motion、static mode、键盘优先、非颜色唯一表达。
- B1 Final Pixel State Dictionary：Focus、Save、Sync、Error、Recovery、Export、AIMargin、SRTTick、WritingDepth 状态词典。

## Final Request Snippet

```text
Build only production-aid prototypes for R!line.
Primary product: Quiet Writing Instrument with Pixel Spine.
Generate and verify tiny transparent pixel evidence assets.
Compose Remotion motion tests that prove text stability, quiet commit, SRT writing timeline, low writing-depth residue, and reduce-motion fallback.
Do not call APIs in the request document.
Do not include credentials, accounts, private URLs, or service access strings.
Do not turn pixels into product identity.
```

## Self-Check

- 已包含最终建议、MVP 原型清单、Rika prompt 包、Remotion composition 包、验收标准、延期项、禁止项、风险、依赖和最终请求片段。
- 已明确不调用 API、不写访问凭据、不写账户、不写私有 URL。
- 已明确 Rika/Remotion 是生产辅助，不是产品身份。
- 已覆盖静态像素资产、动效 composition、每个原型的验收标准。
- 已纳入正文不动、键盘优先、SRT 非剪辑软件、AI margin 延期、reduce motion/static mode。
- 文档无未完成标记、临时填充内容、空章节或未决表述。
