# C2: Long-form Block Graph and Recovery Spec

## 1. 设计决策摘要

R!line 的长文系统采用“先接住，再整理”的内部原则：输入时优先保存连续文本和光标意图，整理时再逐步建立标题、段落、时间码、结构关系和导出格式。初版不做完整文档数据库，不做全格式编辑器，不做中心化确认流。它只建立一个可扩展的最小 block graph，让 md、txt、json、srt 都共享同一份写作状态，同时保留各自的硬边界。

关键决策：

- 正文输入永远先落为 `text_block`，不因格式识别、保存、导出、SRT 解析而打断。
- block graph 是内部模型，不直接暴露成复杂结构编辑界面。
- 保存、撤销、恢复、导出都围绕“用户能继续写”设计，状态反馈进入边缘，不移动正文。
- 初版 graph 只表达线性顺序、父子层级、轻量引用和格式元数据，避免过早进入知识图谱、CRDT 或块级数据库。
- 所有导入格式都先被接住为可编辑正文，再根据 recipe 生成可回退的结构视图。

## 2. 最小 Block Graph 数据概念

最小 block graph 由 `Document`、`Block`、`Edge`、`Snapshot`、`ExportRecipe` 五类概念组成。

### Document

`Document` 是一个写作单元，包含当前 block 列表、顺序索引、恢复点索引和导出设置。

最小字段：

```json
{
  "id": "doc_local_id",
  "title": "Untitled",
  "format_hint": "md",
  "blocks": [],
  "edges": [],
  "cursor": {
    "block_id": "b1",
    "offset": 0
  },
  "version": 1,
  "updated_at": "local_timestamp"
}
```

### Block

`Block` 是可保存、可撤销、可恢复、可导出的最小写作单位。初版只允许少量 block type。

最小字段：

```json
{
  "id": "b1",
  "type": "paragraph",
  "text": "正文内容",
  "order": 10,
  "attrs": {},
  "source": {
    "format": "md",
    "range": null
  },
  "created_at": "local_timestamp",
  "updated_at": "local_timestamp"
}
```

初版 block type：

| Type | 用途 | 初版行为 |
| --- | --- | --- |
| `paragraph` | 普通正文 | 默认输入承载类型 |
| `heading` | md 标题或 json/srt 分组标题 | 只保存 level，不改变正文版心 |
| `blank` | 用户显式空行 | 保留节奏，不主动清理 |
| `code` | md fenced code 或 json 原文块 | 等宽显示可后置，初版可按普通块保存 |
| `cue` | SRT 字幕条目 | 保存时间码与正文，仍可作为文本编辑 |
| `raw` | 无法可靠解析的片段 | 原样接住，等待用户整理 |

### Edge

`Edge` 用于表达 block 之间的最低限度关系。初版不做复杂图查询，只为恢复、导出和后续扩展留接口。

最小 edge type：

| Edge | 含义 | 使用场景 |
| --- | --- | --- |
| `next` | 线性顺序 | 所有文档默认拥有 |
| `child_of` | 标题层级归属 | md 标题、json 分组 |
| `derived_from` | 导入、拆分、合并后的来源 | 恢复与冲突解释 |
| `time_next` | SRT 时间顺序 | SRT 导入和导出 |

### Snapshot

`Snapshot` 是恢复点，不是完整版本管理界面。它保存足以恢复用户可见文本、block 顺序、cursor 和关键元数据的状态。

最小字段：

```json
{
  "id": "snap1",
  "type": "autosave",
  "doc_version": 12,
  "created_at": "local_timestamp",
  "reason": "idle_save",
  "block_refs": ["b1", "b2"],
  "cursor": {
    "block_id": "b2",
    "offset": 18
  },
  "export_hash": null
}
```

### ExportRecipe

`ExportRecipe` 是从 block graph 生成外部文件的规则描述。它必须可重复、可预览、可失败后回退。

最小字段：

```json
{
  "id": "recipe_md_default",
  "target_format": "md",
  "include_attrs": false,
  "line_break_policy": "preserve_user_breaks",
  "unsupported_block_policy": "emit_plain_text"
}
```

