# Rika AI 功能地图与 R!line 适配判断

观察时间：2026-07-01  
主要来源：Rika 官方站点 https://rika-ai.com/ 的实时页面、API/Docs 页、前端 bundle、截图走查。

## 1. 总体判断

Rika AI 不是一个单点的「像素动画 API」，而是一个面向 2D game developer 的像素资产生产系统。它把几个环节连成了闭环：

- 生成：Character / Item / Animation / Map
- 调参：prompt、尺寸、风格、颜色、动作、帧数、强度、seed、参考帧
- 管理：Dashboard / History / Regenerate
- 后处理：Player & Editor
- 分发：GIF / PNG sprite sheet / API
- 商业化：Credits / Pricing / API keys

对 R!line 来说，Rika 最有价值的不是它的网页视觉，而是它的资产管线思路：用 AI 快速生成小型像素状态素材，再经过人工筛选、透明化、调色、降噪、重绘，成为写作软件里的低频情绪反馈和品牌微动效。

## 2. 视觉语言观察

Rika 的界面是强像素游戏工具风：

- 背景：深紫与近黑，大面积 `#0d0221` / `#2d1b4e`
- 结构：紫色像素边框，强烈描边，硬阴影
- 触发色：高亮黄色 `#f7d51d`
- 字体：`Press Start 2P`，中文 fallback 使用 `Fusion Pixel 12px Monospaced SC`
- 交互：按钮有像素阴影、按下位移、强烈 hover、下拉菜单、卡式面板
- 内容语气：大量 uppercase、terminal、archive、credits、power 等游戏化词汇

这说明它的审美目标是「开发者工具 + arcade」，不是「沉浸式写作」。R!line 不应照搬它的深紫黄配色和大面积像素字体，否则会压过写作本身。R!line 更适合借用它的「像素资产能力」，再落到 Cream / Graphite / Silver / Halo Cyan / Bianchi Blue 的低压体系里。

## 3. 功能地图

### 3.1 首页承诺

首页核心文案是 make your pixel art to live，定位为 2D game developers 的 AI animation toolkit。它公开承诺：

- 静态 pixel-style character 转 frame sequences
- consistent character generator
- automatic animation generator
- sprite player & editor
- background removal
- pixel-perfect frame editing
- sprite sheet export
- generated animation 可用于 game engine

FAQ 中还说明：当前动画输入支持 64x64 和 128x128 像素角色，支持透明或纯色背景；标准动画生成消耗 5 credits；失败会退还 credits；不满意可以在 Dashboard 里 Regenerate。

### 3.2 Character Generator

页面结构：

- Character description
- Example preview
- Reference image optional
- Template optional，目前显示 coming soon
- Parameters

参数：

- Pixel size: 64 / 128 / 256
- Art style: None / Anime/Cartoon Pixel / Retro Game Pixel
- Body type: None / Humanoid / Non-humanoid
- Dominant colors: 可开启主色板，支持 preset
- Cost: 1 credit

API 文档公开了 `/generate-character`：

- `image_base64` 可选，作为角色参考图
- `prompt` 必填
- `pixel_size`: 64 / 128 / 256
- `style`: Retro / Anime
- `domain_color`: Hex 主色数组

R!line 适合用途：

- 探索 Companion Glyph 的静态形态
- 生成「非人形」的标记型小精灵、标点符号、光环、笔迹碎片
- 为 Steam capsule / icon 做早期概念草图

### 3.3 Item Generator

页面结构与 Character 类似：

- Item description
- Example preview
- Reference image optional
- Template optional，目前显示 coming soon
- Parameters

参数：

- Pixel size: 64 / 128 / 256
- Art style: None / Anime/Cartoon Pixel / Retro Game Pixel
- Dominant colors
- Cost: 1 credit

前端 bundle 中存在 `/generate-item` 调用，但当前 API Reference 截图只展开/列出了 `/generate-character` 和 `/generate` 等公开条目，未完整展示 item 文档。结论：Item 功能在 UI 上是明确存在的，API 可用性需后续单独用少量 credit 验证。

R!line 适合用途：

- 状态小物：保存、同步、专注、览/写切换、SRT block handle
- 时间线标记：tick、beat、角色色点、冲突提示
- 格式徽标：MD / TXT / JSON / SRT 的低调像素图标

### 3.4 Animation Generator

页面结构：

- Reference images: Start，支持展开 control frames
- 提示角色需要朝右；可用 Flip 修正方向
- Padding：角色贴边时扩展画布
- Loop：循环动画
- Generation log
- Core parameters

参数：

- Prompt
- Motion: idle / walk / run / jump / attack / hit / defeated
- Pixels: 32x32 / 64x64 / 128x128 / 256x256
- BG color
- Length: UI 上显示 8 / 10 / 12 / 14 / 16 frames
- Color palette: 可开启
- Advanced: model strength、frame count、seed 等
- Cost: 5 credits

