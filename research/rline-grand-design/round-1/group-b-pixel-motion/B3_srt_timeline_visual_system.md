# R!line Round 1 / Group B-3: SRT Timeline Visual System

## 设计标题

**Foreground Thread: 当前书写永远前置的 SRT 多角色时间轴**

这个方向把 SRT 页面理解为一台安静的时间显微镜：它不是剪辑软件，不是字幕工程面板，也不是多角色聊天剧场。它的任务是让作者在处理多角色字幕、重叠发言和时间错位时，始终知道“我正在写哪一句”，同时还能低成本理解其他角色在同一时间段内发生了什么。

核心判断：**当前 block 是写作对象，时间轴是证据层，其他角色是背景关系。**  
视觉系统必须让当前书写 block 永远前置，但不能把背景角色变成噪音，也不能让重叠冲突抢走正文锚点。

## 理念理解

R!line 的总原则是保护正在发生的句子。SRT 页面天然比普通写作更复杂，因为它同时包含文本、时间、角色、播放头、重叠关系和微调命令。这里最危险的设计倾向是把 SRT 做成视频剪辑时间线：多轨道、强颜色、高密度 block、持续运动的播放头、拖拽吸附提示、冲突警报。这些都会让用户开始“操作界面”，而不是继续写句子。

B3 的理念是把 SRT 复杂度分成三层：

1. **写作层**：当前正在编辑的 block，拥有最高层级、最清楚的文字、最稳定的空间。
2. **关系层**：相邻 block、同角色前后句、重叠角色，提供必要上下文，但不与当前 block 竞争。
3. **证据层**：右侧/底部时间线、tick、播放头、错位提示，证明系统理解时间，但不把时间轴变成主舞台。

像素在这里不是装饰。它只用于表达离散时间、block 边界、角色轨迹和键盘调整反馈。它应该像一串 frame/tick/state marker，而不是像 UI 皮肤。

## 页面基本构成

SRT 页面建议采用三块区域：

| 区域 | 职责 | 视觉优先级 |
| --- | --- | --- |
| 中央 block 编辑区 | 当前字幕文本、角色、起止时间、局部上下文 | 最高 |
| 右侧角色时间脊线 | 展示当前视窗内的多角色位置、重叠、当前 block 所在时间 | 中 |
| 底部精密时间线 | 用于左右微调、播放头定位、局部时间缩放 | 中低，交互时升高 |

中央 block 编辑区保持 Cream 背景和 Graphite 正文。右侧/底部时间线默认弱化，只有当用户移动、选择、播放、微调时间时才短暂升高可见度。

## 右侧时间线方案：Role Spine

右侧时间线是一条垂直的角色脊线，用来回答：“当前这一屏里，谁在什么时候出现？”

### 结构

- 右侧保留 44-64 px 宽的时间脊线区域。
- 中央是一条 1 px Graphite/Silver 主脊线，表示当前可见时间范围。
- 每个角色拥有一条贴近主脊线的小型 offset lane，不做完整轨道，只做短 segment。
- 当前 block 对应位置显示 `srt_timeline_tick_CANDIDATE_PASS.png` 的裁切/缩放版本。
- 其他 block 用 1-2 px 宽的 Silver 或角色弱色短线表示，不显示完整卡片。

### 角色 lane

角色 lane 不应像剪辑软件那样横向铺开。建议最多可同时显示 4 条 offset lane：

| lane | 含义 | 位置 |
| --- | --- | --- |
| L0 | 当前角色 | 靠近主脊线内侧 |
| L1 | 与当前 block 重叠的角色 | 主脊线外侧一格 |
| L2 | 上一个/下一个发言角色 | 更外侧，低透明度 |
| L3 | 其他背景角色 | 仅在 hover/定位时出现 |

超过 4 个角色同屏时，不继续新增线条，而是在重叠区域显示一个 compact cluster marker，并在当前 block 附近提供文字列表或图例入口。

### 状态

| 状态 | Role Spine 表现 |
| --- | --- |
| 静默浏览 | 细 Silver 脊线 + 低透明角色 segment |
| 当前 block | Bianchi Blue tick，一次 step pulse 后静止 |
| 播放头经过 | Halo Cyan tick 沿主脊线离散跳动，不连续滑动 |
| 重叠发生 | 对应时间段出现 2-3 个错位 segment，避免大面积叠色 |
| 键盘微调中 | 当前 segment 端点出现 1 格位移反馈，松键后回到静态 |

