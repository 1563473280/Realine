# A3 Keyboard Focus and Command Model Spec

## 1. 设计决策摘要

R!line 的键盘模型采用 **Text First, Command Second**：只要用户正在正文、命令面板查询框或任何可编辑文本域中输入，系统必须先尊重原生文本编辑语义，再考虑应用级命令。键盘优先不是抢夺 `Ctrl+Left`、`Ctrl+Right`、`Ctrl+Del` 这类肌肉记忆，而是把真正的应用命令放到明确焦点态、明确前缀或明确上下文里。

核心决策：

1. **正文焦点是默认世界**：启动、打开文档、关闭面板、完成确认后都回到正文焦点，正文版心不因焦点切换、状态反馈或错误提示移动。
2. **应用命令需要上下文焦点**：左导轨、命令面板、确认条、SRT block 都是显式焦点态；进入它们后，快捷键含义可变，但必须可见、可退出、可撤销。
3. **文本编辑快捷键保留原义**：在正文焦点和命令面板输入框内，`Ctrl+方向`、`Ctrl+Del`、`Shift+方向`、IME 组合输入全部由文本层优先处理。
4. **命令面板是边缘命令条，不是中心弹窗**：它从顶部或左上边缘显影，不遮挡当前行，不改变正文布局。
5. **确认只在边缘发生**：可恢复动作给 Undo；有风险但可恢复的动作进入边缘确认焦点；不可恢复数据丢失或系统级风险才允许中心模态。
6. **SRT 是写作时间轴**：SRT block 焦点用于选择和微调字幕块，不进入视频剪辑软件式多轨控制。

## 2. 焦点状态机

### 2.1 焦点状态

| 状态 | 名称 | 入口 | 退出 | 主要职责 |
| --- | --- | --- | --- | --- |
| `B` | Body Focus / 正文焦点 | 应用启动、打开文档、`Esc` 关闭临时焦点、确认完成、`Enter` 从 SRT block 进入文本 | `F6`、`Ctrl+K`、`Ctrl+1..9` 的类型切换、SRT 时间轴操作 | 写字、选择文本、原生编辑、IME 输入 |
| `L` | Left Rail Focus / 左导轨焦点 | `F6` 从正文进入；`Shift+F6` 从 SRT/确认反向进入；鼠标点选导轨 | `Esc` 回正文；`F6` 到下一个焦点；`Enter` 激活条目 | 文档类型、结构、恢复、状态脊线的低侵入导航 |
| `P` | Command Palette Focus / 命令面板焦点 | `Ctrl+K`；左导轨命令入口 | `Esc` 回 origin focus；`Enter` 执行；需要确认时进入 `C` | 搜索命令、文件、类型槽、可配置快捷键 |
| `C` | Confirmation Focus / 确认焦点 | 高风险命令、转换损失、删除多个 block、保存/导出错误 | `Esc` 取消回 origin focus；`Enter` 或 `Ctrl+Enter` 完成后回 origin focus | 边缘确认、错误恢复、冲突选择 |
| `S` | SRT Block Focus / SRT block 焦点 | SRT surface 中 `F6`；左导轨选中 SRT block 后 `Enter`；命令面板执行“Focus SRT Block” | `Esc` 回正文；`Enter` 编辑 block 文本；`F6` 到下一个焦点 | 上下选择 SRT block、左右调整长度、时间吸附 |

### 2.2 状态转移规则

| 当前状态 | 输入 | 下一个状态 | 规则 |
| --- | --- | --- | --- |
| `B` | `F6` | `L` | 循环进入左导轨；正文滚动位置和光标位置不变。 |
| `B` | `Ctrl+K` | `P` | 命令面板记录 `originFocus=B`、当前文档、光标和选择。 |
| `B` | `Ctrl+1..9` | `B` 或 `C` | 切换文档类型 surface；无损切换保持正文焦点；有损转换进入确认焦点。 |
| `B` | SRT surface 中 `F6` | `S` | 选中当前光标所在 SRT block；若无映射，选中最近时间 block。 |
| `L` | `Esc` | `B` | 回到上一次正文光标；不滚动正文。 |
| `L` | `Ctrl+K` | `P` | 命令面板记录 `originFocus=L`，命令结果按导轨上下文过滤。 |
| `L` | `Enter` | `B`、`S` 或 `C` | 打开文档/类型后回正文；激活 SRT block 进入 `S`；高风险动作进入 `C`。 |
| `P` | `Esc` | origin focus | 关闭面板，不执行命令。 |
| `P` | `Enter` | origin focus 或 `C` | 立即执行可撤销命令；需确认的命令转入 `C`。 |
| `C` | `Esc` | origin focus | 取消并恢复原焦点。 |
| `C` | `Enter` | origin focus | 执行默认安全动作，例如 Retry、Save copy、Cancel 中的安全项。 |
| `C` | `Ctrl+Enter` | origin focus | 执行破坏性或不可自动恢复动作；必须显示动作名。 |
| `S` | `Esc` | `B` | 保留当前 block 选择，但输入光标回到 block 文本或正文映射位置。 |
| `S` | `Enter` | `B` | 编辑当前 SRT block 文本。 |
| `S` | `F6` | `B` 或 `L` | 按当前 surface 的焦点环继续循环。 |

