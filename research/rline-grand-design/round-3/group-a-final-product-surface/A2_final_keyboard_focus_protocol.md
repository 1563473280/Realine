# A2 Final Keyboard and Focus Protocol

Group: A / Final Product Surface  
Agent: A2  
Round: 3  
Product: R!line / Quiet Writing Instrument with Pixel Spine

## 1. 最终建议

R!line 的最终键盘模型采用 **Text First, Focus Explicit, Command Recoverable**。

1. 正文焦点是默认状态。启动、打开文档、新建页、关闭面板、取消确认、执行可恢复命令后，都必须回到正文焦点。
2. 应用级命令只能在明确焦点态中接管键盘：rail focus、command focus、confirm focus、SRT block focus。正文焦点和文本输入框内，系统文本编辑语义优先。
3. 命令面板、确认条、恢复入口和 SRT 时间调整都只能在边缘发生，不推动正文版心、不改变当前行位置、不抢走正在输入的句子。
4. `Ctrl+K`、`F6`、`Shift+F6`、`Ctrl+1..4` 是 MVP 的核心应用快捷键。其余高风险或易冲突命令优先通过命令面板暴露。
5. SRT block focus 是时间块选择器，不是文本光标。进入后方向键可选择和微调时间；退出或 `Enter` 后回到正文文本编辑。
6. 删除默认进入可恢复区，批量删除或不可完整恢复动作进入边缘确认；永久删除必须二次显式命令，不放入 MVP 默认快捷键。

## 2. 最终焦点状态

| 状态 | 名称 | 可见证据 | 主要职责 |
| --- | --- | --- | --- |
| `B` | Body Focus / 正文焦点 | 文本插入光标、选区 | 写作、选择、IME、原生文本编辑 |
| `R` | Rail Focus / 边缘导轨焦点 | 左/右边缘细焦点线或状态点描边 | 页面、格式、恢复、保存状态、状态脊线导航 |
| `P` | Command Focus / 命令焦点 | 边缘命令条查询框 | 搜索命令、执行低风险命令、进入确认 |
| `C` | Confirm Focus / 确认焦点 | 边缘确认条的按钮焦点 | 有损、批量、冲突、错误恢复裁决 |
| `S` | SRT Block Focus / SRT 块焦点 | SRT block 边框、活动边标记 | 选择字幕块、调整 start/end、吸附、批量块操作 |

## 3. 进入与退出规则

| 当前状态 | 入口动作 | 下一状态 | 退出规则 |
| --- | --- | --- | --- |
| 应用启动 / 打开文档 / 新建页 | 默认 | `B` | 无需用户点击即可输入 |
| `B` | `F6` | `R` | `Esc` 回 `B`；`F6` 继续焦点环；`Enter` 激活导轨项 |
| `B` | `Ctrl+K` | `P` | `Esc` 回 `B`；`Enter` 执行后回 origin；需确认则进 `C` |
| `B` in SRT surface | `F6` 或命令 `Focus SRT block` | `S` | `Esc` 回 `B`；`Enter` 编辑当前 cue 文本并回 `B` |
| `R` | `Ctrl+K` | `P` | 命令结果按 rail 上下文过滤，结束后回 `R` 或 `B` |
| `R` | 选中恢复/删除/转换项后 `Enter` | `B` / `S` / `C` | 安全导航回 `B`；SRT block 进入 `S`；风险动作进 `C` |
| `P` | 选择需确认命令后 `Enter` | `C` | `Esc` 取消回 origin；确认完成回 origin |
| `C` | `Esc` | origin focus | 取消，不改变正文和选择 |
| `C` | `Enter` | origin focus | 执行默认安全动作 |
| `C` | `Ctrl+Enter` | origin focus | 执行明确标注的高风险确认动作 |
| `S` | `Ctrl+K` | `P` | 打开 SRT 上下文命令；关闭后回 `S` |

焦点环顺序：

1. 通用文档：`B -> R -> B`。
2. SRT surface：`B -> S -> R -> B`。
3. 有确认条时：`origin -> C -> origin`，确认条优先于普通焦点环。
4. 命令面板不进入普通焦点环，只由 `Ctrl+K` 打开，由 `Esc` 或执行结果关闭。