## 底部时间线方案：Quiet Timing Ruler

底部时间线用于精确调整 start/end，而不是持续展示全部剧情结构。它在用户不操作时应非常安静，接近一条细尺。

### 结构

- 底部高度建议 36-52 px。
- 中央显示当前 block 的局部时间窗口，例如前后 2-5 秒。
- 主刻度只显示秒级或半秒级，避免密集网格。
- 当前 block 是最清楚的短条；相邻 block 以低透明短条出现。
- 重叠 block 不堆高，不形成多层轨道，而是轻微垂直错位 2-4 px。

### 两种显示模式

| 模式 | 触发 | 表现 |
| --- | --- | --- |
| Quiet mode | 默认、打字时 | 只有当前 block 的 start/end、播放头和少量刻度 |
| Adjust mode | 按住时间调整键、拖动端点、播放定位 | 显示更清楚的端点、重叠段、角色色点和微调数值 |

Quiet mode 保护写作；Adjust mode 才允许底部时间线提高信息密度。退出调整后 700-1200ms 退回 Quiet mode。

## Block 卡片规则

SRT block 不能变成一组花哨卡片。它应更像“可编辑句段 + 时间证据条”。

### 当前 block

- 当前 block 永远前置，视觉层级最高。
- 背景使用 Cream 或略暖的 Cream variant，不使用强色填充。
- 左缘有 2 px 以内的角色色短线，不包围整张卡。
- start/end 时间在 block 顶部或右上角，以 Silver/Graphite 小号数字显示。
- 当前角色名可显示在左上，但不做头像、气泡、舞台感标签。
- 正文使用普通高可读字体，不使用像素字体。
- 选中或打字时，不改变 block 宽度、高度、行高、正文位置。

### 背景 block

- 背景 block 不与当前 block 平级竞争。
- 文本透明度降低，角色色只保留为左缘短线或小点。
- 时间信息可保留，但细节减少。
- 非当前 block 不显示完整操作按钮。
- 与当前 block 相距较远时，只在右侧脊线/底部时间线保留证据，不在中央区展示完整 block。

### Block 密度

| 层级 | 文字 | 时间 | 角色色 | 操作入口 |
| --- | --- | --- | --- | --- |
| 当前 block | 完整清晰 | 完整 start/end | 清楚但低面积 | 可见 |
| 相邻 block | 可读但弱化 | 简化 | 小点/短线 | hover 或键盘聚焦 |
| 重叠 block | 只显示必要文本片段 | 显示重叠边界 | 错位短线 | 进入重叠检查时可见 |
| 远端 block | 不显示或摘要 | 只在线上体现 | 在线上体现 | 无 |

## 角色图例

角色颜色必须服务识别，而不是制造彩色时间线。建议建立一套“低饱和角色底色 + 高确定性当前状态”的规则。

### 基础角色色

| 角色 | 建议色相 | 用法 |
| --- | --- | --- |
| Speaker A | Bianchi Blue family | 当前角色或主角色，面积必须小 |
| Speaker B | muted green-cyan | 对话对象，避免和 Halo Cyan 混淆 |
| Speaker C | muted amber | 第三角色，用于短线/点，不做大面积填充 |
| Narrator/System | Graphite/Silver | 旁白、说明、非对白 |
| Unknown | Silver dashed | 未识别或待分配角色 |

角色色只允许出现在三类位置：

- block 左缘短线或角色小点；
- 右侧 Role Spine 的 offset segment；
- 底部 Quiet Timing Ruler 的短条端点。

禁止用整张 block 背景填角色色。禁止用头像、气泡、强标签来区分角色。颜色不能作为唯一识别方式，角色名或缩写必须在当前 block、hover、图例或详情中可见。

## 当前 block 与背景角色关系

当前 block 的规则是：**文本优先，关系退后，冲突可见但不叫喊。**

### 层级关系

1. 当前 block 的正文永远最清楚。
2. 当前角色的时间 segment 与当前 block 对齐，使用 Bianchi Blue 或角色主色短线。
3. 背景角色在右侧脊线和底部时间线中可见，但中央区域只保留必要上下文。
4. 重叠角色不覆盖当前文本，不用半透明色块压在当前 block 上。
5. 当背景角色与当前 block 同时发声时，先显示“关系证据”，再提供进入重叠编辑的入口。

