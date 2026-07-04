# A2 Typography, Color Tokens, Read/View/Write Modes Spec

## 1. 设计决策摘要

A2 的核心判断：R!line 的文字层必须比界面更深，界面必须比像素更稳。正文是用户正在发生的句子，不能因为保存、同步、AI、模式切换、写作深度动画或状态反馈发生位移、换行、字号变化、行高变化、字重跳变。

本规格把 Version A 的“静默写作器具”落实为稳定版心、稳定字体、稳定模式差异；把 Version B 的“像素状态脊线”压缩为边缘色彩和状态文字，而不是主题皮肤。Cream 是世界，Graphite 是正文，Silver 是结构，Halo Cyan 是短暂技术证据，Bianchi Blue 是确认、流动和可恢复的行动状态。

设计原则：

- 用户输入的正文永远使用 Graphite 系列，不随写作状态变色。
- 写作状态颜色可以从浅到深，但只能作用于边缘脊线、状态文字、选择色、时间 tick 和轻量焦点，不改变正文排版。
- 写 / 览 / 分栏是注意力姿势，不是三套排版系统。
- MD / TXT / JSON / SRT 共享同一个静默内核，但每种文本保留自己的硬边界。

## 2. 颜色 Token 与使用比例

### 2.1 基础 Token

| Token | Hex | 语义 | 允许使用位置 |
| --- | --- | --- | --- |
| `color.cream.canvas` | `#FBF7EE` | 主世界背景 | 应用背景、编辑器外场、空白页 |
| `color.cream.paper` | `#FFFDF7` | 正文承载面 | 主编辑层、文本选择后的底色基准 |
| `color.cream.well` | `#F4EFE3` | 次级浅槽 | 代码块、JSON 行 hover、SRT cue 背景 |
| `color.cream.edge` | `#E8DECE` | 暖边界 | 分栏间隔、滚动边缘阴影 |
| `color.graphite.950` | `#171A18` | 最高正文权重 | H1、当前句强焦点、不可忽略状态 |
| `color.graphite.900` | `#232826` | 标准正文 | 段落、标题、JSON 值、SRT 字幕正文 |
| `color.graphite.800` | `#343B38` | 稳定次正文 | H2/H3、代码正文、状态主文字 |
| `color.graphite.700` | `#505B56` | 可读辅助文字 | 行号、弱说明、非焦点面板标题 |
| `color.silver.text` | `#716D65` | 可读低声文字 | 状态文字、时间码、只读提示 |
| `color.silver.mark` | `#8F8A80` | 装饰性低声文字 | Markdown 标记、JSON 标点、不可单独承载信息 |
| `color.silver.rule` | `#B8B1A5` | 结构线 | hairline、分栏规则线、SRT tick |
| `color.silver.hairline` | `#D3CBC0` | 静默边线 | 默认脊线、非活动焦点框 |
| `color.silver.ghost` | `#E3DDD3` | 悬停前痕迹 | 禁用态、保留占位、浅背景层 |
| `color.haloCyan.edgeWeak` | `#B8F7FA` | 最浅唤醒 | 首键、同步开始、短暂边缘光 |
| `color.haloCyan.edge` | `#77E8F0` | 技术在场 | 处理中、SRT 时间 tick、边缘状态 |
| `color.haloCyan.text` | `#0D6E7A` | 可读技术文字 | 需要读出的同步 / 处理中状态 |
| `color.bianchi.edge` | `#7BD6DE` | 流动边缘 | Flow、保存确认、当前 cue 边线 |
| `color.bianchi.commit` | `#2E93A5` | 行动确认 | selection、commit pulse、活动 split link |
| `color.bianchi.text` | `#156172` | 可读行动文字 | 保存完成、可恢复、当前定位状态 |

### 2.2 CSS 变量建议

