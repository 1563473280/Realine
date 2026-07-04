# R!line 像素资产落地清单 - Agent 3

分析对象：
- `A1_main_writing_final_board.png`，1920x1200
- `A2_srt_time_writing_final_board.png`，1920x1200
- `A4_save_recovery_final_board.png`，1920x1100
- `C1_steam_hero_final_board.png`，1920x1080
- `C3_capsule_key_art_final_board.png`，1920x1080

## 现有像素使用判断

### A1 主写作界面
- 像素用量基本够。它们已经在页签、当前句、右侧边缘状态、恢复卡片、底部证据条出现，能形成一致的状态语言。
- 最关键的像素位置是当前句右侧的蓝色 caret、青色/灰色小方块、右侧 recovery 卡片连接线。这些应该保留。
- 右侧边缘状态栏的像素密度略高。垂直 rail、多个状态方块、弹出卡片、按钮、左侧连接线同时出现时，容易抢走当前句注意力。
- 当前句附近的像素只能做“状态证据”，不能继续加装饰粒子。

### A2 SRT 时间写作界面
- 像素用量偏多但可接受，因为这是时间/角色定位界面，不是纯正文写作。
- 必须保留：角色色条、当前块青色描边、timeline snap 标记、被点击块到当前写作块的青色路径。
- 右侧 timeline 的 block outline、snap 气泡、clicked 气泡、竖向时间线同时出现，信息已经很满。不要再加额外像素角色头像或波形。
- 左侧 role pages 的色条是必要资产，能让角色和时间块互相对应。

### A4 保存/恢复界面
- 像素使用最稳。像素集中在恢复事件边缘、恢复 fragment、状态 rail、restore beside cursor 按钮，符合“恢复在边缘发生，不打断正文”。
- 必须保留：恢复行左侧青色十字/加号、右侧竖排状态像素、恢复卡片里的按钮小方块、底部 legend 小方块。
- 这里不缺像素，反而要限制动效。设计稿已经明确 reduced motion，恢复事件只需要静态 token。
- 右侧 recovery margin 里的红色和青色状态方块很有用，但不要扩展成一整列动画。

### C1 Steam Hero
- 作为商店首屏，产品 UI 里的像素证据够，但品牌识别资产偏少。远距离看主要是写作软件截图，像素艺术记忆点不够强。
- 需要从 C3 引入一套更大的品牌 fallback mark 和青色 motion path，但不能盖过写作界面。
- 顶部 saved locally 小方块、右侧 edge state、正文 caret 附近小方块应保留，作为真实产品状态。
- 不应该把 C1 做成游戏 HUD。当前克制感是对的。

### C3 Capsule / Key Art
- 像素品牌资产方向清楚：青色 motion stroke、wordmark fallback、不同尺寸的 fallback mark、节点方块。
- 大青色曲线已经接近上限。它适合 Steam capsule / key art，不适合完整搬进写作界面。
- 16/32/48/64px fallback mark 是必须生产的，因为它们决定小尺寸是否能活下来。
- C3 不需要更多像素纹理。重点是把 mark、motion line、节点方块做成可复用规格。

## 颜色基准

以下为肉眼近似色，生产时允许微调，但不同资产必须统一：

| 用途 | 颜色 |
| --- | --- |
| 主青色 / active / evidence | `#28C7C9` |
| 蓝色 caret / local save | `#2F73D6` |
| 保存绿色 | `#5C9B75` |
| 系统金色 / warning-lite | `#C9933A` |
| recover 红色 | `#D65A52` |
| idle 灰 | `#BFC2BB` |
| 文本黑 | `#252A28` |
| 次级灰字 | `#7B837E` |
| 主背景奶油白 | `#F7F1E6` |
| 面板浅米色 | `#ECE5D8` |

## P0 必须生产

