# R!line Round 1 / Group B-4: Status Feedback & Microinteractions

## 设计标题

**Quiet Commit: 不打断句子的保存、同步与状态信任回路**

一句话原则：R!line 的状态反馈不是提醒用户“系统正在做事”，而是让用户在需要确认时知道“句子已经被保护”。保存、同步、导出、格式切换和 SRT 微调都应像边缘处的技术证据，短暂、可信、可忽略，绝不把正在写的句子推到第二位。

## 理念理解

R!line 的核心不是漂亮地展示状态，而是保护正在发生的句子。像素在这里代表 bit、commit、frame、minimum unit：它出现，是因为系统有一个事实需要被看见；它消失，是因为事实已经稳定，不需要继续占用注意力。

因此 B4 对状态反馈的判断是：**状态只负责建立信任，不负责制造存在感。**

保存和同步尤其敏感。写作者不应该被迫反复确认文件有没有保存，也不应该在每次自动保存时被动画奖励。最好的反馈是低声、准时、可追溯：用户继续输入时，它退到标题栏、状态脊线或页边状态槽；用户停下来寻找确认时，它已经在那里。

B4 沿用 B1/B2/B3 的共同边界：

- Cream defines silence：正文和写作空气保持主导，不用背景呼吸证明系统存在。
- Gray defines structure：Graphite/Silver 表达稳定、等待、边界和可恢复风险。
- Cyan defines motion：Halo Cyan 只表示处理、迁移、同步、导出等过程。
- Blue defines awakening：Bianchi Blue 只用于确认、当前选择或可执行恢复入口。
- 像素不进入正文笔画，不改行高、段距、滚动锚点和光标位置。
- 状态动画不是游戏反馈，不庆祝、不连击、不计分、不发光。

## 状态反馈清单与优先级

优先级按“是否影响写作信任”和“是否需要用户行动”排序。P0 必须清晰可靠；P1 需要即时确认但不能抢键盘流；P2 是后台证据；P3 只在用户主动查看时浮现。

| 优先级 | 状态 | 用户需要知道的事实 | 默认反馈位置 | 是否允许打断 |
| --- | --- | --- | --- | --- |
| P0 | 本地自动保存排队 | 当前变更已进入本地保存队列 | 标题旁 save bead、右侧状态脊线 | 不允许 |
| P0 | 本地保存完成 | 最近变更已经落盘 | 同一 save bead，不换位置 | 不允许 |
| P0 | 本地保存失败 | 当前内容尚未可靠落盘 | 状态脊线顶端 + 标题次级文字 | 仅在关闭、退出或继续编辑风险升高时允许阻断 |
| P0 | 同步冲突 | 本地内容安全，但远端版本需要处理 | 状态脊线断裂标记 + 可打开的冲突入口 | 不覆盖正文 |
| P0 | 离线但本地可写 | 写作可继续，远端同步延后 | 标题尾端或状态脊线底部 | 不允许 |
| P1 | 手动保存命令 | 用户触发的保存已被接受并完成 | 标题旁 save bead | 不允许 |
| P1 | 格式切换 | 命令被接受，当前选择或段落状态已改变 | 格式浮层、命令面板或页边状态槽 | 不允许 |
| P1 | SRT block 时间调整 | 起止点或当前 block 已按键盘意图移动 | SRT Role Spine、端点 tick、底部 timing ruler | 不允许 |
| P1 | 导出开始/完成 | 导出任务正在进行或已有产物 | 导出面板、标题尾端、状态脊线 | 完成不打断；失败可打开详情 |
| P2 | 云同步进行中 | 本地已安全，远端正在追平 | 状态脊线或标题尾端 | 不允许 |
| P2 | 索引/解析/预览刷新 | 后台正在更新辅助能力 | 状态脊线低亮 working bit | 不允许 |
| P2 | 导入/批量转换 | 批处理正在进行，当前文档可继续写 | 任务面板 + 状态脊线聚合点 | 不允许 |
| P3 | 已同步到所有设备 | 状态稳定，没有动作需要 | 用户主动 hover / open status shelf 时显示 | 不主动出现 |
| P3 | 历史版本可用 | 可追溯，不是当前风险 | 版本历史入口内部 | 不主动出现 |

