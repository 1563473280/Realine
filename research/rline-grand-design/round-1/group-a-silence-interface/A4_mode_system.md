# R!line Grand Design Round 1 / Group A-4

## Mode System: 同一静默内核，多种文档呼吸

### 设计标题

**静默同核 Mode System**

R!line 的模式系统不应该像传统软件那样把用户带进不同“房间”。它更像一支好笔在不同纸面上的轻微姿态变化：写作、阅读、分栏、JSON、TXT、MD、SRT 都共享同一个安静底层，但每一种模式在边缘、节奏、密度和状态语言上显出差异。

核心判断：**模式不是功能入口，而是注意力姿势。**

---

### 理念理解

R!line 的第一原则是保护正在发生的句子。模式系统必须服务于这个原则，而不是展示自己有多少视图。

因此，所有模式共享四个底层审美约束：

1. **句子锚点不动**  
   无论切换写、览、分栏，正文的阅读/写作锚点都不被动画、工具栏、模式标签挤走。用户应该感觉“我还在同一个地方”。

2. **像素是状态单位，不是装饰风格**  
   Pixel 只用于表达光标、保存、同步、聚焦迁移、结构边界、错误等状态。它不承担复古气氛，不进入正文排版，不制造游戏感。

3. **界面像键盘一样可靠**  
   模式切换应该是低噪声、可预测、可撤回的。好的模式系统让用户形成肌肉记忆，而不是每次重新辨认屏幕。

4. **智能存在不占用主表面**  
   即使在 JSON 校验、SRT 时间轴、Markdown 结构提示里，系统也应该站在边缘提供帮助，不把主写作面变成助理面板。

---

### 写 / 览 / 分栏视觉差异

#### 1. 写：保护句子的窄光域

写模式是 R!line 的默认世界。页面中心是一条稳定的正文柱，宽度克制，边缘信息退到银色层级。活动句子可以拥有极低调的 Bianchi Blue 光标或一枚 1px 状态点，但不出现整行高亮、卡片阴影或呼吸背景。

视觉特征：

- 正文柱最稳定，行高、段距、正文宽度不因状态变化而移动。
- 光标是唯一明确的活动中心。
- 标题、路径、字数、保存状态在边缘低对比存在。
- 工具入口默认收起，只在键盘调用或边缘靠近时显影。
- 当前段落可以有几乎不可见的 Cream 明度差，而不是彩色底色。

写模式的心理感受：**世界变窄，句子变清楚。**

#### 2. 览：让文本自己站稳

览模式不是“漂亮阅读器”，而是把编辑冲动降到最低的审阅姿态。它保留同样的正文柱和排版气质，但移除编辑光标，让结构标记更像书页边注。

视觉特征：

- 光标消失，活动状态从“输入点”变为“阅读位置”。
- 段落、标题、列表等结构用 Graphite/Silver 的微弱层级区分。
- 页面上方和左右边距略微放松，让阅读有呼吸感。
- 注释、目录、搜索命中可以作为边缘细线或像素刻度出现。
- 不把 Markdown 渲染成博客页面，不引入大卡片、图文营销式布局。

览模式的心理感受：**世界变平，文本变完整。**

#### 3. 分栏：同一张纸的折页

分栏模式用于对照、预览、原文/译文、Markdown 源码/预览、SRT 时间/字幕、JSON 树/原文等场景。它不应该像两个应用并排，而应该像同一张纸被轻轻折成两面。

视觉特征：

- 中央分隔不是重边框，而是 Silver 的“铰链线”。
- 当前活动栏拥有一枚 Bianchi Blue 光标或边缘像素点；非活动栏降低对比，但不变灰到不可读。
- 两栏共享同一顶部路径和状态系统，避免用户误以为进入了另一个文档。
- 栏宽调整使用连续比例，不用突兀吸附；吸附点可以通过微小像素刻度提示。
- 两栏之间的同步关系用 Halo Cyan 的短暂边缘迁移表示，而不是正文飞移动画。

分栏模式的心理感受：**世界被展开，但仍是一张纸。**

---

### 文档类型差异

文档类型模式的原则是：**不同文档有不同结构重力，但不改变 R!line 的底色。**

#### TXT：无结构的安静流

