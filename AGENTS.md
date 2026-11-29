# Motion Studio

LibreCosta 长期维护的程序化视频资产工程。共享背景和排版可服务多个项目，各项目独立管理自己的场景与素材。

- `src/shared/` 存放项目无关的字体、视觉 Token、可复用组件和背景。依赖由项目指向共享层，出现明确的复用需求时再提取抽象。
- `src/projects/` 存放项目 Composition、主题和场景。进入 SoFarAway 前先阅读 [项目约定](src/projects/sofaraway/AGENTS.md)。`src/Root.tsx` 注册 Composition 并维护 Studio 分组。保留现有 ID 以兼容渲染命令。
- 新视觉设计先研究真实、成熟的案例，记录具体来源与参考点。尽快做出最小设计并渲染预览，按当轮任务范围实施。
- 用帧号和帧率驱动确定性动画，使用本地字体并等待加载完成。运行 `npm run typecheck`，定向渲染受影响的 Composition，检查实际画面、关键帧和交付格式。透明输出需要检查 Alpha。
- 仅提交明确允许公开的素材，并记录来源和许可。大体积渲染文件、原始录音、原始视频以及缺少公开授权的第三方素材留在 Git 忽略的本地目录。素材和导出路径见 [README](README.md)，授权边界见 [第三方声明](THIRD_PARTY_NOTICES.md) 和 [品牌说明](TRADEMARKS.md)。
