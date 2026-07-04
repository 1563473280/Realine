# R!line Round 1 / Group B-1: Pixel State Language

## 设计标题

**Atomic State: 像素作为技术状态的最小可见单位**

R!line 的像素不是风格装饰，也不是复古界面符号。它的职责是把系统状态压缩到最小、最低打扰、最可信的视觉单位里：一个 bit、一个 frame、一个 cursor 旁的证据、一个保存已经发生的痕迹。

## 理念理解

R!line 的主任务是保护正在发生的句子。任何视觉语言只要让用户意识到“界面正在表演”，就已经离写作仪器太远。像素因此不应被理解为主题皮肤，而应被理解为一种状态语法：只有当系统状态需要被感知时，像素才出现；状态结束后，像素回到静默。

B1 的判断是：**像素负责让技术存在，但不能让技术占据。**

它应该替代更吵的反馈形式，例如 toast、弹窗、加载旋转器、整段高亮、闪烁提示和助手插话。它的表达边界是注意力外圈：页边、标题栏边缘、状态脊线、时间轴、命令面板内部。它不进入正文笔画，不推动排版，不改变当前句子的锚点。

像素在 R!line 中承担六项职责：

1. **证明系统可靠**：保存、同步、索引、处理中的状态必须可被轻轻确认。
2. **保护写作锚点**：状态反馈只在文本外侧出现，不改变行高、段距、滚动位置或光标坐标。
3. **表达技术时间**：frame、tick、processing、SRT timeline 可以用像素表达离散时间。
4. **降低反馈成本**：用 1-3 个像素替代大面积 UI 变化。
5. **区分状态强度**：Graphite/Silver 是稳定与结构，Halo Cyan 是过程，Bianchi Blue 是唤醒与确认。
6. **保持可撤回**：像素状态必须短暂、可忽略、可消失；不能成为永久装饰层。

## 像素可出现的状态清单

R!line 的默认状态是无像素。像素只在下列状态出现，且每一种状态都必须能回答三个问题：它代表什么系统事实？它出现在哪里？它何时消失？

| 状态 | 系统含义 | 允许位置 | 像素规则 |
| --- | --- | --- | --- |
| 0. 静默 | 没有需要报告的技术状态 | 无 | 不显示像素。Cream 画布、正文、光标保持主导。 |
| 1. 焦点就绪 | 当前写作位置已获得输入焦点 | 当前段落外侧 6-12 px，或文稿脊线对应高度 | 1 个 Graphite/Silver 像素点，静止，不闪烁。只有键盘焦点变化时移动。 |
| 2. 句子捕获 | 用户正在输入，当前句子处于活跃状态 | 当前段落外侧，不贴到字形边缘 | 1-2 个 Bianchi Blue 像素，输入开始后短暂出现，空闲 700-1200ms 后退回焦点就绪。不能跟随每个字抖动。 |
| 3. 按键确认 | 某个命令键或格式键被系统接受 | 命令面板、格式浮层、标题栏边缘 | 单个 Bianchi Blue 像素做一次 100-160ms 的 step pulse。正文普通输入不逐键显示确认，以免形成噪音。 |
| 4. 保存排队 | 本地变更已进入保存队列 | 文档标题旁、状态脊线、页边状态槽 | 2 个 Silver/Graphite 像素形成短横或小栈，静止或一格位移。不得使用旋转器。 |
| 5. 保存完成 | 当前变更已落盘 | 与保存排队同一位置 | 1 个 Bianchi Blue 像素锁定 500-900ms，然后转为 Silver 或消失。只确认事实，不庆祝。 |
| 6. 同步/处理 | 云同步、索引、解析、导出等过程正在进行 | 侧边状态轨、标题栏尾端、非正文区域 | Halo Cyan 2-4 帧离散推进，最多低频循环。超过 2s 后降级为静态 working bit，避免持续吸眼。 |
| 7. 离线/待恢复 | 系统可靠性下降，但写作仍可继续 | 状态脊线底部或标题栏次级位置 | Graphite 外壳 + Silver 缺口。必要时配合文字状态，但像素本身不闪红、不警报。 |
| 8. 冲突/需处理 | 保存或同步需要用户选择 | 页边状态槽，不覆盖正文 | 2-3 个 Graphite 像素形成断裂标记，Bianchi Blue 只用于当前可操作入口。必须提供文字说明入口，不能只靠颜色。 |
| 9. SRT / 时间轴 tick | 时间、帧、字幕边界、播放头经过某点 | SRT timeline、文稿脊线的时间映射层 | 竖向 1 px 脊线 + 1 个 Halo Cyan/Bianchi Blue tick。只在经过或选中时 pulse 一次。 |
| 10. 格式边界 | Markdown、标题、引用、列表等结构被识别 | 格式面板、段落外侧 10-16 px、hover 后出现 | Graphite 小框或 Silver tab，不进入文本行内。默认隐藏，只有用户查看结构或 hover 时出现。 |
| 11. 选择锚点 | 当前选区或跳转目标被定位 | 选区起止外侧、文稿脊线 | 两个 Silver 像素端点。键盘移动选区时可短暂转 Bianchi Blue。不得把整段包成像素框。 |
| 12. AI/助手处理中 | 用户主动请求的智能处理正在后台运行 | 边栏、命令面板、状态轨 | 2x2 Halo Cyan 小矩阵或 3 帧帧序列。禁止角色化、头像化、对话气泡化。AI 不进入主写作面。 |
| 13. 不可用/禁用 | 命令当前不可用 | 命令面板内部 | 低透明度 Silver 像素或完全省略。禁用状态优先通过文字和控件状态表达，像素只做辅助。 |