```css
:root {
  --rl-cream-canvas: #fbf7ee;
  --rl-cream-paper: #fffdf7;
  --rl-cream-well: #f4efe3;
  --rl-cream-edge: #e8dece;

  --rl-graphite-950: #171a18;
  --rl-graphite-900: #232826;
  --rl-graphite-800: #343b38;
  --rl-graphite-700: #505b56;

  --rl-silver-text: #716d65;
  --rl-silver-mark: #8f8a80;
  --rl-silver-rule: #b8b1a5;
  --rl-silver-hairline: #d3cbc0;
  --rl-silver-ghost: #e3ddd3;

  --rl-halo-cyan-edge-weak: #b8f7fa;
  --rl-halo-cyan-edge: #77e8f0;
  --rl-halo-cyan-text: #0d6e7a;

  --rl-bianchi-edge: #7bd6de;
  --rl-bianchi-commit: #2e93a5;
  --rl-bianchi-text: #156172;
}
```

### 2.3 使用比例

| 场景 | Cream | Graphite | Silver | Halo Cyan | Bianchi Blue |
| --- | ---: | ---: | ---: | ---: | ---: |
| 默认写作静默态 | 86-90% | 8-10% | 2-4% | 0-0.4% | 0-0.4% |
| 连续输入 Flow | 84-88% | 9-12% | 2-4% | 0.3-0.8% | 0.6-1.4% |
| 处理中 / 同步 | 84-89% | 8-11% | 2-4% | 0.6-1.2% | 0-0.6% |
| 保存完成 / 可恢复 | 84-89% | 8-11% | 2-4% | 0-0.6% | 0.8-1.6% |
| 冲突 / 错误可恢复 | 83-88% | 9-12% | 2-4% | 0-0.8% | 1.0-2.0% |

比例规则：

- Cream 必须始终是画面主量，不能用 Cyan/Blue 做大面积背景或渐变主题。
- Graphite 承载所有用户内容。凡是用户写下、导入、粘贴、正在编辑的文本，默认归 Graphite。
- Silver 承载结构、标记和可忽略的界面痕迹。`color.silver.mark` 对比度不足以单独表达重要信息，重要状态必须升到 `color.silver.text`、`color.haloCyan.text` 或 `color.bianchi.text`。
- Halo Cyan 是“系统正在处理”的证据，面积必须小、时间必须短。
- Bianchi Blue 是“当前行动被接住”的证据，允许比 Halo Cyan 更深，但仍不得进入正文段落。

## 3. 字体、字号、行高、行宽规则

### 3.1 字体 Token

| Token | 字体栈 | 用途 |
| --- | --- | --- |
| `font.prose.cjk` | `"Source Han Serif SC", "Noto Serif CJK SC", "Songti SC", serif` | 中文正文、长文阅读 |
| `font.prose.latin` | `"Literata", "Charter", "Iowan Old Style", Georgia, serif` | 拉丁正文、混排长文 |
| `font.ui` | `"IBM Plex Sans", "Noto Sans SC", "Microsoft YaHei UI", sans-serif` | 状态、按钮、边缘 UI |
| `font.mono` | `"JetBrains Mono", "Cascadia Code", "SFMono-Regular", Consolas, monospace` | 代码、JSON、SRT 时间码 |

约束：

- 正文禁止像素字体。
- 像素感只能来自边缘状态单位、1px/2px 的脊线、tick 或透明度变化，不能来自正文笔画。
- 用户可在设置中覆盖正文字体，但写 / 览 / 分栏三种模式必须共享同一套正文 metrics。

### 3.2 正文与标题

| 角色 | 字号 | 行高 | 字重 | 颜色 | 宽度 |
| --- | ---: | ---: | ---: | --- | --- |
| 正文默认 | `18px` | `1.72` | `400` | `graphite.900` | 中文每行 30-36 字 |
| 正文小屏 | `17px` | `1.72` | `400` | `graphite.900` | 容器左右各不小于 20px |
| 正文大屏上限 | `19px` | `1.68` | `400` | `graphite.900` | 最大 760px |
| H1 | `30px` | `1.28` | `600` | `graphite.950` | 与正文同宽 |
| H2 | `24px` | `1.36` | `600` | `graphite.900` | 与正文同宽 |
| H3 | `20px` | `1.48` | `600` | `graphite.800` | 与正文同宽 |
| 引用 | `18px` | `1.72` | `400` | `graphite.800` | 左侧 Silver 线，不缩窄正文 |
| 状态文字 | `12px` | `1.4` | `500` | 见状态表 | 不占正文流 |

版心规则：

