# B2 Writing Depth Animation Spec / 写作深度动画规格

## 设计决策摘要

Writing Depth 不是奖励动画，也不是把写作者“带入某个模式”的戏剧效果。它只是从真实输入节奏中推导出当前写作深度，并用正文外缘的像素、界面色彩占比和边缘层透明度，轻轻证明 R!line 正在保护连续性。

本规格采用五个决策：

1. 正文不动：正文版心、字号、行高、段距、滚动位置、选择区、IME 候选和 caret 几何都不得因写作深度变化而移动、缩放、变色或重排。
2. 停笔不是离开：无输入只进入 Micro Pause、Thinking Pause、Afterglow 或 Return；只有失焦、切换文档、窗口隐藏或显式离开才进入 Away。
3. 深度来自边缘退场：写得越深，主界面越少显影，Pixel Spine 越稳定，动态越少。深写不是更炫，而是更安静。
4. 色彩比例服务注意力：Cream / Ink / Neutral / Pixel Accent 的比例随主界面、览、写、深写阶段变化，但正文文字变量保持不变。
5. 减少动态可关闭：用户可关闭写作深度动画；系统 `prefers-reduced-motion` 默认启用低动态路径，且不损失状态可理解性。

## 输入 / 停笔状态机

写作深度状态机只读取输入节奏、焦点状态和显式模式切换，不读取正文语义，也不把字数当作生产力评分。

| 状态 | 进入条件 | 视觉行为 | 退出条件 | 约束 |
| --- | --- | --- | --- | --- |
| S0 Silence / 静默 | 编辑器聚焦但无活跃输入；或 Return 完成后仍停留在文档内 | 无写作深度动画；L1 焦点 bit 可静态存在；L2 仅显示真实系统状态 | 首次 committed input 进入 Wake；失焦进入 Away | 不是空白、不是离开，只是安静待写 |
| S1 Wake / 起笔 | Silence、Return 或 Away 恢复聚焦后出现 committed input | L1 焦点 bit 180 ms 淡入；L2 Pixel Spine 接收一次 2 帧阶梯亮起；工具栏 alpha 轻降 | 达到 Flow 阈值进入 Flow；停止输入超过 2.5 s 进入 Thinking Pause | 不移动 caret，不跟随每个字跳动 |
| S2 Flow / 连续写 | 6 s 内至少 4 次 committed input，或 10 s 内至少 12 个提交字符 | 边缘 chrome 降低 10%-18% alpha；保存/同步 bit 只在 L2 显示；Pixel Accent 总面积受限 | 连续写满 24 s 且达到深写阈值进入 Deep Write；停笔 2.5 s 进入 Thinking Pause | Flow 不显示进度条，不给用户“正在表现好”的反馈 |
| S3 Deep Write / 深写 | Flow 持续 24 s 以上，且最近 30 s 至少 60 个提交字符或 5 次结构性编辑；停顿 gap 中位数低于 3.2 s | 主界面 chrome 退到最低；L2 状态静态化；只保留当前焦点和必要信任状态 | 无输入 7 s 进入 Afterglow；显式模式切换进入目标模式但版心不动 | 深写阶段动态更少，不是更强 |
| S4 Micro Pause / 微停 | Flow 或 Deep Write 中无 committed input 0.6-2.5 s | 保持上一深度状态；不播放恢复动画；保存可在 L2 静默发生 | 输入恢复回到原状态；超过 2.5 s 进入 Thinking Pause | 微停视为思考和呼吸 |
| S5 Thinking Pause / 思考停笔 | 无 committed input 2.5-7 s，编辑器仍聚焦 | 维持 Flow/Deep 的色彩比例；动态冻结为静态 bit | 输入恢复时 120-240 ms 回到原深度；超过 7 s 进入 Afterglow | 停笔不是离开，禁止界面“弹回来” |
| S6 Afterglow / 余温 | Flow 或 Deep Write 后无输入 7-45 s，仍聚焦同一文档 | 保留最后深度 12 s；之后 edge alpha 用 900 ms 慢慢降低；焦点 bit 静态 | 输入恢复时直接回到 Flow；超过 45 s 进入 Return | 这是停笔恢复的核心状态 |
| S7 Return / 回落 | Afterglow 后无输入 45-180 s，仍聚焦同一文档 | Chrome 以 1200 ms 回到主界面比例；L2 只留真实待处理状态 | 输入恢复进入 Wake，但跳过夸张起笔；超过 180 s 回到 Silence | Return 是回到安静，不是判定用户离开 |
| S8 Away / 离开 | 编辑器失焦、切换文档、窗口隐藏、进入系统对话框或用户显式离开 | 写作深度冻结并在 300 ms 内降为静态；系统状态继续按 B1 规则显示 | 聚焦同一文档并输入后进入 Wake；仅聚焦不输入保持 Silence | Away 与停笔分离，不能由计时器单独触发 |