### 2.3 输入优先级

输入分发按以下顺序判定：

1. **IME composition**：`compositionstart` 到 `compositionend` 期间，不触发应用级 chord；只保留系统取消键。
2. **文本编辑域**：正文、命令面板查询框、重命名输入框优先处理原生文本快捷键。
3. **确认焦点**：确认条处于焦点时，只有确认条声明的键生效。
4. **SRT block 焦点**：SRT block 焦点接管方向键和 SRT 专用 chord。
5. **左导轨焦点**：导轨接管导航和激活键。
6. **全局命令**：`Ctrl+K`、`F6`、可配置类型槽在无文本冲突时生效。

## 3. 快捷键表

| 快捷键 | 正文焦点 `B` | 左导轨焦点 `L` | 命令面板 `P` | 确认焦点 `C` | SRT block 焦点 `S` |
| --- | --- | --- | --- | --- | --- |
| `Esc` | 清除临时选择或无动作；若有临时边缘层则关闭 | 回正文 | 关闭面板回 origin focus | 取消回 origin focus | 回正文 |
| `F6` | 到左导轨；SRT surface 可到 SRT block | 下一个焦点 | 不使用，避免打断查询 | 下一个确认区或回 origin focus | 下一个焦点 |
| `Shift+F6` | 反向焦点循环 | 反向焦点循环 | 不使用 | 反向焦点循环 | 反向焦点循环 |
| `Ctrl+K` | 打开命令面板 | 打开命令面板 | 清空查询需用 `Ctrl+A` 后输入；不嵌套打开 | 不打开，避免确认丢失 | 打开 SRT 上下文命令面板 |
| `Ctrl+1..9` | 切换或请求文档类型 surface | 切换类型槽并保持导轨选择 | 插入/选择查询建议，不触发类型切换 | 不触发，确认优先 | 切换类型槽；离开 SRT 前保留 block 选择 |
| `Ctrl+Left/Right` | 原生按词移动光标 | 左/右切换导轨分组或折叠层级 | 原生按词移动查询光标 | 不使用 | 按 1.0s 粗调当前 block 长度 |
| `Ctrl+Up/Down` | 原生段落/滚动语义，按平台实现 | 跳到上一/下一导轨分组 | 原生查询历史或无动作 | 不使用 | 跳到上一/下一时间断点；无断点时跳 5 个 block |
| `Ctrl+Enter` | 新建同级写作 block；SRT 文本内创建下一字幕 block | 激活当前导轨项的主动作 | 执行选中命令 | 执行高风险确认动作 | 在当前 block 后创建下一 block，默认 +1.0s |
| `Ctrl+Del` | 原生删除下一个词；绝不删除 block 或文档 | 将选中项放入可恢复回收区；必要时进入确认 | 原生删除查询中的下一个词 | 不使用 | 删除选中 SRT block 到可恢复回收区 |
| `Up/Down` | 原生光标移动或滚动 | 上/下移动导轨选择 | 上/下移动命令结果 | 上/下选择确认项 | 选择上一/下一 SRT block |
| `Left/Right` | 原生光标移动 | 折叠/展开或切换窄列 | 原生查询光标移动 | 左/右选择确认项 | 微调当前 block 长度，步进 0.1s |
| `Tab` | 原生缩进或按编辑器规则 | 进入子项或下一个可聚焦导轨控件 | 结果列表与查询框之间切换 | 确认项之间切换 | 切换活动边：start edge / end edge |

## 4. `Ctrl+1..9` 文档类型与可配置类型规则

### 4.1 默认类型槽

`Ctrl+1..9` 是 **Type Slot**，不是命令收藏夹。它只用于文档 surface 或未来文档类型，不允许绑定删除、导出、AI 处理等动作。

