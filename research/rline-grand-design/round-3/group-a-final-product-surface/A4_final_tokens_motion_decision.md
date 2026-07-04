# A4 Final Tokens and Motion Decision

## 1. Final Recommendation

R!line 的最终表面采用 **Cream base + Graphite writing core + Silver structure + Halo Cyan evidence + Bianchi Blue timeline**。比例裁决为：

| Color | Semantic role | Product ratio | Rule |
| --- | --- | ---: | --- |
| Cream | 纸面、编辑背景、长时间停留区域 | 72% | 默认可写的主体色，不做装饰渐变 |
| Graphite | 正文、光标、主控文字、当前焦点 | 18% | 承担可读性和写作重量 |
| Silver | 分隔线、弱标签、非当前边界、disabled | 7% | 只表达结构，不抢正文 |
| Halo Cyan | 保存、同步、恢复、处理中、轻量余温 | 2% | 技术状态证据，不作为品牌主色 |
| Bianchi Blue | SRT 时间、活动 rail、跳转锚点 | 1% | 只用于时间/定位/可执行状态 |

最终判断：**色彩不表达情绪，色彩表达系统承诺**。Cream 让用户停留，Graphite 让文本成立，Silver 让界面可扫读，Halo Cyan 证明系统正在接住，Bianchi Blue 证明时间线可定位。

## 2. MVP Token Table

| Token | Value | Use |
| --- | --- | --- |
| `color.canvas` | `#F6F1E8` | 主编辑纸面 |
| `color.canvas.subtle` | `#FBF8F1` | 览模式、空白页轻底 |
| `color.text.primary` | `#252525` | 正文、当前句、主要控件 |
| `color.text.secondary` | `#5F5F5F` | 弱说明、元信息 |
| `color.text.muted` | `#8C8C86` | 空状态提示、非活动时间码 |
| `color.line` | `#D8D2C6` | 分栏线、面板边界 |
| `color.line.strong` | `#BDB7AC` | 当前 block 或可拖边界 |
| `color.state.halo` | `#79E7F2` | 保存/同步/处理状态像素 |
| `color.state.halo.soft` | `rgba(121, 231, 242, 0.22)` | 停笔余温、非阻断反馈 |
| `color.time.bianchi` | `#2D78C8` | SRT 当前时间、跳转锚点 |
| `color.error` | `#B7423A` | 错误、冲突、导出失败 |
| `font.body` | `ui-serif, "Source Han Serif SC", "Noto Serif CJK SC", Georgia, serif` | 中文长文写作 |
| `font.ui` | `"Source Han Sans SC", "Noto Sans CJK SC", system-ui, sans-serif` | 控件、状态、面板 |
| `font.mono` | `"JetBrains Mono", "SFMono-Regular", Consolas, monospace` | SRT 时间码、JSON、MD 标记 |
| `type.write.size` | `18px` | 默认写作正文 |
| `type.write.lineHeight` | `1.78` | 默认写作行高 |
| `type.view.size` | `17px` | 览模式正文 |
| `type.view.lineHeight` | `1.72` | 览模式行高 |
| `type.ui.size` | `12px` | 状态、rail、短标签 |
| `type.srt.time.size` | `12px` | SRT 时间码 |
| `space.page.maxWidth` | `760px` | 单栏正文最大宽度 |
| `space.gutter` | `24px` | 正文与 rail/边栏距离 |
| `motion.fast` | `120ms` | 保存像素、focus rail |
| `motion.base` | `180ms` | 模式切换淡入淡出 |
| `motion.slow` | `420ms` | 写作深度余温衰减 |
| `motion.easing.quiet` | `cubic-bezier(0.2, 0, 0.16, 1)` | 默认动效曲线 |

## 3. Mode Tokens

### 写 Mode

