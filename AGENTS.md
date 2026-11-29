# Motion Studio

LibreCosta 的本地 Remotion 视频资产工程。M0 范围为 Workshop 背景、单素材框、双素材对照和章节标题，服务 SoFarAway 宣传视频的素材制作。

- `src/workshop/` 保存通用视觉组件和 token。以 1920 × 1080 为设计坐标，动画按帧计算。
- `src/sofaraway/` 保存项目示例和 Studio 属性定义，`src/Root.tsx` 注册可渲染的 composition。
- `public/examples/` 保存小型占位素材。实际视频素材放在 `public/local/`，渲染输出放在 `out/`。
- 用 `npm run typecheck` 检查类型。视觉改动用 `npm run dev` 或 `npm run preview` 检查。改动循环背景时检查首尾衔接。