| 槽位 | 默认绑定 | 说明 |
| --- | --- | --- |
| `Ctrl+1` | Markdown surface | `.md` 写作 surface；保持正文焦点。 |
| `Ctrl+2` | Plain Text surface | `.txt` 写作 surface；保留光标与选择。 |
| `Ctrl+3` | JSON Block surface | block graph 的结构化 surface；可写但要显示字段边界。 |
| `Ctrl+4` | SRT surface | SRT 写作时间轴；默认保持正文文本焦点，`F6` 进入 SRT block 焦点。 |
| `Ctrl+5` | Workspace custom type 1 | 默认未绑定；可绑定未来类型或项目模板。 |
| `Ctrl+6` | Workspace custom type 2 | 默认未绑定。 |
| `Ctrl+7` | Workspace custom type 3 | 默认未绑定。 |
| `Ctrl+8` | Workspace custom type 4 | 默认未绑定。 |
| `Ctrl+9` | Previous type slot | 默认回到上一 surface；用户可改为固定类型槽。 |

### 4.2 类型槽配置约束

1. 每个类型槽必须声明 `read`、`write`、`roundtrip` 三个能力。缺少 `roundtrip` 的类型只能以只读或“另存副本”方式进入。
2. 类型切换默认是 **surface switch**，不立即改写磁盘文件；真正转换格式必须走显式命令。
3. 有损转换不允许静默执行：进入确认焦点，提供 `View only`、`Save copy as`、`Cancel`。
4. 未绑定槽位触发时，只在左边缘显示 0.8s 的轻提示，不移动正文、不打开面板。
5. 槽位配置只能通过命令面板或设置页完成，且必须可导出为 workspace 配置。
6. 在 Web build 中，若 `Ctrl+1..9` 与浏览器标签页冲突，默认禁用类型槽；Desktop build 默认启用。
7. IME composition 或系统文本候选窗口打开时，类型槽不触发。

## 5. `Ctrl+方向` 规则

`Ctrl+方向` 的原则是：**文本态保留原生，结构态才给 R!line**。

1. 正文焦点中：
   - `Ctrl+Left/Right`：按词移动光标。
   - `Ctrl+Shift+Left/Right`：按词扩展选择。
   - `Ctrl+Up/Down`：沿用系统或编辑器的段落/滚动规则。
   - R!line 不在正文焦点中把这些键改成 block 跳转。
2. 命令面板中：
   - 查询框获得文本光标时，`Ctrl+Left/Right/Del` 编辑查询文本。
   - 结果列表的选择使用 `Up/Down`，不复用 `Ctrl+方向`。
3. 左导轨焦点中：
   - `Ctrl+Up/Down` 跳导轨分组，例如 Documents、Types、Recovery、Status。
   - `Ctrl+Left/Right` 折叠或展开分组。
4. SRT block 焦点中：
   - `Ctrl+Left/Right` 对当前活动边做 1.0s 粗调；若活动边为 end edge，则改变 block 长度；若活动边为 start edge，则移动开始时间并保持结束时间不越界。
   - `Ctrl+Up/Down` 跳到上一/下一时间断点；断点定义为间隔大于 2.0s、speaker 变化、章节标记或错误标记。

## 6. `Ctrl+Enter` 规则

`Ctrl+Enter` 是 **commit current context**，但不同焦点的提交对象不同：

1. 正文焦点：
   - Markdown/TXT/JSON surface：在当前 block 后创建同级写作 block，光标进入新 block；不打开新页面，不弹窗。
   - 如果当前文本有选区，先按编辑器 split 规则拆分为两个 block，并将选区保留为前一 block 内容的一部分。
2. SRT 文本内的正文焦点：
   - 关闭当前字幕 block，在当前 block 结束时间后创建下一 block。
   - 新 block 默认长度为 +1.0s，并吸附到 0.1s 网格。
3. SRT block 焦点：
   - 在当前 block 后创建下一 block；新 block start = 当前 end，end = start + 1.0s。
   - 创建后保持 `S`，方便继续用 `Up/Down/Left/Right` 微调。
4. 命令面板焦点：
   - 执行当前选中命令。
5. 确认焦点：
   - 对高风险动作执行最终确认；确认条必须显示完整动作名，例如 `Delete 3 SRT blocks to Recovery`。

## 7. `Ctrl+Del` 规则

`Ctrl+Del` 在正文和查询框中永远是文本删除，不是应用删除。