## 视觉与动效总规则

### 位置层级

| 层级 | 位置 | 用途 | 规则 |
| --- | --- | --- | --- |
| L1 | 文档标题旁 save bead | 保存、本地状态、离线、同步结果 | 8-12 px 状态槽，固定尺寸，不随文字宽度跳动 |
| L2 | 右侧或左侧文稿状态脊线 | 背景同步、错误、冲突、SRT 证据 | 1 px 线 + 4-12 px tick，远离正文 12-24 px |
| L3 | 命令面板/格式浮层内部 | 格式切换、导出命令、手动保存命令 | 只在面板已打开时出现，不主动召唤面板 |
| L4 | SRT timeline / Role Spine | block 切换、起止点调整、播放头经过 | 只在 SRT 模式内出现，当前 block 永远前置 |
| L5 | 窗口级风险 shelf | 保存失败、磁盘满、权限问题、冲突待处理 | 固定在非正文边缘，不遮盖输入区域 |

正文附近只允许当前句焦点和选择锚点。保存、同步、导出、错误都不贴近光标，也不在正文行内插入标记。

### 颜色规则

| 语义 | 颜色 | 用途 |
| --- | --- | --- |
| Graphite | `#2D3034`, `#2B2F33` | 结构、错误外壳、断裂形状、稳定边界 |
| Silver | `#C6CFCE`, `#99A8A9` | 等待、排队、弱确认、禁用、背景状态 |
| Halo Cyan | `#8BEEEE` | 同步、导出、索引、处理中、SRT 播放头经过 |
| Bianchi Blue | `#2DD2EC` | 保存完成、命令接受、当前端点、可执行恢复入口 |
| Cream | 由界面背景提供 | 静默和留白，不进入透明像素素材填充 |

错误不使用高饱和红色作为像素语言。风险靠位置、断裂形状、持久性和简短文字说明表达；Bianchi Blue 只标出可执行入口，例如“查看冲突”或“重试保存”。

### 透明度与可见度

| 状态强度 | Opacity | 使用场景 |
| --- | --- | --- |
| 静默残影 | 0-12% | 默认状态脊线或完全不可见 |
| 背景状态 | 18-28% | 已同步、索引空闲、可忽略信息 |
| 等待/排队 | 32-44% | 保存排队、导出排队、同步等待网络 |
| 处理中 | 44-62% | Halo Cyan step motion，最多低频循环 |
| 确认完成 | 62-76% | Bianchi Blue 停留 500-900ms 后回落 |
| 风险状态 | 70-86% | 保存失败、冲突、磁盘不足，保持但不闪烁 |

同一区域最多同时显示一种活跃状态。若保存、同步、导出同时发生，采用聚合状态：本地保存优先显示，云同步降级为状态脊线低亮 Halo Cyan，导出进入任务面板。

### 运动规则

- 动画只改变像素帧、opacity、颜色或 1 个像素单位的位置。
- 单次确认 pulse 时长为 100-160ms，适用于命令接受、格式切换、SRT block 切换。
- 保存完成停留 500-900ms，随后 180-260ms 退回 Silver 或消失。
- 处理动画一轮 600-900ms，最多连续 2s；超过 2s 降级为静态 working bit。
- 键盘长按时不逐键闪烁，采用 240-320ms 的节流确认节奏。
- reduced motion 下取消位移和循环，只保留颜色/形状状态切换。
- 窗口失焦、低电量、后台运行时暂停循环动画，只保留最终状态。

## 每类反馈规则

### 1. 自动保存排队

系统事实：用户输入已经进入本地保存队列，但尚未完成落盘。