| 资产 | 放置位置 | 尺寸 | 颜色 | 触发时机 | 说明 |
| --- | --- | --- | --- | --- | --- |
| 状态方块基础套件 | 全局：页签、header saved、右侧 edge state、底部 legend | 4x4、6x6、8x8、10x10、12x12 px 五档，硬边无抗锯齿 | 青、蓝、绿、金、红、灰 | 当前、保存、恢复、导出、错误/待处理状态变化时 | 所有界面共用。不要每个页面单独画不同形状。 |
| 当前句 caret 证据组 | A1/C1 主写作区域，当前句右侧 | caret 4x56 px；旁边 3-4 个 6x6 px 方块，间距 4 px | caret 蓝；方块青/蓝/灰 | 光标稳定、写入完成、local save 完成后 0.2s 内出现 | 当前句唯一允许靠近正文的大像素资产。必须安静。 |
| 当前行/句下方进度线节点 | A1/C1 正文当前句下方横线起点和中段 | 横线 2 px 高；节点 6x6 px；长度随文本容器 | 青为主，灰为从属节点 | 当前句进入稳定状态、深度从 flow 到 rest | 线条只服务当前句稳定，不做装饰扫描线。 |
| 右侧 edge state rail | A1/A4/C1 右侧边缘栏 | rail 2 px 宽；状态节点 12x12 px；次级节点 6x6 px | focus 青，save 绿，export 灰，recover 红/青 | focus、save、recover、export 状态切换 | 是右侧状态系统的骨架。必须和恢复卡片、按钮连接。 |
| Recovery fragment anchor | A1/A4 右侧 recovery card 左边缘和连接线端点 | anchor 10x10 或 12x12 px；连接线 1-2 px | 青；recover 警示可用红 | 存在可恢复 fragment 且不应抢 caret 时 | 卡片不能漂浮，必须由 pixel anchor 接到边缘 rail。 |
| Restore beside cursor 小图标 | A1/A4 恢复按钮左侧、靠近当前句的恢复提示 | 8x8 px 方块图标；按钮内 6x6 px | 青，hover 可加蓝描边 | 用户聚焦恢复按钮、键盘可恢复、hover/focus | 只提示“可恢复”，不做大图标。 |
| Restored line token | A4 被恢复回正文的那一行左侧 | 18x28 px 十字/加号；横向 highlight 2 px | 青；文字为灰绿 | 恢复 fragment 成功插回正文后 | 这是恢复成功的主证据。出现后快速静态停留。 |
| SRT 角色色条 | A2 左侧 role pages、timeline block 左边缘 | 宽 5-6 px，高随卡片；timeline 内 3-4 px 宽 | Narrator 灰、Rika 青、Milo 蓝、System 金、Margin 绿 | 角色/块列表常驻，当前角色高亮时增强 | 角色不需要头像。色条足够。 |
| SRT 当前块描边与节点 | A2 中央当前 block、右侧 timeline 当前 block、左侧 B04 card | 描边 1-2 px；角点 6x6 px；选中 block 内可有 1 个节点 | 青 | 当前 block 被选中、从 timeline 跳回写作块 | 必须贯通左侧列表、中央写作、右侧 timeline。 |
| SRT snap lock token | A2 timeline snap 区域、键盘行为模块 | token 48x28 px 或 64x32 px；内部小方块 6x6 px | 青，文字深色 | snap boundary / snap locked / keyboard fast +1s | 只在时间操作界面出现，别带到普通写作。 |
| Brand fallback mark | C3 size survival，C1/C3 capsule 小尺寸 brand | 16、32、48、64、128 px 五档；每档单独重画 | 黑字形 + 青色竖点/弧 + 少量青方块 | favicon、Steam small capsule、header crop、logo缩小场景 | 16/32/48 不画完整 wordmark，只画 fallback mark。 |
| Steam capsule motion path | C3 hero/library/header/small crop，C1 hero 可局部引用 | 3840x1240 crop 用 10-14 px 线宽；460x215 用 4-6 px；231x87 用 2-3 px | 主青色，节点青/灰/蓝 | 商店图、品牌封面、截屏外层 key art | 只用于营销图。产品界面里最多出现短线段和节点。 |

## P1 应该生产

| 资产 | 放置位置 | 尺寸 | 颜色 | 触发时机 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Header saved pill pixel | A1/A4/C1 顶部 saved quietly / saved locally | 8x8 或 10x10 px | 青/绿/蓝 | 本地保存完成后，停留 0.8-1.2s | 当前稿里已经有效，应统一成组件。 |
| Page current marker | A1/A4 左侧 Pages/Capture 当前项 | 8x16 px 或 10x18 px | 青 | 当前 page/capture 被选中 | 只做一枚竖方块，不要变成图标列。 |
| Remembered fragments mini row | A1/C1 左下 remembered，A4 recovered 计数附近 | 单枚 5x5 px，最多 5 枚 | 灰、金、青、绿、红 | 有 remembered/recovered fragments | 可用于“有记录”，不用于吸引点击。 |
| Edge connector elbow | A1/A4 从当前句或 rail 连接到恢复卡片 | 1-2 px 线，转角端 6x6 px | 青，弱状态用灰 | recovery card 打开、hover 恢复按钮 | 连接线应低对比，不能穿过正文段落中心。 |
| Depth/focus/save/export rail icons | A1/C1 右侧状态说明文字左侧 | 主方块 12x12，副方块 6x6 | focus 青、save 绿、export 灰 | 对应 edge state 常驻 | 不需要额外形状，方块组合即可。 |
| Bottom legend swatches | A1/A4/C1 底部状态说明 | 5x5 或 6x6 px | 全状态色 | 常驻或调试/说明模式 | 只在产品候选稿/设置里出现；正式写作可隐藏。 |
| Reduced motion token | A4 reduced motion 卡片 | 10x10 + 4x4 px 静态组合 | 青 + 灰 | 用户启用 reduced motion，或系统减少动态 | 不播放循环动画。 |
| Timeline block hover handles | A2 timeline block 边缘、拖动/跳转点 | 4x12 px 或 6x16 px | 当前青，其他角色各自色 | hover、keyboard focus、drag/snap | 操作反馈需要，但默认不要全部显示。 |
| Steam header crop logo lockup | C3 header capsule，C1 hero header 可引用 | 460x215 画布内 logo 区约 140x70 px | 黑 + 青 | Steam header capsule / 社媒横幅 | 用 wordmark + motion path，避免把 UI 截图挤小。 |
| Steam small capsule fallback | C3 small capsule | 231x87 画布内 mark 64-80 px 宽 | 黑 + 青 | 小胶囊、库列表、小推荐位 | 小尺寸只保留 mark、短线、1-2 个节点。 |