| Token | Decision |
| --- | --- |
| Background | `color.canvas` |
| Text | `color.text.primary` |
| Width | `space.page.maxWidth` |
| Line height | `type.write.lineHeight` |
| Markdown markers | 保留为弱 Graphite，不占额外布局；当前行可见，非当前行降低到 muted |
| Pixel spine | 默认收窄，仅显示保存/焦点/恢复证据 |
| Motion | 只允许边缘像素、光标邻近 halo、停笔余温；正文不位移 |

### 览 Mode

| Token | Decision |
| --- | --- |
| Background | `color.canvas.subtle` |
| Text | `color.text.primary` |
| Line height | `type.view.lineHeight` |
| Markdown markers | 默认隐藏；链接、引用、代码、标题以排版结果表达，不呈现源码预览感 |
| Pixel spine | 仅保留文档状态和当前位置 |
| Motion | 模式进入可淡入，不缩放、不滑动正文 |

### 分栏 Mode

| Token | Decision |
| --- | --- |
| Divider | `color.line` |
| Active divider | `color.line.strong` |
| Panel text | 正文仍用 Graphite；面板元信息用 secondary/muted |
| Panel width | 最小 `280px`，默认 `34%`，最大 `42%` |
| Markdown/SRT/JSON surface | 各格式保留硬边界，禁止把所有格式视觉统一成同一种卡片 |
| Motion | 分栏开合只淡入边栏与 rail；正文列宽变化必须由用户明确触发 |

### SRT Mode

| Token | Decision |
| --- | --- |
| Timeline accent | `color.time.bianchi` |
| Timecode font | `font.mono` |
| Timecode size | `type.srt.time.size` |
| Current cue | Bianchi Blue 左侧锚点 + Graphite 正文 |
| Overlap | Silver 错位标记；冲突才使用 error |
| Snap | 0.1s 吸附；快速 `+1s` 可用 |
| Scope | 只表达对白时间、角色、重叠、跳转；不呈现剪辑轨道、波形、特效层 |

## 4. Writing Depth Gradient and Motion Boundary

写作深度不是游戏化等级，也不是主题氛围。它只表达一件事：当前文本正在被持续写入，系统仍保持安静可用。

| State | Trigger | Visual | Duration |
| --- | --- | --- | --- |
| `depth.idle` | 2s 无输入 | 无渐变，仅 Cream 纸面 | 立即稳定 |
| `depth.writing` | 连续输入 | 当前行近侧 1-2px Halo Cyan soft 余温 | 输入期间 |
| `depth.flow` | 8s 内稳定输入且无错误 | rail 端点出现极低强度 Cyan 呼吸 | 最大 420ms 周期感，不循环表演 |
| `depth.commit` | 保存成功 | 像素 spine 一次性 Cyan 点亮 | 120ms |
| `depth.recoverable` | 可恢复快照存在 | rail 低亮 Cyan 标记 | 静态或一次淡入 |
| `depth.error` | 保存/导出/同步失败 | Graphite 保持，边缘 error 点位出现 | 立即，直到处理 |

边界裁决：

- 动画不得移动当前句、正文列、行高、滚动位置、光标位置。
- 写作深度渐变只出现在边缘、rail、当前行邻近极薄 halo，不覆盖段落文字。
- Halo Cyan 透明度上限 `0.22`；连续写作时不得形成大面积蓝色背景。
- 任何循环动画默认不超过 2 个可见周期；状态持续时改为静态证据。
- 保存成功只闪一次，不使用 toast 抢占写作视线。

## 5. Accessibility and Reduce Motion

MVP 必须提供三档动态设置：

| Option | Default | Behavior |
| --- | --- | --- |
| `motion.normal` | 是 | 使用 fast/base/slow token，所有动画低强度 |
| `motion.reduced` | 跟随系统 `prefers-reduced-motion` | 关闭呼吸、渐变扩散、连续余温；保留一次性淡入 |
| `motion.static` | 用户可选 | 所有状态改为静态像素、颜色、文字状态；无过渡动画 |

可访问性裁决：