### 状态转移规则

- Committed input 包括文字提交、删除、换行、粘贴、Markdown 结构编辑、SRT 时间文本提交；不包括纯鼠标悬停、滚轮、窗口 resize。
- 光标移动、选择文本、撤销、重做、输入法 composition 进行中都保持当前深度，但不增加深度分数。
- 粘贴超过 240 字只触发 Wake，不直接进入 Deep Write，避免把导入内容误判为连续写作。
- 模式切换到 览、写、分栏、SRT 时保留同一文档的停笔状态；切换本身不得让正文重排。
- 保存、同步、导出、AI margin、SRT tick 使用 B1 状态矩阵；它们可以叠加到写作深度层，但不得反向驱动深度状态。

## 时间阈值

| 阈值 | 数值 | 用途 | 降级规则 |
| --- | --- | --- | --- |
| 输入合并窗口 | 120 ms | 合并快速键入、输入法提交和重复删除，避免每键触发动画 | 低性能设备可升至 180 ms |
| Wake 动画 | 180 ms | 焦点 bit 淡入和 L2 轻亮 | 减少动态时改为立即静态显示 |
| Flow 判定 | 6 s / 4 次输入，或 10 s / 12 字符 | 判断已进入连续写 | 粘贴不计入字数阈值 |
| 微停区间 | 0.6-2.5 s | 视作自然停顿，不退出写作状态 | 不播放任何反向动画 |
| 思考停笔区间 | 2.5-7 s | 保持上一深度，冻结动态 | 输入恢复只做 120-240 ms alpha 回归 |
| Deep Write 判定 | Flow 24 s + 最近 30 s 达到写作量阈值 | 进入更安静的深写 | 不显示进度，不提示达成 |
| Afterglow 起点 | 7 s 无输入 | 停笔后保留余温 | 不视为离开 |
| Afterglow 保持 | 12 s | 深写余温不立即消退 | 减少动态时保持静态比例 |
| Return 起点 | 45 s 无输入 | 缓慢回到主界面比例 | 仍不视为离开 |
| Silence 回落 | 180 s 无输入且仍聚焦 | 回到安静待写 | 保留焦点和真实系统状态 |
| Away 判定 | 失焦 / 切文档 / 窗口隐藏 / 显式离开 | 与停笔分离 | 不能由无输入时长单独触发 |

## 颜色比例路径

颜色比例按可见 viewport 面积估算，用于约束主界面整体观感，不要求运行时逐像素计算。正文文字使用固定 Ink 变量，不随深度改变；比例变化主要来自 chrome 透明度、边缘状态层、Pixel Accent 的出现和退场。

| 阶段 | Cream Surface | Body Ink | Neutral Chrome | Pixel Accent | 用途 |
| --- | ---: | ---: | ---: | ---: | --- |
| 主界面 | 87%-90% | 7.5%-9.5% | 2.0%-3.0% | <=0.5% | 打开即写，边缘可见但不喧宾夺主 |
| 览 | 85%-88% | 10%-12% | 1.5%-2.5% | <=0.3% | 阅读和浏览时文字密度略高，像素退到状态证明 |
| 写 | 89%-92% | 7.5%-9.5% | 0.8%-1.6% | <=0.4% | 写作时 chrome 变淡，焦点和保存只在边缘 |
| 深写 | 92%-94% | 6.5%-8.0% | 0.2%-0.8% | <=0.15% | 深写时动态和颜色最少，系统存在被压缩到最小证据 |