视觉规则：

| 项 | 规则 |
| --- | --- |
| 位置 | 文档标题右侧 8-12 px save bead，或状态脊线当前文档高度 |
| 图形 | 2 个 Silver 像素形成短横或小栈，不用旋转器 |
| 颜色 | Silver `#99A8A9`，必要时 Graphite 外壳 |
| Opacity | 32-44% |
| 时长 | 输入后 150-300ms 内显影；若保存很快完成，可直接进入完成态，避免排队态闪一下 |
| 动效 | 最多 1 格 step shift，160-220ms；连续输入时保持静态 |

自动保存排队是“系统正在接住句子”，不是提醒。它不出现文字，不占正文，不弹 toast。

### 2. 自动保存完成

系统事实：当前本地变更已经落盘。

视觉规则：

| 项 | 规则 |
| --- | --- |
| 位置 | 与排队态完全相同，避免视线追踪 |
| 图形 | 1 个 Bianchi Blue 锁点或 2 像素短线收束为单点 |
| 颜色 | Bianchi Blue `#2DD2EC`，随后退为 Silver |
| Opacity | 62-76%，退回后 18-28% 或消失 |
| 时长 | 蓝色确认 500-900ms；退场 180-260ms |
| 动效 | 100-160ms step pulse 一次，不弹跳、不缩放 |

若用户正在高速输入，保存完成只在标题 bead 静默发生，不在当前句边缘新增反馈。写作流优先于确认感。

### 3. 手动保存

系统事实：用户明确触发保存，命令已被接受。

视觉规则：

| 项 | 规则 |
| --- | --- |
| 位置 | 标题 save bead + 命令面板内命令行尾端 |
| 图形 | 命令接受时 1 个 Bianchi Blue 像素；落盘后回到保存完成态 |
| 颜色 | 接受为 Bianchi Blue，处理中为 Halo Cyan，完成为 Bianchi Blue |
| Opacity | 命令内 70%；标题 bead 按自动保存规则 |
| 时长 | 接受 pulse 100-160ms；完成态 500-900ms |
| 动效 | 命令面板已开时在面板内反馈；面板未开时只反馈标题 bead |

手动保存可以比自动保存更明确，但仍不需要声音、弹窗或大面积文字。

### 4. 云同步进行中

系统事实：本地内容安全，远端正在追平。

视觉规则：

| 项 | 规则 |
| --- | --- |
| 位置 | 状态脊线低位或标题尾端，不与本地 save bead 抢同一槽 |
| 图形 | 2-4 帧 Halo Cyan 离散推进，像数据包，不像 loading spinner |
| 颜色 | Halo Cyan `#8BEEEE` |
| Opacity | 36-54%；后台长任务降到 18-28% |
| 时长 | 每轮 600-900ms；超过 2s 变为静态 working bit |
| 动效 | 水平或垂直 1 格步进，不能连续滑动 |

同步状态必须明确区分“本地安全”和“远端未完成”。默认文案在 hover 或 status shelf 中显示：本地已保存，正在同步。

### 5. 已同步 / 稳定

系统事实：本地与远端一致，没有待处理任务。

视觉规则：

| 项 | 规则 |
| --- | --- |
| 位置 | 用户 hover 标题 bead、打开 status shelf 或查看版本历史时出现 |
| 图形 | 单个低亮 Silver 点或完全省略 |
| 颜色 | Silver `#C6CFCE` |
| Opacity | 18-28%，默认可为 0 |
| 时长 | 主动查看期间保持；离开后 200ms 内消隐 |
| 动效 | 无动画 |

稳定状态不应常驻吸引注意。R!line 默认相信系统正常，只有事实变化才出现。

### 6. 离线但本地可写

系统事实：网络不可用，写作继续，本地保存仍可靠。

视觉规则：