## 3. md / txt / json / srt 映射

### Markdown

导入规则：

- `#` 到 `######` 映射为 `heading`，`attrs.level` 保存级别。
- 普通段落映射为 `paragraph`。
- 空行映射为 `blank`，连续空行最多压缩显示，但内部保留用户输入数量。
- fenced code 映射为 `code`，`attrs.lang` 保存语言名。
- 无法解析的混合片段映射为 `raw`。

导出规则：

- `heading` 按 level 输出 `#`。
- `paragraph` 输出原文。
- `blank` 输出空行。
- `code` 输出 fenced code。
- `cue` 输出为普通文本段，除非用户选择 SRT recipe。
- `raw` 原样输出。

### TXT

导入规则：

- 连续非空文本按段落拆为 `paragraph`。
- 空行映射为 `blank`。
- 不推断标题，除非用户显式执行“整理为标题”。

导出规则：

- 所有可文本化 block 输出纯文本。
- `heading` 去掉 `#`，保留文本。
- `cue` 默认只输出字幕正文，不输出时间码。
- `attrs` 和 edge 不输出。

### JSON

JSON 有两种初版入口：`structured_json` 和 `raw_json`。

导入规则：

- 若 JSON 符合 R!line block schema，直接映射为 block graph。
- 若 JSON 是数组或对象但无 R!line schema，顶层 key 映射为 `heading`，字符串值映射为 `paragraph`，数组项按顺序映射为 `paragraph` 或 `raw`。
- 若 JSON 解析失败，整体映射为 `raw`，并保留错误信息到 `attrs.parse_error`。

导出规则：

- `json_snapshot` recipe 输出完整 `Document`、`Block`、`Edge`、`Snapshot` 元数据，用于内部备份。
- `json_content` recipe 只输出用户内容和最小结构，用于外部交换。
- 无法 JSON 化的属性被忽略并写入导出报告，不阻断正文保存。

### SRT

导入规则：

- 序号、时间码、字幕正文组成一个 `cue`。
- 时间码保存到 `attrs.start_ms`、`attrs.end_ms`。
- 多行字幕正文保存在同一个 `cue.text` 中，内部换行原样保留。
- 时间码格式错误的条目映射为 `raw`，不弹中心确认。

导出规则：

- 只有 `cue` 参与 SRT 导出。
- `paragraph` 不自动变成字幕，除非用户显式选择“按段落生成 cue 草稿”。
- 导出时重新编号，时间码按 `time_next` 或 block 顺序输出。
- 时间重叠进入导出报告，并在边缘状态提示“有重叠，可导出草稿”。

## 4. 恢复点类型

| 类型 | 触发 | 保存内容 | 用户可见反馈 |
| --- | --- | --- | --- |
| `keystroke_buffer` | 输入过程中短间隔缓冲 | 当前 block text、cursor | 不显示 |
| `autosave` | 停笔、窗口失焦、固定间隔 | 文本、block 顺序、cursor、format hint | 边缘一粒状态像素或短状态文字 |
| `manual_save` | 用户执行保存 | 完整 document snapshot | 边缘确认，不弹窗 |
| `pre_import` | 导入或粘贴大段内容前 | 当前 document | 仅在恢复入口可见 |
| `pre_transform` | 格式整理、拆分、合并、SRT 生成前 | 转换前 block graph | 边缘提示可撤销 |
| `pre_export` | 导出前 | 当前内容与 recipe hash | 导出报告可引用 |
| `crash_recovery` | 异常重启后 | 最近可恢复状态 | 打开文档时进入恢复入口 |

恢复入口规则：

- 正常启动优先打开最近编辑位置。
- 如果检测到崩溃或未完成写入，在边缘显示“恢复到上次输入”入口，不覆盖当前正文。
- 恢复预览显示时间、字数变化、受影响 block 数，不显示技术堆栈。
- 恢复操作本身创建 `pre_recovery` snapshot，避免二次误恢复。

## 5. 撤销合并规则

撤销系统分为 text undo 和 structural undo。普通写字必须像系统文本编辑器一样自然；结构变化必须可回退。

