# B2 Final SRT Timeline Spec

## 最终建议

R!line 的 SRT 时间轴采用“对白写作时间线”，不是视频剪辑器。MVP 只实现右侧竖向时间线、角色颜色、点击跳转、0.1s 时间微调、吸附停顿、快速 +1s、重叠错位与标准 SRT 导出。所有交互都必须回到同一个原则：帮助作者定位和修正字幕时间，同时保护当前句子、正文版心和键盘写作流。

最终方向：

- SRT 时间轴是 Pixel Spine 的时间分支，只表达对白时间、角色、重叠、跳转和导出风险。
- 正文列永远是主表面；时间线固定在右侧边缘栏，不推动正文、不改变行高、不改变滚动位置。
- MVP 不做底部完整剪辑轴、不做视频/音频预览、不做自动对轴、不做波形、不做多轨剪辑。
- 时间编辑使用 0.1s 作为唯一可见微调单位；内部可用毫秒整数保存，导出必须可重复。
- 重叠保留为可见证据，不自动修复；严格导出校验时才升级为需要处理的风险。

## MVP 范围

MVP 必须实现：

- 右侧竖向 SRT 时间线。
- SRT block 与正文字幕块的双向选中同步。
- 点击时间线 block 跳转到对应 page/block，并把焦点放回可写文本。
- 角色颜色与最小图例。
- block 时间计算：start、end、duration、排序、最短时长风险。
- 0.1s 微调与 0.1s 网格吸附。
- 整秒、半秒、相邻 block 边界、page/段落锚点的吸附停顿。
- 快速 +1s 调整，用于本次连续输入序列。
- 重叠检测、错位显示、后层可选中。
- 标准 `.srt` 导出、导出摘要、风险入口。
- reduce motion/static mode 下的静态时间线状态。

MVP 不需要实现：

- 视频画面预览。
- 音频波形。
- 多轨轨道。
- 自由缩放时间轴。
- 自动字幕生成。
- 自动对齐语音。
- ASS/VTT 高级样式。
- 批量拉伸、批量平移和剪辑级 ripple edit。
- Rika/Remotion 资产进入主编辑界面。

## 竖向时间线布局

右侧竖向时间线固定在正文版心外侧，建议宽度为 220-280px。它属于边缘辅助层，不属于正文流。

结构：

| 区域 | MVP 规则 |
|---|---|
| 时间刻度列 | 每 5s 一个弱刻度，每 30s 一个强刻度；文字使用小号等宽数字 |
| block 列 | 每条字幕一个 block，按 start time 升序排列 |
| 角色色带 | block 左侧 3px 色带显示角色，不使用大面积填充 |
| 当前 block | 使用 1px 边框或 focus tick 高亮，不改变 block 尺寸 |
| 重叠后层 | 非当前重叠 block 向右下错位，保留可选中热区 |
| 风险 bit | 非阻断风险显示在右侧边缘，不弹窗遮挡正文 |

垂直位置与高度：

```text
timelineY = (block.start_ms - viewportStart_ms) * pxPerMs
visualHeight = max(block.duration_ms * pxPerMs, 18px)
hitTargetHeight = max(visualHeight, 28px)
```

显示密度：

- 默认只显示角色、起止时间和一行短文本预览。
- 文本预览最多两行；空间不足时隐藏预览，保留角色、时间和状态。
- 当前 block 始终可读；非当前 block 可降级为时间片。
- 时间线滚动不得驱动正文滚动，除非用户明确点击或键盘跳转。

## 角色颜色

角色颜色用于识别说话者，不用于装饰主题。颜色不能是唯一信息来源，必须配合角色名、边框、错位或图例。

| 角色类型 | 默认颜色 | 用途 |
|---|---|---|
| Narrator / 旁白 | Graphite `#4A4F55` | 中性叙述、无明确角色 |
| Speaker A | Moss Green `#5F7F5A` | 第一主要角色 |
| Speaker B | Ink Blue `#2F5F86` | 第二主要角色 |
| Speaker C | Warm Amber `#B8832F` | 第三主要角色 |
| System / Note | Muted Violet `#7A6FA6` | 系统提示、非对白说明 |
| Conflict / Risk | Error Red `#B84A4A` | 明显重叠、非法时间、导出阻断 |

角色超过 5 个时，后续角色使用低饱和轮换色；图例默认折叠，只显示当前视窗出现的角色色点和名称。高对比模式下必须显示角色缩写或 pattern。

## Block 时间计算

内部时间建议以毫秒整数保存，交互显示和键盘微调以 0.1s 为单位。