### 前置表现

当前 block 前置不靠阴影和浮夸放大，而靠四个稳定信号：

- 正文不降透明度；
- block 边界最清楚；
- 时间端点最完整；
- 对应 timeline tick 处于选中态。

背景角色即使与当前 block 重叠，也只在外围显示：右侧错位 segment、底部轻微偏移条、当前 block 下方的一行弱提示。

## 重叠处理

SRT 多角色最容易失控的地方是重叠。B3 建议不用红色冲突警报，也不用大面积叠色，而使用“错位可读”的视觉策略。

### 重叠错位规则

- 同时间段有两个角色时，底部时间线的两个短条垂直错开 2 px。
- 三个角色以内，最多错开 4 px；超过三个角色改用 cluster marker。
- 右侧 Role Spine 使用水平 offset lane，而不是颜色混合。
- 当前 block 永远占最内侧 lane，背景重叠角色向外侧偏移。
- 重叠边界用 1 px Graphite/Silver notch 表示，不使用警示红。

### 重叠类型

| 类型 | 含义 | 视觉处理 |
| --- | --- | --- |
| soft overlap | 两句自然抢话或尾音重叠 | Silver notch + 角色短线错位 |
| hard collision | 两条字幕不应同时占屏但时间相撞 | Graphite broken notch + 文字提示入口 |
| intentional chorus | 多角色同时说同一句 | cluster marker + 同步端点 |
| unknown overlap | 角色未识别但时间相交 | Silver dashed marker |

### 编辑入口

当前 block 下方可出现一行弱提示，例如“overlaps B by 0.4s”，但它应该是 secondary metadata，不是弹窗。用户按确认或进入重叠检查后，底部时间线进入 Adjust mode，显示更完整的重叠关系。

## 键盘上下/左右调整时的视觉反馈

SRT 页面应优先键盘可控。视觉反馈要确认“系统收到了调整”，但不能变成逐键闪烁噪音。

### 上/下：切换 block

| 操作 | 视觉反馈 |
| --- | --- |
| Up | 当前 block 上移到上一条，原 block 退为背景，相应 Role Spine tick 做一次 100-160ms Bianchi Blue step pulse |
| Down | 当前 block 下移到下一条，底部时间线窗口轻微重定位，正文锚点不跳 |
| Shift + Up/Down | 扩展选择多个 block，端点显示两个 Silver anchor，移动时短暂转 Bianchi Blue |

切换 block 时，页面不应整屏滚动闪动。若需要滚动，当前 block 的垂直位置应保持在稳定阅读带内，让用户感觉是材料经过，而不是锚点逃走。

### 左/右：调整时间

| 操作 | 视觉反馈 |
| --- | --- |
| Left/Right | 移动当前 block 的整体时间，底部短条按离散 step 位移一格 |
| Alt + Left/Right | 调整 start 端点，左端点出现 Bianchi Blue tick |
| Ctrl + Left/Right | 调整 end 端点，右端点出现 Bianchi Blue tick |
| Shift + Left/Right | 更大步长调整，底部刻度临时显示步长数值 |

反馈规则：

- 每次 key repeat 不逐次发光，只保持端点处于 active state。
- 停止输入 300-500ms 后，端点 pulse 一次表示确认。
- 若调整导致重叠，显示 notch 和弱提示，不抢焦点。
- 若调整解除重叠，notch 消失，当前 tick 转为 500-900ms confirmed state。

## 像素素材使用

`assets/pixel-static-candidates/selected/srt_timeline_tick_CANDIDATE_PASS.png` 应作为 B3 的核心素材。它的优势是：128x128 transparent PNG、硬边、非角色化、像 frame/tick/state marker，而不是图标。

### 使用位置

| 位置 | 用法 |
| --- | --- |
| 右侧 Role Spine | 当前 block tick、播放头经过、选中节点 |
| 底部 Quiet Timing Ruler | start/end active tick、confirmed tick |
| 重叠边界 | 裁切成更小 notch 或端点 marker |
| Round 2 prototype | 测试 8 px、12 px、16 px 三档显示 |

### 使用规则

