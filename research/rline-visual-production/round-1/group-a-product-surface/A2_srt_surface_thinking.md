# A2 SRT 写作界面视觉方向

Agent: R!line Visual Production Round 1 / A2  
Group: A Product Surface Mockups  
Deliverable: SRT writing surface mockup direction

## 1. 设计判断

本方向继承 final synthesis 的主裁决：R!line 是 Quiet Writing Instrument with Pixel Spine。SRT 是证明这个方向是否成立的压力测试，因为它必须同时处理正文、时间、角色、跳转、重叠和导出风险，却不能滑向视频剪辑软件。

这张 mockup 的核心不是把 SRT 做得更炫，而是把它做得像一个仍然可以安心写字的界面。正文块保持主视觉，右侧竖向时间线只是“时间证据层”。角色颜色、重叠错位、底部时间尺都必须服务定位和修正，不成为主题皮肤。

## 2. 参考初稿后的调整

已有初稿 `round1_srt_vertical_timeline.png` 给出了右侧竖向时间线、角色色块和底部时间尺的基本方向。新版保留这些要素，但做三点收束：

1. 减少大面积纯色块。角色颜色改为窄色带、圆点和小面积边线，避免界面从写作工具变成彩色看板。
2. 时间数据改为真实递进。每个 block 有不同 start/end/duration，右侧高度与持续时间相关，底部尺显示窗口范围和当前选区。
3. 强化“点击跳转”的产品语义。中央正文选中 block、右侧 timeline block、底部时间尺选区同时高亮，表达点击时间片后焦点回到正文。

## 3. 画面结构

画面分为四层：

- 左侧文件 rail：只保留当前文件、格式和保存状态入口，强调这是桌面写作工具，不是仪表盘。
- 中央 SRT block 列：每条字幕是可写文本块，包含序号、时间码、角色标记和正文。当前 block 的正文区域获得真正焦点。
- 右侧竖向时间线：固定在正文版心外侧，宽度控制在辅助层范围内。时间刻度、role strip、duration 高度、风险 bit 都在这里表达。
- 底部时间尺：只显示当前视窗、刻度、选中范围和轻量操作提示，不显示波形、视频轨、素材轨或播放头拖柄。

## 4. 角色颜色

角色颜色采用低饱和识别色，不作为主题底色：

- Narrator / 旁白：Graphite `#4A4F55`
- Speaker A：Moss Green `#5F7F5A`
- Speaker B：Ink Blue `#2F5F86`
- Speaker C：Warm Amber `#B8832F`
- Risk / Conflict：Error Red `#B84A4A`
- Focus：Quiet Blue `#4F89A8`

颜色只出现在 3px 色带、角色圆点、当前 block 细边框和风险 bit。正文背景保持纸面色，文字保持墨色，确保第一眼看见的是可编辑内容。

## 5. 右侧竖向时间线

右侧时间线不是轨道编辑器，而是对话时间证据：

- 每个字幕 block 以 start time 排序，垂直位置对应时间。
- block 高度轻量表达 duration，并设置最小视觉高度，避免短句消失。
- 当前 block 使用 1px focus border 和蓝色 tick，不改变尺寸。
- 轻微重叠使用 amber 风险边，明显重叠使用 red 风险 bit。
- 重叠 block 采用 4px 右下错位，后层仍可见、可点、可被提升为当前选中。

mockup 中故意放入一次重叠：当前选中的 Speaker B block 与 Narrator block 发生 0.2s overlap。视觉处理为前层清晰、后层错位、右侧风险 bit 常亮，避免自动修复的错觉。

## 6. 点击跳转与焦点

点击时间线 block 后，界面应该表达五件事：

1. 右侧 timeline block 被选中。
2. 中央对应 SRT block 被滚动到安全阅读区。
3. 焦点回到该 block 的正文文本。
4. 角色 tab 保持当前 filter 语义，不改变导出顺序。
5. 底部时间尺同步显示当前选区。

因此 PNG 中使用三处同步信号：中央 block 左侧 focus spine、右侧 block focus border、底部尺上的短蓝色选区。它们是同一件事的证据，而不是三套装饰。

## 7. 底部时间尺

底部时间尺只做定位，不做剪辑：

- 显示 `00:00` 到 `00:25` 的当前窗口。
- 每 5s 一个主刻度，中间有轻量 tick。
- 当前选中字幕显示为一段短色条。
- 右下状态文案只保留 `0.1s grid`、`snap`、`+1s` 等操作语义。

禁止元素：波形、视频缩略图、多轨 lane、剪刀、关键帧、素材库、播放控制大按钮。

## 8. Pixel Spine 使用

Pixel Spine 在此方向中以三种方式出现：

- 中央当前 block 左侧的 1px 点列，表达焦点归属。
- 右侧 timeline 的 tick 和风险 bit，表达时间位置与风险。
- 右下保存/导出状态的微小点组，表达系统接住了写作。

所有 pixel 标记都小于正文信息层级，不进入正文流，不改变行高和列宽。reduce motion 模式下它们可以完全静态成立。

## 9. 风险与后续

最大风险是 SRT 面板被误读为剪辑软件。视觉上必须持续压低“轨道感”，只保留对写作有帮助的定位证据。第二个风险是角色颜色变成视觉主题，因此颜色面积必须保持小。第三个风险是底部时间尺膨胀为第二时间线，后续 Round 2 应验证它是否真的帮助定位；如果没有，应进一步弱化。

本轮 mockup 的目标是给 A 组一个可继续收束的产品表面方向：SRT 可以有时间感、角色感和重叠证据，但第一屏仍然像一个安静、可写、可信的写作工具。
