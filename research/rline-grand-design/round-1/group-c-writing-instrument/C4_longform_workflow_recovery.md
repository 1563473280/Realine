# Long-form Workflow & Recovery: 不中断的长文写作轨道

## 1. 设计标题

**Long-form Workflow & Recovery: 让长文从灵感到导出都不丢失手感的 R!line 工作流**

这个方向把 R!line 视为一条安静、可靠、可回退的写作轨道。它不急着把所有格式、所有 AI、所有管理功能铺到台面上，而是先保证写作者在长文中最脆弱的连续性：刚出现的念头能被立刻接住，扩展时不会被结构工具打断，整理时不必离开键盘，修订时不会害怕改坏，导出时不需要重新理解文件系统，恢复时能回到“我刚才在哪里、我刚才想什么”。

## 2. 理念理解

长文写作不是一次性输入，而是一段不断往返的状态旅程。写作者会在灵感、草稿、结构、修订、查找、对照、导出之间反复移动。真正让人断念头的往往不是写不出来，而是被迫处理软件问题：保存了吗、格式坏了吗、刚才那段去哪了、改之前是什么、这个文件该用哪个编辑器打开、导出会不会覆盖原稿。

R!line 的核心任务是把这些软件问题降到背景里。它应当像一件写作器具：默认总是可以写；结构、版本、格式、导出、恢复都在需要时浮出，但不把写作者从正文里拉走。产品不应要求用户先成为项目管理员、格式专家或版本控制使用者，才有资格继续写。

“一期间一会式灵感保护”在长文里尤其关键。一个念头常常只在几秒内成形，如果捕获入口要命名、选目录、选格式、确认模板、等待同步，灵感就已经变成管理任务。R!line 应先接住，再整理；先保留语气，再考虑结构；先让用户回到正文，再慢慢补齐元信息。

## 3. 长文写作生命周期

R!line 的长文生命周期可以被设计为七个可往返阶段，而不是线性向导。

1. **捕获**
   写作者在任意文档、任意位置、任意文件类型中，都能用一个固定入口捕获片段。捕获物默认进入当前项目的 Inbox 或当前文档的 Margin Scratch，不要求当场命名、分类或选择格式。

2. **扩展草稿**
   捕获片段可以一键变成正文段落、独立草稿页、章节片段或 SRT block。扩展阶段的默认视图只服务输入，不主动显示复杂大纲、版本树或导出面板。

3. **整理结构**
   当文本开始变长，R!line 提供 block、标题、章节、场景、字幕段、JSON 节点等结构视图。结构整理应是“折叠当前文本的另一种看法”，而不是切换到另一个应用。

4. **修订**
   修订阶段允许选区改写、段落调序、章节重组、格式校验和多版本对照。所有高风险操作都应可预览、可撤销、可恢复；正文焦点仍然是最高优先级。

5. **版本恢复**
   写作者可以从时间点、语义节点、手动书签、导出前快照、崩溃恢复点中找回内容。恢复不是技术日志，而是以“当时正在写什么”为线索的回到现场。

6. **导出**
   导出应像收稿，而不是像配置工程。R!line 应记住每个项目常用目标：原格式保存、纯文本副本、Markdown 发布稿、SRT 校对稿、JSON 数据包、未来的 docx 或 steamBBCode 输出。

7. **归档与再打开**
   长文完成后仍可能返修。归档不应把文档变成不可编辑的坟场，而应保留最后编辑位置、导出历史、源格式关系和关键恢复点。

## 4. 捕获 / 草稿 / 结构 / 修订 / 导出 / 恢复的具体 UX 原则

### 4.1 捕获：先接住，不审问