| 项 | 规则 |
| --- | --- |
| 位置 | 标题尾端或状态脊线底部 |
| 图形 | Graphite 外壳 + Silver 缺口，表示链路断开但容器完整 |
| 颜色 | Graphite/Silver，不用警报红 |
| Opacity | 44-62%，超过 8s 后降为 28-36% |
| 时长 | 离线期间保持弱状态；恢复连接后转 Halo Cyan 同步，再 Bianchi Blue 确认 |
| 动效 | 进入离线时 120ms 断裂显影一次，之后静止 |

文字说明只在用户 hover 或打开 status shelf 时出现：离线中，本地写作已保存，联网后同步。

### 7. 同步冲突

系统事实：本地内容已保护，但远端存在需要合并或选择的版本。

视觉规则：

| 项 | 规则 |
| --- | --- |
| 位置 | 状态脊线中段 + 标题尾端可点击入口 |
| 图形 | 2-3 个 Graphite/Silver 像素形成断裂阶梯；可操作入口为小 Bianchi Blue 点 |
| 颜色 | Graphite/Silver 为风险，Bianchi Blue 为“处理入口” |
| Opacity | 风险标记 70-86%；入口 62-76% |
| 时长 | 持续到用户处理，不闪烁 |
| 动效 | 初次出现 160ms step fracture；之后静止 |

冲突不能只靠颜色。必须配合简短文字入口，例如“有同步冲突”。点开后进入冲突处理视图，正文当前输入仍保持可编辑，除非同一段落已经无法安全合并。

### 8. 本地保存失败

系统事实：当前内容未可靠落盘，写作信任受损。

视觉规则：

| 项 | 规则 |
| --- | --- |
| 位置 | 标题 save bead 升级为风险态；窗口级风险 shelf 出现在非正文边缘 |
| 图形 | Graphite 断裂外壳 + Silver 空心位；重试入口使用 Bianchi Blue 小点 |
| 颜色 | Graphite/Silver 为风险，Bianchi Blue 只标出重试或另存入口 |
| Opacity | 76-86% |
| 时长 | 持续到保存恢复、另存成功或用户明确忽略 |
| 动效 | 初次失败 160ms 断裂 step；禁止闪烁、抖动和红色警报 |

交互规则：

- 若内存缓冲仍在、用户可继续写，风险 shelf 非模态显示。
- 若用户关闭窗口、退出应用、切换会丢失缓冲，必须阻断并提供保存副本、重试、复制全文三个动作。
- 若失败原因明确，例如磁盘满、权限不足、路径不可写，status shelf 显示原因和首选动作。
- 系统必须继续尝试保护内容，例如本地 emergency snapshot、剪贴板建议或临时恢复文件，但不把技术细节压给用户。

### 9. 导出开始 / 进行中 / 完成

系统事实：文档正在生成外部产物，写作不应被导出任务接管。

视觉规则：

| 项 | 规则 |
| --- | --- |
| 位置 | 导出面板内部为主；面板收起时转到状态脊线低亮任务点 |
| 图形 | Halo Cyan 2-4 帧 step line；完成为 Bianchi Blue receipt dot |
| 颜色 | 处理中 Halo Cyan；完成 Bianchi Blue；失败 Graphite/Silver 断裂 |
| Opacity | 面板内 54-70%；收起后 28-44% |
| 时长 | 完成确认 900-1400ms；长导出超过 2s 降为静态任务点 |
| 动效 | 只在导出面板或任务点内运动，不在正文上铺进度条 |

导出完成不自动打开文件、不自动抢焦点。只提供可忽略的结果入口：导出完成，打开位置。

### 10. 格式切换

系统事实：格式命令被接受，文本语义或段落模式已改变。

视觉规则：