- 正文 Graphite on Cream 必须满足 WCAG AA 长文对比。
- 状态不可只靠颜色表达：保存、错误、处理中、恢复必须同时有位置、形状或短文本证据。
- SRT 当前 cue 不只靠 Bianchi Blue，必须有左侧锚点或 focus outline。
- keyboard focus outline 使用 Graphite 或 Bianchi Blue，不使用发光大阴影。
- reduce motion 下仍保留保存/错误/恢复的可感知证据。

## 6. MVP Implementation Scope

MVP 实现：

- 上述 5 色基础 token 与语义比例。
- 写/览/分栏/SRT 四种模式的 surface token。
- 字体三角色：body/ui/mono。
- 写作正文 `18px / 1.78`，览模式 `17px / 1.72`。
- Pixel spine 的保存、焦点、恢复、错误、SRT 当前时间证据。
- 写作深度 `idle / writing / commit / recoverable / error` 五态。
- reduce motion 与 static mode。

## 7. Deferred Items

- 完整主题系统与用户自定义调色盘。
- 大面积背景纹理、纸张材质、主题皮肤。
- Godot 渲染重构相关 token。
- Rika/Remotion 展示动效资产进入真实主编辑界面。
- AI margin 的完整颜色语义；MVP 只预留 margin 位置和禁入规则。
- block graph 可视化 token；MVP 仅保留恢复/撤销/导出快照所需的最小状态。

## 8. Forbidden Items

- 禁止像素变成主题皮肤、装饰边框或满屏动画。
- 禁止保存、同步、AI、模式切换导致当前句位移。
- 禁止用 toast、弹窗、漂浮卡片打断普通保存成功。
- 禁止在览模式默认显示 Markdown 技术标记。
- 禁止把 SRT 做成视频剪辑软件：不做波形、轨道堆叠、特效层、素材库。
- 禁止用 Halo Cyan 或 Bianchi Blue 承担大面积背景。
- 禁止循环呼吸动画长期吸引注意。
- 禁止把错误只做成红色变化，必须有文字或结构证据。
- 禁止在文档中写入账号凭据、访问字符串或私有连接信息。

## 9. Dependencies

- A1 final main surface blueprint：正文不动契约、边缘状态层、分栏关系。
- A3 final keyboard and focus protocol：focus outline、rail focus、SRT block focus。
- A5 final multi-format surface：MD/TXT/JSON/SRT 的格式硬边界。
- B1 final pixel state dictionary：保存、同步、处理、恢复、错误状态命名。
- B2 writing depth state machine：写作深度触发与余温状态。
- B3 final SRT timeline spec：0.1s 吸附、+1s、重叠错位、点击跳转。
- C1 final product charter：器具是主体，像素是证据。

## 10. Risks

| Risk | Mitigation |
| --- | --- |
| Halo Cyan 被过度使用，界面变成科技主题 | 严格执行 2% 产品比例和透明度上限 |
| Bianchi Blue 抢走正文注意 | 限制在 SRT 时间、rail 活动锚点、focus outline |
| 写作深度被误解为游戏化反馈 | 文案和实现都只表述为系统状态，不做等级、分数、连续天数 |
| 览模式出现技术预览感 | 默认隐藏 Markdown 标记，以排版结果表达结构 |
| reduce motion 后状态不可见 | 静态模式必须保留像素、位置、短文本三类证据 |
| 分栏打开导致正文不稳定 | 只有用户明确进入分栏时调整布局；保存/同步/AI 不触发布局变化 |

## 11. Self-check

- 已包含最终建议。
- 已包含 MVP token 表。
- 已包含写/览/分栏/SRT 模式 token。
- 已包含写作深度动画边界。
- 已包含延期项。
- 已包含禁止项。
- 已包含可访问性与减少动态。
- 已包含风险。
- 未包含待补字段、空白标记或未决表述。
- 未包含 API 调用、账号凭据、访问字符串或私有连接信息。