### 语义色限制

- Ink Blue `#2F5F86`：只用于焦点、当前行外缘和少量深度证据，alpha 35%-55%。
- Halo Cyan / Time Cyan：只用于同步和 SRT 时间相关状态；写作深度不得使用大面积 cyan。
- Moss Green、Warm Amber、Error Red、Margin Violet 遵循 B1 状态矩阵，不随写作深度增艳。
- 深写阶段不是把正文变深；它是减少 Neutral Chrome 和 Pixel Accent，让固定正文 Ink 成为最稳定的视觉中心。
- 若用户选择高对比主题，比例关系保持，颜色变量可替换为更高对比版本。

## 动画规格

| 动画 | 触发 | 属性 | 时长 / 帧数 | easing | 备注 |
| --- | --- | --- | --- | --- | --- |
| Wake Bit In | Silence/Return 后首次输入 | L1 bit opacity 0 -> 0.55；可选 1 px edge-in step | 180 ms；24 fps 约 4 帧，60 fps 约 11 帧 | `steps(2, end)` + opacity linear | 不接触文字盒 |
| Flow Settle | 进入 Flow | chrome alpha 降低 10%-18%；L2 spine alpha 固定到 0.42-0.55 | 420 ms | `cubic-bezier(0.2, 0, 0, 1)` | 不逐字播放 |
| Deep Quiet | 进入 Deep Write | Neutral Chrome 继续降低；循环状态改静态；Pixel Accent 面积收缩 | 720 ms | `cubic-bezier(0.16, 1, 0.3, 1)` | 写越深，动越少 |
| Pause Freeze | Micro/Thinking Pause | 所有写作深度动画冻结，保留当前 alpha | 立即 | none | 停笔不是回退 |
| Afterglow Hold | 进入 Afterglow | 保留最后深度色彩比例 | 12 s | none | 允许保存 bit 按 B1 出现 |
| Afterglow Fade | Afterglow 保持后 | edge alpha 轻降，chrome 不立刻回满 | 900 ms | `cubic-bezier(0.2, 0, 0, 1)` | 不改变正文 |
| Return Restore | 45 s 无输入 | chrome 回到主界面比例；L1 焦点 bit 降为静态 | 1200 ms | `cubic-bezier(0.22, 1, 0.36, 1)` | 仍然是文档内状态 |
| Resume Warm | Afterglow/Return 中恢复输入 | edge alpha 恢复到 Flow 或 Deep 的最近安全值 | 120-240 ms | opacity linear | 不重播完整 Wake |

所有动画必须只作用于 edge layer、Pixel Spine、toolbar/status chrome 的 `opacity` 或整数像素 `transform`。禁止在 input event 中驱动 layout、scroll、font-size、line-height、letter-spacing、contenteditable DOM 结构或正文色值。

## 哪些元素可动 / 不可动

### 可动元素

- L1 当前行外侧焦点 bit：仅 opacity，或在行变化时整数 1 px 阶梯移动；不得每次输入跳动。
- L2 Pixel Spine：状态 bit 的 opacity、2-3 帧阶梯、短时静态切换。
- 标题栏 / 工具栏 / 状态栏 chrome：只允许整体透明度变化，不挤压文本。
- 模式标识旁的小 bit：写、览、SRT、分栏切换后 600 ms 内淡出。
- 保存、同步、导出、错误、恢复等真实系统状态：遵循 B1 的时长、位置和优先级。

### 不可动元素

- 正文版心宽度、左右边距、段落宽度、行高、段距、字号、字重、letter spacing。
- 正文文字颜色、当前句子颜色、当前段落背景、选择区样式、caret 尺寸和闪烁规则。
- 滚动位置、当前光标逻辑位置、撤销栈、输入法候选窗口、拼音 composition 文本。
- 因模式切换而改变的正文行盒；写 / 览 / 深写不得让同一段落换行。
- 中心弹窗、全屏遮罩、背景扫描线、庆祝动画、角色化 companion、AI 头像。

## Remotion 原型验证项

