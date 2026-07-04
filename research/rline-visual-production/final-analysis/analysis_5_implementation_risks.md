# Analysis 5: Implementation Risks And Priorities

## 复盘范围

参考材料：

- `A5_multiformat_kernel_final_thinking.md`
- `B1_motion_contract_final_thinking.md`
- `B5_accessibility_reduced_motion_final_thinking.md`
- `C4_logo_icon_system_final_thinking.md`
- `C5_brand_package_qa_final_thinking.md`

本分析只面向后续打磨 Windows exe 应用的工程落地风险与优先级。初版目标不是把全部视觉概念一次做满，而是先做出稳定、可分发、可验证的写作产品核心。

## P0 / P1 / P2 工程优先级

### P0: Stop-Ship 级，必须先做

1. 固定写作几何与当前句保护
   - 所有状态下保持 `layout shift = 0 px`：文本列、当前句 baseline、caret 区域、SRT timing edge、状态 spine、恢复 gutter、导出 gutter 都不能移动。
   - 保存、恢复、导出、命令层、SRT snap 不得遮挡、推挤、缩放、变暗、模糊或重排当前句。
   - 命令层只能使用固定 top rail 或 bottom prompt strip，不能演变成覆盖当前句的 chat/modal 面板。

2. 共享写作内核先稳定
   - MD/TXT/JSON/SRT 作为 page-local behavior，不能做成四套互相分裂的编辑器。
   - buffer、undo、snapshot、export、recovery、cursor continuity 必须走同一套核心状态管理。
   - 切换页面/格式时，至少要保证当前 cursor、undo/snapshot 可解释，不能出现“切格式后撤销链断裂、恢复链丢失、导出目标错页”的情况。

3. Reduced motion 与可访问性必须同步实现
   - `prefers-reduced-motion: reduce` 下所有动效直接显示最终静态 token，不允许 transform、pulse、shimmer、循环 opacity 或 spring overshoot。
   - 状态不能只靠颜色表达：save、snap、focus、conflict、recovery 都必须有形状、位置或结构差异。
   - 键盘 focus 在写作控件、SRT block、timeline lane、command rail、export/recovery 操作上都必须稳定可见。

4. SRT snap 最小可用闭环
   - SRT 是写作时间与字幕块管理，不是视频剪辑器。
   - snap 只在 timing edge 上用 notch/clamp/bead 证明锁定，字幕正文不能闪烁、变色、位移或被 token 覆盖。
   - 支持键盘操作和边界冲突反馈；冲突状态不能只靠 amber 颜色区分。

5. exe 图标与打包链路先跑通
   - exe icon、titlebar、taskbar、Alt-Tab、Explorer、Start menu、installer/uninstaller 可能读取不同资源，必须统一验证。
   - icon 资源必须在签名前写入；签名后替换资源会带来签名失效风险。
   - 初版需要 clean machine / clean user profile 安装验证，不能只在开发机通过。

### P1: Beta 体验质量，P0 稳定后做

1. 图标生产包精修
   - 不要直接下采样概念图作为 `.ico`。
   - 16/32/48 使用 exclamation fallback；64 保留 fallback 与受控 cream tile full glyph 两套源；128+ 才使用 full companion glyph。
   - 所有透明 RGBA 图标检查暗色/浅色背景边缘，避免 cream/white halo。

2. 动效常量表工程化
   - 将 B1 motion contract 落成 token/constant：duration、anchor、allowed properties、settle window、reduced-motion fallback。
   - routine proof 控制在 120-240ms；recovery 控制在 300-500ms；SRT snap 控制在 100-160ms。
   - 只允许 opacity、edge-color、小 token 状态变化；禁止移动文本几何。

3. 导出与恢复状态可测化
   - 导出 ready、导出失败、恢复可用、恢复完成都需要固定 edge/gutter 状态。
   - 不使用 toast/modal 抢焦点；失败状态也必须保留当前句可读。

4. 品牌 token 收敛
   - cream 做默认 surface，graphite 做文字/结构，cyan 只做 event-edge proof，blue 只做 wake/deep-flow。
   - 把 palette、border、focus、state token 做成设计 token，避免后续页面越做越花。

### P2: 上线前抛光，不能阻塞初版核心

1. Steam/商店截图与品牌包
   - 第一张截图必须展示真实 writing surface，不能用抽象 neon、壁纸像素或角色 key art 替代产品本体。
   - trailer/截图可以后置到核心功能稳定后制作。

2. 微文案与空状态
   - 导出、恢复、SRT 冲突、格式切换提示可优化，但不能引入新面板体系。

3. 高级格式插槽
   - docx、ink、BBCode、custom 等保持 ghost/future slot；初版不承诺完整实现。

4. 视觉细节微调
   - pixel token sheet、brand illustration、splash、library art 等应在 exe 稳定分发后再进入精修。

## 关键风险

### 图标替换风险

- 单一大 PNG 下采样会导致 16/32/48 taskbar 与 Explorer 图标发糊。
- Windows icon cache、pinned taskbar shortcut 可能继续显示旧图标，容易误判替换失败或成功。
- exe、installer、uninstaller、file association、Start menu 可能各自引用不同 icon 资源。
- 透明图标如果带 baked cream matte 或错误 RGB under alpha，会在暗色 Windows chrome 上出现白边/奶油边。
- 签名后替换 icon resource 可能破坏签名；正确顺序是先 bake icon，再 build/sign/package。

