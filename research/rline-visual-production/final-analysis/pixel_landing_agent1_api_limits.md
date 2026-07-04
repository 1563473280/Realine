# R!line Pixel Landing Agent 1 - Rika/API Output Production Limits

审查对象：

- `assets/round1_rika_batch`
- `assets/round2_rika_batch`
- `assets/round3_rika_final_refs`
- `round-3/group-b-final-motion-pixel/B3_pixel_token_sheet_final_thinking.md`
- `round-3/group-b-final-motion-pixel/B4_icon_fallback_pixel_spec_final_thinking.md`

审查边界：只读取本地文件；没有调用外部 API；没有读取或写入 API key；只产出本报告。

## Executive Verdict

现有 Rika 输出不能直接作为 R!line 生产像素素材。它们最多是 `REFERENCE_ONLY` 或负面样例，原因不是泛泛的“AI 不稳定”，而是已经命中生产 pixel QA 的硬性失败项：

- 生产 token 要求 `16x16`、`24x24`、`32x32` 原生透明 RGBA；icon 要求 `16/32/48/64/128+` 分尺寸原生重绘。现有 Rika job 全部按 `pixel_size: 128`、`motion_type: idle` 生成，输出源画布不匹配。
- 所有 `rika_output_1.png` 是 `512x256 RGB`，没有 alpha 通道；contact sheet 也是 `RGB`。
- 已切出的 `frames/frame_01.png` 到 `frame_08.png` 虽然是 `RGBA`，但 alpha 全部为 `255`，透明像素数量为 0。也就是说它们是带浅色背景的全不透明图，不是透明 sprite。
- 每帧非透明包围盒等于整张 `128x128` 画布；浅米色背景已经被烘焙为像素内容。
- 生成帧存在多种近似背景色和近似 cyan/graphite 色。例如 `round2/srt_snap_tick_minimal/frame_01.png` 有 35 个 RGBA 色，最大色块是多个接近 `#FBF4E9` 的背景变体，而不是 B3/B4 规定的有限生产色。
- 帧间 RGB 差异常常覆盖整张 `128x128` 画布，说明变化包含背景闪烁/压色变化，而不是局部、可控的 token motion。
- 现有 manifest 有 `gen_id` 和 prompt，但缺少生产验收所需的完整 provenance：模型版本、seed、workflow hash、license/terms、确定性导出规则、最终 pack manifest、QA 结论。

结论：这些文件不得进入 final asset/export/package 路径。可被保留在 research/reference 路径，用于指导人工或本地 deterministic pixel redraw。

## Production QA Findings

### 1. 画布尺寸与最终规格不匹配

B3 规定状态 token 的源画布为 `16x16`、`24x24` 或 `32x32`，日常显示 `8-24 px`，恢复/导出最大 `32 px`。B4 规定 icon fallback 必须分别绘制 `16`、`32`、`48`、`64`、`128+` 源尺寸。

Rika 输出实际是：

- `rika_output_1.png`: `512x256 RGB`，相当于 8 个 `128x128` 预览格拼在一起。
- `frames/*.png`: `128x128 RGBA`，但不是最终 token/icon 源尺寸。
- `start.png` / `end.png`: `128x128 RGBA`，同样全不透明。

直接缩小 128px 结果不能满足生产要求。小尺寸 icon/token 需要在目标尺寸重新决定哪些像素存在、哪些细节删除；把 128px 图缩到 16px 会把 halo、线段、背景、近似色和边缘噪声一起压成灰点。

### 2. 不是真透明 RGBA

检查结果：

- 所有 `rika_output_1.png`：`RGB`，无 alpha。
- 所有 contact sheet：`RGB`，无 alpha。
- 所有 `frames/*.png`：`RGBA`，但 alpha 范围是 `(255, 255)`，透明像素数为 0。

这意味着“RGBA 文件”不等于“透明 RGBA sprite”。这些帧只是把不透明浅色背景放在 RGBA 容器里，无法直接叠到 R!line 的正文边缘、状态脊柱或深浅 UI 背景上。

### 3. 背景已被烘焙进像素

视觉和像素统计都显示每个候选都坐在浅米色 tile 上。典型背景色不是单一透明值，而是多种接近 `(251,244,233,255)`、`(252,244,233,255)`、`(251,243,233,255)` 的不透明像素。

生产 token 要求 host UI 提供 cream field，token 自身不能烘焙 cream。否则在不同背景、hover 状态、暗色 QA 或高 DPI 放大检查中会出现浅色方块、脏边和闪烁。

### 4. 色彩不是生产 palette

B3 的 production palette 是有限角色色：transparent、cream field、graphite、silver、halo cyan、flow blue、warm amber。Rika 帧实际生成了大量近似色：