| 项 | 规则 |
| --- | --- |
| 位置 | 格式浮层、命令面板命令行尾端、页边状态槽 |
| 图形 | 单个 Bianchi Blue command bit，或 Silver 状态点转蓝后回落 |
| 颜色 | Bianchi Blue 确认，Silver 回落 |
| Opacity | 62-76% 后退至 18-28% |
| 时长 | 100-160ms pulse；回落 180-260ms |
| 动效 | 不移动正文，不让字形过渡跳动，不为粗体/标题做可见弹性动画 |

格式切换的反馈不应比文本变化本身更显眼。若用户在命令面板中操作，反馈留在面板；若用快捷键操作，反馈只在页边状态槽出现一次。

### 11. SRT block 切换

系统事实：当前可编辑 block 已切换。

视觉规则：

| 项 | 规则 |
| --- | --- |
| 位置 | 当前 block 边缘 + Role Spine 对应 tick |
| 图形 | Role Spine tick 100-160ms Bianchi Blue step pulse，当前 block 保持前置 |
| 颜色 | 当前 tick Bianchi Blue，背景 tick Silver |
| Opacity | 当前 70-76%，背景 18-28% |
| 时长 | 切换确认 100-160ms；当前态保持到下一次切换 |
| 动效 | block 不弹跳、不卡片化；只改变边缘 tick 和层级 |

上/下切换时，视觉确认服务于“我现在写哪一句”，不是播放列表导航效果。

### 12. SRT 时间端点调整

系统事实：当前 block 的 start 或 end 被键盘调整。

视觉规则：

| 项 | 规则 |
| --- | --- |
| 位置 | start/end 端点、底部 Quiet Timing Ruler、Role Spine tick |
| 图形 | 被调整端点出现 Bianchi Blue tick；另一端保持 Silver |
| 颜色 | 当前端点 Bianchi Blue，经过/吸附参考 Halo Cyan，结构 Silver |
| Opacity | 当前端点 70-76%；参考线 36-54% |
| 时长 | 单次 nudge 100-160ms；长按每 240-320ms 反馈一次；停键后 700-900ms 回落 |
| 动效 | 端点按离散格移动，不连续滑动；数值标签可更新但不闪烁 |

若调整会造成重叠或负时长，端点 tick 变成 Graphite/Silver 断裂形状，并在 timing ruler 旁显示短文本说明。不要用红色大警报，也不要让 block 背景变色。

### 13. 索引 / 解析 / 预览刷新

系统事实：后台能力正在更新，但不影响当前写作。

视觉规则：

| 项 | 规则 |
| --- | --- |
| 位置 | 状态脊线低位或相关面板内部 |
| 图形 | 2x2 Halo Cyan/Silver 小矩阵的一帧替换 |
| 颜色 | Halo Cyan + Silver |
| Opacity | 18-36% |
| 时长 | 每轮 800-1200ms；超过 2s 静态 |
| 动效 | 不在正文附近出现，不抢保存状态槽 |

后台状态默认低优先级。用户不需要知道每一次索引，只需要在搜索、预览、导出依赖它时看到可信状态。

## 键盘写作场景下如何避免打断

R!line 的主输入路径必须安静。B4 建议将状态反馈设计成“边缘证据层”，并通过节流、延迟和位置隔离减少干扰。

### 输入期间

- 普通字符输入不触发逐键状态反馈。
- 自动保存可以发生，但确认只在标题 bead 或状态脊线发生。
- 输入连续 700ms 内的新状态尽量合并，不连续冒点。
- 在 Flow 状态中，保存完成不升级为更亮动画，只做低亮确认。
- 所有状态元素使用预留槽位，不改变标题宽度、正文布局和滚动位置。

### 快捷键期间

- 命令接受可有一次 100-160ms Bianchi Blue pulse。
- 长按快捷键按 240-320ms 节流，不逐次闪烁。
- 格式切换反馈优先留在已有上下文，例如命令面板或格式浮层。
- SRT 时间调整时，只让端点 tick 和 timing ruler 响应，不让整块 block 闪动。

### 停笔和回看期间

