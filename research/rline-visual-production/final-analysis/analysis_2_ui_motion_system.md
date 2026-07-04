# Analysis 2: UI / Motion System Final Review

Agent: 最终复盘 Agent 2  
范围: UI / motion 系统、reduced motion、SRT snap 交互  
参考输入: A1 main writing board、A2 SRT time-writing board、B1 motion contract、B2 SRT snap thinking、B5 accessibility / reduced motion thinking  

未调用 Rika。未读取或写入任何 API key。

## 1. 最终 UI / Motion 规则

R!line 首先是写作产品。动效只用于证明一个写作、保存、恢复、SRT、导出或命令事件已经发生，不能成为界面的主角。

当前句子和当前 SRT block 是保护区。任何状态变化都不能覆盖、推开、模糊、压暗、缩放、重排、改字重或改行高，也不能把像素 token 放到文字字形上。

所有状态证据只出现在事件边缘:

- caret margin edge: focus 和 writing-depth wake 证据，距离 caret 侧边 `4-8 px`。
- right state spine: writing depth、save、rest、export ready、本地状态 cell。
- bottom recovery gutter: recovery available 和 restore complete。
- SRT timing edge: snap notch、boundary bead、time nudge trace、active block edge proof。
- fixed command rail / prompt strip: command layer 的进入和退出。

全系统坚持 `0 px layout shift`。writing column、active baseline、caret zone、page chrome、right spine、recovery gutter、timeline lanes、command anchors 在 idle、typing、saved、recovered、snapped、exported、command states 之间坐标不变。

像素是 evidence，不是装饰。cyan 只证明当前事件；blue 只用于 cursor awakening 和 deep-flow evidence；amber 只用于 conflict，并且必须有不同形状；graphite / silver 承担安静的结构与基础状态。任何状态含义都不能只靠颜色表达。

动效必须一次性完成并安静 settle:

- routine proof: `120-240 ms`，之后进入静态 settle。
- SRT snap lock: `100-160 ms`，之后保留静态 notch / bead。
- recovery path: `300-500 ms`，之后保留静态 thread。
- command layer in: `120-200 ms`；out: 约 `120 ms`。
- focus entry: instant 或 `120-160 ms` opacity settle。
- easing: proof 使用 `out-quad`；只有 SRT tick 对齐可使用 `linear`。
- 禁止 spring overshoot、bounce、ambient loop、recurring pulse。

Reduced motion 不是删掉状态，而是在同一事件边缘直接显示最终静态 token。该模式下不允许 transform、travel、shimmer、pulse、looping opacity 或 camera-like movement。

## 2. 应该实现的动效

只实现这些边缘绑定、一次性 proof:

| Event | Allowed motion | Settled state |
| --- | --- | --- |
| Writing focus / sentence wake | caret margin edge 的非对称 side-pixel 通过 opacity 或固定尺寸 reveal 出现 | wake token 保留 `400-800 ms` |
| Flow / deep flow | fixed state spine 或 line node 上的 cyan / blue evidence 做 opacity 变化 | static node 保留 `600-1200 ms` |
| Autosave / capture commit | cyan dot 加入 graphite / silver spine cell | saved cell 保留 `600-1200 ms` |
| Recovery available | preallocated bottom gutter 中出现 lead pixel / thread | recoverable thread 保留 `800-1600 ms` |
| Recovery complete | bottom thread 接回 settled state，cyan 回落为 silver / graphite | joined thread 保留 `800-1600 ms` |
| SRT nudge | focused edge 按模型时间移动，可在 timing edge 出现短 trace | 更新后的 edge position |
| SRT snap | notch、clamp 或 two-pixel bead 锁到 boundary tick | snap token 保留 `400-800 ms` |
| Export ready | fixed right-gutter bracket 中出现 terminal cyan pixel | static export bracket |
| Command layer | fixed rail / prompt strip 的 opacity + 可选 `1 px` edge reveal | command surface 静态保持直到命令结束 |

## 3. 硬禁动效

以下任一情况直接 reject:

- 任意超过 `0 px` 的 layout shift。
- 像素 token 覆盖 active sentence glyphs 或 subtitle text。
- save、recovery、export、command modal 覆盖写作行。
- chat-like panel、marketing hero 行为、notification badge、video-editor HUD metaphor。
- wallpaper pixels、sparkles、confetti、scanlines、checkerboards、shimmer、glow loop、装饰性 ambient motion。
- constant pulse、opacity cycling、repeated flashing，或 routine state change 超过三个 visible proof frames。
- crosshair cursor、reticle、debug axis、target mark。
- blue 出现在 cursor awakening / deep-flow evidence 之外。
- color-only 状态表达，尤其是 cyan-only snap/save 或 amber-only conflict。
- hover-only focus。
- reduced-motion fallback 仍然 transform、travel、pulse、shimmer 或 looping opacity。
- SRT snap mark 离开 active edge、进入 subtitle text，或表现成 transport control。
- 任何让文字短暂变难读的动效，即使 token 本身好看也不通过。

