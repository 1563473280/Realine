# R!line Steam Screenshot and Store Narrative v2

## 1. 设计决策摘要

R!line 的 Steam 商店页必须把“连续写作工具”转成可被截图证明的事实：打开即写、键盘优先、多格式同桌面、状态在边缘、保存可信、SRT 是写作时间轴。商店图不做概念海报，不把像素当主题皮肤，不把 AI 当主卖点，不承诺未稳定的协作、云同步、插件或代写能力。

本稿采用 Version A 作为商店叙事骨架：主角永远是稳定正文、光标、键盘流和恢复信任；采用 Version B 作为视觉证据：像素只出现在状态脊线、边缘标记、SRT tick、保存/错误/导出反馈中。每张图都必须能回答“用户如何继续写”，而不是“产品看起来有什么氛围”。

## 2. Steam 定位一句话

**R!line is a keyboard-first desktop writing desk for Markdown, plain text, JSON, and subtitles, built to keep writers on the current line.**

中文内部版本：**R!line 是面向 Markdown、纯文本、JSON 与字幕的键盘优先桌面写作器具，核心承诺是让写作者不断线。**

## 3. 7 张截图 / 动图脚本

### 01. Hero Screenshot: Open, Type, Continue

**用途**：首张截图，确认品类是写作软件，不是游戏、像素编辑器或 AI 助手。

**UI 状态**：
- 中央 680-760 px 稳定正文版心，正在编辑一篇真实 Markdown 草稿。
- 顶部只有极轻 tab / 文件名 / 模式状态；侧栏默认收起或极窄。
- 底部状态线显示 `Saved just now`、字数、当前格式 `Markdown`，亮度低于正文。
- 边缘可有 1-3 个像素状态点，但不进入正文版心。

**画面文案**：
- 图上短句：`Write without losing the line.`
- 截图内示例正文应像真实创作者文本，例如项目笔记、脚本段落、字幕草案，不用占位文本。

**传达卖点**：
- 打开后第一件事是写。
- UI 退后，正文稳定。
- 像素是状态证据，不是装饰主题。

**禁止项**：
- 欢迎页、功能卡片、模板库、品牌大字报。
- 像素字体正文、大面积像素背景、角色或 mascot。
- AI 聊天侧栏、自动生成按钮、夸张光效。

### 02. GIF: Command Palette Without Leaving the Sentence

**用途**：证明键盘优先，但不破坏原生文本编辑肌肉记忆。

**UI 状态**：
- 用户输入一句话后按快捷键唤起命令面板。
- 命令面板浮在正文上方，正文不位移，当前行仍可感知。
- 搜索 `new scratch`、`export` 或 `toggle split`；按 Esc 后回到原光标位置。

**动图脚本**：
1. 光标在正文中输入半句。
2. 唤起命令面板，输入 `scratch`。
3. 新建临时片段，写一行。
4. 快速返回原文档，光标回到原位置继续输入。

**画面文案**：
- `Commands appear when called. Your text stays where it is.`

**传达卖点**：
- 低频动作可发现，高频动作可键盘完成。
- 命令面板是召回式工具，不是常驻主界面。
- 新建/切换不打断原句。

**禁止项**：
- 中央阻塞式弹窗。
- 强制命名、强制选目录、复杂 onboarding。
- 覆盖 `Ctrl+Left`、`Ctrl+Right`、`Ctrl+Del` 等常见文本编辑行为的暗示。

### 03. Screenshot: One Desk, Four Text Forms

**用途**：展示 md / txt / json / srt 共享同一写作内核。

**UI 状态**：
- 四个 tab 或四宫格对齐展示 Markdown、TXT、JSON、SRT。
- 版心、字体、状态线、命令入口一致。
- Markdown 有轻量结构提示；TXT 几乎无干扰；JSON 有边缘合法性标记；SRT 有 block 和时间码。

**画面文案**：
- `Markdown, text, JSON, and subtitles in one quiet flow.`

**传达卖点**：
- 多格式不是功能堆砌，而是同一套写作桌面。
- 格式差异只在必要位置出现。
- 用户不需要在四种工具之间切换才能完成文本工作。