## P2 可选生产

| 资产 | 放置位置 | 尺寸 | 颜色 | 触发时机 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Hover-only pixel emphasis | 右侧 recovery card、timeline block、header saved pill | 在原节点外增加 1 px 描边或 1 个 4x4 节点 | 同主状态色 | hover/focus-visible | 只为可交互目标增加可见性。 |
| Keyboard focus pixel bracket | A2 键盘时间行为按钮、A4 restore 按钮 | 角标 6x6，边线 1 px | 青/蓝 | 键盘 tab 到控件 | 替代大面积高亮。 |
| Save pending 微型状态 | Header pill 或 edge rail save 节点 | 3 个 4x4 节点，最多一轮闪烁 | 灰 -> 青/绿 | 保存进行中超过 300ms | 只在真实等待时出现，不能常驻。 |
| Capsule crop guide export版 | C3 生产标注用 | 虚线 1-2 px，节点 6x6 | 青/蓝/黑 | 仅用于制图模板/交付说明 | 不进入用户可见产品图。 |
| High contrast 状态方块套件 | 可访问性主题 | 同 P0 尺寸 | 青加深、蓝加深、灰提高对比 | 高对比模式 | 与常规套件同形状，只换色。 |

## 不应该生产的像素素材

- 不做像素吉祥物、角色站姿、AI 助手头像。A1/A4 的写作体验要求“无聊天、无角色占位”，角色图会把注意力从句子带走。
- 不做全屏像素背景纹理、纸张噪点、网格动效。现有浅米色背景已经够，纹理会降低长时间写作舒适度。
- 不做围绕当前句的粒子雨、星星、爆点、连击反馈。当前句附近只允许 caret、少量状态方块、细线。
- 不做保存成功 toast 动画。设计稿已经写了 autosave no toast / saved quietly，保存只能在 header 或 edge 上小幅显示。
- 不做恢复弹窗大模态。恢复必须在 margin/edge，不能盖住正文。
- 不做每个角色的像素头像。A2 用色条和 block 已经能表达 Narrator/Rika/Milo/System，头像会让时间写作界面变成聊天界面。
- 不做音频波形风格的像素条。A2 是 SRT 写作，不是剪辑室；波形会误导成剪辑工具。
- 不做大面积蓝色/青色扫描线。C3 的大青色 motion path 只属于品牌图，不属于正文写作界面。
- 不做 16/32px 的完整 R!line wordmark。小尺寸完整字标会糊，必须用 fallback mark。
- 不做循环闪烁的 recovery rail。A4 明确 reduced motion，恢复可见但不应催促用户。
- 不做 hover 时布局会变宽的像素标签。所有方块、角标、按钮图标必须固定尺寸，不能推挤文字。

## 生产优先顺序

1. 先做 P0 状态方块基础套件、caret 证据组、edge rail、recovery anchor、brand fallback mark。
2. 再做 A2 的 SRT timeline 选中/角色/snap token，因为这套只服务时间写作界面，但交互复杂。
3. 然后做 C3 的 Steam capsule motion path 和 16/32/48/64/128 fallback mark 切图，确保商店小图不死。
4. 最后补 P1/P2 的 hover、keyboard focus、high contrast、export 标注资产。

## 总判断

- 产品界面 A1/A4/C1：像素素材已经够，不要增加密度；需要统一规格和组件化。
- 时间写作 A2：像素资产需要更多交互状态，但只能服务 block、snap、角色色条，不要变成剪辑工具或聊天工具。
- 品牌图 C3：需要生产成规范资产，尤其是 fallback mark 和不同 capsule crop；不要把 C3 的大曲线完整搬进正文界面。