- `srt_snap_tick_minimal/frame_01.png`: 35 色。
- `line_continuity_node/frame_01.png`: 38 色。
- `recover_margin_thread_refined/frame_01.png`: 29 色。
- `round3/icon_exclamation_fallback/frame_01.png`: 34 色。
- 一些帧最高到 70+ 色。

这些颜色不是人工决定的像素 palette，而是生成器在背景、边缘、cyan、graphite 上的近似抖动。生产上需要明确地归并到固定色，不能把近似色当成可接受的“自然像素变化”。

### 5. 帧间变化不是干净 motion contract

Rika job 使用 `motion_type: idle`，但 B3 要求的是明确的事件证据：focus `120-180 ms`、save `160-240 ms`、recover `300-500 ms`、snap `100-160 ms` 等，并且需要 reduced-motion 静态帧。

现有帧的问题：

- 帧间差异经常覆盖整张 `128x128`，说明背景/压色也在变。
- 多数符号本体读法接近静态，缩到 `8-24 px` 后 motion 语义不可靠。
- 有些候选在部分帧的前景估算触及画布边缘，说明背景、裁切或 stray pixels 会进入 motion。
- 没有 per-frame placement、layout shift、reduced-motion static、pack manifest 或 UI scale 验证。

### 6. 语义读法不稳定

现有候选虽然遵守了部分 prompt 方向，但仍不能承担最终 UI 语义：

- `srt_snap_tick_minimal` 的横竖交叉容易读成 target/crosshair，而不是一个字幕 timing edge 的 side notch。
- `line_continuity_node` 是最清楚的方向之一，但仍是 128px tile 上的预览；最终应是静态或两帧 pass-through pulse，不应带整格背景。
- `recover_margin_thread_refined` 比 round1 更接近 recovery，但“断线重新接合”的 before/after 不够明确。
- `capture_glint` 会向 paper/sparkle 方向偏移，生产 save token 应是 spine cell 的 commit proof，而不是装饰闪光。
- `cursor_awaken_bit` 容易读成居中的 reticle/cross axis，不符合 B3 要求的 caret margin edge 外侧 asymmetric side pixel。
- `srt_role_tick_stack` 过重，像时间轴装饰堆栈，不符合 round3 最终的 minimal snap notch。
- `icon_exclamation_fallback` 能提示 exclamation + broken halo 身份，但不能替代 16/32/48/64 的原生 icon family。

## Candidate Classification

| Output | Reference verdict | Production verdict | Reason |
| --- | --- | --- | --- |
| `round3_rika_final_refs/line_continuity_node` | Positive reference | Do not use as asset | 最强 continuity 方向：cyan line through square node；但仍是 128px opaque tile，需重绘为 24px 左右透明 token。 |
| `round2_rika_batch/line_continuity_node` | Positive reference | Do not use as asset | 可作为 round3 的早期方向对照；同样无透明、尺寸错误、背景烘焙。 |
| `round2_rika_batch/srt_snap_tick_minimal` | Positive reference with caution | Do not use as asset | 可参考 vertical timing line + cyan notch，但交叉形容易变 target/crosshair，最终要更侧边、更少像素。 |
| `round2_rika_batch/recover_margin_thread_refined` | Positive reference with revision | Do not use as asset | 可参考 recovery thread 的低调形态；最终必须把 cyan lead rejoin silver/graphite 的状态变化画清楚。 |
| `round1_rika_batch/recovery_thread` | Weak reference | Do not use as asset | 可作 recovery 初稿方向，但 round2 refined 已更接近；不建议继续沿用原文件。 |
| `round1_rika_batch/capture_glint` | Weak positive reference | Do not use as asset | 可提示 save/capture 的一颗 cyan confirmation pixel；最终应改成 spine cell proof，避免 paper/sparkle。 |
| `round2_rika_batch/icon_exclamation_fallback` | Identity reference | Do not use as icon | 可看 exclamation + halo 的身份锚点；不能缩放成 16/32/48/64 icon。 |
| `round3_rika_final_refs/icon_exclamation_fallback` | Identity reference | Do not use as icon | 比 round2 更适合作最终 redraw 参考；仍必须分尺寸原生重绘。 |
| `round1_rika_batch/cursor_awaken_bit` | Negative / experiment only | Reject for positive use | 中心化、reticle/cross-axis 读法强；不符合 asymmetric caret-margin wake。只能作为“不要这样做”的样例。 |
| `round1_rika_batch/srt_role_tick_stack` | Negative only | Reject | 过度堆叠、role bead/time spine 过装饰化，round3 已不携带该方向。 |
| All `rika_output_1.png` sheets | Documentation/reference only | Reject as production source | `512x256 RGB`，无 alpha，不是 packed production atlas。 |
| All contact sheets | Documentation only | Reject as asset | `RGB` presentation board，包含标题、布局和背景，不是素材。 |
| All `frames/*.png` | By-eye reference only | Reject as production frames | `128x128 RGBA` 但 alpha 全 255，背景烘焙、尺寸错误、颜色不归一。 |