API 文档公开了 `/generate`：

- `image_base64`: Start / optional Mid / optional End
- `motion_type`: idle / walk / run / jump / attack / hit / defeated
- `pixel_size`: 32 / 64 / 128 / 256
- `strength_low` / `strength_high`
- `length`: 17 / 21 / 25 / 29 / 33，文档写作 `2*frames+1`
- `use_mid_image` / `use_end_image`

R!line 适合用途：

- Companion glyph idle/breath
- cursor awakening
- save pulse
- SRT 时间线 tick 呼吸
- 模式切换时的极短 8-frame/12-frame 反馈

### 3.5 Map Generator

UI 已存在，页面写作 Scene Structure / Scene Description / Background Description / Reference Image / Template。

参数：

- Art style: Retro 16-Bit Platformer / NES 8-Bit Retro Tile / Modern High-Fidelity Pixel / Hand-drawn Cartoon Pixel
- Structure alignment
- Include background
- Dominant colors
- Cost: 2 credits

但页面也显示 scene structure placeholder under dev，且前端 modal 中有 map generator coming soon 文案。结论：Map 是产品规划入口，但当前应视为未稳定能力。

R!line 后续可关注：

- Steam 页面视觉概念图
- 写作房间 / 桌面场景 / 文档地图
- 但当前初版不应依赖它。

### 3.6 Player & Editor

Rika 的 Player 是独立编辑器页，不只是预览：

- Upload
- frame selector
- brush / eraser / wand / move / hand 等工具
- BG Remove
- Global Match
- tolerance slider
- De-noise
- noise threshold slider
- restore original
- undo / redo
- FPS control
- re-generate
- export GIF
- download PNG

Docs 中说明 editor/export 不消耗 credits。

R!line 启发：

- 不必把这些编辑能力做进 R!line 初版。
- 但我们应建立自己的资产验收流程：透明背景、无脏像素、可在 16px/24px/32px 读清、符合 R!line 色板、动画不干扰写作。

### 3.7 Dashboard / API / Pricing

Dashboard:

- Generation Archive
- 需要登录
- 生成历史、喜欢、删除、Regenerate 等能力在前端中存在

API:

- Base URL: `https://api.rika-ai.com/v1/api`
- Header: `Content-Type: application/json`、`X-API-Key`
- API 生成结果不是永久存储，必须轮询后立刻下载
- 公开条目：`/credits`、`/generate`、`/generate-character`、`/jobs/{gen_id}`
- 前端 class 中还能看到 `history`、`history_num`、`api-keys`、`set-liked` 等工作流接口

Pricing:

- 40 credits: $2.9
- 250 credits: $9.9
- 1000 credits: $29.9
- Character 1 credit
- Animation 5 credits
- credits no expiration

## 4. 对 R!line 的设计收束

Rika 的价值在「像素资产生产」，不是在「像素界面模板」。R!line 的正确使用方式：

- 用 Character 生成 companion glyph 候选
- 用 Item 生成状态图标和格式徽标候选
- 用 Animation 生成微动效候选
- 用 Player/外部工具思路做后处理 QA
- 最终进入 R!line 时，素材必须被降噪、透明化、重调色、减帧、降低存在感

R!line 应避免：

- 大面积像素字体
- 高对比紫黄 arcade 配色
- terminal/game power fantasy 文案
- 复杂 mascot 主导界面
- 在正文写作区放强动画

R!line 应保留：

- 像素作为「状态粒度」而不是「复古表皮」
- Halo Cyan 表示 motion
- Bianchi Blue 表示 awakening
- Cream 承担 silence
- Graphite / Silver 承担 structure

## 5. 后续素材实验建议

第一批值得用 Rika 做的资产不是“完整角色”，而是 4 类小资产：

1. Companion glyph: halo + exclamation/cross + single-line face/hair rhythm，非人形或半抽象
2. Cursor awakening: 8-frame cyan/blue breathing cursor
3. SRT timeline tick: 小型时间点、角色色点、冲突错位提示
4. Format badges: MD / TXT / JSON / SRT 的低调像素小徽章

验收标准：

- 透明背景或可稳定抠图
- 16px、24px、32px 都可识别
- 不使用黑色厚描边作为主体
- 不出现伪文字、噪点、错帧
- 不比正文区域更抢注意力
- 能映射到 R!line 既定色板

## 6. 这次观察产物

截图目录：

- `ui_00_home.png`
- `ui_01_create_menu.png`
- `ui_02_character.png`
- `ui_03_item.png`
- `ui_04_animation.png`
- `ui_05_map.png`
- `ui_06_player.png`
- `ui_07_dashboard.png`
- `ui_08_api.png`
- `ui_09_docs.png`
- `ui_10_pricing.png`

辅助文本：

- `rika_ui_walkthrough_text.json`
- `rika_character_text.txt`
- `rika-home-dom.html`
- `index-hAhGATuk.js`