### Text Undo

合并规则：

- 连续输入同一 block、间隔小于 2 秒，合并为一个 undo unit。
- 标点、空格、换行可以继续合并，但句号、问号、感叹号后的停顿超过 1 秒时切分。
- 光标移动、选区替换、粘贴、删除整段，立即切分 undo unit。
- IME 组合输入完成前不创建独立 undo unit，提交后按一次文本变更处理。

### Structural Undo

以下操作单独成为 undo unit：

- block 拆分、合并、移动。
- paragraph 与 heading/cue/raw 的类型转换。
- SRT 时间码修改。
- 导入、格式整理、批量生成 cue。
- JSON schema 化导入。

### Undo Stack 边界

- 导出不进入 undo stack，因为导出不改变正文；导出设置变化进入 recipe history。
- autosave 不进入 undo stack。
- 恢复操作进入 undo stack，可撤销回恢复前状态。
- 冲突解决进入 undo stack，必须能回到解决前版本。

## 6. 保存、撤销、恢复、导出快照策略

保存策略：

- 输入先写入内存 buffer，再异步写入本地 document store。
- 每个 block 变更记录增量，同时周期性生成 compact snapshot。
- 保存失败不阻塞输入，边缘状态显示失败，并保留内存 buffer 与最近 snapshot。
- 正文不因保存状态移动、变暗、抖动或锁定。

恢复策略：

- 优先恢复最新 `keystroke_buffer`，其次 `autosave`，再次 `manual_save`。
- 如果 block graph 损坏但 raw text 可读，打开 raw recovery 文档。
- 如果导入转换失败，回到 `pre_import` 并保留失败内容为 `raw`。

导出快照策略：

- 每次导出前创建 `pre_export`。
- 导出成功记录 `export_hash`、recipe id、目标格式和本地路径引用。
- 导出失败只生成报告，不修改正文。
- 重复导出同一 recipe 时可复用配置，但必须重新读取当前 graph。

## 7. 导出 Recipe

### `md_default`

目的：生成最接近作者结构意图的 Markdown。

规则：

- 输出 `heading`、`paragraph`、`blank`、`code`、`raw`。
- `cue` 输出为普通段落，时间码作为可选注释，默认关闭。
- unsupported block 输出纯文本。

### `txt_clean`

目的：生成可投稿、可复制、无结构噪音的纯文本。

规则：

- 去除所有 attrs、edge、时间码和内部 id。
- 保留用户空行。
- `heading` 以纯文本输出，不自动加装饰线。

### `json_snapshot`

目的：生成内部备份和迁移文件。

规则：

- 输出 document、blocks、edges、snapshots index、recipes。
- 包含 schema version。
- 不包含绝对本地路径、系统用户名或敏感凭据。

### `json_content`

目的：生成可给其他工具消费的内容结构。

规则：

- 输出 block id、type、text、order、attrs 中的公开字段。
- 不输出恢复点、undo stack、内部错误日志。
- 时间码以毫秒和 SRT 字符串双格式输出。

### `srt_default`

目的：生成字幕草稿，而不是视频剪辑工程。

规则：

- 只输出 `cue`。
- 自动重编号。
- 时间码缺失的 cue 阻止正式导出，但允许导出 `srt_draft_report`。
- 时间重叠不阻止草稿导出，但报告冲突位置。

## 8. 错误与冲突处理

| 场景 | 处理 | 反馈位置 |
| --- | --- | --- |
| 保存失败 | 保留输入 buffer，重试写入，创建失败记录 | 边缘状态 |
| snapshot 写入失败 | 继续文本输入，降级为 raw text journal | 边缘状态 |
| md 解析失败 | 失败片段进入 `raw` | 导入报告 |
| json 解析失败 | 整体进入 `raw`，记录 parse error | 导入报告 |
| srt 时间码错误 | 条目进入 `raw` 或 cue 标记 invalid | SRT 边缘状态 |
| block 顺序损坏 | 按 order 重建，失败则按创建时间重建 | 恢复入口 |
| 外部文件变化 | 当前编辑继续，提示可查看差异 | 边缘状态 |
| 导出目标被占用 | 生成新文件名建议，不覆盖 | 导出报告 |
| 冲突解决误操作 | 创建 `pre_conflict_resolution`，可撤销 | 撤销系统 |