- 主写作列理想宽度为 `720px`，桌面范围 `680-760px`。
- 中文正文目标为每行 30-36 字；英文正文目标为每行 64-72 个拉丁字符。
- 段间距使用 `0.82em`；标题上方间距可加大，但不得改变正文列宽。
- 行内加粗只改变字重，不改变字号、行高、字间距。
- 不使用负字距；正文、标题、状态文字 letter spacing 均为 `0`。

### 3.3 代码、JSON、SRT 与状态文字

| 角色 | 字体 | 字号 | 行高 | 颜色规则 |
| --- | --- | ---: | ---: | --- |
| 行内代码 | `font.mono` | `0.92em` | 跟随正文 | `graphite.800`，Cream well 背景 |
| 代码块 | `font.mono` | `15px` | `1.62` | 代码正文 `graphite.800`，标点 `silver.mark` |
| JSON | `font.mono` | `15px` | `1.56` | key `graphite.800`，value `graphite.900`，punctuation `silver.mark` |
| SRT 时间码 | `font.mono` | `12px` | `1.35` | 默认 `silver.text`，当前 cue `bianchi.text` |
| SRT 字幕正文 | `font.prose` | `17-18px` | `1.68` | `graphite.900` |
| 状态文字 | `font.ui` | `12px` | `1.4` | 可读状态用深 Cyan/Blue，不用浅光色 |

代码块和 JSON 块允许内部横向滚动，但不得扩张主正文列。滚动条和溢出阴影属于 Silver 结构，不进入 Cyan/Blue。

## 4. 写 / 览 / 分栏模式差异

### 4.1 三模式共同不变量

以下属性在写、览、分栏之间保持一致：

- 正文字体、字号、行高、段距、字重基准。
- 主正文列的宽度、左边界、首行位置和滚动锚点。
- 当前段落的屏幕坐标。
- 选择范围、光标所在文本偏移、撤销栈。
- 保存、同步、状态动画不占用正文流空间。

模式切换允许改变 chrome 的显隐、边缘状态密度、辅助栏存在方式，不允许重新排版正文。

### 4.2 写模式

写模式是默认模式。打开即进入可输入状态。

- 光标可见，颜色使用 `color.bianchi.text`，宽度 1.5px。
- Markdown 标记、JSON 标点、SRT 序号以 Silver 显示，但保留可编辑性。
- 当前行不加背景色；最多允许在正文列外侧出现 1px Bianchi edge。
- 保存、同步、写作深度只在边缘状态脊线和状态文字变化。
- 工具栏默认不抢焦点，状态栏不改变正文下方空间。

### 4.3 览模式

览模式是低编辑压力的阅读姿势，不是独立 preview renderer。

- 光标隐藏，文本仍可选择。
- 正文 line box 与写模式完全一致。
- Markdown 标记可降到 `silver.ghost` 或透明度 0，但必须保留占位宽度，避免换行改变。
- 链接、标题、引用可以增强颜色或字重，但不能改变字号、行高、段距。
- 状态脊线密度降低；仅保存失败、冲突、恢复入口等信任相关状态保留可见。

完整导出预览、打印预览或出版排版不属于“览模式”，应作为单独工作流进入，避免污染主写作姿势。

### 4.4 分栏模式

分栏模式用于对照、结构检查、SRT cue / JSON 结构联动。它不能挤压主写作列。

- 主写作列保持原始宽度与位置；辅助栏从右侧或外侧边缘出现。
- 桌面宽度足够时，辅助栏宽度为 `360-480px`，与主列之间保持至少 `48px` 呼吸间隔。
- 视口不足 `1320px` 时，不压缩主列；辅助栏改为可临时召回的边缘抽屉或覆盖层。
- 分栏联动用 Bianchi 细线或 tick 标识，不在正文内铺底色。
- 辅助栏可使用更紧凑的 UI 字号，但主列不随之改变。

## 5. MD / TXT / JSON / SRT 文本角色

