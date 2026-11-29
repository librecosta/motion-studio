# Motion Studio

LibreCosta 的本地 Remotion 视频资产工程。当前包含 SoFarAway 口播视频用的深浅工坊背景，以及 `src/hellorun/` 中的 HelloRun 透明叠加层。

- `src/workshop/catalog.json` 定义画幅、时长、纹样与配色，`src/Root.tsx` 注册各背景 composition。
- `src/workshop/WorkshopBackground.tsx` 定义静态纹样，`src/workshop/SoftGridMotion.tsx` 定义 M01-F1 动态网格。设计坐标为 1920 × 1080，参考来源见 README。
- 实际视频素材放在 `public/local/`，导出的背景放在 `out/`。
- 用 `npm run typecheck` 检查类型，视觉改动用 `npm run dev` 或 `npm run preview` 检查。改动背景时检查 4K 导出和首尾画面。