## Why Background Removal Is Not Production Transparent RGBA

“去背景”只能尝试把某些背景像素变成 alpha，它不能自动满足生产 transparent RGBA：

1. 它不能恢复原生像素设计。Rika 图是 128px 预览，生产 token/icon 是 16/24/32 或分尺寸 icon，需要重新决定每个像素，而不是扣图后缩放。
2. 它不能保证 straight alpha。扣图常产生半透明边、alpha 羽化、残留 matte；像素 UI 需要硬边、可预测的 alpha。
3. 它不能清空 hidden RGB。生产要求 alpha 为 0 的像素 RGB 必须为 `#000000`，否则在合成、mipmap、压缩、暗色背景或引擎采样时会出现白边/米色边/cyan fringe。
4. 它不能区分“背景 cream”和“故意画的浅色像素”。现有 Rika 帧里背景有多个近似米色，自动阈值会留下脏点，或误删靠近背景的 intended pixels。
5. 它不能修正 palette。扣完图以后仍会留下 29-76 个近似色，graphite/cyan/silver 不是 production palette。
6. 它不能提供 motion QA。逐帧扣图会让边缘随帧变化，产生 shimmer；也不会补上 reduced-motion 静态帧、layout shift、事件时长和 UI 位置验证。
7. 它不能补齐 provenance。即使 alpha 干净，仍需要 prompt/seed/model/license/workflow/QA manifest 才能进入生产候选链路。

所以，去背景最多能把 Rika 图从 `REJECT` 推到一个需要人工清理的 `FIXABLE_CANDIDATE`，不能把它直接变成 `review_verdict: PASS`。

## If We Continue Using API

后续可以继续用 API，但必须把它限制在 reference/candidate 阶段：

1. API 输出目录只能进入 `research/reference` 或 `workflow_candidates`，不能进入 `exports`、`final`、`pack`、`.ico`、Godot handoff 或应用资源目录。
2. 每个 API job 必须记录 provenance：provider、workflow、model/version、prompt、negative prompt、seed、输入参考路径、输出路径、license/terms、cost、operator notes。
3. API 结果默认 verdict 是 `REFERENCE_ONLY`。只有通过本地尺寸、alpha、palette、边界、帧间变化、license/provenance 检查后，才可升级为 `FIXABLE_CANDIDATE` 或 `CANDIDATE_PASS`。
4. `CANDIDATE_PASS` 也不能等于 final asset。它只表示可以进入 pixel-master redraw；最终仍要本地重绘、pack、preview、validate、by-eye QA。
5. 对 B3 token：API 只能提供语义方向、silhouette、motion idea。最终必须在 `16x16`、`24x24` 或 `32x32` 上原生绘制透明 RGBA，hidden RGB 清零，nearest-neighbor 预览。
6. 对 B4 icon：API 不能输出“一张 128px 图然后缩放全平台”。必须由本地流程分别绘制 `16/32/48/64/128+`，并在 1x 和 8x 检查。
7. API prompt 里不要再把 `native pixel art` 当成验收条件。验收条件必须由本地 QA 判定：真实 alpha、目标尺寸、固定 palette、无背景、无半透明边、无 stray pixels、motion 可读。
8. 如果 API 声称 transparent 或提供带 alpha 文件，仍要本地检查：alpha 是否有 0、透明 RGB 是否清零、是否存在半透明 matte、是否有 checkerboard/color-key、是否有边缘 fringe。
9. API 生成的 motion 应只被当成 timing reference。最终帧需要明确事件合同：开始帧、峰值帧、settle 帧、reduced-motion frame、持续时间、UI placement。
10. 一旦候选出现背景烘焙、尺寸错误、读法偏移、缺 provenance，直接降级为 `REFERENCE_ONLY` 或 `REJECT`，不要投入扣图修补成本。

## Recommended Next Production Path

1. 从 B3/B4 取最终规格，不从 Rika 输出取规格。
2. 把可用 Rika 候选只放在画布旁边当视觉参考。
3. 原生重绘以下优先资产：
   - `line_continuity_node`: 24px transparent token，static 或 two-frame pulse。
   - `srt_snap_tick_minimal`: 16/24px side notch，避免 crosshair。
   - `recover_margin_thread_refined`: 32px recovery gutter token，明确 rejoin。
   - `icon_exclamation_fallback`: 16/32/48/64 分尺寸 icon family。
4. 每个 production PNG 输出前跑本地 QA：尺寸、RGBA、alpha、hidden RGB、palette、bbox、stray pixels、1x/8x 视觉检查、light/dark background。
5. 只有通过 QA 的本地重绘文件才能进入 final asset handoff。

最终判断：Rika 在本轮适合做视觉探索和候选方向筛选，不适合也不应该作为 R!line 生产像素资产源。