**禁止项**：
- 把 JSON 做成完整 IDE，出现调试器、终端、插件市场。
- 把 SRT 做成视频剪辑软件，出现复杂轨道、波形、时间线堆叠。
- 展示尚未稳定支持的格式矩阵。

### 04. GIF: SRT Timing as Writing Timeline

**用途**：把 SRT 卖点讲清楚：这是写作时间轴，不是视频编辑时间轴。

**UI 状态**：
- 当前 SRT block 被轻微高亮，起止时间码可选中。
- 状态线显示步长，例如 `+0.10s`、`Undo timing edit`。
- 文本台词仍是视觉主角，时间调整只在 block 边缘发生。

**动图脚本**：
1. 选中一句字幕的开始时间。
2. 用键盘微调三次。
3. 撤销一次。
4. 回到台词文本，改一个词。

**画面文案**：
- `Tune subtitle timing, then keep writing.`

**传达卖点**：
- SRT 不只是“能打开”，而是可连续编辑。
- 时间微调像写作器具的一部分，而不是切换到剪辑台。
- 撤销与返回正文建立信任。

**禁止项**：
- 视频预览占主屏。
- 多轨剪辑、波形、特效按钮、剪刀图标为主。
- 用“video editor”或“subtitle production suite”误导品类。

### 05. GIF: Quiet Save, Recovery, and Export

**用途**：证明 R!line 的信任基础设施，不靠大通知打断用户。

**UI 状态**：
- 用户连续写作，状态脊线出现极小保存脉冲。
- 命令面板执行 `Export as .md` 或 `Export SRT`。
- 边缘显示导出完成，正文光标仍可继续输入。
- 可在同图中展示 `Recovered from last session` 的低干扰入口，但不弹中心对话框。

**动图脚本**：
1. 输入一段文字。
2. 状态线短暂从 `Saving` 变为 `Saved`。
3. 唤起命令面板导出。
4. 反馈消退，继续输入。

**画面文案**：
- `Saved, exported, recovered: confirmed at the edge.`

**传达卖点**：
- 保存、恢复、导出是信任基础，不是表演。
- 正文不因状态反馈移动。
- 用户敢继续改，因为系统行为可确认。

**禁止项**：
- 祝贺弹窗、toast 堆叠、全屏成功页。
- 导出后强制打开文件夹或打断输入。
- 暗示云同步、账号系统或协作已经是核心功能，除非实际稳定。

### 06. Screenshot: Margin Feedback, Not AI Takeover

**用途**：为未来边缘智能/格式反馈定边界，同时避免 AI 助手误导。

**UI 状态**：
- JSON 缺逗号、Markdown 标题层级跳跃或 SRT 时间重叠时，margin 出现小像素标记。
- 展开后只显示一行解释和可选动作，例如 `Time overlap: adjust start by +0.20s`。
- 主文本不被改写，不出现聊天框。

**画面文案**：
- `Format-aware feedback stays in the margin.`

**传达卖点**：
- R!line 可以聪明，但作者仍掌控正文。
- AI 或智能能力若出现，也必须可召回、可退场、低侵入。
- 格式错误被发现，不需要离开写作桌面。

**禁止项**：
- `Write this for me`、`Generate chapter`、`AI co-author` 等代写暗示。
- 常驻聊天侧栏、助手头像、人格化 companion。
- 自动修改正文且无明确确认。

### 07. Screenshot: Focus / Split / Review Without Layout Shock

**用途**：展示写、览、分栏等模式可切换，但不破坏版心稳定。

**UI 状态**：
- 左侧写作，右侧预览或结构视图轻量展开。
- 切换前后正文起点、当前段落、行距保持稳定或有明确锚点。
- 当前模式在边缘状态线显示，例如 `Write`、`Review`、`Split`。

**画面文案**：
- `Switch views. Keep the line anchored.`

**传达卖点**：
- 模式是注意力姿势，不是炫耀功能。
- 预览、结构、分栏服务当前句子。
- 多视图仍受 Continuity Before Capability 约束。

**禁止项**：
- 大幅重排导致当前行跳动。
- 把结构视图做成知识库、白板、看板或项目管理系统。
- 用过多颜色、卡片和装饰让页面像创意平台。

## 4. Tagline / 短描述建议