| 格式 | 主文本角色 | 可见结构 | 不允许 |
| --- | --- | --- | --- |
| MD | 长文正文 + 轻量标记 | 标题、引用、列表、链接、代码块；标记为 Silver | 切换览模式时移除标记导致重排 |
| TXT | 纯正文 | 段落、软换行、可选不可见字符显示 | 自动套用富文本标题或装饰 |
| JSON | 结构文本 | key/value、括号、缩进、错误定位 | 变成表单编辑器并隐藏原文 |
| SRT | 写作时间轴文本 | index、timecode、caption、cue 边线 | 变成视频剪辑时间线 |

### 5.1 MD

- `#`、`*`、`[]()` 等标记使用 `silver.mark`，正文内容使用 `graphite.900`。
- 标题可视觉增强，但标题前的 Markdown 标记保留占位。
- 链接文字保持 Graphite；链接可用 1px Bianchi 下划线表示可达，不使用高饱和蓝色正文。
- 代码块内部使用 mono，外部仍占用同一正文列。

### 5.2 TXT

- TXT 是 R!line 的最低摩擦模式，不显示格式建议。
- 行尾空格、制表符、不可见字符默认隐藏；用户显式查看时使用 Silver 标记。
- TXT 不参与标题层级推断，避免把普通笔记误读为结构文档。

### 5.3 JSON

- JSON 保留原文编辑，不默认转成表单。
- 缩进固定 2 spaces；折叠符号放在正文列外侧，不挤占文本。
- key 使用 `graphite.800`；string / number / boolean / null 使用 `graphite.900`；标点使用 `silver.mark`。
- 可恢复错误使用正文外 Bianchi edge + 状态文字；行内最多使用 1px dotted underline，不使用大面积红色背景。

### 5.4 SRT

- index 与 timecode 使用 mono；caption 使用 prose 字体，以写作文本对待。
- 当前 cue 的时间码可用 `bianchi.text`，cue 外侧可用 1px Bianchi edge。
- SRT 时间 tick 是定位证据，不是视频剪辑轨道；默认不显示波形、缩略图、帧格。
- 时间错位、重叠、空 caption 等问题使用边缘状态和 Silver/Bianchi 标识，不把主字幕正文染色。

## 6. 动效颜色变化边界

写作深度颜色可以由浅入深，但所有变化必须满足：不改正文颜色，不改正文 metrics，不引发重排，不遮挡文本。

| 状态 | 触发 | 边缘颜色 | 状态文字 | 动效上限 | 正文影响 |
| --- | --- | --- | --- | --- | --- |
| Silence | 无输入、无待处理 | `silver.hairline` | 可隐藏 | 无或 80ms fade | 无 |
| Wake | 停顿后第一枚可打印键 | `haloCyan.edgeWeak` | 不显示或 `silver.text` | 90ms fade-in | 无 |
| Flow | 5 秒内连续输入 12 字以上 | `bianchi.edge` | 可显示 `bianchi.text` | 220ms 深化 | 无 |
| Afterglow | 输入停止 1.2 秒内 | `bianchi.edge` 降到 `haloCyan.edgeWeak` | 可隐藏 | 1800ms 衰减 | 无 |
| Return | 停止输入 4 秒后 | `silver.hairline` | 隐藏 | 240ms fade-out | 无 |
| Saving | 自动保存进行中 | `haloCyan.edge` | `haloCyan.text` | 1px pulse，周期不低于 1200ms | 无 |
| Saved | 保存完成 | `bianchi.commit` | `bianchi.text` | 320ms single pulse | 无 |
| Recoverable issue | 冲突、格式错误、同步失败 | `bianchi.commit` + Graphite 状态 | `graphite.800` 或 `bianchi.text` | 无循环闪烁 | 无 |

边界规则：

- 禁止全屏光晕、正文背景闪烁、标题栏大面积变色。
- 禁止通过字号、字重、行高变化表达写作深度。
- 禁止让状态脊线进入文本选择层之上。
- 循环动效只允许用于正在处理状态，且默认周期不低于 1200ms。
- 错误状态不使用中心弹窗，除非存在不可恢复数据丢失或系统级风险。

## 7. 可访问性、对比度、减少动态选项

对比度基准：

- `graphite.900` on `cream.canvas` 约 14:1，适合正文。
- `graphite.700` on `cream.canvas` 约 6.6:1，适合辅助文字。
- `silver.text` on `cream.canvas` 约 4.8:1，可承载低声状态文字。
- 浅 Halo Cyan / Bianchi edge 不承载唯一信息；需要读出的状态必须使用 `haloCyan.text` 或 `bianchi.text`。