- 捕获入口固定，例如 `Ctrl+Shift+N` / `Cmd+Shift+N` 打开极轻量 Capture Strip。
- 捕获时不要求选择文件名、目录、格式、标签或模板。
- 捕获内容自动带上来源上下文：当前文档、光标位置、时间、选区前后少量文字、当前模式。
- 捕获完成后立刻回到原光标位置，状态线短暂显示“Captured”，不弹窗庆祝。
- 捕获物可以暂存在项目 Inbox、当前章节 Scratch、全局 Later Queue 三个层级，但默认只显示当前项目相关内容。

### 4.2 草稿：默认正文优先

- 新建草稿后光标必须直接在可输入区域，不出现欢迎页、模板市场或命名对话框。
- 标题、标签、格式、项目归属可以稍后补齐；未命名草稿使用第一行或时间生成临时识别名。
- 草稿中的结构提示应折叠为边缘状态，不主动把文本拆成任务。
- 从捕获片段扩展为正文时，应保留原始片段的版本影子，避免用户因为“挪走了灵感原文”而焦虑。

### 4.3 结构：让长文可移动，但不碎掉

- 大纲、block list、章节树、SRT 段落表、JSON 节点树都应是同一份内容的结构视图。
- 结构操作必须键盘可达：移动当前 block、提升/降低层级、折叠/展开、跳到对应正文。
- 结构视图不应改变正文排版的稳定性。打开大纲后再关闭，光标、滚动位置、选区必须完整恢复。
- 对长文重排要有“结构暂存区”：用户可以把段落拖出正文流，暂放为可召回材料，而不是立刻删除。
- 结构变化以 block 为最小可恢复单位，连续移动合并为一次撤销记录。

### 4.4 修订：改得动，也退得回

- 修订模式应显式进入、显式退出。进入后可以显示差异、批注、替换建议；退出后回到干净写作面。
- 每次批量替换、格式化、AI 改写、章节重排前自动建立修订快照。
- 选区改写必须先生成候选，不直接覆盖正文；接受后仍可用一次撤销回到原文。
- 文本修改、结构修改、格式修复、时间轴微调要有清晰撤销边界。
- 对照版本时，R!line 应优先展示“这段文字的变化”，而不是完整技术 diff 噪声。

### 4.5 导出：像交稿，不像编译

- 导出入口放在命令面板和低频菜单中，不占据主写作区。
- 导出前自动生成“pre-export snapshot”，并在状态线提示可回退。
- 常用导出目标可保存为项目 Recipe，例如 `Manuscript.md -> Clean TXT`、`Subtitle.srt -> Proof SRT`、`Notes.json -> Pretty JSON`。
- 导出问题以可操作清单呈现：SRT 时间重叠、JSON 不合法、Markdown 链接失效、TXT 编码风险。
- 非致命问题不阻止导出，但必须明确标注；会造成数据丢失的操作才允许阻塞确认。

### 4.6 恢复：回到现场，而不是阅读事故报告

- 崩溃、误删、格式损坏、导出覆盖、批量替换失败后，恢复入口应主动可见，但不夺取正文焦点。
- 恢复界面按写作者记忆组织：时间、章节、最近句子、操作类型、导出节点，而不是只显示 hash 或文件名。
- 恢复可以选择“整篇回退”“只恢复这一段”“把旧版本放到旁注”“打开对照视图”。
- 自动恢复后必须说明恢复来源和时间点，但说明应短，不要变成系统日志。

## 5. 多格式 md/json/txt/srt 及未来类型的统一迁移逻辑

R!line 不应把每种文件格式设计成孤岛。统一逻辑是：**外部格式是壳，内部写作对象是可迁移的 block graph**。每个文件进入 R!line 后，被解析成统一的写作对象，再保留原格式的 round-trip 信息。

### 5.1 内部对象层

R!line 可以用统一 block graph 描述不同格式：

- `TextBlock`：普通段落、TXT 行、Markdown 段落。
- `HeadingBlock`：Markdown 标题、长文章节、未来 docx heading。
- `ListBlock`：Markdown 列表、任务列表、结构化条目。
- `DataBlock`：JSON object、array、key-value、schema-bound node。
- `SubtitleBlock`：SRT index、start、end、text、timing metadata。
- `MetaBlock`：Front Matter、项目属性、导出 Recipe、格式注记。
- `RawBlock`：暂时无法解析但必须保留的原始片段。

