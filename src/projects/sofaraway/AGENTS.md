# SoFarAway

为 SoFarAway 宣传片制作可直接叠加到 Premiere Pro 时间轴的素材。影片使用暗色剧场背景、纪录片式排版与克制的入场动画，画面为字幕留出空间。

- Composition、主题及场景保存在本目录，可复用能力从 `src/shared/` 引入。保持现有 Composition ID，`HelloRunOverlay` 的时序与排版以已完成的交付为准。
- 中文使用 Noto Sans SC Variable，英文使用 Inter Variable。等宽信息按需引入 JetBrains Mono，项目设计实际需要时可以引入 Chakra Petch 或 Rajdhani。共享字体使用集中加载入口和共享 Typography Token。
- 允许公开的项目素材放在 `public/projects/sofaraway/`。原始录音、录屏、私人图片与授权未确认的素材放在 `public/local/sofaraway/`。项目导出放在 `out/sofaraway/`。
- 视觉验收使用对应 Composition 的实际渲染。透明叠加层检查稳定帧、入场、淡出和空白区域的 Alpha，编码规范见 [根目录 README](../../../README.md)。
