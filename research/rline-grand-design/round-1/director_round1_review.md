# R!line Grand Design / Round 1 Director Review

## 1. 评审结论

Round 1 的 15 份设计档案已经形成清晰共识：R!line 不应被定义为“像素风编辑器”“AI 写作助手”或“全能文档工作区”，而应被定义为一件保护连续性的写作器具。

本轮我选出两个可进入 Round 2 的基础方向：

1. **Version A: Quiet Writing Instrument / 静默写作器具**
   - 主命题：R!line 的第一屏、第一键、第一句话都必须服务“继续写”。
   - 来源：A1/A2/A3/A4/A5 + C1/C4/C5。
   - 职责：定义产品是什么、主界面如何安静、键盘如何可靠、多格式如何不打断、恢复如何建立信任。

2. **Version B: Pixel Spine & Edge Bits / 像素状态脊线**
   - 主命题：像素不是视觉主题，而是技术状态的最小可见证据。
   - 来源：B1/B2/B3/B4/B5 + C2。
   - 职责：定义系统如何在场但不侵入，尤其是保存、同步、SRT 时间轴、写作深度、AI 边缘状态。

这两个版本不是互斥竞品。Round 2 应以 Version A 作为产品骨架，以 Version B 作为视觉和动效语言，检验它们能否融合成一个可实现的设计系统。

## 2. 三组评审

### Group A: Silence Interface

Group A 的价值在于把“沉浸”从抽象氛围落到了具体界面约束：正文版心、字体、模式、空白页、焦点都要保护正在发生的句子。

最佳贡献：

- A1 提出了“静默版心”：680-760 px 的稳定写作区，Cream 作为完整世界，工具栏和状态栏只在边缘显影。
- A2 提出了“文字本身必须比界面更深，界面必须比像素更稳”，并给出 17-19 px 正文字号、中文每行 30-36 字、行高 1.68-1.78 的基础排版判断。
- A3 明确了键盘焦点不能粗暴覆盖传统文本编辑语义，尤其是 `Ctrl+Left`、`Ctrl+Right`、`Ctrl+Del`。
- A4 把写 / 览 / 分栏定义为注意力姿势，而不是功能炫耀。
- A5 提醒首次打开和空白页不能变成 onboarding，用户应该已经在文档里，而不是站在文档门口。

主要风险：

- “安静”如果过度，会变成贫乏、不可确认。
- “键盘优先”如果过度，会和系统原生文本编辑习惯冲突。
- 写 / 览 / 分栏如果视觉差异过弱，用户会迷路；差异过强，又会破坏版心稳定。

Round 2 采纳方向：

- 进入 **Version A: Quiet Writing Instrument**。
- 需要进一步规格化：主界面布局、正文排版 token、焦点状态、写/览/分栏切换、空白页与新建页行为。

### Group B: Pixel Motion System

Group B 的价值在于把像素从“风格”降格为“状态语法”。这正好吻合用户的判断：像素代表 bit/code/minimum unit，而不是复古游戏表演。

最佳贡献：

- B1 建立 Atomic State：像素只在真实系统状态需要被感知时出现，默认状态是无像素。
- B2 建立写作深度状态机：Silence -> Wake -> Flow -> Afterglow -> Return，并强调停笔不是离开。
- B3 把 SRT 时间轴从装饰性横条推进为可点击、可定位、可错位的角色时间结构。
- B4 定义 Quiet Commit：保存、同步、导出、格式切换、SRT 微调都只是边缘技术证据。
- B5 给出资产生产边界：Rika 适合候选和探索，Remotion 适合验证动效，主编辑区资产必须可控、可裁切、可静默。

主要风险：

- Halo Cyan / Bianchi Blue 面积过大，会让产品变成科技展示。
- 128x128 像素母版容易被误用成图标或装饰。
- 写作深度动画如果进入输入路径，会把任何卡顿放大成信任问题。
- SRT 时间线如果信息密度过高，会从写作工具变成剪辑软件。

Round 2 采纳方向：

- 进入 **Version B: Pixel Spine & Edge Bits**。
- 需要进一步规格化：边缘状态层、状态脊线、SRT timeline、写作深度动画阈值、保存/同步错误反馈。

### Group C: Writing Instrument & Market Narrative

Group C 的价值在于把 R!line 从 UI 概念推进到产品定位。它回答了“为什么这个软件存在”“未来怎么扩展”“上 Steam 时该怎样讲”。

最佳贡献：

- C1 把 R!line 定义为写作器具，而不是内容平台；核心是可肌肉记忆托住。
- C2 将未来 AI 限定为 margin intelligence：边缘、可召回、可退场。
- C3 明确 Steam 叙事应是 keyboard-first writing desk，不是 pixel art editor，也不是 AI writing assistant。
- C4 提出“先接住，再整理”的长文工作流，并以 block graph 统一 md/json/txt/srt 及未来格式。
- C5 收束为产品宪法：Continuity Before Capability。

