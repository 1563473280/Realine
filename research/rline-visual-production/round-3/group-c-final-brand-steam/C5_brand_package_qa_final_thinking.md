# C5 Brand Package / 上线 QA Synthesis Thinking

## 目标

这次 C5 的交付不是再补一份方法论，而是把 A1/A2/B1/B5 的最终规则压成一张工程、视觉、动效都能直接执行的品牌交付板：

- `Cream` 主导：默认工作面、面板、Steam 截图底色都应先读成安静的写作空间。
- `Graphite` 结构：文字、边界、基线、focus、QA 线框由 graphite 承担。
- `Cyan` 运动：只作为事件边缘、snap notch、save bead、flow trace 等运动证据。
- `Blue` 触发：只允许出现在 wake / deep-flow 触发上，不能变成环境装饰色。

## 从参考稿压缩出的规则

参考 A1 后，品牌包必须保护当前句：恢复、命令、导出、状态提示都只能在边缘证明自己，不能抢走写作焦点。参考 A2 后，SRT 只能是“写作时间和角色 lane”，不能被做成视频剪辑器。参考 B1 后，所有 motion 的第一门槛是 `layout delta = 0 px`，任何动画不得改变 wrap、baseline、caret 或 panel geometry。参考 B5 后，所有状态必须有 reduced-motion 的静态 token fallback，并且不能依赖颜色独自传达状态。

## 这张板如何帮助后续真正打磨 exe 应用

1. 工程可以把 palette ratios 转成设计 token：cream 作为默认 surface，graphite 作为文字和结构，cyan/blue 只能通过状态枚举启用，避免后续界面越做越花。
2. 动效可以按 motion gates 写成常量表：wake、flow/save、SRT snap、recover、command 都有时长、anchor、允许变化、reduced-motion fallback，便于直接做 QA case。
3. 视觉可以按 Steam gates 生产 capsule、截图、trailer shot list：第一张截图必须展示真实 writing surface，不能用抽象 neon、壁纸像素或角色 key art 代替产品本体。
4. 像素资产可以按 token gates 输出透明 RGBA：4-10 px、硬边、贴附 caret/spine/gutter、形状在去色后仍可读，避免像素被误用成背景纹理。
5. QA 可以把 8 条 hard bans 做成 stop-ship checklist：遮挡当前句、循环闪烁、像素壁纸、SRT 剪辑器化、modal/chat 化、Blue 装饰化、Rika/API key 依赖、motion 改 layout，任一命中都退回重做。
6. P0/P1/P2 priority 给 exe 打磨排序：先保几何不动和当前句不被遮挡，再统一品牌 token 与 Steam 素材，最后做 microcopy、色盲截图和 QA overlay。

## 安全与范围

本轮只读取给定参考图，只写入 C5 指定的 thinking.md 和 board.png。没有调用 Rika，没有使用 API key，没有读取或写入任何密钥。生成 PNG 使用本地 Python/Pillow 绘制，目标尺寸为 1920x1400。

## 输出

- Board: `C:\Users\ROG\Desktop\Marginalia_Project\research\rline-visual-production\round-3\group-c-final-brand-steam\C5_brand_package_qa_final_board.png`
- Thinking: `C:\Users\ROG\Desktop\Marginalia_Project\research\rline-visual-production\round-3\group-c-final-brand-steam\C5_brand_package_qa_final_thinking.md`