这样做的目的不是把所有格式抹平，而是让写作操作有共同语言：捕获、移动、折叠、恢复、导出、对照都作用于 block，同时每种格式保留自己的硬规则。

### 5.2 格式边界

- **md**：以标题、段落、列表、引用、代码块、Front Matter 为主要结构。迁移时保留 Markdown 源语法和渲染结果的对应关系。
- **json**：以合法性和 schema 为硬边界。R!line 可以提供树状编辑、格式化和字段恢复，但不能把无效 JSON 静默改写为另一种语义。
- **txt**：最少假设。TXT 的迁移不应强行推断章节结构，只能提供轻量段落、行、分隔符和用户手动标记。
- **srt**：以字幕编号、时间码、文本和空行规则为硬边界。SRT 的 block 操作必须保护时间轴和序号连续性。

### 5.3 未来格式扩展

未来支持 steamBBCode、.ink、docx 时，应先定义三层适配：

1. **Parse Layer**
   把外部格式解析成 block graph，同时记录无法安全解释的原始片段。

2. **Edit Layer**
   决定哪些 block 可以用通用写作操作编辑，哪些必须进入格式专属微调。

3. **Export Layer**
   从 block graph 输出目标格式，并报告不可逆转换、样式丢失或语义风险。

迁移原则是：能无损就无损，不能无损就显式降级，绝不静默吃掉作者的内容。R!line 可以允许“以 md 思维编辑 docx 内容”或“以 block 思维整理 .ink 分支”，但必须让用户知道哪些信息是源格式专有、哪些信息能安全迁移。

## 6. 版本、自动保存、撤销与恢复策略

### 6.1 自动保存

- 自动保存应以低噪声、高频、小颗粒为原则。
- 本地优先保存，不因云同步、导出或格式校验失败阻塞输入。
- 状态线只在异常时变明显，例如保存失败、磁盘不可写、同步冲突、格式损坏。
- 保存事件分为内容保存、结构保存、元数据保存和导出产物保存，避免一个失败污染全部状态。

### 6.2 撤销栈

- 撤销栈应按意图合并，而不是按按键次数机械记录。
- 连续输入是一组；连续删除是一组；连续 SRT 微调是一组；连续 block 移动是一组。
- 跨模式操作要切开撤销边界，例如从正文输入切到结构重排，再回到正文，不应混成一次撤销。
- 批量操作前创建显式 restore point，并允许撤销整批。

### 6.3 版本快照

R!line 应保留四类版本点：

- **Rolling autosave**：密集、自动、短期，用于崩溃恢复。
- **Semantic checkpoint**：标题改动、章节重排、批量替换、格式化、AI 候选接受前后。
- **Manual bookmark**：用户主动标记，例如“第一稿”“交编辑前”“保留这个版本”。
- **Export snapshot**：每次导出前后自动生成，用于追溯交稿状态。

### 6.4 恢复界面

恢复不应只有“打开历史版本”。推荐四个恢复动作：

- **Restore document**：整篇回到某时间点。
- **Restore block**：只找回当前段落、章节、字幕段或 JSON 节点。
- **Compare and pick**：左右对照，选择句子或 block 合并。
- **Send to scratch**：把旧版本放入 Scratch，不覆盖当前正文。

### 6.5 冲突策略

- 同一文件被外部编辑器修改时，R!line 不应直接覆盖。应显示“外部变化可合并”状态。
- 对 md/txt 可按文本和 block 双层合并；对 json 先保证语法合法；对 srt 先保护时间轴；对未来 docx 需要保留样式差异提示。
- 冲突解决默认不阻塞继续写作。用户可以先写在本地保护层，稍后处理合并。

## 7. 最容易打断写作的风险点