1. 正文焦点：删除下一个词或平台定义的下一个文本单位。
2. 命令面板查询框：删除查询中的下一个词。
3. 左导轨焦点：将选中文档、捕获、恢复项或类型配置放入可恢复回收区。单个可恢复项执行后显示 Undo；多个项目或不可完整恢复项目进入确认焦点。
4. SRT block 焦点：删除选中 SRT block 到可恢复回收区，不自动闭合时间空隙。若多选 block，进入确认焦点。
5. 确认焦点：`Ctrl+Del` 无效，避免误触连锁删除。

## 8. SRT block 选择、长度调整与吸附

SRT block 焦点不是文本光标，而是时间块选择器。它只在 SRT surface 中可用。

### 8.1 上下选择

1. `Up`：选择上一 SRT block。
2. `Down`：选择下一 SRT block。
3. `Shift+Up/Down`：扩展连续 block 选择。
4. `Home/End`：选择当前 SRT 段落组的第一个/最后一个 block。
5. `Ctrl+Up/Down`：跳上一/下一时间断点。
6. 选择变化只移动 SRT 边缘时间轴的高亮，不移动正文版心；若目标 block 不在可见区，正文按最小滚动量贴近，不做动画大跳。

### 8.2 左右长度调整

1. 默认活动边是 `end edge`。
2. `Right`：延长当前 block 0.1s。
3. `Left`：缩短当前 block 0.1s，但不得短于 0.3s。
4. `Tab`：在 `start edge` 与 `end edge` 之间切换活动边。
5. 活动边为 `start edge` 时：
   - `Left` 提前开始时间 0.1s，增加 block 长度。
   - `Right` 推后开始时间 0.1s，减少 block 长度，但不得短于 0.3s。
6. `Ctrl+Left/Right`：以 1.0s 为单位做粗调，仍吸附到 0.1s 网格。
7. `Alt+Left/Right`：移动整个 block 0.1s，不改变长度；避免占用正文中的 `Ctrl+方向`。

### 8.3 0.1s 吸附与快速点按 +1s

1. 所有 SRT 键盘时间调整都以 0.1s 为吸附单位，内部存储使用十进制秒，显示保留一位小数。
2. 时间边界不得交叉：start < end，最短时长 0.3s。
3. 相邻 block 默认允许留白；R!line 不自动磁吸到上一/下一 block，除非用户执行 `Snap to neighbor` 命令。
4. 快速连续点按同一方向键两次，间隔小于 220ms 时，合并为一次 1.0s 粗调，并在边缘显示 `+1.0s` 或 `-1.0s` 反馈 0.6s。
5. `Ctrl+Enter` 新建的 SRT block 默认 +1.0s，且立刻吸附到 0.1s 网格。
6. 所有时间调整进入同一个 undo step；连续调整停止 600ms 后提交该 step。

## 9. 命令面板规则

1. 命令面板是边缘命令条，不是中心 modal。它不遮挡当前行，不改变正文宽度、行高、滚动位置。
2. 打开命令面板时必须记录 `originFocus`；关闭、执行可恢复命令或取消后回到 origin focus。
3. 查询框是普通文本输入框，因此 `Ctrl+Left`、`Ctrl+Right`、`Ctrl+Del` 在其中编辑查询文本。
4. 命令结果按当前焦点过滤：正文焦点优先显示写作命令；SRT block 焦点优先显示时间轴命令；左导轨焦点优先显示导航、恢复、类型槽配置。
5. 每个命令必须声明风险等级：
   - `instant`：立即执行，可撤销。
   - `recoverable`：立即执行，但在边缘显示 Undo。
   - `confirm`：进入确认焦点。
   - `system-risk`：允许中心模态，但只用于不可恢复数据丢失、权限、文件系统异常等系统级风险。
6. 命令面板不得常驻。无输入 8s 后淡出；有查询文本时不自动关闭。
7. 命令面板不得作为 AI 聊天入口。未来 AI 只能以 margin command 出现，执行后在边缘可撤回。

## 10. 错误确认

错误确认遵循 **Recover at the Edge**。

1. 保存失败、同步失败、导出失败：在左导轨状态脊线显示错误像素与短文本，正文不移动。
2. 可重试错误：确认焦点默认项是 `Retry`，其次是 `Save copy`、`Dismiss`。
3. 有损转换：确认焦点默认项是 `Cancel`，其次是 `View only`、`Save copy as`。
4. 删除多个 block 或文档：确认焦点默认项是 `Move to Recovery`，不是永久删除；永久删除必须二次命令并使用 `Ctrl+Enter`。
5. 冲突错误：提供 `Keep mine`、`Open comparison`、`Save both`；默认 `Save both`。
6. 错误条获得焦点时，读屏器必须播报错误类型、默认动作和可用恢复动作。
7. 错误确认不得吞掉正文 undo stack；恢复动作和写作 undo 分栈记录。