| 字段 | 规则 |
|---|---|
| `start_ms` | 起始时间，最小值为 0 |
| `end_ms` | 结束时间，必须大于 `start_ms` |
| `duration_ms` | `end_ms - start_ms` |
| 显示精度 | 时间输入框显示到毫秒，微调控件显示到 0.1s |
| 微调步进 | 默认 100ms |
| 推荐最短时长 | 400ms；低于 400ms 标记导出风险 |
| 默认新 block 时长 | 2000ms，或按文本长度估算后落到 100ms 网格 |
| 排序 | start 升序；start 相同时按文稿 block 顺序 |
| 负时间 | UI 中钳制到 0，导出摘要标记风险来源 |

文本估算只用于新建 block 的初始建议，不可自动改写已有时间：

```text
zh_estimated_duration = chinese_char_count / 5 chars_per_second
en_estimated_duration = latin_char_count / 14 chars_per_second
suggested_duration_ms = snap100ms(max(2000ms, estimated_duration * 1000))
```

时间值稳定性：

- 保存、同步、恢复、像素状态、滚动和高亮不得改变 start/end。
- 吸附只发生在用户正在调整时间时。
- 未确认的视觉预览不得静默写回 block 时间。

## 点击跳转

点击任意时间线 block 后执行固定流程：

1. 选中该 SRT block。
2. 定位到对应 page。
3. 滚动正文，使对应字幕块位于视窗 35%-45% 的安全阅读区域。
4. 将焦点放回对应 block 的正文编辑区。
5. 同步高亮右侧时间线 block、正文 block 和角色页签状态。

点击语义：

| 操作 | 行为 |
|---|---|
| 单击 block | 跳转并选中，焦点回到正文 |
| 双击 block 文本预览 | 跳转并进入该字幕文本编辑 |
| 点击时间边缘/调时按钮 | 保持时间线 focus，调整 start/end |
| `Alt/Option + Click` | 预览定位，只移动时间线选中，不抢正文焦点 |
| `Shift + Click` | 扩展选择连续 block，仅用于后续批量操作入口；MVP 不做批量改时 |
| 点击重叠后层 block | 将该 block 提升为当前选中，不改变它的时间 |

跳转只改变选择和焦点，不写入正文撤销栈。正文内容撤销栈不得因为时间线跳转增加无内容操作。

## 键盘与时间微调

时间线键盘操作只在 timeline focus 或 SRT block focus 下生效。正文编辑焦点下不得覆盖文本编辑习惯。

| 操作 | 行为 |
|---|---|
| `Up` | 选择上一条 block |
| `Down` | 选择下一条 block |
| `Left` | 当前 block 的 `end_ms -= 100`，缩短时长 |
| `Right` | 当前 block 的 `end_ms += 100`，拉长时长 |
| `Alt/Option + Left` | 当前 block 的 `start_ms += 100`，压缩开头 |
| `Alt/Option + Right` | 当前 block 的 `start_ms -= 100`，拉长开头 |
| `Shift + Left` | start/end 同时左移 100ms |
| `Shift + Right` | start/end 同时右移 100ms |
| `Enter` | 跳到正文并编辑当前 block |
| `Esc` | 退出时间线 focus，回到正文焦点 |

保护规则：

- 调整后 `end_ms <= start_ms` 时拒绝本次输入，并显示风险 bit。
- 调整后 `duration_ms < 400` 时允许保存，但标记导出风险。
- 任何方向键调时都不得自动移动相邻 block。
- `Ctrl/Cmd + A/C/X/V/Z/Y/S/F` 绝不由时间线覆盖。

## 0.1s 吸附

0.1s 是 MVP 唯一可见微调网格。所有手动时间调整先落到 100ms 网格，再判断是否命中额外吸附点。

吸附目标：

- 100ms 网格点。
- 相邻 block 的 end/start。
- 整秒点。
- 半秒点。
- page 起点。
- 段落组起点。
- 用户手动 anchor。

吸附行为：

1. 用户调时产生候选时间。
2. 候选时间先四舍五入到最近 100ms。
3. 若距离额外吸附目标不超过 50ms，则停在该吸附目标。
4. 吸附停住后，同一方向再次输入才越过该目标。
5. 吸附反馈只使用刻度加粗、边框亮起或 120-180ms tick。
6. reduce motion/static mode 下不闪烁，只改变静态边框或透明度。

吸附不得自动替用户修复重叠，不得连锁改动其他 block。

## 快速 +1s

快速 +1s 是调时加速语义，不是独立剪辑模式。

触发条件：

- 280ms 内连续点击同一调时按钮。
- 快速双击 block 的时间边缘。
- 按住专用 `+1s` 小按钮。

行为：