无障碍规则：

- 颜色不能是状态的唯一载体；状态必须同时具备位置、文字、线型或图形密度差异。
- `prefers-reduced-motion: reduce` 时，所有脉冲、渐变、Afterglow 衰减改为静态颜色切换。
- 提供 `motion.off`：完全关闭非必要颜色动画，只保留状态文字和静态边线。
- 提供 `contrast.high`：Silver 信息文字升到 `graphite.700`，Cyan/Blue 状态文字使用深色档，浅光色只保留装饰。
- 焦点环在键盘导航时可见，使用 1px Graphite 外线 + 1px Cream 间隔，不依赖蓝色光晕。
- 辅助栏出现和消失不得抢走屏幕阅读器当前正文位置。

## 8. 风险与取舍

| 风险 | 影响 | 处理 |
| --- | --- | --- |
| 安静过度导致状态不可确认 | 用户不敢继续写 | 状态文字使用可读深色档，保存/恢复保留明确边缘证据 |
| Cyan/Blue 面积失控 | 产品被误读为科技展示或像素主题 | 限制总面积，禁止大背景和正文染色 |
| 览模式保留 Markdown 占位显得奇怪 | 阅读姿势不够“干净” | 把出版预览拆出主模式；览模式优先保证不重排 |
| 分栏在窄屏挤压主列 | 破坏当前句子位置 | 窄屏使用边缘抽屉，不压缩主列 |
| 字体不可用导致换行差异 | 跨平台排版不稳 | Round 3 需确定打包字体或 metrics-compatible fallback |
| JSON/SRT 视觉过强 | 偏离写作器具 | 保持 Cream/Graphite/Silver 主量，结构色只在边缘 |

## 9. 推进 Version A / B 的说明

推进 Version A：

- 建立了 680-760px 静默版心、17-19px 正文、1.68-1.78 行高范围的可执行规则。
- 定义写 / 览 / 分栏共享正文 metrics，避免模式切换破坏连续性。
- 把 MD / TXT / JSON / SRT 统一到同一写作内核，减少格式切换造成的注意力断裂。

推进 Version B：

- 将 Halo Cyan / Bianchi Blue 限定为边缘状态语言，而不是视觉主题。
- 定义 Silence / Wake / Flow / Afterglow / Return 的颜色深浅边界。
- 明确保存、同步、错误、SRT tick 的状态颜色不进入正文，不遮挡文本。

融合判断：

Version A 与 Version B 可以融合，但前提是 B 的像素与颜色只作为状态证据存在。若 Round 3 原型发现 Cyan/Blue 动效需要大面积背景才能被感知，应优先保留 Version A，削弱 Version B，而不是牺牲正文稳定。

## 10. Round 3 推荐

1. 建立 token stylesheet，把本规格转为 `:root` CSS variables 和文本 role classes。
2. 做一个模式切换原型，验证写 -> 览 -> 分栏时主正文 bounding box、首行坐标、当前段落坐标完全不变。
3. 使用 MD / TXT / JSON / SRT 四个 fixture 做截图对比，确认同一静默内核成立。
4. 与 B1/B2/B4 对齐状态矩阵，把颜色状态接到保存、同步、错误、恢复和写作深度事件。
5. 如需 Remotion 验证，仅测量边缘状态颜色：帧数、时长、alpha、easing、正文非遮挡与 bounding box 不变；A2 不提出 Rika 资产请求。

## 11. 自检

- 已包含标题、设计决策摘要、颜色 token 与使用比例。
- 已包含字体、字号、行高、行宽规则。
- 已包含写 / 览 / 分栏模式差异。
- 已包含 MD / TXT / JSON / SRT 文本角色。
- 已包含动效颜色变化边界。
- 已包含可访问性、对比度、减少动态选项。
- 已包含风险、Version A/B 推进说明、Round 3 推荐。
- 未调用外部 API，未写入密钥或 secret。
- 未使用待办标记或占位段落。
- 规则明确保护正文排版不因写作状态颜色由浅入深而移动。