## 11. 可访问性

1. `F6` / `Shift+F6` 提供标准焦点循环，覆盖正文、左导轨、SRT block、确认条。
2. 所有焦点态都有可见焦点标记：正文为 caret，左导轨为细边线，命令面板为查询框，确认条为按钮焦点，SRT block 为时间块边框。
3. 像素状态不能是唯一反馈；必须有文本 label、ARIA live region 或屏幕阅读器说明。
4. `prefers-reduced-motion` 开启时，焦点切换和错误状态不播放运动，只做静态显影。
5. 高对比模式下，SRT block 的 start/end edge 必须用形状和文本区分，不只用颜色。
6. 所有快捷键可在设置页查看；类型槽可重绑；原生文本快捷键不可被重绑为应用命令。
7. IME 输入期间停用应用级 chord，避免中文、日文、韩文输入被命令层截断。
8. 键盘帮助只在用户请求时出现，不做首次打开 onboarding。

## 12. 风险与取舍

1. **`Ctrl+1..9` 与浏览器标签页冲突**：Desktop build 默认启用；Web build 默认禁用或改用 `Alt+1..9`。
2. **SRT block 焦点可能被误认为正文焦点**：SRT 焦点必须有明显但安静的边框，并且任何文字键都不直接改时间，需 `Enter` 进入正文。
3. **快速点按 +1s 可能造成意外粗调**：必须显示 `+1.0s/-1.0s` 反馈，并确保一次 `Ctrl+Z` 完整撤销。
4. **确认焦点过多会打断写作**：只有有损、批量、不可完整恢复动作进入确认；普通保存、单 block 删除、类型 surface 切换不确认。
5. **命令面板可能膨胀成全功能入口**：命令结果必须按焦点上下文收窄，并把写作命令排在管理命令前。
6. **跨平台快捷键差异**：macOS build 使用 `Cmd` 对应应用级命令，但文本层的 `Option/Command+方向` 仍按平台原生语义优先。

## 13. 推进 Version A / Version B 的说明

### Version A: Quiet Writing Instrument

本规格推进 Version A 的方式是把“安静”落到可执行焦点规则：默认回正文、正文键位不被抢、命令面板不居中、确认不打断、类型切换不改写磁盘。用户可以用程序员式效率完成切换、创建、确认和恢复，但每一步都不会把当前句子推出版心。

### Version B: Pixel Spine & Edge Bits

本规格推进 Version B 的方式是把像素状态限制在焦点、确认和 SRT 时间边缘：错误、保存、SRT block、+1.0s 粗调都只在边缘给最小可见证据。像素不是装饰，不进入正文，不替代文本反馈。

### 融合判断

A3 建议 Round 2 继续测试融合版本：Quiet Writing Instrument 作为主交互骨架，Pixel Spine 只作为焦点和状态证据。若后续原型证明像素状态会降低键盘信任，则保留纯写作构建，把 cinematic pixel-state 退到演示或营销截图原型。

## 14. Round 3 推荐

Round 3 应实现一个 `Focus Governor` 原型，专门验证键盘与焦点：

1. 做 5 个可测场景：正文写作、类型槽切换、命令面板执行、错误确认、SRT block 微调。
2. 对 `Ctrl+Left/Right/Del` 做自动化回归测试，确保正文和查询框中永远保持文本语义。
3. 对 SRT block 测试 0.1s 吸附、快速连续点按 +1s、`Ctrl+Enter` 新建 +1s、Undo 分组。
4. 做一次 20 分钟键盘可用性测试：目标是用户无需看说明即可从正文进入 SRT block、调整长度、回正文继续写。
5. 先实现 Desktop 快捷键矩阵，再决定 Web build 是否开放 `Ctrl+1..9`。

## 15. 自检

1. 本文件只定义 A3 Keyboard Focus and Command Model，不写其他 agent 文件。
2. 已包含标题、设计决策摘要、焦点状态机、快捷键表、类型槽规则、`Ctrl+方向`、`Ctrl+Enter`、`Ctrl+Del`、SRT block 上下选择与左右长度调整、0.1s 吸附与快速点按 +1s、命令面板规则、错误确认、可访问性、风险、Version A/B 推进说明、Round 3 推荐。
3. 没有外部 API 调用、密钥、凭据或服务配置。
4. 没有未完成标记或占位章节。
5. 正文焦点、左导轨焦点、命令面板焦点、确认焦点、SRT block 焦点之间的入口和退出规则已明确。