- 对本次连续输入序列，将步进从 100ms 临时切换为 1000ms。
- 默认作用于 `end_ms`，用于快速拉长或缩短 duration。
- 若用户正在调整 start 边缘，则作用于 `start_ms`。
- 连续输入停止 500ms 后，自动回到 100ms。
- 快速 +1s 仍受最短时长、负时间和吸附停顿规则约束。

禁止把快速 +1s 扩展成时间拉伸、自动铺排或剪辑 ripple edit。

## 重叠与错位

重叠定义：

```text
overlap(A, B) = A.start_ms < B.end_ms && B.start_ms < A.end_ms
```

视觉规则：

- 当前正在书写或选中的 block 始终在最前层。
- 非当前重叠 block 按文稿顺序向右下错位，每层偏移 4px。
- 最多显示 3 个后层；超过后显示 `+N` 堆叠计数。
- 后层透明度为 45%-65%，可隐藏文本预览，但必须保留角色色和时间。
- 后层 block 必须可点击、可键盘访问、可被提升为当前 block。
- 重叠不自动改时，不自动拆分，不自动删除。

风险等级：

| 类型 | 规则 | MVP 表现 |
|---|---|---|
| 轻微重叠 | overlap <= 100ms | 黄色/amber 边缘提示，可保存，可导出摘要提示 |
| 明显重叠 | overlap > 100ms | 红色风险 bit，导出前进入 warning |
| 非法时间 | end <= start 或无法解析 | blocking error，不能标准导出 |

重叠显示不得变成多轨轨道。错位只是证据，不是剪辑界面。

## 标准 SRT 导出

导出必须确定、可重复、可解释。导出成功或失败只在边缘状态槽反馈，不弹遮挡正文的常驻模态。

导出流程：

1. 收集启用导出的 SRT block。
2. 过滤默认跳过的空正文 block，并在摘要中计数。
3. 校验时间字段。
4. 排除 blocking error block。
5. 按 `start_ms` 升序排序；start 相同时按文稿 block 顺序排序。
6. 从 1 开始重新编号。
7. 将时间转为 `HH:MM:SS,mmm`。
8. 输出 index、时间行、正文、空行。
9. 使用 UTF-8 文本。

时间转换：

```text
HH = floor(ms / 3600000)
MM = floor((ms % 3600000) / 60000)
SS = floor((ms % 60000) / 1000)
mmm = ms % 1000
format = HH:MM:SS,mmm
```

导出摘要必须包含：

- 导出条数。
- 跳过空 block 数。
- 轻微重叠数。
- 明显重叠数。
- 最短时长风险数。
- 阻断错误数。
- 是否重新编号。

阻断规则：

- `end_ms <= start_ms` 不导出。
- 无法解析时间不导出。
- 负时间不导出。
- 非空正文 block 不得被静默丢弃。

允许规则：

- 轻微重叠默认允许导出。
- 明显重叠可保存；标准导出前需要用户从边缘风险入口确认。
- 空正文 block 默认跳过，但必须在摘要中列出数量。
- 角色元数据默认不写入标准 SRT 正文；用户明确选择时才导出为 `ROLE: text`。

示例：

```srt
1
00:00:01,200 --> 00:00:03,400
台词文本
```

## 延期项

| 延期项 | 延期原因 | 进入条件 |
|---|---|---|
| 底部横向局部时间轴 | 容易扩大成剪辑软件；MVP 先验证右侧竖向轴 | 竖向轴可用性稳定，且不挤压正文 |
| Fit/Comfort 之外的自由缩放 | 增加复杂度和剪辑隐喻 | 用户测试证明必须处理长片段密度 |
| 批量平移时间 | 风险高，容易误改大量字幕 | 撤销、预览和导出摘要足够可靠 |
| 批量时长拉伸 | 接近剪辑软件时间拉伸 | 有明确写作场景和安全回滚 |
| ASS/VTT 导出 | 格式语义更复杂 | 标准 SRT 导出稳定后再评估 |
| 音频/视频辅助对齐 | 会改变产品承诺 | 进入独立 future module，不进入主写作 MVP |
| Rika/Remotion 动效素材 | 只服务展示或原型验证 | 经过裁切、降噪、尺寸验证和真实 UI QA |

## 禁止项

- 禁止把 SRT 时间线做成视频剪辑器。
- 禁止显示音频波形、视频轨、素材库、剪刀、关键帧、特效轨。
- 禁止拖拽剪辑手柄造成相邻 block 自动 ripple。
- 禁止时间线面板推动正文、改变当前句位置或改变正文滚动。
- 禁止在正文编辑焦点下覆盖常用文本快捷键。
- 禁止自动修复重叠、自动重写用户时间、自动删除非空 block。
- 禁止导出时静默丢弃非空字幕。
- 禁止用高饱和角色色、glow 或循环动画制造主题皮肤感。
- 禁止引入外部接口、云账户、凭据、远程校验或 AI 调用。
- 禁止把 Rika/Remotion 资产直接放入主编辑界面。