TXT 是最接近 R!line 原点的模式。它不强调语法，不主动解释文本，只维护行、段、光标和保存状态。

- Cream 占比最高。
- 只保留正文、光标、最少路径信息。
- 换行、空行、尾随空格等可通过边缘像素提示，而不是在正文中铺满符号。
- 适合初稿、片段、日记、无格式长文。

#### MD：结构轻轻浮出

Markdown 模式应该避免把写作界面变成开发工具。语法标记可以被“降噪”，让文本语义优先于符号。

- `#`、`-`、`>`、反引号等标记使用 Silver，正文仍是 Graphite。
- 标题通过字号/字重的微差表达，不使用夸张标题样式。
- 链接只有在聚焦或悬停时出现 Bianchi Blue 确认色。
- 源码/预览切换应保持同一滚动位置和段落锚点。
- 分栏预览时，预览栏像“览模式”，源码栏像“写模式”，两者用同一铰链线连接。

#### JSON：结构显影而不喧哗

JSON 需要更高的信息密度，但不能把 R!line 拉向 IDE。它应该像一份静默的结构稿：层级清楚，错误明确，仍然克制。

- 使用等宽字体只服务结构，不扩散到 prose 文档。
- 花括号、逗号、冒号使用 Silver；key 使用 Graphite；值根据类型有轻微差异，但避免彩虹语法高亮。
- 当前路径可以在边缘显示为低对比 breadcrumb，例如 `root.items[3].title`。
- 缩进层级用极细 Silver 像素刻度，不使用大面积竖线网格。
- 错误位置以单点 Bianchi Blue/Graphite 断裂像素提示，再在边缘给出简短说明。

JSON 的目标不是“看起来像代码”，而是**让结构可被安静地检查**。

#### SRT：时间被放在边缘，字幕仍是句子

SRT 模式的危险是滑向视频剪辑软件。R!line 应该反过来：把时间码收在边缘，让字幕文本仍然像可写的句子。

- 每条字幕是一个轻量段落单元，时间码作为左侧 Silver rail。
- 当前字幕块拥有一枚 Bianchi Blue 帧点；播放/预览过程使用 Halo Cyan 短线沿时间 rail 移动。
- 时间码错误、重叠、空字幕使用边缘像素状态，不在文本区弹出强干扰警告。
- 分栏时可采用“时间 rail + 字幕文本”或“原字幕 + 翻译字幕”的折页结构。
- 不默认显示波形、缩略图、巨大时间轴；如需要，也应进入专门的低噪声检查层。

SRT 的目标是：**让时间服务句子，而不是让句子服从时间轴。**

#### 其它结构文本：延续同一语法

CSV、YAML、代码片段、日志等类型可以共用 JSON/SRT 的结构原则：语法标记退后，当前焦点明确，错误在边缘显影，主文本不被工具接管。

---

### 模式切换动效原则

R!line 的模式动效应该像眼睛重新对焦，而不是舞台换景。

1. **不移动正文锚点**  
   任何模式切换都不能改变当前句子、当前段落、当前字幕块、当前 JSON 节点在屏幕上的核心位置。必要的 reflow 应在切换完成前计算，动画只发生在边缘层。

2. **边缘先变，正文后变**  
   工具栏、状态 rail、分栏铰链、语法标记先以 120-180ms 的淡入/淡出完成；正文排版只做即时稳定切换，不做滑动。

3. **Halo Cyan 只表示迁移和系统工作**  
   从写到览、从源码到预览、从单栏到分栏时，可以有一条短促 Halo Cyan 像素线沿边缘划过，表示注意力迁移。它不穿过正文，不覆盖文字。

4. **Bianchi Blue 只确认主动动作**  
   用户按下快捷键、确认保存、切换成功时，Bianchi Blue 可以闪一下。系统自动变化不应频繁使用 Bianchi Blue，避免把确认色变成噪声。

5. **可被关闭或降级**  
   减少动态模式下，所有动效变成即时状态替换，只保留必要的颜色/像素差异。

---

### 如何避免用户迷路

模式越多，越需要统一的位置感。R!line 应该让用户随时回答三个问题：我在哪里？我在看什么类型？我能不能继续写？

建议机制：

