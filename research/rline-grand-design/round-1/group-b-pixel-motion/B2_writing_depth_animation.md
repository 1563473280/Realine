# R!line Grand Design Round 1 / Group B-2: Writing Depth Animation

## 设计标题

**Afterglow Flow: 不误判思考的写作深度动画**

一句话原则：R!line 的写作深度动画不应该奖励“打得快”，而应该保护“还在写”。界面从 Silence 到 Awakening 到 Flow 的变化，只是对连续写作的低声确认；停笔之后必须先保留余温，把暂停理解为思考，而不是立刻 Return、提示、评判或召唤功能。

核心判断：**停笔不是离开，慢下来也不是失败。**

---

## 理念理解

R!line 是一件写作仪器，不是一个会表演情绪的写作应用。写作深度动画的任务不是让用户看到“我进入了某种很酷的状态”，而是在不移动文字、不占据注意力、不制造压力的前提下，让系统像可靠键盘一样知道：句子正在发生。

“Silence / Awakening / Flow / Return”不应被理解为游戏里的能量条，也不应被理解为效率监测。它更像纸面和笔尖之间的摩擦变化：刚开始写时，边缘轻轻醒来；持续写下去时，界面把噪声收走；停笔后，状态不会立刻消失，因为许多最重要的句子正发生在没有按键的几秒里。

因此，B2 的动画必须遵守四个约束：

1. **不打断**：任何状态变化都不弹窗、不提示建议、不占用主写作面。
2. **不误判思考**：空闲不是请求帮助，停顿不是离开，删除和改写也属于写作。
3. **不奖励速度**：Flow 不以每分钟字数为主要判断，而以持续回到同一句/同一段的写作意图为判断。
4. **不移动锚点**：正文、光标、行高、段距、滚动位置完全稳定，动画只发生在边缘状态层。

B1 把像素定义为技术状态的最小可见单位。B2 进一步把这些像素放进时间里：像素不只是“状态点”，也是“写作仍在继续”的微弱时间证据。

---

## 状态机

### 总体状态

| 状态 | 含义 | 进入条件 | 视觉表现 | 退出条件 |
| --- | --- | --- | --- | --- |
| **Silence** | 默认静默。系统不假设用户正在写，只保持可输入的安静表面。 | 文档打开、长时间无输入、Return 完成后。 | Cream 世界为主；边缘 rail 几乎不可见；最多保留 Graphite/Silver 的焦点事实。 | 出现有效写作输入后进入 Awakening。 |
| **Awakening** | 写作开始被捕获，但系统仍保持谨慎。 | 连续 2-3 次有效输入，或 1 次输入后 600-900ms 内继续输入。 | 当前句左侧 1-2 个 Bianchi Blue 微像素短暂显影；状态脊线从 Silver 轻轻浮出。 | 输入持续一段时间进入 Flow；若只是单次修正，2-5s 后回 Silence。 |
| **Flow** | 用户持续写作，界面进入低噪声保护态。 | 8-15s 内持续有效输入，且不是纯导航/纯命令；或用户在余温窗口内继续写。 | 边缘状态层稳定而低亮：当前句守护点、极细 Halo Cyan 过程线、偶发 Bianchi Blue 确认点。工具栏更安静。 | 停笔后不立即退出，先进入 Afterglow Hold。 |
| **Afterglow Hold** | 停笔余温。用户可能正在思考，系统保持 Flow 的保护感但停止新动画。 | Flow 中最后一次有效输入后 2.5-5s 无新输入。 | Flow 视觉冻结并降亮；Bianchi Blue 转弱，Halo Cyan 停止移动，Silver 保留位置感。 | 余温期内重新输入则回 Flow；超过延迟阈值才进入 Return。 |
| **Return** | 状态从写作深度回到静默。Return 是撤回，不是“结束提醒”。 | Afterglow Hold 持续 18-30s 仍无输入，或用户明确切换文档/模式。 | 边缘像素从 Bianchi Blue / Halo Cyan 退回 Silver，再退回 Cream；500-900ms 完成。 | Return 完成后进入 Silence；Return 中输入可中断并回 Flow 或 Awakening。 |