- 不直接以 128x128 尺寸显示。
- UI 中建议裁切有效图形后以 8-16 px 显示。
- 只做整数倍缩放，保持 nearest-neighbor 清晰度。
- Bianchi Blue 用于当前/确认；Halo Cyan 用于播放头经过或处理中；Silver 用于背景 tick。
- 不加阴影、模糊、外发光、粒子。
- 不让 tick 常驻满屏；只有当前、经过、选中、重叠边界需要可见。

### 建议派生

Round 2 可从同一素材派生四态：

| 状态 | 派生方式 |
| --- | --- |
| passive | Silver/Graphite，低透明，静止 |
| active | Bianchi Blue，单次 step pulse |
| passing | Halo Cyan，随播放头离散移动 |
| confirmed | Bianchi Blue 停留 500-900ms 后退为 Silver |

## 风险

- **剪辑软件化**：如果右侧/底部时间线变成多轨道工程面板，R!line 会失去写作仪器的安静感。
- **角色色过载**：多角色很容易变成彩色标签系统，必须限制角色色面积。
- **当前 block 不够前置**：如果重叠角色、播放头或时间线抢走视觉焦点，用户会忘记自己正在写哪一句。
- **重叠提示过度警报**：大面积红色、弹窗或冲突 icon 会让自然对话重叠显得像错误。
- **像素装饰漂移**：tick 若常驻过多，会从状态证据变成背景花纹。
- **键盘反馈噪音**：每次 key repeat 都 pulse 会产生闪烁感，尤其在微调时间时打断判断。
- **可访问性不足**：角色色不能独立传达角色和冲突，必须有角色名、lane 位置、notch 形状或文字提示冗余。
- **高密度 SRT 场景**：多人快速对白会超过 4 lane 上限，需要 cluster marker 和临时详情视图。

## Round 2 推荐方向

Round 2 建议优先验证一个具体页面系统，而不是继续扩散更多状态图案。

### 推荐 1：Foreground Block + Role Spine Prototype

制作一张真实 SRT 编辑页面 spec：中央当前 block、右侧 Role Spine、底部 Quiet Timing Ruler 同时出现。重点验证当前 block 是否足够前置，背景角色是否可理解但不抢眼。

### 推荐 2：Overlap Offset Rules

专门测试 2 人、3 人、4 人以上重叠的视觉规则。产出 soft overlap、hard collision、chorus、unknown overlap 四种状态图。

### 推荐 3：Keyboard Timing Feedback

验证 Up/Down 切 block、Left/Right 调时间、Alt/Ctrl 调 start/end 的反馈节奏。重点测试 key repeat 时是否克制，以及停止输入后的 confirmed tick 是否足够可信。

优先级建议：**Foreground Block + Role Spine Prototype > Overlap Offset Rules > Keyboard Timing Feedback**。  
原因是“当前书写永远前置”是 SRT 页面成败的根；重叠错位是多角色 SRT 的核心差异；键盘反馈则决定它是否真的像写作仪器，而不是像剪辑工具。

## 可选 Rika Asset Request / Prompt

### Asset request

请求生成一组 R!line SRT timeline pixel state assets，用于 Round 2 验证。透明背景，128x128 PNG 母版，有效图形集中在中心 16-36 px。资产应围绕 timeline tick、start endpoint、end endpoint、overlap notch、cluster marker、passing playhead、confirmed timing marker。禁止角色、头像、字母、图标化按钮、复古街机 UI、发光、模糊、粒子、网格背景。色彩限制为 Graphite、Silver、Halo Cyan、Bianchi Blue，Cream 只作为界面背景参考，不进入透明素材填充。

### Prompt

Create a minimal pixel asset sheet for the SRT timeline system of R!line, a quiet writing instrument interface. Transparent background. No characters, no mascot, no faces, no letters, no decorative icons, no retro arcade style. Use tiny hard-edge square pixels only, with effective artwork centered in a 16-36 px area inside each 128x128 canvas. Palette: graphite, silver, halo cyan, bianchi blue; cream is only a background reference and should not fill the assets. Assets: timeline tick, start endpoint, end endpoint, overlap notch, multi-speaker cluster marker, passing playhead marker, confirmed timing marker. Motion language should be discrete step-frame, 2-4 frames maximum, no glow, no blur, no particles, no grid, no celebration. The assets should feel like technical time evidence near an SRT editor, keeping the current writing block visually foregrounded.