1. **新建时先管理**
   要求命名、选格式、选目录、选模板，会把灵感变成行政动作。

2. **保存状态不可信**
   用户一旦怀疑保存失败，就会反复确认，写作节奏被永久污染。

3. **光标和滚动位置丢失**
   从结构视图、搜索、导出、恢复回来后找不到原句，是长文最强打断之一。

4. **格式错误过早抢占注意力**
   JSON、SRT、Markdown 的格式问题需要提示，但不应在作者写半句时弹窗。

5. **版本历史像技术系统**
   如果恢复只能看时间戳和 diff，写作者很难判断哪一版是“刚才那个感觉”。

6. **导出变成高风险仪式**
   导出覆盖、路径混乱、格式选项太多，会让交稿阶段产生额外焦虑。

7. **多格式切换像换软件**
   md、json、txt、srt 如果每种都有完全不同的交互方式，用户的肌肉记忆会断裂。

8. **AI 或智能建议抢主语**
   长文修订时建议可以有，但不能把“我正在写”变成“系统正在评价我”。

9. **撤销不符合意图**
   按一次撤销只退一个微调，或一次撤销退掉太多文本，都会破坏安全感。

10. **恢复动作覆盖当前稿**
    用户找旧版本时最怕误覆盖当前稿。恢复默认应可旁路、可对照、可送 Scratch。

## 8. Round 2 推荐方向

1. **建立 Long-form State Machine**
   定义捕获、写作、结构、修订、导出、恢复六类状态，以及每类状态如何回到正文焦点。

2. **设计 Block Graph 最小模型**
   为 md/json/txt/srt 各写一份 parse-to-block 和 block-to-export 的样例，验证统一抽象是否足够。

3. **原型化恢复界面**
   做一个“按现场记忆找回版本”的低保真原型，重点测试时间点、章节、最近句子、操作类型四种线索。

4. **定义撤销合并规则**
   特别验证 SRT 微调、block 移动、批量替换、AI 候选接受等操作的撤销边界。

5. **制定导出 Recipe 规范**
   把导出目标、校验规则、快照策略和风险提示统一成项目级 Recipe，而不是每次重新配置。

6. **设计捕获到正文的闭环**
   研究 Inbox、Margin Scratch、当前章节暂存区三者的关系，确保捕获物不会堆成另一个待办系统。

## 9. 可选 Rika asset requests/prompts

这些素材适合做内部 design board 或 Round 2 视觉沟通，不应直接把装饰感塞进产品主界面。

**Asset 1: Long-form Track Map**

Prompt: A restrained product design board for a desktop long-form writing app, showing an elegant workflow track from capture to draft, structure, revision, export, and recovery, minimal pixel status language, calm writing desk atmosphere, no marketing hero layout, precise interface annotations, muted graphite, paper white, and one soft amber accent.

**Asset 2: Recovery by Memory**

Prompt: A UI concept for recovering a lost paragraph in a quiet writing app, timeline organized by chapter names, recent sentences, and semantic checkpoints instead of technical logs, subtle pixel markers, side-by-side text comparison, clean desktop interface, no pop-up clutter, humane and calm.

**Asset 3: Multi-format Block Graph**

Prompt: A conceptual diagram of markdown, json, txt, and srt files flowing into a unified block graph for a writer-focused desktop app, each format retains its own boundary rules, minimal technical visual style, precise pixel grid, soft paper background, elegant product research board.

**Asset 4: Capture Strip**

Prompt: A tiny keyboard-first capture strip floating near a text cursor in a minimalist desktop writing app, designed to catch fleeting inspiration without naming or filing, one-line input, subtle status pixel, no modal dialog, no bright notifications, quiet and immediate.

## 10. 自检

确认：本文无待办标记、未定标记或空白替代内容；无密钥、令牌、凭据或真实接口信息。本文只写 C4 负责的 Long-form Workflow、Recovery、多格式迁移与长文写作保护原则，未改动其它文件。
