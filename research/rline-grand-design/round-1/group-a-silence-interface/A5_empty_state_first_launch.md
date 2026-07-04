# R!line Round 1 / Group A-5

## 设计标题

**第一句之前：可立即写的空白**

R!line 的第一次打开不应该像进入一款软件，而应该像把一张已经准备好的纸放到键盘前。它不问目的，不展示价值主张，不教用户“如何开始”。第一屏唯一真正的邀请，是已经处于可输入状态的光标。

## 理念理解

Empty State 在 R!line 里不是“没有内容时的替代界面”，而是写作发生前的静默状态。它要保护的是最脆弱的瞬间：用户还没有把想法变成第一句话，但已经靠近了它。

因此空状态的职责不是解释产品，而是降低进入文字的摩擦：

- 空白不是空洞，而是可承接。
- 像素不是装饰，而是系统仍然在线的最小证明。
- 第一次打开不是旅程开始页，而是一次已经完成准备的写作现场。
- 所有提示都必须让位给正文锚点，不移动行高、正文位置或注意力中心。

这组设计把 R!line 理解为“安静的书写仪器”：可靠、低占用、始终先给句子让路。

## 首次打开体验

首次打开后直接进入一个新文档，焦点已经在正文第一行。

屏幕结构建议：

- 背景为 Cream，保持足够留白，但不做大面积插画、网格或粒子。
- 正文列居中偏上，宽度接近长文舒适阅读区，而不是营销页式大标题区。
- 第一行出现 Graphite caret，等待输入。
- 顶部或左上角仅保留极轻的文档名：`Untitled` / `未命名`，Silver 色，低对比。
- 不弹窗、不启动教程、不展示账号引导、不要求选择模板。
- 如果必须请求系统权限，延迟到相关功能被主动触发时再请求。

第一次启动的 0-2 秒可以有极短的“准备完成”感，但不能占据主画面：例如右上角一个 1px Halo Cyan 点从暗到亮再归于 Silver，表达本地文档已就绪。正文锚点不动。

## 空白文档视觉

空白文档需要“有空气，但不是海报”。

建议画面：

- Cream 世界作为默认纸面。
- 正文区域没有居中口号，不出现“Start writing”“Capture your thoughts”这类文字。
- 光标位于第一行真实输入位置，而不是视觉中心。
- 行距、页边距、字体大小直接采用正常写作状态，不为 empty state 单独放大。
- 可在正文第一行左侧或页边放置一个非常弱的 1px Silver 起始标记，帮助用户感到“这里就是开始处”。
- 页面底部不放快捷键提示，避免把第一次打开变成学习场景。

空白页的核心视觉应该是：用户已经在文档里面，而不是站在文档门口。

## `+` 页行为

`+` 的行为必须稳定、即时、无选择负担。

建议规则：

1. 点击 `+` 后立即创建一个新页面，并把焦点放到新页面第一行。
2. 不打开模板选择、不要求命名、不弹出确认。
3. 新页面默认名为 `Untitled`，当用户输入第一行后，可在安静规则下派生标题。
4. 页面列表中，新页面以一条 Silver 细线或极淡页签出现；当前页面用 Bianchi Blue 的 1px 边缘确认。
5. 如果当前页面完全空白，继续点击 `+` 仍创建新页面，但页面列表应能清楚显示多个空页，避免用户以为点击无效。

备选 Round 2 可测试规则：当当前页面是首次启动的“原初空白页”且完全未改动时，第一次点击 `+` 只确认当前页已可写，不再复制第二个空白页。但我不推荐作为默认，因为它破坏了 `+` 的可预期性。

## 新建页面反馈

新建页面反馈应该告诉用户“页面已出现、可以写”，而不是庆祝。

推荐反馈：

- 页面列表中新页插入位置出现 2-3 帧 Halo Cyan 像素扫过，随后退回 Silver。
- 当前页边缘出现 1px Bianchi Blue 短线，持续约 300-500ms。
- 光标直接落到新页第一行，正文区域不位移。
- 若键盘创建新页，反馈同样发生，但不出现 toast。
- 如果新建失败，才允许出现极短错误文本，位置在页边或状态栏，不覆盖正文。

反馈节奏要像机械键盘的确认：短、准、可信，不像游戏奖励。

## 保存状态

保存状态是 R!line 最适合使用“像素最小存在”的地方。

状态建议：

- `Saved` 不常驻显示文字，默认以一个 Silver 单像素状态点存在。
- 正在保存时，状态点变为 Halo Cyan，并做一次非常小的 2-3 帧脉冲。
- 保存完成后回到 Silver，或短暂闪 Bianchi Blue 再静止。
- 离线或保存受阻时，状态点变为 Graphite 边框空心点，并在用户暂停输入时显示简短状态文本。
- 不使用“保存成功”toast，不在正文附近插入提示。