## 4. 输入分发与冲突裁决

键盘事件按以下优先级裁决：

1. IME composition 期间，除 `Esc` 取消系统组合外，不触发应用级组合键。
2. 正文、命令查询框、重命名框、时间文本输入框等文本域优先保留原生文本编辑。
3. confirm focus 存在时，只响应确认条声明的键。
4. SRT block focus 接管方向键、`Tab`、`Ctrl+方向`、`Alt+方向` 和 SRT 删除/创建。
5. rail focus 接管方向键、`Enter`、`Ctrl+方向`、`Ctrl+Del`。
6. 全局应用命令只在不破坏文本语义时生效：`Ctrl+K`、`F6`、`Shift+F6`、MVP type slot。

冲突裁决原则：

1. 文本输入冲突时，文本编辑胜出。
2. 系统或浏览器保留快捷键冲突时，平台胜出，R!line 提供命令面板替代。
3. 确认焦点冲突时，确认焦点胜出，避免误触导致状态丢失。
4. SRT block focus 与正文文本冲突时，以当前可见焦点为准；只有 `S` 的边框和活动边可见时，SRT 时间键才生效。
5. 未声明的组合键不得被静默占用。

## 5. MVP 快捷键表

| 快捷键 | Body Focus `B` | Rail Focus `R` | Command Focus `P` | Confirm Focus `C` | SRT Block Focus `S` |
| --- | --- | --- | --- | --- | --- |
| `Esc` | 关闭临时边缘层；无临时层则不改正文 | 回正文 | 关闭并回 origin | 取消并回 origin | 回正文 |
| `F6` | 到 rail；SRT surface 中先到 SRT block | 下一个焦点 | 不占用 | 下一个确认控件或回 origin | 到 rail |
| `Shift+F6` | 反向焦点循环 | 反向焦点循环 | 不占用 | 反向焦点循环 | 回正文或上一焦点 |
| `Ctrl+K` | 打开命令面板 | 打开 rail 上下文命令 | 不嵌套打开 | 不触发 | 打开 SRT 上下文命令 |
| `Ctrl+1` | MD / Writing surface | 切到 MD slot | 查询框内输入语义优先 | 不触发 | 切 surface，保留 block 选择 |
| `Ctrl+2` | TXT surface | 切到 TXT slot | 查询框内输入语义优先 | 不触发 | 切 surface，保留 block 选择 |
| `Ctrl+3` | JSON surface | 切到 JSON slot | 查询框内输入语义优先 | 不触发 | 切 surface，保留 block 选择 |
| `Ctrl+4` | SRT surface | 切到 SRT slot | 查询框内输入语义优先 | 不触发 | 保持 SRT surface |
| `Enter` | 原生换行/确认输入法文本 | 激活当前导轨项 | 执行选中命令 | 执行默认安全动作 | 进入当前 SRT block 文本编辑 |
| `Ctrl+Enter` | 新建下一写作 block/page；SRT 文本内新建下一 cue | 激活主动作 | 执行选中命令 | 执行高风险确认动作 | 当前 cue 后新建 cue，默认 +1.0s |
| `Ctrl+Z` | 文本撤销优先 | 撤销最近可恢复结构动作 | 查询框内文本撤销 | 不触发 | 撤销最近 SRT 时间调整组 |
| `Ctrl+Shift+Z` / `Ctrl+Y` | 文本重做优先 | 重做结构动作 | 查询框内文本重做 | 不触发 | 重做 SRT 时间调整组 |
| `Ctrl+Del` | 删除下一个词 | 删除当前 rail 项到恢复区 | 删除查询词 | 不触发 | 删除当前 SRT block 到恢复区 |
| `Up/Down` | 原生光标移动 | 上下移动导轨选择 | 上下移动结果 | 上下选择确认项 | 上下选择 SRT block |
| `Left/Right` | 原生光标移动 | 折叠/展开或左右移动分组 | 查询框文本移动 | 左右选择确认项 | 调整当前活动边 0.1s |
| `Tab` | 原生缩进或编辑器规则 | 进入子控件 | 查询框/结果列表切换 | 确认项切换 | 切换 start edge / end edge |

MVP 不默认实现 `Ctrl+5..9` 的自定义槽位，不默认实现全局永久删除快捷键，不默认实现 AI 快捷键。