冲突原则：

- 不自动丢弃任何用户文本。
- 不把解析失败当成写作失败。
- 不用中心 modal 要求用户立即处理，除非继续写会造成不可恢复的数据丢失。
- 冲突详情默认折叠在恢复或导出报告里。

## 9. 初版范围和后续扩展

### 初版范围

- 本地单文档 block graph。
- md、txt、json、srt 的导入、保存、恢复、导出 recipe。
- 线性顺序、标题层级、SRT 时间顺序。
- 本地 autosave、manual save、crash recovery。
- 文本撤销与结构撤销分层。
- 边缘状态反馈，不移动正文。

### 初版不做

- 多人实时协作。
- 云同步冲突合并。
- 完整 CRDT。
- AI 自动改写正文。
- 图谱可视化编辑器。
- docx、pdf、SteamBBCode、Ink 等完整格式工作流。
- 视频剪辑式 SRT timeline。

### 后续扩展

- block schema migration。
- 文档间引用 edge。
- margin intelligence 对 block 的建议和批注。
- 云同步和设备间恢复。
- 更细的 SRT 角色轨道。
- 导出 recipe marketplace 或用户自定义 recipe。
- 大文档分片加载和索引。

## 10. 风险

- block graph 过早复杂化，会让 R!line 从写作器具滑向文档平台。
- 恢复入口如果太显眼，会让用户一直观察系统状态。
- SRT cue 如果与普通 paragraph 的边界不清，会让产品被误解为剪辑工具。
- JSON 导出如果暴露过多内部字段，会增加兼容债。
- 撤销合并过 aggressive 会让用户无法回退到想要的位置；过碎会破坏写作节奏。
- raw fallback 如果设计不清，会被误认为解析失败或数据损坏。

## 11. 推进 Version A / B 的说明

对 Version A 的推进：

- 把“先接住，再整理”落成可保存、可撤销、可恢复的写作内核。
- 让多格式共享同一静默模型，减少切换格式时离开当前句子的概率。
- 把恢复和导出变成信任基础设施，而不是额外工作台。

对 Version B 的推进：

- 保存、导出、错误、冲突只需要边缘状态证据，不进入正文中心。
- block graph 为像素状态脊线提供真实状态来源，而不是装饰触发器。
- SRT 时间结构以 `cue` 和 `time_next` 存在，但保持写作时间轴边界。

建议 Round 2 收敛方向：采用融合版本，即 Quiet Writing Instrument with Pixel Spine。C2 的数据模型支持融合，因为主体验是安静写作，系统状态则有足够真实的边缘信号来源。

## 12. Round 3 推荐

Round 3 应制作一个窄切原型：

- 单文档编辑器，以 paragraph/heading/blank/cue/raw 五类 block 运行。
- 实现 md、txt、srt 导入与导出，json 先实现 `json_snapshot`。
- 实现 autosave、manual save、crash recovery 三类恢复点。
- 实现 text undo 与 structural undo 的最小分层。
- 在边缘状态栏显示保存成功、保存失败、可恢复、导出报告四种状态。
- 用 3 个真实长文场景测试：连续写作、粘贴混乱文本后整理、SRT 草稿修订。

验收重点不是功能数量，而是用户能否在失败、导入、导出和恢复之后继续写。

## 13. 自检

- 已包含标题、设计决策摘要、最小 block graph 数据概念、md/txt/json/srt 映射、恢复点类型、撤销合并规则、导出 recipe、错误与冲突处理、初版范围和后续扩展、风险、推进 Version A/B 的说明、Round 3 推荐。
- 没有外部 API 调用设计。
- 未写入任何凭据、账户或敏感串。
- 没有中心 modal 作为常规处理路径。
- 没有把 SRT 设计成视频剪辑时间线。
- 没有把 block graph 扩展成初版知识图谱或协作数据库。
- 文档内没有未完成标记或临时填充说明。