Remotion 原型只验证运动阈值和可感知边界，不生成最终 UI 资产。建议建立四个透明背景 scene：`WakeToFlow`、`FlowToDeep`、`PauseAfterglowReturn`、`ReducedMotionStatic`。

| 验证项 | 必测内容 | 合格标准 |
| --- | --- | --- |
| 固定正文层 | 对正文区域建立 mask，比较每帧 bounding box 与像素差异 | 正文 mask 位移为 0；无字号、行高、换行变化 |
| 帧数与时长 | 24 fps 与 60 fps 分别输出 180 ms、420 ms、720 ms、900 ms、1200 ms 动画 | 帧数与目标时长误差不超过 1 帧 |
| alpha 阈值 | L1 bit 0.35/0.45/0.55，L2 spine 0.40/0.50/0.60，chrome 退场 10%/18%/28% | 0.55 以内可感知但不抢正文；深写 chrome 退场不影响可用 |
| easing 对比 | `steps(2,end)`、linear opacity、两种 cubic-bezier | bit 保持像素硬边；无弹性、无 overshoot |
| 非重叠距离 | L1 bit 距文字 ink 6/8/10 px；L2 spine 距正文 18/24/28 px | 最小 6 px 不触碰文字；推荐 L2 24 px |
| 停笔恢复 | 20 s 输入、8 s 停笔、12 s 余温、45 s 回落、恢复输入 | 停笔期间不误判 Away；恢复输入不重播完整 Wake |
| 色彩比例 | 对主界面 / 览 / 写 / 深写输出静帧比例 overlay | Pixel Accent 深写 <=0.15%，主界面 <=0.5% |
| 减少动态 | 同一序列关闭 transform、闪烁和循环，只保留静态 bit / 文本等价 | 状态仍可理解；正文仍不动 |

不得调用外部 API，不得写入任何凭据，不得把 Remotion 验证素材当作主编辑区最终视觉。

## 性能预算

- 输入路径预算：每次 input/composition/delete 处理写作深度的同步工作不超过 1 ms；超过时跳过动画更新，不能拖慢输入。
- 帧预算：60 fps 下写作深度动画自身 JS 开销不超过 0.5 ms/frame；优先使用 CSS transition、CSS variables 和 compositor-friendly opacity/transform。
- 布局预算：写作深度更新不得触发正文 reflow；每次状态切换 layout shift 必须为 0。
- DOM 预算：同时可见的 depth/status bit 不超过 24 个；L1 同时最多 1 组，L2 同时最多 4 个状态槽。
- 循环预算：处理中状态循环频率不超过 1 Hz，连续超过 6 s 后降级为静态等待 bit。
- 资源预算：运行时 bit sprite 总量建议小于 64 KB；透明 PNG / sprite sheet 必须预裁切，避免输入时解码。
- 计时预算：深度分数可用 250 ms 节流更新；视觉状态更新用 requestAnimationFrame 合并，不在每个 keydown 上直接写 DOM。
- 电量预算：窗口隐藏、失焦或系统省电模式下暂停所有非必要动画，仅保留状态数据。

## 可访问性与减少动态

- 用户设置中提供三档：`Full Motion`、`Reduced Motion`、`Static State`。系统检测到 `prefers-reduced-motion` 时默认进入 `Reduced Motion`，用户可以改为 `Static State` 或手动恢复完整动态。
- `Reduced Motion` 移除位移、闪烁、循环，只保留 opacity 变化；`Static State` 连 opacity transition 也关闭，使用静态 bit 和状态栏文字。
- 颜色不是唯一语义来源：Flow、Deep、Afterglow、Return 需要通过位置、数量、alpha 和状态栏文本等价共同表达。
- 屏幕阅读器不播报写作深度每次变化；只在用户打开状态脊线、恢复入口或显式查询时读出“正在写作”“深写余温”“已回到静默”等简短状态。
- 键盘用户可通过命令访问：`Show Writing State`、`Toggle Writing Depth Motion`、`Set Static State`。
- 焦点 bit 不替代系统 caret；辅助技术焦点、IME 候选、文本选择优先级始终高于写作深度层。
- 禁止高频闪烁；任何一次提醒闪烁总长不超过 900 ms，且错误、恢复风险随后变成稳定入口。