## 6. 禁止覆盖的系统与文本快捷键

以下快捷键在正文焦点、命令查询框和任何文本输入框中不得被 R!line 改写为应用命令：

| 快捷键类别 | Windows / Linux | macOS 对应 | 规则 |
| --- | --- | --- | --- |
| 词级移动 | `Ctrl+Left` / `Ctrl+Right` | `Option+Left` / `Option+Right` | 保持按词移动 |
| 词级选择 | `Ctrl+Shift+Left/Right` | `Option+Shift+Left/Right` | 保持按词扩展选择 |
| 词级删除 | `Ctrl+Backspace` / `Ctrl+Del` | `Option+Backspace` / `Option+Delete` | 保持删除前/后文本单位 |
| 行首行尾 | `Home` / `End` | `Cmd+Left/Right` 或平台规则 | 保持系统文本语义 |
| 文档首尾 | `Ctrl+Home/End` | `Cmd+Up/Down` | 保持系统文本语义 |
| 选择 | `Shift+方向` | `Shift+方向` | 保持扩展选择 |
| 全选 | `Ctrl+A` | `Cmd+A` | 文本域内全选文本 |
| 复制剪切粘贴 | `Ctrl+C/X/V` | `Cmd+C/X/V` | 保持剪贴板语义 |
| 撤销重做 | `Ctrl+Z` / `Ctrl+Y` / `Ctrl+Shift+Z` | `Cmd+Z` / `Cmd+Shift+Z` | 文本域内文本栈优先 |
| 查找 | `Ctrl+F` | `Cmd+F` | 保持查找语义 |
| 保存 | `Ctrl+S` | `Cmd+S` | 保持保存语义，不用于面板切换 |
| 输入法组合 | composition 期间的所有按键 | composition 期间的所有按键 | 不触发应用 chord |

桌面版可使用 `Ctrl+1..4` 作为 surface slot。Web 版若与浏览器标签页冲突，默认关闭这些键位，并通过命令面板或可配置替代键触发。

## 7. SRT Block 方向键最终规则

SRT block focus 只在 SRT surface 中生效。进入 `S` 后，文字键不直接写入文本，必须按 `Enter` 回到 cue 文本编辑。

| 输入 | 最终行为 |
| --- | --- |
| `Up` | 选择上一 SRT block |
| `Down` | 选择下一 SRT block |
| `Shift+Up/Down` | 扩展连续 block 选择 |
| `Left` | 当前活动边向左 0.1s |
| `Right` | 当前活动边向右 0.1s |
| `Ctrl+Left/Right` | 当前活动边粗调 1.0s |
| `Alt+Left/Right` | 整个 block 左/右平移 0.1s，不改变 duration |
| `Shift+Left/Right` | 批量选择时整体平移所选 blocks 0.1s；单选时不作为默认 MVP 行为 |
| `Tab` | 在 `start edge` 与 `end edge` 间切换活动边 |
| `Home/End` | 选择当前段落组第一个/最后一个 cue |
| `PageUp/PageDown` | 选择上一/下一 page 的首个 cue |
| `Enter` | 回到当前 cue 文本编辑，焦点变为 `B` |
| `Esc` | 退出 SRT block focus，焦点回 `B` |

活动边规则：

1. 默认活动边是 `end edge`。
2. `end edge + Right` 延长 duration；`end edge + Left` 缩短 duration。
3. `start edge + Left` 提前 start，延长 duration；`start edge + Right` 推后 start，缩短 duration。
4. 最短 duration 为 0.4s；达到下限后拒绝继续缩短，并显示边缘风险 bit。
5. start 不得小于 0.0s；end 必须大于 start。
6. 调整不会自动闭合相邻空隙，也不会自动解除重叠。
7. 连续时间调整合并为一个撤销 step；停止 600ms 后提交该 step。

## 8. SRT 吸附规则

吸附是时间证据，不是替用户剪辑。

吸附目标：

1. 0.1s 时间网格。
2. 整秒点。
3. 半秒点。
4. 相邻 block 的 start/end。
5. page 起点、段落组起点。
6. 用户手动 anchor。

最终规则：