## 验收标准

| 验收项 | 通过标准 |
|---|---|
| 正文不动 | 打开时间线、点击跳转、吸附、重叠提示、导出反馈均不改变当前句 x/y、行高、列宽和滚动位置 |
| 首屏可写 | 打开 SRT 文件后默认可以输入，不被导入向导或风险弹窗阻挡 |
| 竖向时间线 | 右侧时间线按 start 排序，block 高度表达 duration，最小视觉高度 18px，热区不小于 28px |
| 点击跳转 | 单击任意时间线 block 能定位到对应 page/block，并将焦点放回正文 |
| 键盘选择 | timeline focus 下 Up/Down 可连续选择 block；Esc 可回正文 |
| 0.1s 微调 | Left/Right 与组合键调整结果落在 100ms 网格，误差不超过 1ms |
| 吸附停顿 | 到达整秒、半秒、相邻边界或 anchor 时停住；同方向再次输入可越过 |
| 快速 +1s | 280ms 内连续点按触发 1000ms 步进，停止 500ms 后恢复 100ms |
| 重叠错位 | 2-4 个重叠 block 显示为当前在前、其他错位后层；后层可选中 |
| 导出排序 | 标准 SRT 导出按 start 升序并从 1 重新编号 |
| 导出格式 | 时间行严格为 `HH:MM:SS,mmm --> HH:MM:SS,mmm` |
| 导出风险 | 空 block、短时长、重叠、非法时间在摘要中可见；阻断错误不能标准导出 |
| 角色颜色 | 角色色可识别，但不是唯一语义来源；高对比模式有替代标记 |
| Reduce motion | 无滑入、闪烁、呼吸或循环动效；状态仍可辨认 |
| SRT 边界 | 界面无波形、轨道、剪刀、关键帧、素材库等剪辑软件符号 |

## 风险

- 信息密度过高会让 SRT 面板滑向剪辑软件；MVP 必须坚持单条竖向时间线。
- 键盘调时可能与正文编辑冲突；必须严格限定在 timeline focus 或 block focus。
- 吸附过强会让用户觉得被系统阻拦；因此只停一次，再按即可越过。
- 快速 +1s 可能造成误调；必须限制在短连续序列内，并自动恢复 0.1s。
- 重叠错位若过醒目会抢夺正文注意力；后层必须降低透明度，并只作为风险证据。
- 导出排序和原编号差异可能造成困惑；导出摘要必须明确重新编号。
- 角色元数据若默认写入正文会污染标准 SRT；默认必须保持非侵入。
- 展示变体若使用更强时间线动效，不得反向改变主产品默认规格。

## 依赖

- 依赖 Group A 主界面蓝图确定正文列、右侧边缘栏和状态脊线固定槽位。
- 依赖 Group A 键盘与焦点协议确认 editor focus、SRT block focus、timeline focus 的最终优先级。
- 依赖 Group A 多格式与 SRT 表面确定角色页签、字幕 block 主列和导出摘要入口。
- 依赖 Group B B1 像素状态词典复用 focus、timeline、error、export 的颜色和强度边界。
- 依赖 Group B 保存/恢复/导出信任回路确定导出成功、失败、风险入口文案。
- 依赖 Group C MVP 分期确认 ASS/VTT、视频预览、AI 自动字幕和 Godot 渲染不进入 MVP。

## 可直接进入实现的规格片段

```text
TimelineSurface = RightVerticalSrtTimeline
SrtTimelineRole = dialogue_time_evidence
EditorLayoutMutationByTimeline = forbidden
VisibleStep = 100ms
QuickStep = 1000ms
QuickStepTriggerWindow = 280ms
QuickStepResetWindow = 500ms
SnapThreshold = 50ms
MinVisualBlockHeight = 18px
MinHitTarget = 28px
OverlapOffset = 4px per layer
MaxVisibleOverlapLayers = 3
ExportEncoding = UTF-8
ExportOrder = start_ms ascending, source_order tie break
ExportRenumber = always default
```

## 自检

- 已包含最终建议、MVP 范围、延期项、禁止项、验收标准、风险、依赖和可实现规格片段。
- 已覆盖竖向时间线、角色颜色、点击跳转、block 时间计算、0.1s 吸附、快速 +1s、重叠错位和标准 SRT 导出。
- 已明确 SRT 是对白写作时间线，不是视频剪辑器。
- 已对齐“当前句子不移动”“默认可写”“键盘优先”“无外部接口、无凭据、无秘密”的 Round 3 硬规则。
- 本文件没有未完成标记、模板残留、凭据材料、接口调用说明或外部服务要求。