**主 tagline**：`Write without losing the line.`

**备选 tagline**：
- `A quiet writing desk for structured text.`
- `Open, type, adjust, continue.`
- `Markdown, text, JSON, and subtitles without breaking flow.`

**Steam 短描述建议**：

`R!line is a keyboard-first desktop writing app for Markdown, plain text, JSON, and subtitles. Capture ideas, move through structure, adjust blocks, and keep writing without leaving the flow.`

**不建议短描述表达**：
- `pixel writing experience`
- `AI-powered writing assistant`
- `all-in-one creative workspace`
- `game for writers`
- `Typora killer` / `Obsidian alternative`

## 5. Demo / Early Access 边界

**Demo 应展示**：
- 主写作界面、命令面板、自动保存、恢复位置。
- Markdown / TXT / JSON / SRT 各一份可编辑示例。
- SRT block 微调的短流程。
- 本地导出预览或有限导出。

**Demo 不应限制**：
- 基础输入。
- 本地保存。
- 返回上次位置。
- 命令面板基础操作。

**Demo 可限制**：
- 项目数量。
- 高级导出格式。
- 大文件数量。
- 高级格式反馈。

**Early Access 适用条件**：
- 输入、保存、撤销、恢复、导出已经稳定。
- 当前支持格式和未来扩展边界写清楚。
- 若未来涨价，说明原因与节奏。
- 不用 Early Access 承诺强 AI、云协作、插件生态或跨端同步。

**Early Access 不适用条件**：
- 保存或恢复仍不可靠。
- SRT / JSON 只能展示概念，不能真实编辑。
- 商店页主要依赖未来愿景而非当前截图证明。

## 6. 风险

1. **品类误导**：Steam 用户可能把 R!line 当游戏或像素玩具。首图、tag、短描述必须反复确认 writing app / software / desktop writing desk。
2. **像素喧宾夺主**：像素面积过大时会削弱专业写作信任。像素只允许作为状态脊线与边缘证据。
3. **AI 期待失控**：若商店页过早强调 AI，会吸引代写用户并制造隐私焦虑。当前用 format-aware / margin feedback 表达即可。
4. **多格式承诺过宽**：md/txt/json/srt 必须展示真实可用状态；其它格式不进核心截图。
5. **安静变成不可确认**：保存、导出、错误、恢复必须有低干扰确认，否则用户不敢继续改。
6. **SRT 被误读为剪辑软件**：SRT 图必须以台词和时间码为中心，不展示复杂视频生产界面。

## 7. 推进 Version A / Version B 的说明

**推进 Version A**：7 张图都把正文稳定、键盘召回、打开即写、低干扰保存、恢复可信作为第一层证据。商店页不再讲抽象“沉浸”，而是让每张图证明写作者如何少离开当前句子。

**推进 Version B**：像素状态脊线进入保存、导出、错误、SRT tick、margin feedback 等真实系统状态。它不再是主题皮肤，而是把系统存在压缩成最小可见单位。

**融合判断**：C4 建议 Round 2 继续走 fused version：Quiet Writing Instrument with Pixel Spine。Steam 页面不需要拆成“纯写作版”和“电影化像素版”；后者可作为 trailer 的极短节奏语言，但截图必须保持真实产品可信度。

## 8. Round 3 推荐

1. 制作前 7 张 Steam 截图的灰盒 wireframe，并用真实 UI 尺寸验证文字不挤压、状态不遮挡正文。
2. 为每张截图准备同一份真实示例文本包：Markdown 草稿、TXT 捕捉、JSON 片段、SRT 台词。
3. 做 20-35 秒 trailer storyboard：只展示真实写作流，不做概念混剪。
4. 与 A1/A2/A3/A5、B1/B3/B4 对齐截图中出现的版心、字体、快捷键、状态脊线和 SRT 交互。
5. 用 5 秒测试验证用户能否说出：这是写作软件、它支持结构文本、它不会打断写作。

## 9. 自检

本文只写入 C4 负责的 Steam 截图与商店叙事文件；没有调用外部 API，没有写入密钥、令牌或接口信息；没有留下未完成标记、待补内容或占位段落；所有截图脚本均基于 Round 1 C3 与 Round 2 官方约束。