### 动效风险

- 最大风险不是动效不好看，而是动效改变 layout、wrap、caret、baseline 或抢走当前句焦点。
- 循环 pulse、shimmer、scanline、sparkle、ambient pixel 会违反 quiet writing product 的定位，也会带来可访问性风险。
- reduced motion 如果只是关闭动画但不显示最终状态，会让 save/recovery/snap/export 状态不可见。
- 颜色含义如果只靠 cyan/blue/amber 区分，在色盲或低对比场景下会失效。

### SRT 风险

- 容易漂移成视频编辑器 HUD：transport control、timeline glow、浮动 snap 标记、字幕正文闪烁都应拒绝。
- snap token 如果离开 timing edge，用户会不清楚锁定的是边界、角色 lane 还是字幕文本。
- SRT block 边界、角色 lane、时间文本、字幕正文若共享同一交互焦点，键盘操作会变得不可预测。
- 冲突状态如果只靠 amber 色，不足以被无色/低对比测试接受。

### 打包跨电脑使用风险

- 开发机可运行不等于 clean machine 可运行；可能缺运行时、字体、资源路径、写入权限或相对路径依赖。
- 用户数据、snapshot、recovery、export 默认路径需要落在可写目录，不能依赖项目目录或管理员权限。
- 高 DPI、深浅色系统主题、多显示器缩放会暴露 icon、边缘 token、focus outline 的像素问题。
- 旧配置/旧缓存/旧安装残留可能导致图标、资源、数据库 schema 或恢复状态混乱。
- 如果应用依赖本地模型、外部服务或未打包资源，离线电脑会直接失败；初版应避免隐性网络/API key 依赖。

## 可测试验收标准

### P0 验收

- 在 idle、typing、save、recovery、export、command、SRT snap 状态切换中，当前句 bounding box、baseline、caret x/y、文本列宽没有变化。
- 所有状态 token 均位于 caret margin、right spine、bottom gutter、SRT timing edge、export gutter 或 command rail；没有 token 覆盖正文 glyph。
- 开启系统 reduced motion 后，save/recovery/snap/export/focus 显示最终静态状态，且无 transform、pulse、loop、shimmer。
- 只用键盘可以完成页面切换、MD/TXT/JSON/SRT 基础编辑、SRT snap、导出、恢复入口访问；focus 始终可见。
- 在灰度或色盲模拟下，save、snap、focus、conflict、recovery 仍可通过位置/形状区分。
- MD/TXT/JSON/SRT 切换后，cursor、undo/snapshot、export target、recovery state 不出现错页、丢失或不可解释状态。
- 新 exe 在干净 Windows 用户环境中可安装/启动/编辑/保存/恢复/导出；无项目目录、管理员权限、API key 或开发机路径依赖。
- exe、installer/uninstaller、Explorer、taskbar pinned/unpinned、Alt-Tab、titlebar 图标均为新图标；清理 icon cache 或 clean profile 后仍正确。

### P1 验收

- `.ico` 包含手工检查过的 16/32/48/64/128/256 层；16/32/48 使用 fallback，128+ 使用 full glyph。
- 图标在浅色、深色、透明、Explorer small/large、taskbar、Alt-Tab 中无糊边、白边、cream matte 泄漏。
- motion constants 在代码中集中定义；routine 120-240ms，recovery 300-500ms，SRT snap 100-160ms，并有 reduced-motion 分支。
- 导出/恢复失败态不弹 modal 抢当前句，错误可读且可键盘处理。
- 设计 token 中明确 cream/graphite/cyan/blue 的使用边界，新增界面不能随意扩展颜色语义。

### P2 验收

- Steam/商店首图展示真实写作界面，能看出 current sentence、page type、shared kernel 状态。
- docx/ink/BBCode/custom 仍标记为 future slot，没有被误导成已完成能力。
- splash、brand art、trailer、pixel sheet 只增强品牌识别，不影响 exe 核心加载、写作、保存、恢复、导出。

## 初版必须先不做

- 不做完整 docx/ink/BBCode/custom 格式支持，只保留安静的 future slot。
- 不做视频编辑器式 SRT 时间线、transport controls、timeline glow 或复杂字幕预览。
- 不做 AI chat 面板、modal command center、覆盖当前句的大型提示层。
- 不做 ambient pixel wallpaper、循环装饰动效、背景 shimmer、sparkle、scanline。
- 不做全套 Steam trailer、复杂品牌 splash、角色 key art 先行替代产品界面。
- 不做从概念 PNG 自动缩放生成全尺寸 icon 的捷径；小尺寸必须按 fallback 规则处理。
- 不做依赖外部 API key、联网服务或开发机私有路径的初版功能。
- 不做会改变文本 wrap、baseline、caret geometry 的任何视觉抛光。

## 建议落地顺序

1. 先冻结 shared editor kernel 与 page-local MD/TXT/JSON/SRT 行为。
2. 加入 P0 状态 token、reduced-motion、keyboard focus、SRT snap 最小闭环。
3. 跑 clean machine exe 打包与 icon 全上下文验证。
4. 再工程化 motion constants、brand tokens、导出/恢复失败态。
5. 最后处理 Steam/商店素材、splash、pixel token sheet 与微文案。