## 4. 工程实现建议

用小型有限状态机管理，不要用零散 animation flags。建议拆成以下 state domains:

```ts
type WritingDepth = "idle" | "sentence" | "flow" | "deepFlow" | "rest";
type SaveState = "idle" | "saving" | "saved";
type RecoveryState = "none" | "available" | "restoring" | "complete";
type SrtSnapState = "idle" | "nudge_0_1" | "rapid_plus_1" | "snap_locked" | "next_press_release" | "overlap_offset";
type ExportState = "idle" | "ready" | "exporting" | "done";
type CommandState = "closed" | "opening" | "open" | "closing";
```

每次状态变化先进入 timed `proof` phase，然后 settle 为静态 token。新的事件、blur、route change、block selection change 都要取消旧 timer，避免旧动效回写。

建议固定分层:

- Main writing surface layer: 只放文本，不放进入 glyph bounds 的动画 token。
- Edge evidence layer: 用 absolute-positioned tokens 绑定 caret edge、state spine、recovery gutter、timeline edge、command rail。
- Timeline layer: block 位置由 time data 计算；时间变化只改变 timeline block extent，不影响页面 chrome。
- Focus layer: focus outline 在文字或 block edge 外侧，坐标稳定。

实现 `0 layout shift` 的工程约束:

- 在 base layout 中预留 right spine、bottom recovery gutter、SRT timing edge、export gutter、command rail。
- 不把 banner、toast、variable-height row 插入正常文档流。
- 优先使用 opacity、border-color、background-color、固定尺寸 clip / reveal。
- active sentence 的 line-height、paragraph width、font weight、caret metrics 必须不变。
- 动效开始后不要再测量文字来决定布局；几何信息应来自状态和缓存 anchor。

Reduced motion 实现:

- 同时支持 CSS `@media (prefers-reduced-motion: reduce)` 和产品内 runtime setting。
- proof duration 置为 `0 ms`，直接渲染最终静态 token。
- 移除 trace、travel、shimmer、transform、looping opacity。
- focus outline 保持可见且静态。

Accessibility gate:

- cream 背景上的普通 UI text 目标至少 `4.5:1` contrast。
- 大号 label 和 state caption 至少 `3:1`。
- non-text evidence、focus outline、timing notch、active edge 至少 `3:1`。
- keyboard focus 使用稳定 `2 px` graphite outline，可加 `1 px` cyan inner / side edge，且必须在文字外侧。
- 每个 cue 在 grayscale 或 color-blind simulation 下仍要能通过位置和形状理解。

## 5. SRT Snap 最终规范

SRT 是带时间的写作表面，不是剪辑室。当前 block 保持在中心写作面优先，右侧 timeline 是 role / time margin。

状态机:

1. `idle`: selected block 和 focused edge 稳定。
2. `nudge_0_1`: 单次 left / right key press 将 focused edge 精确移动 `0.1s`。
3. `rapid_plus_1`: 快速重复输入把可见移动压缩为同一 focused edge 上清晰的 `+1s` step。
4. `snap_locked`: focused edge 到达邻近 boundary 时停止，boundary tick 上出现静态 snap notch / bead。
5. `next_press_release`: 下一个离散 key press 释放 lock，并继续越过 boundary。
6. `overlap_offset`: release 后若发生 block overlap，active block 保持最前；邻近 block 向 down/right offset 并降低 opacity。

Keyboard rules:

- left / right 调整当前 focused start 或 end edge，每次 `0.1s`。
- fast repeat 可升级为 `+1s`；工程建议阈值为 key repeat 或约 `300-450 ms` 内多次同方向按键。
- 按住同一个 key 不能穿过 snap boundary。到边界后必须等待新的离散 key-down 才能 release。
- snap lock 不夺取 focus，用户仍停留在同一个 SRT block，可以继续写作。

Visual snap rules:

- snap token 必须贴住 focused timing edge，并与 boundary tick 对齐。
- token 形状使用 notch、clamp 或 two-pixel bead，不是漂浮 cyan flash。
- subtitle text 不闪烁、不变色、不移动、不缩放、不添加装饰像素。
- timeline 可以显示短促本地 trace 作为 nudge proof，但必须 settle 为静态 edge。
- active block 始终视觉最前；邻近 block 只能在 timeline layer 内降低对比并错位。

Pointer / timeline rules:

- 点击 timeline block 会选中该 block，并让左侧 writing panel 返回对应 role / block。
- timeline selection 是 navigation evidence，不是 modal。
- role lanes 保持可见且坐标稳定；lane colors 只是局部身份标记，不是主状态 cue。

Reduced-motion SRT behavior:

- 立即渲染最终 edge position 和静态 snap notch / bead。
- 省略 trace 和 travel。
- 通过形状、位置和可选 compact time text 保留 boundary lock 信息。

QA pass condition: 用户必须在没有 layout shift、没有 color-only cue、没有 video-editor metaphor 的前提下，看懂 current block、focused edge、`0.1s` nudge、`+1s` fast step、snap lock、next-press release 和 overlap handling。