1. 所有键盘调整先落到 0.1s 网格，内部保存可用毫秒或十进制秒，但交互暴露 0.1s。
2. 调整落点距离吸附目标不超过 0.05s 时，停在目标并显示 120-180ms 的静态 tick 或刻度加粗。
3. 吸附点默认停住；同一方向再次按键才越过该吸附点。
4. 吸附不得播放循环动画，不得推动正文，不得改写未被当前操作触及的 block。
5. 快速连续点按同一方向两次，间隔小于 220ms 时，本次序列转为 1.0s 粗调，并显示 `+1.0s` 或 `-1.0s` 边缘反馈 0.6s。
6. 停止输入 500ms 后，快速序列恢复为 0.1s 步进。
7. 低动效模式下，吸附只用静态边框、刻度或文本反馈。
8. 重叠只标记风险，不自动修正；严格导出时再进入边缘报告或确认。

## 9. 确认、删除、恢复规则

### 9.1 确认分级

| 风险级别 | 行为 | 是否进入 confirm focus |
| --- | --- | --- |
| `instant` | 立即执行，可撤销 | 否 |
| `recoverable` | 立即执行，边缘显示 Undo / Recovery | 否，批量时是 |
| `confirm` | 执行前需要用户裁决 | 是 |
| `system-risk` | 文件权限、唯一副本覆盖、不可恢复损失 | 是，可使用中心系统对话但不得成为常规路径 |

### 9.2 删除规则

1. 正文焦点中的 `Ctrl+Del` 永远是删除下一个词，不删除 block、page 或文档。
2. rail focus 中的 `Ctrl+Del` 将当前 rail 项移入可恢复区；多选或跨文档删除进入 confirm focus。
3. SRT block focus 中的 `Ctrl+Del` 将当前 block 移入可恢复区，不自动闭合时间空隙。
4. 多选 SRT blocks 删除进入 confirm focus，默认按钮为 `Move to Recovery`。
5. 永久删除不绑定 MVP 快捷键，只能从恢复入口中执行二次命令，并要求 `Ctrl+Enter` 确认。

### 9.3 恢复规则

1. 最近一次可恢复删除优先进入 `Ctrl+Z` 的结构撤销栈。
2. 恢复入口位于边缘导轨或状态脊线；有可恢复内容时可由 `F6` 进入 rail focus 后访问。
3. 恢复页面回到原相邻位置；原位置不存在时放到当前页之后。
4. 恢复段落回到原上下文；上下文不存在时插入当前光标下方并显示一次边缘提示。
5. 恢复 SRT block 保留原 start/end；若与现有 block 重叠，只标记重叠，不自动改时间。
6. 保存失败恢复默认动作是 `Retry`；冲突默认动作是 `Save both`；有损转换默认动作是 `Cancel`。

## 10. 延期项

以下内容不进入 MVP 默认协议：

1. `Ctrl+5..9` 的完整自定义 surface slot。
2. 用户自定义所有快捷键的设置界面；MVP 只需能查看核心快捷键并关闭冲突键。
3. Vim / Emacs 模式。
4. 多光标和矩形选择。
5. SRT 波形、视频预览、帧级剪辑、轨道编辑。
6. AI 常驻快捷键和 AI 聊天焦点态。
7. 全局系统热键。
8. 永久删除快捷键。
9. 跨设备冲突的完整合并界面；MVP 使用 `Save both` 与边缘报告。
10. 对浏览器版 `Ctrl+数字` 的默认启用。

## 11. 禁止项

1. 禁止在正文焦点覆盖系统文本移动、选择、删除、撤销、复制、粘贴、查找、保存快捷键。
2. 禁止命令面板居中遮挡当前行。
3. 禁止确认条改变正文版心、行高、滚动位置或插入点。
4. 禁止删除动作默认永久销毁内容。
5. 禁止 SRT 方向键在正文文本编辑时接管光标。
6. 禁止吸附自动改写相邻 block。
7. 禁止保存、同步、导出、错误反馈抢走正文焦点。
8. 禁止像素状态成为唯一反馈；必须有文本、形状、ARIA 或可读状态名称。
9. 禁止在 agent 文档中写入接口凭证、账号串或服务配置。

## 12. 依赖关系