### 状态图文字版

Silence → Awakening → Flow → Afterglow Hold → Return → Silence

关键回路：

- Awakening 中若用户只是改了一个错字，动画不升级，短暂停留后回 Silence。
- Flow 中停笔，必须先进入 Afterglow Hold，而不是直接 Return。
- Afterglow Hold 和 Return 过程中只要用户继续输入，系统应快速恢复，不要求重新“热身”。
- 光标仍在正文、IME 仍在组词、用户正在选择文本或阅读附近内容时，Return 可以延迟；这些都可能是写作的一部分。

---

## 时间阈值建议

阈值应保守，宁可晚一点显影，也不要把用户每次轻触键盘都解释为“进入状态”。

| 事件 | 建议阈值 | 设计意图 |
| --- | ---: | --- |
| 首次输入后的观察窗 | 600-900ms | 避免单次修正、误触、快捷键立刻触发 Awakening。 |
| Awakening 触发 | 2-3 次有效输入，或 4-8 个字符提交 | 确认用户正在写，而不是只是在移动或执行命令。 |
| Flow 触发 | 8-15s 持续写作，或 20-40 个字符/多次短句编辑 | 让 Flow 代表持续意图，而不是瞬时速度。 |
| 微停顿容忍 | 1.5-3s | 用户找词、看上一句、输入法候选都不应改变状态。 |
| 停笔进入余温 | 最后输入后 2.5-5s | 停止新动画，但保留 Flow 的安静保护层。 |
| 余温保持 | 18-30s | 把停笔优先解释为思考；不要急着退场。 |
| 深思保护上限 | 45-90s | 光标仍聚焦正文时，可延迟 Return；长停顿后再退回 Silence。 |
| Return 动画 | 500-900ms | 短而可感知，像灯慢慢熄掉，不像系统切走。 |
| Return 中恢复输入 | 120-240ms | 用户回来写时，状态应快速接住，不重新播放完整 Awakening。 |

### 有效输入的判断

有效输入包括：普通字符、标点、换行、删除、撤销后继续输入、IME commit、在当前句附近的粘贴或替换。

不应直接触发写作深度的行为包括：纯方向键移动、滚动、打开命令面板、切换标签、复制、全选、格式快捷键、鼠标点击工具栏。

特殊情况：

- **删除也是写作**：Backspace / Delete 如果发生在当前句或当前段，应维持 Awakening 或 Flow，不要把它当成“退出”。
- **IME 组词期间不回落**：composition 正在进行时，停顿可能只是候选选择，不能触发 Return。
- **大段粘贴谨慎处理**：一次性粘贴很长文本更像插入事件，不应立刻进入 Flow；可进入短暂 Awakening，然后观察是否继续编辑。
- **SRT / JSON 等结构文本**：时间码修正、括号补全、字段名编辑都应被视为写作，但结构导航不应误触发 Flow。

---

## 颜色渐变方式

颜色变化必须像状态层的气压变化，而不是背景氛围灯。正文文字颜色不变，正文底色不做可见呼吸，Bianchi Blue 和 Halo Cyan 不大面积铺开。

### 色彩路径

1. **Silence**
   - Cream 主导。
   - Graphite 承载正文和光标。
   - Silver 只保留极低对比的结构边缘。

2. **Awakening**
   - 当前句左侧的守护点从 Silver / Graphite 转向低亮 Bianchi Blue。
   - 色彩只出现在 1-2 个微像素或 1 条极短边缘刻度上。
   - 不给整行、整段或背景加蓝色。

3. **Flow**
   - Bianchi Blue 表示当前句的活性，只在确认时短暂出现。
   - Halo Cyan 表示系统正在安静维护连续性，例如保存、同步、焦点保持，但只能在边缘低频推进。
   - Silver rail 稍微更清楚，让用户潜意识知道“界面正在保护此处”。

