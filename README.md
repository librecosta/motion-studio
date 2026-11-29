# LibreCosta Motion Studio

使用 Remotion、React 和 TypeScript 在本地制作可复用的视频资产。第一批 Workshop 组件以石墨灰、银灰和近白为主，用细网格、测量线和编辑式排版统一 SoFarAway 宣传视频的画面。后续可在同一套组件上制作技术介绍、开发日志和其他产品视频。

## 本地启动

需要 Node.js 22 或以上版本及 npm。

```sh
npm ci
npm run dev
```

在 Remotion Studio 左侧选择 composition，并在 **Props** 面板调整内容。首次渲染时，Remotion 会下载本地渲染所需的浏览器。示例素材和字体随工程加载。

## M0 资产

| 资产 | Composition ID | 默认时长 | SoFarAway 用途 |
| --- | --- | --- | --- |
| M01 Workshop Background | `WorkshopBackground` | 16 秒循环 | 放进口播主轨下方，给人物、配图和字幕留出干净区域。批量导出为 3840 × 2160。 |
| M02 Media Frame | `MediaFrame` | 8 秒 | 展示游戏录屏、网页截图、代码图或技术图。可选择 16:9、4:3 或 3:4 的展示窗。 |
| M03 Comparison Layout | `ComparisonLayout` | 8 秒 | 并排比较 HelloRun 与 SoFarAway，或线框与渲染结果。各栏可填独立标题与说明。 |
| M04 Editorial Title Card | `EditorialTitleCard` | 5 秒 | 用短入场和稳定停留切入起源、程序化图形、四个世界、实时音乐、游戏玩法、开源与游玩方式等章节。 |

## 替换示例素材

把文件放在 `public/local/`。Studio 中的 `src` 使用相对 `public/` 的路径，例如 `local/gameplay.mp4`。示例地形图和线框图是本地绘制的占位素材。

- M01 的 `detail` 和 `motion` 分别调整辅助线和位移强度，范围为 0–1。
- M02 的 `aperture` 可选 `wide`、`standard` 或 `portrait`。`contain` 保留完整画面，适合代码与技术图。`cover` 居中裁切，适合可以裁掉边缘的画面。
- M02 和 M03 支持 `image` 与 `video`。视频默认静音，`startSeconds` 控制素材入点，`durationSeconds` 控制成品时长。请让素材在入点之后留有足够的播放时长。
- M03 的 `leftShare` 默认为 `0.5`，可在 `0.25` 到 `0.75` 之间调整。左右栏分别设置 `media`、`title` 和 `caption`。
- M04 可修改 `series`、`chapter`、`title` 和 `subtitle`，并用渲染帧范围控制章节卡的停留时长。

用 JSON 文件可复现一次渲染。将录屏保存为 `public/local/gameplay.mp4`，创建 `out/` 并将以下内容保存为 `out/gameplay.json`。

```json
{
  "title": "游戏画面",
  "caption": "SoFarAway 实机录屏",
  "aperture": "wide",
  "media": {
    "src": "local/gameplay.mp4",
    "kind": "video",
    "fit": "contain",
    "startSeconds": 0
  },
  "durationSeconds": 8
}
```

## 渲染与导出

```sh
npm run typecheck
npm run preview
npm run export:assets
npm run render -- MediaFrame out/gameplay.mp4 --props=out/gameplay.json
npm run still -- EditorialTitleCard out/chapter.png --frame=45
```

`preview` 生成四个 960 × 540 的 MP4，存放在 `out/preview/`。`export:assets` 将剪辑用 MP4 写入 `out/assets/`，其中 M01 为 4K，其余为 1920 × 1080。所有资产均为 16:9、30 fps。M01 可在剪辑时间线上首尾直接相接。`render` 和 `still` 接受 Remotion CLI 参数，任意 composition 可用 `--scale=2` 导出 4K。 [Remotion 渲染参数](https://www.remotion.dev/docs/cli/render)

## 工程目录

- `src/workshop/` 放置共用视觉 token、背景、边框、对照布局和标题组件。
- `src/sofaraway/` 放置 SoFarAway 的 composition、属性和默认示例。
- `public/` 放置本地素材。`public/local/` 与 `out/` 已加入 Git 忽略规则。