- 用户停笔后 2.5-5s 内属于思考余温，状态动画不主动升级。
- 用户 hover 标题 bead 或打开 status shelf 时，才展开详细状态文案。
- 保存和同步历史可在 status shelf 中被追溯，但不常驻正文。
- 已同步、已导出、版本可用等稳定信息默认可忽略。

### 可访问性和低刺激模式

- reduced motion：所有 step motion 改为静态颜色/形状切换。
- Full Quiet：只保留保存失败、冲突、离线等必要状态；自动保存完成不显示蓝色确认。
- 不只靠颜色区分状态：过程是线或矩阵，确认是点，风险是断裂形状。
- 屏幕阅读器状态使用 polite live region，延迟 500-900ms 合并播报，避免每次保存都朗读。

## 错误与风险状态如何提示

错误状态的目标不是惊吓，而是恢复写作信任。B4 将风险分为四级：

| 风险级别 | 例子 | 视觉策略 | 交互策略 |
| --- | --- | --- | --- |
| R1 可忽略延迟 | 同步排队、索引慢、导出排队 | Halo Cyan 降为静态 working bit | 不提示动作 |
| R2 可恢复背景风险 | 离线、远端同步失败、本地已保存 | Graphite/Silver 缺口 + hover 文案 | 写作继续，提供稍后重试 |
| R3 需要处理 | 同步冲突、导出失败、格式转换失败 | 断裂标记 + Bianchi Blue 可操作入口 | 非模态入口，用户决定何时处理 |
| R4 可能丢失内容 | 本地保存失败、磁盘满、权限被拒、退出前未落盘 | 风险 shelf 常驻，关闭/退出时阻断 | 提供保存副本、另存、复制全文、重试 |

### 错误文案原则

- 第一信息是内容安全状态，例如“本地已保存，云端未同步”。
- 第二信息才是原因，例如“网络不可用”或“目标文件夹无写入权限”。
- 首选动作只有一个，使用 Bianchi Blue 标出；次要动作进入更多菜单。
- 不使用责备式文案，不把技术堆栈暴露给写作者。
- 不在用户正在输入时自动打开错误详情，除非存在真实丢失风险。

### 风险状态的持续性

- 保存失败、冲突、磁盘不足必须持续可见，直到风险解除或用户明确处理。
- 离线状态 8s 后降低亮度，但不能完全消失；恢复连接后进入同步过程，再确认完成。
- 导出失败只在导出面板和任务入口持续，不污染正文。
- 格式转换失败只反馈命令上下文，不改变选区或正文位置。

## 适合进入 Round 2 的方向

### 方向 1：Save Trust Loop Prototype

制作一张真实编辑器界面级原型，验证自动保存排队、保存完成、离线、本地保存失败和同步冲突五个状态。重点测试用户是否能在不看状态时继续写，在需要确认时迅速理解“本地是否安全”。

验收重点：

- save bead 是否足够小但可信。
- 蓝色确认是否过度吸眼。
- 保存失败是否足够明确但不惊扰。
- 本地保存和云同步是否被清楚区分。

### 方向 2：Status Spine Aggregation

把保存、同步、导出、索引和冲突统一放进状态脊线，测试同时发生多个后台任务时的聚合规则。目标是避免标题栏变成小型仪表盘。

验收重点：

- 同一局部是否只出现一个活跃状态。
- P0 状态是否能压过 P2 背景任务。
- 长任务 2s 后降级是否仍然可理解。

### 方向 3：Keyboard SRT Microinteraction Study

针对 SRT block 上下切换、start/end 左右微调、长按、重叠风险做交互动效样张。重点验证 B3 的 Role Spine 和 Quiet Timing Ruler 是否能承载 B4 的确认和风险反馈。

验收重点：

- 长按时是否形成闪烁噪音。
- endpoint tick 是否能明确表达 start/end。
- 重叠风险是否不需要红色也能被理解。

### 方向 4：Quiet Mode / Reduced Motion Matrix