4. **Afterglow Hold**
   - Bianchi Blue 逐步降为淡 Silver。
   - Halo Cyan 停止迁移，不继续循环。
   - 视觉像余温保留，而不是加载中。

5. **Return**
   - 所有活跃色回到 Silver，再回到 Cream / 无像素。
   - Return 只改变状态层 opacity 和像素颜色，不改变布局。

### 渐变规则

- 使用 **离散阶梯渐变**，不要连续柔光、模糊、发光或粒子扩散。
- 每次色彩变化限制在 120-300ms 的小步，Return 可延长到 500-900ms。
- 同一局部区域不要同时让 Halo Cyan 和 Bianchi Blue 都成为焦点。过程用 Halo Cyan，确认用 Bianchi Blue。
- Flow 不应越来越蓝；Flow 的成熟表现是界面更安静，而不是更亮。
- 颜色不能独立传达状态。位置、形状、持续时间也必须让状态可辨认。

---

## 哪些元素动 / 不动

### 可以动的元素

| 元素 | 动法 | 限制 |
| --- | --- | --- |
| 当前句守护点 | 在左侧边距 6-12 px 内显影、降亮、最多一格位移。 | 不贴近字形，不跟随每个字符跳动。 |
| 文稿脊线 / edge rail | Silver 到 Halo Cyan 的短段显影，表示写作深度和系统过程。 | 不形成长进度条，不循环吸眼。 |
| 保存 / 同步 bead | 文档标题旁或状态轨中短暂从 Graphite/Silver 转 Halo Cyan，再以 Bianchi Blue 确认。 | 不做旋转器，不做庆祝。 |
| 模式状态点 | 写作进入 Flow 时工具入口降噪，状态点更稳定。 | 不改变工具栏尺寸，不推动正文。 |
| SRT timeline tick | 当前字幕或播放位置可短暂 pulse。 | 仅在 SRT 语境中，且不把界面变成剪辑软件。 |

### 必须不动的元素

- 正文基线、行高、段距、字距、换行。
- 光标的真实坐标和滚动锚点。
- 当前句所在行的位置。
- 正文背景、段落背景、整行高亮。
- 主工具栏高度、版心宽度、页签高度。
- AI / 命令入口，不因 Flow 自动展开。
- 字数、计时、效率数据，不因 Flow 变成激励展示。

### 动画节奏

- Awakening 可以有一次 2-3 帧的 step pulse。
- Flow 不做连续动画，只允许低频状态维护：例如保存完成、同步短线、焦点确认。
- Afterglow Hold 停止所有推进，只保留弱静态状态。
- Return 是撤回动画，不是过场动画。

---

## 停笔余温机制

停笔余温是 B2 的核心。它的职责是把“没有输入”保护成“可能正在思考”。

### 余温阶段

1. **Micro Pause：0-3s**
   - 完全维持 Flow。
   - 不降亮，不提示，不改变状态。
   - 用户可能只是在找一个词。

2. **Thinking Hold：3-18s**
   - 停止新的 Halo Cyan 推进。
   - 当前句守护点保留，但 Bianchi Blue 降为低亮。
   - 工具栏仍保持安静，不主动浮出。

3. **Long Thought：18-45s**
   - 若光标仍在正文、窗口仍聚焦、没有显式离开，继续保留极弱 Silver 锚点。
   - 不显示“你还在吗”、不建议 AI、不打开侧栏。
   - 保存/同步状态仍可在边缘完成，但不能借机抢注意力。

4. **Return：45s 以后或显式离开**
   - 若没有输入、没有 IME 组词、没有当前选择操作，状态层回到 Silence。
   - Return 应像撤回脚印，不像关闭舞台灯。

### 重新进入

余温期内重新输入时，不播放完整 Awakening。系统应像笔尖重新落回同一张纸：

- 120-240ms 内恢复 Flow 的低亮状态。
- 当前句守护点可短暂 Bianchi Blue 确认一次。
- 不显示“恢复 Flow”之类文字。
- 不重置文档位置，不改变工具栏可见性。