关键原则：保存反馈证明系统可靠，但不能让用户开始观察系统。

## 像素最小存在

像素语言在 empty state 中只承担三件事：

- **存在证明**：系统已就绪、文档存在、保存机制在工作。
- **焦点确认**：当前页面、当前输入处、刚创建的页面。
- **状态迁移**：从创建到可写、从编辑到保存、从保存中到已保存。

建议像素单位：

- 1px 状态点。
- 1px 当前页边线。
- 2x2 或 3x3 的微型确认块。
- 极短的水平扫描线，但只在页边或状态区出现。

禁止方向：

- 大面积像素网格。
- 复古游戏边框。
- 会吸引视线的循环动画。
- 像素字体作为正文或主要说明。
- 空白页中央的像素吉祥物。

R!line 的像素应像仪器灯，不像主题皮肤。

## 避免 onboarding 打断

第一次打开必须避免以下打断：

- 欢迎页。
- 功能导览。
- 模板选择。
- AI 助手自我介绍。
- 账号登录墙。
- “三步开始写作”。
- 快捷键大列表。
- 中央 placeholder 教育文案。

必要信息可以被折叠到被动层：

- 菜单里有 `Help` 或 `Shortcuts`，但不主动打开。
- 页边状态可以在 hover 时显示含义。
- 第一次使用 `+`、保存、搜索等功能时，只给局部微反馈，不弹说明。
- AI 能力如果存在，只能作为边缘能力，不占据空白正文。

判断标准：用户第一次启动后，不阅读任何产品文字，也应该能在一秒内开始输入。

## 风险

- **过度空白导致不确定**：完全没有任何起始标记时，用户可能不知道是否可输入。解决方向是保留真实光标和极弱起始标记。
- **状态点语义过隐**：像素状态太小可能无法理解。解决方向是在 hover 或暂停时显示短标签，而不是常驻文案。
- **多空白页困惑**：连续点击 `+` 会产生多个未命名空页。解决方向是在页面列表中明确显示插入和当前页，而不是阻止创建。
- **保存反馈被误认为装饰**：Halo Cyan 脉冲如果太漂亮，会偏离仪器感。解决方向是限制持续时间和面积。
- **无 onboarding 影响功能发现**：用户可能晚一些发现高级功能。解决方向是接受“晚发现”，优先保护第一句。

## Round 2 推荐方向

Round 2 建议收敛为两个可测试候选：

### 方向 A：Paper Already Waiting

最克制的方案。首次打开就是 Cream 纸面、Graphite caret、Silver 文档名和 1px 保存点。它最符合“立即写”和“不中断”，适合作为主方向。

需要在 Round 2 具体化：

- 首屏布局尺寸。
- 光标位置。
- 文档名和保存点位置。
- 页面列表出现/隐藏规则。
- 空白页和有内容页之间的状态转换。

### 方向 B：Instrument Wake

保留同样的可写第一屏，但加入一次极短的仪器唤醒反馈：页面边缘 1px Halo Cyan 线扫过，确认文档已经准备好。它更有产品记忆点，但风险是稍微靠近“启动动画”。

需要在 Round 2 验证：

- 动画是否仍然不抢句子。
- 动画是否影响低端设备启动感。
- 用户是否会把它理解为装饰而非状态。

我的推荐：以方向 A 为基线，吸收方向 B 的状态反馈作为可选微动效，而不是让唤醒成为每次启动的主角。

## 可选素材请求 / Prompt

这些素材不是主视觉，只用于探索像素状态语言和页边反馈。

### 素材 1：保存状态像素点序列

Prompt:

> Minimal pixel UI state indicator for a quiet writing instrument, 1px to 3px scale, cream background, graphite and silver base colors, tiny halo cyan pulse for saving, tiny bianchi blue confirmation for saved, no retro game style, no icon set, no text, no decorative grid, calm instrument light, transparent background optional, 8-frame animation reference.

### 素材 2：新建页面页边确认

Prompt:

> Subtle pixel-edge feedback for creating a new blank writing page, cream paper surface, one-pixel silver page rail, brief bianchi blue current-page edge, tiny halo cyan insertion flash, quiet productivity tool, not playful, not arcade, no mascot, no typography, 6-frame animation reference.

### 素材 3：首次打开仪器唤醒微动效

Prompt:

> Extremely restrained first-launch micro animation for a minimalist writing app, cream blank document already focused, graphite caret ready to type, one-pixel halo cyan readiness signal near the edge, silver metadata, no welcome screen, no tutorial, no marketing text, no retro pixel art, no background particles, calm and reliable.

## 一句话结论

R!line 的 empty state 不应告诉用户它是什么；它应该已经让用户开始写。第一次打开最好的设计，是用户几乎没有意识到自己通过了一个“首次体验”。