定义 Normal、Reduced Motion、Full Quiet 三档状态反馈矩阵。R!line 的沉浸感不应依赖动画，因此 Round 2 应证明所有状态都能在低动态模式下成立。

验收重点：

- 静态形状是否足够区分处理中、确认、风险。
- 屏幕阅读器播报是否不过度频繁。
- Full Quiet 是否仍保留必要信任反馈。

推荐优先级：**Save Trust Loop Prototype > Keyboard SRT Microinteraction Study > Status Spine Aggregation > Quiet Mode Matrix**。原因是保存信任是写作工具的底层安全感，SRT 微调是 R!line 差异化场景，状态聚合决定长期可扩展性，静默矩阵保证可访问性和低刺激体验。

## 可选 Rika Asset Requests / Prompts

### Asset request 1：Save / Sync status bits

请求生成一组 R!line 保存与同步状态像素素材，用于 Round 2 原型验证。透明背景，128x128 PNG 母版，有效图形集中在中心 12-32 px。状态包括：save queued、local saved、syncing、synced quiet、offline local safe、sync conflict、save failed、retry available。每个状态最多 4 帧，硬边像素，alpha 只使用 0/255。禁止角色、头像、表情、字母、复古街机 UI、发光、模糊、粒子、庆祝效果。色彩限制为 Graphite、Silver、Halo Cyan、Bianchi Blue，Cream 只作为界面背景参考，不进入透明素材填充。

### Prompt 1

Create a minimal pixel status sprite sheet for R!line, a quiet immersive writing instrument. Transparent background, no characters, no mascot, no face, no letters, no decorative icons, no retro arcade style. Use tiny hard-edge square pixels only, with effective artwork centered in a 12-32 px area inside each 128x128 canvas. Palette: graphite, silver, halo cyan, bianchi blue; cream is only a background reference and must not fill the transparent assets. States: save queued, local saved, syncing, synced quiet, offline local safe, sync conflict, save failed, retry available. Motion language: subtle step-frame movement, 2-4 frames maximum per active state, no glow, no blur, no particles, no celebration. The assets should feel like technical trust bits near the title bar or margin of a text editor, not game UI.

### Asset request 2：SRT endpoint feedback bits

请求生成一组 SRT block 时间微调反馈素材，用于 start/end endpoint、nudge accepted、long press cadence、overlap risk、invalid duration、timing confirmed。透明背景，128x128 PNG 母版，有效图形集中在中心 12-36 px。需要能在右侧 Role Spine 和底部 Quiet Timing Ruler 中缩放使用。禁止大面积轨道、剪辑软件风格、霓虹光效、图标按钮和游戏化反馈。

### Prompt 2

Create a minimal pixel feedback asset sheet for SRT timing edits in R!line. Transparent background. No characters, no mascot, no faces, no letters, no video editing UI, no retro arcade style. Use small hard-edge square pixels centered in a 12-36 px area inside each 128x128 canvas. Palette: graphite, silver, halo cyan, bianchi blue; cream is only a background reference. Assets: start endpoint active, end endpoint active, nudge accepted, long press cadence, overlap risk, invalid duration, timing confirmed. Motion should be discrete step-frame, 2-4 frames maximum, no glow, no blur, no particles, no celebration. The result should feel like quiet time evidence on a writing-first SRT editor.

## 自检

- 已覆盖保存、自动保存、已保存、出错、同步、导出、格式切换和 SRT block 调整。
- 已给出状态优先级、位置、时长、透明度、颜色和动效规则。
- 已说明键盘写作场景下的节流、合并、静默、低动态和屏幕阅读器策略。
- 已区分离线、同步冲突、本地保存失败、导出失败等风险层级。
- 已提出可进入 Round 2 的四个方向和优先级。
- 未留下未完成标记、未决标记或临时填充内容；未包含任何 API key、令牌、调用参数或索取凭据的内容。