主要风险：

- 产品哲学如果不落到界面规则，会变成漂亮口号。
- block graph 如果过早做大，会引入实现复杂度。
- Steam 页面若强调像素或 AI，会吸引错误用户并伤害生态位。
- AI-as-margin 必须先是边界原则，不能在初版就变成功能债。

Round 2 采纳方向：

- C1/C4/C5 进入 Version A 的产品骨架。
- C2 进入 Version B 的边缘智能边界。
- C3 作为最终叙事约束，要求后续视觉和功能都能被真实截图证明。

## 3. 本轮淘汰或降级的方向

以下方向不进入 Round 2 主线：

- **像素角色 / companion 常驻主界面**：会把技术存在感拟人化，破坏低侵入原则。
- **像素字体或大面积像素背景**：会把像素从状态单位变成主题皮肤。
- **AI 常驻聊天侧栏**：会把作者主体性转移给模型。
- **中心弹窗式确认**：除非存在不可恢复的数据丢失风险，否则应由边缘状态、回收和撤销承担。
- **过早做完整格式宇宙**：steamBBCode、.ink、docx 等应遵循 block graph 扩展原则，但 Round 2 不展开全部交互。
- **把 SRT 做成剪辑软件**：R!line 的 SRT 是写作时间轴，不是视频编辑时间线。

## 4. Round 2 设计命题

Round 2 的核心问题不再是“R!line 应该是什么气质”，而是：

**如何把 Continuity Before Capability 落成一个可操作、可测试、可实现的界面系统？**

Round 2 代理应围绕两个候选基础工作：

### Version A: Quiet Writing Instrument

需要回答：

- 第一屏如何打开即写？
- 正文版心、字体、行高、段距、边距如何具体落位？
- 写 / 览 / 分栏 / SRT / JSON / TXT 如何共享同一个静默内核？
- 键盘层级如何既快又不破坏系统文本习惯？
- 捕获、自动保存、撤销、恢复、导出如何成为信任基础设施？

### Version B: Pixel Spine & Edge Bits

需要回答：

- 哪些状态能进入正文边缘，哪些只能留在状态脊线或标题栏？
- 保存、同步、导出、错误、冲突、AI 处理、SRT 时间 tick 的状态矩阵是什么？
- 写作深度动画如何从 Silence 到 Flow，又如何停笔后保留余温？
- Rika 生成资产如何被裁切、降噪、规格化，而不是直接使用？
- Remotion 原型需要验证哪些运动阈值、帧率和透明背景输出？

## 5. Round 2 评审标准

Round 2 结束后，每个方案按以下标准评分：

1. **Continuity**：是否减少写作者离开当前句子的概率。
2. **Trust**：保存、恢复、撤销、导出是否让用户敢继续改。
3. **Restraint**：像素、动效、AI 是否都留在边缘。
4. **Keyboard Reality**：快捷键是否尊重已有肌肉记忆。
5. **Format Scalability**：md/txt/json/srt 是否共享同一写作模型，又尊重硬边界。
6. **Market Clarity**：真实截图是否能说明卖点，而不是依赖抽象文案。
7. **Implementation Feasibility**：是否能从当前初版逐步实现，而不是一次性重写成巨大系统。

## 6. Round 2 代理分工建议

继续保持三组、每组五名 agent：

### Group A: Executable Silence Interface

- A1: Main Editor Layout Spec
- A2: Typography, Color Tokens, Read/View/Write Modes
- A3: Keyboard Focus and Command Model
- A4: Empty, Capture, New Page, Recovery Entry
- A5: Multi-format Surface for MD/TXT/JSON/SRT

### Group B: Pixel Spine and Motion Prototype

- B1: Pixel State Matrix
- B2: Writing Depth Animation Spec
- B3: SRT Timeline Visual Interaction
- B4: Save/Sync/Error/Export Feedback
- B5: Asset Pipeline and Remotion/Rika Prototype Plan

### Group C: Product System and Narrative

- C1: Product Constitution v2
- C2: Long-form Block Graph and Recovery
- C3: AI-as-Margin Boundary
- C4: Steam Screenshot and Store Narrative
- C5: Usability Test Scenarios and Acceptance Criteria

## 7. 总监判断

R!line 的美学核心不是“少”，而是“少到不妨碍正在发生的句子”。它的技术核心不是“强”，而是“强到用户不必观察它”。它的像素核心不是“可爱”或“复古”，而是把系统存在压缩成最小可见单位。

Round 2 必须把这句话变成界面事实：

**打开，落字，继续。**