### 禁止行为

- 停笔 5s 就弹出 AI 建议。
- 停笔后把工具栏、统计、提示词或命令入口浮出来。
- 用“写作状态结束”“专注中断”等语言评价用户。
- 用计时器、进度条、连续光效制造焦虑。
- 把停顿判定为失败、离开或需要干预。

---

## 性能风险

写作深度动画处在输入路径上，任何卡顿都会比普通动画更伤害信任。性能策略必须比视觉野心更重要。

主要风险：

1. **输入事件过密**
   - 每个 keydown 都触发动画会造成噪声和性能压力。
   - 应聚合输入节奏，只在状态边界变化时更新视觉。

2. **布局抖动**
   - 如果动画读取光标位置、段落尺寸后又写入样式，容易造成 layout thrash。
   - 状态层应预留位置，正文布局不参与动画。

3. **光标测量成本**
   - 富文本、IME、SRT、JSON 的光标定位可能昂贵。
   - 当前句守护点不需要逐字跟随，只需要在段落/句子锚点附近稳定存在。

4. **长时间低频循环**
   - Flow 中持续循环会耗电，并让用户逐渐注意到动画。
   - 处理动画超过 2s 应降级为静态 working bit。

5. **非整数缩放和抗锯齿**
   - 像素元素若被半像素缩放，会失去状态语言的硬边可信度。
   - Round 2 需要验证 1x、1.5x、2x、系统缩放、高 DPI 下的清晰度。

6. **后台标签和低电量**
   - 窗口失焦、后台、低电量、减少动态模式下，应立即暂停动画循环，只保留状态结果。

7. **IME / 组合输入误判**
   - composition 期间频繁闪动会干扰中文、日文等输入。
   - 组词阶段应被视作写作保护期，而不是空闲期。

性能目标建议：

- 写作输入期间不产生可见掉帧。
- 动画只使用 opacity、颜色、像素帧替换或极小 transform。
- 不因状态变化触发正文 reflow。
- Flow 空闲余温中无持续动画循环。
- 低性能模式下仍保留状态语义，但取消运动。

---

## 可访问性 / 静默选项

写作深度动画必须可降级，且降级后不损失产品可用性。

### 可访问性原则

- **减少动态**：系统开启 reduced motion 时，Awakening / Flow / Return 变成即时状态切换或静态像素变化。
- **不只靠颜色**：状态用位置、形状、明度、持续时间共同表达。Bianchi Blue / Halo Cyan 不能是唯一线索。
- **高对比可用**：高对比模式中，Bianchi Blue 和 Halo Cyan 可替换为 Graphite/Silver 的形状变化。
- **不打扰屏幕阅读器**：Silence、Awakening、Flow、Return 不应被作为可朗读状态反复播报。只有保存失败、冲突等真正需要用户处理的状态才进入辅助技术通知。
- **尊重认知负担**：Flow 不显示连续统计、不显示效率评价、不让用户感觉被观察。
- **色弱友好**：Halo Cyan / Bianchi Blue 的差异必须有位置和形状冗余，例如过程是短线，确认是点。

### 静默选项

建议设置三档，而不是只给一个开关：

| 档位 | 行为 |
| --- | --- |
| **Full Quiet** | 关闭写作深度动画，只保留保存/错误等必要状态。适合强专注或低刺激需求。 |
| **Reduced Depth** | 保留 Awakening / Flow 的静态边缘标记，取消迁移和 Return 动画。 |
| **Default Depth** | 使用完整但克制的 Silence → Awakening → Flow → Afterglow → Return 状态。 |

静默选项不应藏得很深。R!line 的核心承诺是保护句子，因此用户必须能快速选择“不要动”。

---

## Round 2 推荐方向

Round 2 建议把 B2 收敛成一个可验证的 **Thought-Protective Depth Ramp** 规格，而不是继续扩展动效种类。

### 方向 1：写作深度状态机规格

把 Silence、Awakening、Flow、Afterglow Hold、Return 定义成正式状态机，明确：