## 每种状态的共同规则

### 出现规则

- 像素必须由真实系统状态触发，不能为了“让画面更像 R!line”而常驻。
- 同一个局部区域最多同时显示一种活跃像素状态。保存、同步、AI 处理同时发生时，应合并到状态轨，而不是堆叠多个动画。
- 当前句子附近只允许焦点、句子捕获、选择锚点三类像素，其余状态必须退到边栏、标题栏或文稿脊线。
- 状态像素出现前后不得改变正文的行高、字距、段距、换行、滚动锚点和光标位置。

### 运动规则

- 运动必须是离散帧，不做连续漂浮、粒子扩散、弹性回弹、发光呼吸。
- 保存确认、按键确认、timeline tick 都是单次事件，只 pulse 一次。
- 处理状态可循环，但循环应低频、短帧数、低面积；长任务超过 2s 后转为静态状态点并依靠文字状态解释。
- 动画只能改变像素自身的亮度、位置一格、或帧序列，不改变周围 UI 的尺寸。

### 语义规则

- Graphite 表示结构、稳定、可依赖。
- Silver 表示次级信息、等待、不可抢占的状态。
- Halo Cyan 表示过程、迁移、系统正在轻声工作。
- Bianchi Blue 表示唤醒、确认、当前句子的活性。
- Cream 不进入透明 PNG 素材本体，它属于界面底色和写作空气。

## 禁止像素出现的地方

以下位置和行为会把像素从状态语言推向装饰或游戏化，应在 Round 1 即判定为禁止：

- 正文笔画、正文内联图标、正文中的像素字体。
- 当前句子的字形内部、标点旁边、光标后方的输入路径。
- 正文背景的大面积网格、扫描线、噪点、粒子、星点、装饰循环。
- 段落外框卡片化、整段像素边框、hover 后整段冒出工具像素。
- 空白文档中的常驻像素图案或欢迎插画。
- AI 助手头像、宠物、机器人、对话气泡进入主写作面。
- 保存、同步、错误状态用烟花、奖励、徽章、完成动画表达。
- 工具栏中用像素图标替代清晰命令语义，导致用户需要猜测功能。
- 任何会造成正文重排、锚点跳动、滚动位置变化的像素反馈。
- 仅靠颜色传达错误、冲突、不可用等高风险状态。

## 素材尺寸、透明度、颜色规则

### 尺寸

- 生成和归档母版可使用 **128x128 transparent PNG**，便于 Rika fallback、帧提取和人工评审。
- 实际 UI 中的状态像素应远小于母版：正文邻近状态建议显示在 **4-8 px** 范围；状态轨和时间轴 tick 建议 **8-16 px**；面板徽记不超过 **20 px**。
- 母版中的有效图形不应铺满 128x128。建议有效内容控制在中心 **16-36 px**，保留透明边界，方便裁切和对齐。
- 只能做整数倍缩放，避免半像素模糊。若在 Web 中实现，应保持像素网格对齐，并使用清晰的 nearest-neighbor 渲染策略。

### 透明度

- PNG 背景必须为 alpha 0。
- 单个像素优先使用 alpha 255 的硬边，不在素材内部做半透明抗锯齿。
- inactive、disabled、background 等弱状态优先通过整层 opacity 控制，而不是在 PNG 内混入大量半透明像素。
- 不使用阴影、外发光、模糊光晕。Halo Cyan 的“halo”是语义，不是视觉光效。

### 颜色

基于 director brief 和现有素材采样，Round 1 可采用以下临时技术色值，Round 2 再统一品牌 token：

| 语义 | 暂定色值 | 用法 |
| --- | --- | --- |
| Graphite | `#2D3034`, `#2B2F33` | 主结构、稳定状态、小框架 |
| Silver | `#C6CFCE`, `#99A8A9` | 次级结构、等待、禁用、边界 |
| Halo Cyan | `#8BEEEE` | 处理、迁移、timeline active |
| Bianchi Blue | `#2DD2EC` | 确认、唤醒、当前句子活性 |
| Cream | 由界面背景提供 | 不作为透明素材中的填充色 |

同一组件中，Halo Cyan 和 Bianchi Blue 不应同时大面积出现。若需要区分“处理中”和“确认完成”，过程用 Halo Cyan，完成瞬间用 Bianchi Blue，一次只让一个状态成为焦点。

## 已有素材的使用判断

