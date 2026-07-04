# Analysis 4: Steam / Commercial Read

## 1. Steam 卖点是否清晰

结论：R!line 上 Steam 的核心卖点是清晰的，但必须坚持“真实写作工具优先”的呈现顺序，不能让品牌线条、像素语言或胶囊 key art 抢在产品本体前面。

目前四份材料共同指向的主卖点可以被压成一句话：R!line 是一个 keyboard-first 的安静写作工具，重点保护当前句，并在不中断写作流的情况下提供保存、恢复、命令和多格式写作能力。

最清楚的商业信号有四个：

1. 当前句优先：第一眼看到的是 writing surface、active sentence、pages rail、edge state，而不是抽象海报。
2. 恢复不中断：recoverable fragment、save bead、edge state panel 让“写到一半也能找回”变成可视卖点。
3. 键盘驱动：command palette 是效率证据，但应保持在边缘，不应变成 AI chat 或 modal center。
4. 多格式写作：MD / TXT / JSON / SRT 说明它不是只写普通笔记，而是面向结构化文本、字幕/时间写作和导出流程。

商业风险也很明确：如果首图太像品牌海报，玩家会先读成“氛围型软件”；如果 SRT 或命令面板过强，会分别被读成“视频剪辑器”或“AI 写作助手”。因此 Steam 页面第一屏必须让用户先确认：这是一个可用的写作界面。

## 2. 商店首图、截图顺序、胶囊图取舍建议

### 商店首图

建议使用 C1 的产品首图方向作为 Steam 第一张大图：真实 writing surface 占主要画面，中心是 active sentence，左侧 pages rail 和右侧 edge state / recovery card 都可见。短文案可以保留在画面边缘，但不能替代 UI 本体。

首图应优先牺牲装饰性，保留三类信息：

1. 写作焦点：当前句必须比任何控件都更醒目。
2. 恢复证据：saved / recoverable fragment / edge state 要能被扫到。
3. 键盘工作流暗示：可以出现小型 command/status affordance，但不要打开大 modal。

不建议把 C3 胶囊 key art 用作首张截图。胶囊可以承担品牌记忆，但首张截图必须完成“这到底是什么软件”的解释。

### 截图顺序

建议 Steam gallery 采用以下顺序：

1. Quiet writing：先用真实写作界面建立产品类别，证明 R!line 是写作工具。
2. Restore + save state：第二张直接打差异化，展示“恢复不中断写作流”。
3. SRT time writing：第三张扩展到 timed writing / subtitle workflow，但写作 pane 仍要大于 timeline。
4. Keyboard commands：第四张展示键盘命令、rewrite / recover / export 等工作流能力，但避免 chat/assistant 视觉。
5. Multi-format kernel：最后展示 MD / TXT / JSON / SRT 的共享内核和导出能力，作为广度收束。

C2 原顺序把 SRT 放在第二张是合理的用例展开，但从 Steam 商业转化看，恢复能力比 SRT 更能支撑一句明确卖点。除非发售定位非常偏字幕作者，否则建议把 Restore + save state 提前。

### 胶囊图

建议使用 C3 的产品优先 key art，但要保持以下取舍：

1. 大胶囊 / library hero：可以保留 cyan line 经过句子、caret、state rail 后抵达 R!line 的构图，让品牌成为写作连续性的结果。
2. Header capsule：保留 wordmark、安静 writing surface、少量 caret / pixel evidence；不要塞完整 tagline。
3. Small capsule：只保留 fallback mark + wordmark。牺牲 tagline 和 full companion glyph，不牺牲可读性。
4. 蓝色只作为 wake / deep-flow 小触发，不作为背景氛围色。
5. 像素必须贴附 caret / spine / gutter / state edge，不能变成壁纸纹理。

胶囊图的目标不是解释全部功能，而是在缩略图里建立“安静、精确、写作连续性”的品牌记忆。

## 3. 可能被误解成什么产品，以及如何避免

1. 被误解成 AI 写作助手或 chat 工具  
   风险来源：command palette、rewrite 字样、居中弹窗、assistant 语言过强。  
   避免方式：命令面板只作为 keyboard workflow，文案强调 local recovery、export、recover，不使用 prompt、agent、chat-first 语汇。

2. 被误解成视频剪辑器或字幕剪辑工具  
   风险来源：SRT timeline lanes 太抢眼，或出现类似剪辑轨道、波形、视频预览的构图。  
   避免方式：把 SRT 描述成 timed writing / role lanes；timeline 是辅助结构，写作 pane 必须始终是主视觉。

3. 被误解成像素风游戏、视觉小说工具或创作玩具  
   风险来源：过多像素装饰、neon、角色化 key art、dark cyber HUD。  
   避免方式：Cream / Graphite 主导，Cyan / Blue 只作为状态证据；首图用真实 UI，不用角色海报。

4. 被误解成普通 Markdown 笔记软件  
   风险来源：只展示干净编辑器，没有恢复、状态、SRT、多格式证据。  
   避免方式：前两张截图必须出现 edge state、recoverable fragment、saved timing；后续补上 SRT 和格式内核。

5. 被误解成 IDE / 开发者文本工具  
   风险来源：JSON、kernel、command 语言过强，画面像代码编辑器。  
   避免方式：始终用 prose / script / subtitle 内容做主样本，把 JSON 放在多格式证明中，不作为首屏主内容。

## 4. 商店页面文案方向

1. 当前句保护  
   方向：强调 R!line 让用户留在正在写的句子里。  
   示例：Write steady. Stay in the sentence.

2. 恢复不中断  
   方向：把 recoverable fragment 和 local save 变成最直接的功能承诺。  
   示例：Recover your line without breaking flow.

3. 键盘优先工作流  
   方向：强调命令、导出、恢复都在键盘节奏内完成，不打断写作。  
   示例：Keyboard-first commands, kept at the edge.

4. 时间写作 / SRT  
   方向：把 SRT 讲成写作场景扩展，而不是剪辑器功能。  
   示例：Write timed text without leaving the page.

5. 多格式文本内核  
   方向：展示 MD / TXT / JSON / SRT 共享同一个稳定写作面，服务不同输出。  
   示例：One quiet surface for drafts, subtitles, structured text, and export.

## 5. 最终商业判断

R!line 的 Steam 页面最应该卖的是“写作不中断”，不是“漂亮的像素品牌”。首图负责解释产品，第二张截图负责打中痛点，后续截图再展开 SRT、命令和多格式能力；胶囊图负责记忆点，但不能替代 UI 证明。

如果所有素材都遵守“当前句优先、状态在边缘、像素是证据、SRT 仍是写作”的规则，R!line 的商店卖点会是清楚的：一个安静、键盘优先、能保护写作连续性的文本工具。