- 每个状态的进入和退出条件。
- 输入、删除、IME、粘贴、导航、滚动、失焦的处理方式。
- 当前句守护点、状态 rail、保存 bead 在各状态下的可见性。
- reduced motion / silent mode 的降级规则。

### 方向 2：三套阈值 profile 测试

建议 Round 2 测试三套阈值：

| Profile | 特点 | 适用假设 |
| --- | --- | --- |
| **Conservative** | Awakening 慢，Flow 慢，Return 更晚。 | 最能避免误判思考，适合 R!line 初始默认。 |
| **Balanced** | 本文建议区间的中值。 | 适合多数用户和演示原型。 |
| **Responsive** | Awakening 快，Flow 快，但 Afterglow 仍长。 | 适合键盘高频用户，但风险是状态更容易被注意到。 |

推荐默认从 **Conservative** 起步，因为 R!line 的哲学不是“更快反应”，而是“更少误判”。

### 方向 3：真实写作场景验证

Round 2 不应只看静态 mock。至少验证以下场景：

- 连续写 5 分钟，中间多次停顿找词。
- 写一句、删半句、重写。
- 中文 IME 组词停顿。
- 粘贴一段文字后继续编辑。
- SRT 时间码和字幕文本交替修改。
- JSON/Markdown 中结构编辑和 prose 编辑混合。
- 开启 reduced motion / silent mode。

### 方向 4：与 B1 / A1 / A4 对齐

- 与 B1 的 Edge Bit State System 对齐：B2 只定义时间和深度，不新增大型像素图案。
- 与 A1 的当前句保护层对齐：状态只在当前句外侧和边缘出现。
- 与 A4 的模式系统对齐：Flow 不能阻碍读/览/分栏切换，模式切换不重置写作锚点。

Round 2 的成功标准不是动画漂亮，而是用户在停笔思考时没有被系统误会。

---

## 可选素材请求 / Prompt

B2 的大部分动画建议优先程序化实现，因为写作深度依赖真实输入节奏，不适合用大图形素材承载。若需要 Rika 素材，应只请求极小的透明状态帧，用于测试边缘像素的情绪边界。

### Asset request

请求生成一组 R!line 写作深度微像素状态帧，用于验证 Silence、Awakening、Flow、Afterglow、Return 的边缘状态语言。透明背景，128x128 母版，有效图形控制在中心 16-36 px；实际 UI 显示应缩小到 4-12 px。素材只包含硬边像素点、短线、微小 rail，不包含文字、字母、角色、机器人、脸、图标、网格、粒子、光晕、奖励或复古游戏元素。

### Prompt

Create a minimal transparent-background pixel micro-animation sheet for R!line, a quiet writing instrument UI. The sheet represents writing depth states: Silence, Awakening, Flow, Afterglow Hold, and Return. Use tiny hard-edge square pixels only: a sentence guard point, a subtle edge rail, and a small state bead. Palette: graphite, silver, halo cyan, bianchi blue; cream is only the surrounding UI background and should remain transparent in the asset. Motion should feel like a quiet technical state changing over time, not a game effect. Awakening is a restrained Bianchi blue point appearing near the margin; Flow is a stable low-noise edge state with minimal halo cyan process indication; Afterglow gently dims without moving; Return fades back to silver and silence. No mascot, no face, no letters, no icons, no pixel font, no glow, no blur, no particles, no background grid, no celebration, no arcade style. Designed to protect uninterrupted writing and never distract from body text.

### 备选 Prompt：停笔余温

Create a tiny pixel afterglow animation for a quiet writing app. Transparent background. A small Bianchi blue sentence-state point slowly settles into silver over a few discrete frames, preserving the feeling that the writer may still be thinking. No pulsing loop, no warning, no prompt, no timer, no decorative glow. Minimal graphite and silver structure, one restrained blue accent, elegant and instrument-like.

---

## 一句话总结

R!line 的写作深度动画应该让用户感觉：**我停下来的时候，界面没有催我；我回来继续写的时候，它还在原地等这句话。**