| 素材 | 判断 | 使用建议 |
| --- | --- | --- |
| `srt_timeline_tick_CANDIDATE_PASS.png` | **通过** | 最符合 B1 方向。它像 frame/tick/state marker，而不是装饰图标。建议进入 Round 2，作为 SRT timeline、文稿脊线 tick、处理完成节点的基础素材。需测试在 8-16 px 显示时是否仍清晰。 |
| `save_mark_FIXABLE_CANDIDATE.png` | **可修正后使用** | 保存语义成立，但当前图形略像独立 icon。建议减少外框面积，把右下 Bianchi Blue 两点收束成“完成锁点”，用于标题栏或状态轨，不放在正文旁。 |
| `format_tab_badge_FIXABLE_CANDIDATE.png` | **可修正后使用** | 可以作为格式边界或 tab badge，但 Graphite 框架较重，容易像工具按钮。建议降低黑色块重量，缩短底部横线，只在格式面板或段落 hover 结构视图出现。 |
| `companion_glyph_REFERENCE_ONLY.png` | **仅参考，不进入产品主界面** | 它已经接近小机器人、设备脸或 companion 角色，会把 AI 存在感推到主舞台。可参考其 cyan/graphite 比例和透明硬边，但不应作为助手入口、等待状态或品牌吉祥物。 |

现有四个素材的共同优点是：128x128 透明画布、alpha 只有 0/255、色彩集中在 Graphite/Silver/Cyan/Blue。这与 B1 的硬边状态语言一致。共同问题是：母版图形在 128 canvas 中更像“图标”，Round 2 需要裁切、缩放和场景化，验证它们在真实编辑界面中是否还能保持低打扰。

## 风险

- **装饰漂移**：像素一旦常驻背景、边框或空白页，会立刻变成主题皮肤。
- **状态过载**：保存、同步、AI、格式、时间轴都用像素表达时，容易形成小型仪表盘噪音。
- **蓝色过度吸眼**：Halo Cyan 和 Bianchi Blue 都有高唤醒度，必须限制面积和持续时间。
- **图标化风险**：128x128 母版容易被误用成工具图标，而不是状态原子。
- **角色化风险**：companion 类图形会把“智能存在”变成角色占位，违背 Claude-like 的低占用原则。
- **可访问性风险**：颜色不能独立承担错误、冲突、不可用等状态。必须有文字、位置或形状冗余。
- **技术实现风险**：非整数缩放、抗锯齿、半透明混色会让像素语言变脏，失去“bit/state”的清晰感。
- **写作锚点风险**：任何靠近正文的状态反馈都可能无意中造成重排或注意力跳动，需要在真实编辑器中测试。

## Round 2 推荐方向

Round 2 建议把 B1 收敛为两条可验证系统，而不是继续扩展更多像素图案。

1. **Edge Bit State System**
   - 定义正文外侧 6-12 px 的焦点、句子捕获、选择锚点、保存完成四类微状态。
   - 做一张真实编辑器截图级 spec，验证像素靠近文字但不侵入文字。
   - 与 Group A 的 typography/read-write mode 规则对齐，尤其确认行高、段距和滚动锚点不受影响。

2. **Spine / Timeline Tick System**
   - 以 `srt_timeline_tick_CANDIDATE_PASS.png` 为核心，定义文稿脊线、SRT 时间轴、处理节点、同步节点的共同语法。
   - 把 tick 分为 passive、active、selected、confirmed 四态，使用同一结构，不新增装饰图案。
   - 测试 8 px、12 px、16 px 三档显示尺寸。

3. **Save / Sync Trust Loop**
   - 将 `save_mark_FIXABLE_CANDIDATE.png` 修正为低打扰保存确认。
   - 明确从“保存排队”到“保存完成”到“静默”的时间曲线。
   - 禁止庆祝式完成动画，优先建立“像好键盘一样可靠”的反馈感。

推荐优先级：**Spine / Timeline Tick System > Edge Bit State System > Save / Sync Trust Loop**。原因是 timeline tick 最能体现像素作为 frame/state 的技术本质，也最不容易滑向装饰；Edge Bit 则是 R!line 与正文关系的关键边界，必须尽早验证。

## 可选 Rika Asset Request / Prompt

### Asset request

请求生成一组透明背景、非角色化、非图标化的 R!line 像素状态 sheet，用于 Round 2 验证。每个状态 4 帧以内，128x128 PNG 母版，有效内容位于中心 16-36 px。状态包括：focus ready、sentence capture、save queued、save confirmed、processing、timeline tick、selection anchor、conflict marker。不要文字、不要字母、不要机器人、不要光晕、不要粒子、不要复古游戏 UI。

### Prompt

Create a minimal pixel state language sprite sheet for R!line, a quiet writing instrument interface. Transparent background. No characters, no mascot, no face, no letters, no decorative icons, no retro arcade style. Use tiny hard-edge square pixels only, with effective artwork centered in a small 16-36 px area inside a 128x128 canvas. Palette: graphite, silver, halo cyan, bianchi blue; cream is only a background reference and should not fill the transparent asset. States: focus ready, active sentence capture, save queued, save confirmed, processing, SRT timeline tick, selection anchor, recoverable conflict. Motion should be subtle step-frame movement, 2-4 frames per state, no glow, no blur, no particles, no grid, no celebration. The assets should feel like technical state bits near the margin of a text editor, not game UI.