## 风险

- 如果深写被用户读成“生产力评分”，会制造压力。规格中不显示分数、进度、成就或连续写作计时。
- 如果停笔后界面过快回弹，用户会感觉被催促继续写。Afterglow 和 Return 必须保留“还在文档里”的语义。
- 如果颜色比例被执行成正文变色，会破坏肌肉记忆。正文 Ink 变量必须固定，深度只改变边缘和 chrome。
- 如果 Pixel Accent 面积过大，Version B 会从状态语法滑向科技展示。深写阶段尤其要把 accent 压低。
- 如果动画绑定输入事件太紧，会把卡顿变成信任问题。实现应允许丢动画帧，不能丢输入。
- 如果减少动态后没有文本等价，状态会不可访问。静态模式必须保留状态栏、tooltip 或命令面板读数。
- 如果 Away 由无输入计时触发，会误判思考。Away 只能由焦点、窗口或显式导航事件触发。

## 推进 Version A/B 的说明

- Version A 路径：主界面、览、写、深写都共享同一正文内核，同一段落在任何阶段不换行、不移位。写作越深，界面越少显影；停笔后保留余温；正文永远不被动画、保存、同步或模式切换推开。

- Version B 路径：Pixel Spine 接收输入节奏产生的状态，但不主导输入。B2 为 B1 状态矩阵补上时间阈值、暂停恢复、颜色比例和动画可访问性；像素不成为主题，不进入正文，不拟人化，也不把深写做成表演。

- 融合判断：Round 2 可以把 A/B 合并为“Quiet Writing Instrument with Pixel Spine”，前提是所有深度动画默认克制、可关闭、可测量，并且任何状态都不能改变正文。不建议把 Version B 独立扩展成 cinematic pixel-state build；若需要展示性版本，应只用于 Remotion 验证或 Steam 素材，不进入默认产品体验。

## Round 3 推荐

Round 3 推荐制作一个 fused interactive prototype，验证三组任务：

1. 90 秒连续写作：从 Silence 到 Flow 再到 Deep Write，保存和同步出现但不打断输入。
2. 停笔恢复：深写后停笔 8 s、20 s、60 s、180 s，再分别恢复输入，确认不会误判离开，也不会重播完整起笔动画。
3. 模式穿越：在写 / 览 / SRT / 分栏之间切换，同一正文段落的版心、换行、caret 逻辑位置保持不变。

验收指标建议：正文 mask 位移 0、layout shift 0、输入处理不超过 1 ms、Pixel Accent 面积符合比例、减少动态和静态模式均可完成同一任务。

## 可选 Rika / Remotion 请求

Rika 可选请求：探索 64x64 或 128x128 透明背景 pixel-state sprite 候选，仅限抽象 bit、edge spark、spine pulse、afterglow residue。不要生成角色、宠物、头像、背景、像素字体或大面积 glow。所有候选必须可裁切成 1x1、2x2、3x3 运行时 bit。

Remotion 可选请求：输出透明背景的写作深度验证片段，包含 Wake、Flow、Deep Write、Afterglow、Return、Reduced Motion、Static State 七段；每段标注帧率、帧数、alpha、easing、边距、正文 mask。Remotion 只做验证，不调用外部 API，不携带任何凭据。

## 自检

- 已包含标题、设计决策摘要、输入 / 停笔状态机、时间阈值、颜色比例路径、可动 / 不可动元素、Remotion 原型验证项、性能预算、可访问性与减少动态、风险、推进 Version A/B、Round 3 推荐、可选 Rika/Remotion 请求。
- 明确保护正文不动：版心、换行、行高、字号、滚动、caret、选择区、IME 均不受写作深度动画影响。
- 明确停笔不等于离开：只有失焦、切文档、窗口隐藏或显式离开进入 Away。
- 明确减少动态和静态状态可由用户切换，且状态仍有文本等价。
- 无未完成标记、无待补项、无外部 API 调用、无凭据或秘密信息。
- 本次只写入 B2 负责文件。
