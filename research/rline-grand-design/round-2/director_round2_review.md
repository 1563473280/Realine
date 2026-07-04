# R!line Grand Design / Round 2 Director Review

## 1. 评审结论

Round 2 的 15 份规格证明：Round 1 选出的两个基础方向不应拆成两个产品版本，而应融合成一个主版本。

最终进入 Round 3 的主方向是：

**Quiet Writing Instrument with Pixel Spine / 带像素状态脊线的静默写作器具**

它的定义是：

R!line 是一件默认可写、键盘优先、低侵入、多格式可迁移的写作器具；像素只作为保存、焦点、时间、处理、恢复等技术状态的最小可见证据，永远不变成主题皮肤。

Round 2 不再建议保留“纯静默版”和“像素动效版”两个展示版本。原因是：纯静默版会失去系统可靠性的可感知证据；像素动效版会过度放大风格。R!line 的正确比例是：**器具是主体，像素是证据。**

## 2. Group A 评审：Executable Silence Interface

Group A 已经把静默界面转成可执行规格。

可采纳项：

- A1 的正文不动契约、边缘状态层、分栏/SRT 面板关系可作为最终布局骨架。
- A2 的 color tokens、字体角色、写/览/分栏模式规则可作为最终设计系统基础。
- A3 的焦点状态机和快捷键裁决可作为键盘工作流基础。
- A4 的首次打开、空白页、捕获、恢复入口体现“先接住，再整理”。
- A5 的多格式表面规则把 MD/TXT/JSON/SRT 放进同一静默内核，同时保留格式硬边界。

需要 Round 3 收束的点：

- A2 中“Markdown 标记保留占位”要谨慎，避免览模式看起来像技术预览。Round 3 应明确写作模式与览模式的占位策略差异。
- A3 的快捷键需要最终裁决：正文内哪些 `Ctrl` 组合绝不覆盖，哪些仅在 SRT block focus 或 rail focus 生效。
- A5 的 block graph 对初版有吸引力，但 Round 3 必须定义最小实现边界，避免初版被数据模型拖重。

## 3. Group B 评审：Pixel Spine and Motion Prototype

Group B 成功把像素和动效转成状态矩阵、SRT 时间线、保存/同步反馈和资产管线。

可采纳项：

- B1 的像素状态矩阵可作为全局状态词典。
- B2 的写作深度动画状态机可作为颜色渐变和停笔余温基础。
- B3 的 SRT 竖向时间轴、点击跳转、0.1s 吸附、快速 +1s、重叠错位规则进入 Round 3。
- B4 的保存/同步/错误/导出反馈可作为“Quiet Commit”最终规格基础。
- B5 的 Rika/Remotion/手工修复/透明导出流程可作为资产生产规范。

需要 Round 3 收束的点：

- 写作深度动画必须默认低强度，且必须提供 reduce motion / static mode。
- SRT 时间线不能变成剪辑软件；它只表达对白时间、角色、重叠和跳转。
- Rika 素材必须经过裁切、降噪、尺寸验证和真实 UI QA，不能直接进入主编辑界面。

## 4. Group C 评审：Product System and Narrative

Group C 把产品边界、内部模型、AI 边界、Steam 叙事和可用性验收都推进了一层。

可采纳项：

- C1 的产品宪法 v2 作为所有 Round 3 决策裁判尺。
- C2 的最小 block graph + 恢复/撤销/导出快照作为初版架构方向，但需严格缩小。
- C3 的 AI-as-margin v2 作为未来智能能力边界，不进入初版核心实现。
- C4 的 7 张 Steam 截图/动图脚本作为市场叙事验证工具。
- C5 的 16 个可用性测试场景作为最终验收基础。

需要 Round 3 收束的点：

- Steam 叙事应优先展示真实写作流，像素和 AI 不应成为首屏主卖点。
- Godot 重构应作为未来渲染与动效重构方向，不应影响当前初版的可执行边界。
- AI-as-margin 目前只保留设计接口和禁入规则，不作为初版承诺。

## 5. Round 3 决策

Round 3 不再分两个版本竞争，而是产出一个主版本和一个展示变体：

1. **主版本：Quiet Writing Instrument with Pixel Spine**
   - 用于产品实现、设计系统、交互规格、QA 验收。
   - 目标：进入可落地设计冻结。

2. **展示变体：Steam / Motion Presentation Variant**
   - 不改变产品本体，只用于商店截图、短动图、宣传演示。
   - 目标：让外部用户快速理解“不中断写作”。

## 6. Round 3 任务方向

Round 3 的 15 份设计档案必须从规格继续收束到“最终可执行判断”：

- Group A: Final Product Surface
  - 最终主界面蓝图
  - 最终键盘与焦点协议
  - 最终多格式与 SRT 表面
  - 最终色彩/排版/动效 token
  - 最终可访问性和 reduce motion

- Group B: Prototype and Production Readiness
  - 最终像素状态词典
  - 最终 SRT 时间轴规格
  - 最终保存/恢复/导出信任回路
  - 最终素材生产与 QA 流程
  - 最终 Remotion/Rika 原型请求包

- Group C: Positioning, Governance, and Validation
  - 最终产品宪章
  - 最终 MVP / later / Godot 分期
  - 最终 Steam 截图叙事
  - 最终可用性验收清单
  - 最终哲学与品牌语言

## 7. 总监判断

R!line 的设计不能靠“极简”成立，也不能靠“像素艺术”成立。它要靠一种更难但更清楚的东西成立：

**用户在写的时候，不必相信设计师；只需要相信光标还在、句子没丢、系统接住了。**

Round 3 的目标是把这种信任变成最终设计方案。