- **固定的低噪声状态串**：例如 `filename.md · MD · 写`，放在边缘或顶部极小字号区域。它不抢正文，但永远可见。
- **同一套快捷键语义**：写/览/分栏都使用一致的进入、退出、切换逻辑。模式不是隐藏迷宫。
- **保留每种模式的局部位置**：从 MD 写切到 MD 览再回来，光标位置不丢；从 JSON 树切回源码，节点锚点不丢。
- **分栏始终有活动侧**：活动栏用光标、边缘像素或细 rail 提示；非活动栏绝不完全静默，否则用户不知道输入会去哪边。
- **类型变化要有明确但短暂的确认**：打开 `.srt` 时，时间 rail 出现；打开 `.json` 时，缩进刻度出现。用户通过结构差异知道类型，而不是依赖大标题。
- **退出路径稳定**：任何深层检查状态都可以回到“写”或“览”，不出现多层面板堆叠。

关键是：**让模式成为地形，不成为导航问题。**

---

### 色彩比例

整体色彩策略应保持 Cream 的主导，让 Graphite 承载内容，Silver 承载结构，Halo Cyan/Bianchi Blue 只做状态语言。

建议基础比例：

| 场景 | Cream | Graphite | Silver | Halo Cyan | Bianchi Blue |
| --- | ---: | ---: | ---: | ---: | ---: |
| 写 TXT/MD | 86-90% | 8-10% | 2-3% | <1% | <1% |
| 览 TXT/MD | 88-92% | 7-9% | 1-2% | <1% | <0.5% |
| 分栏 | 80-86% | 9-11% | 4-7% | 1-2% | <1% |
| JSON/YAML | 76-84% | 9-12% | 5-8% | 1-2% | <1% |
| SRT | 78-86% | 8-11% | 4-7% | 1-3% | <1% |

注意：

- Halo Cyan 是“正在迁移/系统工作”，不用于长期装饰。
- Bianchi Blue 是“主动确认/当前焦点”，不用于普通链接海量铺色。
- Silver 的比例在结构文档中可以提高，但不能形成网格墙。
- Graphite 必须足够稳定，不能为了柔和而牺牲长文可读性。

---

### 像素状态语言

R!line 的 pixel language 应该像标点一样小，但像标点一样可靠。

#### 基础像素词汇

- **Cursor Seed**：光标根部的 1px/2px Bianchi Blue 点，表示可输入。
- **Rail Tick**：边缘 Silver 刻度，表示段落、字幕块、JSON 层级或搜索命中。
- **Save Bead**：文件名旁一枚微小像素点，Graphite 表示稳定，Halo Cyan 表示同步中，Bianchi Blue 一闪表示确认保存。
- **Focus Hinge**：分栏中线上的短像素段，表示当前活动栏和同步关系。
- **Error Notch**：边缘的断裂像素，提示错误但不打断正文。
- **Process Thread**：Halo Cyan 的短线沿边缘移动，表示系统正在解析、同步、生成预览或校验。

#### 状态规则

- Idle：无动画，只有必要的静态 rail。
- Focus：Bianchi Blue 出现在光标或活动栏边缘，不扩散。
- Processing：Halo Cyan 在边缘移动，不进入正文。
- Saved：Bianchi Blue 短闪后回到 Graphite/Silver。
- Warning：Silver rail 出现轻微断点，等待用户主动查看。
- Error：Graphite/Silver 断点转为 Bianchi Blue 小 notch；错误说明仍在边缘，不弹窗抢占。

像素状态语言的最大风险是变成“可爱 UI”。因此所有像素元素都应被定义为**状态标点**，而不是贴纸、徽章或奖励。

---

### 风险

1. **差异过弱，用户分不清模式**  
   如果所有模式都太安静，用户可能不知道当前是写、览还是分栏。Round 2 需要为每个模式定义最低可辨识差异，例如光标、rail、铰链线、状态串。

2. **结构文档不够实用**  
   JSON/SRT 需要精准编辑能力。过度审美化可能牺牲错误定位、层级折叠、时间码校验。必须用真实任务测试，而不是只看静态稿。

3. **SRT 滑向剪辑软件**  
   一旦引入波形、缩略图、大时间轴，R!line 会偏离 writing instrument。建议把这些作为可进入的检查层，而非默认 SRT 模式。