1. A1 最终主界面蓝图需要提供正文版心、rail 位置和 SRT surface 的焦点环位置。
2. A3 最终多格式与 SRT 表面需要采用本协议的 `Ctrl+1..4` 和 SRT block focus 规则。
3. A4 最终色彩/排版/动效设计变量需要为 `B/R/P/C/S` 五种焦点态提供可见但低侵入的状态样式。
4. A5 最终可访问性与 reduce motion 需要验证 IME、读屏、低动效、高对比下的同等键盘路径。
5. B3 最终 SRT 时间轴规格需要与本协议共享 0.1s 步进、吸附停住、快速 +1.0s、重叠不自动修正。
6. B4 保存/恢复/导出信任回路需要采用本协议的确认分级和恢复默认动作。

## 13. 验收标准

1. 启动、打开、新建、关闭面板、取消确认后，焦点回到正文，用户可直接输入。
2. 正文焦点中 `Ctrl+Left/Right`、`Ctrl+Backspace/Del`、`Shift+方向`、`Ctrl+A/C/X/V/Z/Y/F/S` 保持平台文本语义。
3. IME composition 期间不触发应用级 chord，不产生破碎撤销单元。
4. `F6` / `Shift+F6` 可纯键盘进入和退出 rail、SRT block、确认条。
5. `Ctrl+K` 打开边缘命令面板，不遮挡当前行，不改变正文布局。
6. `Ctrl+1..4` 在桌面版可切换 MD/TXT/JSON/SRT surface；切换后保留 block、offset、scroll anchor，无法映射时跳最近 block 并提示。
7. SRT block focus 中 `Up/Down` 选择 block，`Left/Right` 以 0.1s 调整活动边，`Ctrl+Left/Right` 以 1.0s 粗调。
8. SRT 吸附点默认停住，再按一次越过；一次撤销可回滚连续时间调整组。
9. 单 block 删除进入恢复区并可 `Ctrl+Z` 恢复；批量删除进入 confirm focus。
10. 保存失败、导出失败、格式冲突显示在边缘，正文仍可继续输入。
11. 所有焦点态有可见焦点证据，且不只依赖颜色。
12. reduced motion 开启时，焦点、吸附、错误、保存反馈仍可理解。
13. 自动化回归至少覆盖正文文本快捷键、命令面板查询框文本快捷键、SRT 方向键、确认键、删除恢复。

## 14. 风险

| 风险 | 表现 | 处理 |
| --- | --- | --- |
| 键盘优先变成键盘侵略 | 常见文本快捷键触发应用命令 | 文本域优先、冲突键禁用、命令面板替代 |
| SRT block focus 被误认为正文焦点 | 用户按方向键却调了时间 | `S` 必须有清晰边框和活动边；文字键不直接调时 |
| 吸附显得阻塞 | 用户以为无法越过时间点 | 吸附只停一次，再按越过，并显示静态反馈 |
| 确认过多打断写作 | 删除、导出、转换频繁弹确认 | 仅批量、有损、不可完整恢复动作确认 |
| `Ctrl+数字` 跨平台冲突 | Web 或系统抢占槽位 | 桌面默认启用，Web 默认关闭并提供替代 |
| 删除恢复栈与文本撤销栈混乱 | 用户撤销结果不可预测 | 文本域内文本栈优先，结构操作独立分组 |
| 状态太安静 | 用户不知道保存失败或冲突 | 边缘状态常驻到解决，并可由 rail focus 访问 |
| 过度 SRT 化 | 产品看起来像剪辑软件 | 不提供波形、视频轨、帧级编辑，时间轴只服务写作 |

## 15. 自检

1. 本文件已给出最终建议、MVP 快捷键表、延期项、禁止覆盖的系统/文本快捷键、SRT block 方向键最终规则、吸附规则、确认/删除/恢复规则、验收标准、风险。
2. 已明确正文焦点、rail focus、command focus、confirm focus、SRT block focus 的进入、退出、占键和冲突裁决。
3. 已保持“正文优先、边缘确认、可恢复删除、SRT 是写作时间轴”的 Round 3 决策。
4. 未写入接口凭证、账号串或服务配置。
5. 未留下未完成标记或待补章节。
6. 本次只写入 A2 目标文件。