4. **分栏带来空间噪声**  
   分栏很容易制造双倍工具栏、双倍状态、双倍焦虑。必须坚持“同一张纸折页”的模型，只保留一个全局状态系统。

5. **颜色承担过多语义**  
   如果状态只靠颜色，低视力、色弱用户会迷路。像素形状、位置、短文本状态串必须共同承担含义。

6. **动效破坏写作锚点**  
   任何正文滑动、弹跳、重排动画都会违背 brief。动效必须限制在边缘和状态层。

---

### Round 2 推荐方向

推荐 Round 2 收敛到一个核心方向：

**“Sentence Anchor + Edge State” 模式系统**

这套方向把正文锚点作为不可侵犯的核心，把模式差异全部放到边缘、rail、铰链线、状态串和像素状态中。它最符合 R!line 的 writing instrument 定位，也能同时容纳 TXT/MD 的安静和 JSON/SRT 的结构需求。

Round 2 可具体推进：

1. **定义 3 个基础屏幕规格**  
   写模式、览模式、分栏模式，各出 MD/TXT 示例。

2. **定义 2 个结构文档规格**  
   JSON 检查态、SRT 字幕态，验证结构密度是否足够。

3. **建立模式差异矩阵**  
   横轴为写/览/分栏，纵轴为 TXT/MD/JSON/SRT，明确每格的光标、rail、状态串、动效和色彩比例。

4. **做锚点不动测试**  
   选一段文本，在写、览、分栏、预览之间切换，检查当前句子是否保持位置感。

5. **建立像素状态最小词典**  
   先限制在 6 个状态：focus、saved、syncing、warning、error、search hit。不要一开始扩张成完整 icon set。

备选方向：

- **Document Personality 模式**：让每种文档类型有更强视觉个性。优点是辨识度高，风险是破坏统一静默感。
- **Pure Instrument 模式**：所有类型几乎完全一样，只在状态串标明类型。优点是极简，风险是 JSON/SRT 不够可用。

建议不选两端，而选中间的 **Sentence Anchor + Edge State**。

---

### 可选素材请求 / Prompt

这些素材不是第一轮必须生成的 UI 主体，而是给 Round 2/3 验证像素状态语言用。所有素材都应透明背景、低饱和、极小尺寸、无角色、无游戏感。

#### Prompt 1: Cursor Seed / Focus Pixel

> Create a tiny 12-frame pixel animation strip for a quiet writing app focus cursor seed. Transparent background. A 1-2 pixel Bianchi blue point appears at the base of a graphite text cursor, gives one restrained confirmation glint, then returns to stillness. Minimal, non-retro, non-game, no mascot, no particles, no decorative background. Palette: cream, graphite, silver, halo cyan, Bianchi blue. Designed for an elegant writing instrument UI.

用途：写模式光标确认、活动栏焦点。

#### Prompt 2: Save Bead / Sync State

> Create a small 16x16 pixel UI state animation for save and sync feedback in a quiet writing instrument. Transparent background. A graphite/silver bead shifts briefly into halo cyan while syncing, then gives a single Bianchi blue confirmation pixel and settles back to graphite. No arcade style, no glow burst, no icons, no text, no mascot. Extremely restrained and premium.

用途：文件名旁保存/同步状态。

#### Prompt 3: Split Hinge / Focus Migration

> Create a narrow horizontal pixel animation strip for a split-pane hinge in a minimal writing app. Transparent background. A silver 1px hinge line receives a short halo cyan thread moving from left pane to right pane, then fades back to silver. No movement across body text, no grid, no retro game mood, no decorative particles. Quiet, precise, instrument-like.

用途：分栏切换、源码/预览焦点迁移。

#### Prompt 4: SRT Time Rail Tick

> Create tiny pixel rail tick assets for subtitle editing in a quiet writing app. Transparent background. Silver time ticks with one active Bianchi blue frame point and one halo cyan playback-progress variant. Minimal, legible at small size, no waveform, no video editor chrome, no game UI. Palette limited to cream, graphite, silver, halo cyan, Bianchi blue.

用途：SRT 时间 rail、当前字幕块、播放位置。

---

### 一句话总结

R!line 的模式系统应该让用户感觉：**我没有离开这句话，只是换了一种看见它的方式。**
