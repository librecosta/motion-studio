# LibreCosta Motion Studio

使用 Remotion、React 和 TypeScript 在本地制作 SoFarAway 口播视频的工坊背景和透明叠加层。动态网格和四种静态纹样各有浅色和深色版，可直接铺在人物、录屏或字幕下方。

## HelloRun 透明叠加层

将标题封面放在 `public/local/hellorun/HelloRun.jpg`，然后用 `npm run dev` 打开 Studio 并选择 `HelloRunOverlay`。构图为 1920 × 1080、30 fps、5 秒，入场于 0.90 秒完成，4.60 秒开始淡出。

```sh
npm run render -- HelloRunOverlay out/hellorun/hellorun-overlay.mov --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le --image-format=png --color-space=bt709
npm run still -- HelloRunOverlay out/hellorun/hellorun-overlay.png --frame=36 --image-format=png
npm run render -- HelloRunOverlay out/hellorun/hellorun-preview.mp4 --codec=h264 --pixel-format=yuv420p --image-format=png --color-space=bt709
```

使用 MOV 叠加到 Premiere Pro 的现有视频轨上方。PNG 是入场稳定后的透明帧，MP4 用于查看节奏，空白区域按黑色显示。 [Remotion 透明视频导出](https://www.remotion.dev/docs/transparent-videos)

## M01-F1 Soft Grid Motion

在 Studio 选择 `WorkshopSoftGridMotionLight` 或 `WorkshopSoftGridMotionDark`，可通过 `spacing` 调整网格间距。默认间距为 128 px，细线不透明度为 5%。网格在 16 秒内匀速向右下移动一格。

```sh
npm run preview -- --soft-grid
npm run export:assets -- --soft-grid
```

这两条命令分别生成 960 × 540 和 3840 × 2160 的深浅 MP4。参数 `--soft-grid` 适用于两条批量命令。

## 背景纹样

| 纹样 | Composition ID | 设计来源 |
| --- | --- | --- |
| 4×4 十字网格 | `WorkshopGridCrossLight` / `WorkshopGridCrossDark` | 沿用官网 26 px 小格、104 px 平铺块和十字落点，替换成适合视频的低对比配色。[LibreCosta 工坊网格](https://github.com/librecosta/website/blob/1ed8ff06f207bf60ed32e72263e2c48b8a62077a/src/components/workshop.module.css#L1-L10) |
| 四角菱形定位 | `WorkshopCornerMarksLight` / `WorkshopCornerMarksDark` | 把 About 页的菱形角标按原路径镜像到四角，沿用官网网格为底。[LibreCosta About 角标](https://github.com/librecosta/website/blob/1ed8ff06f207bf60ed32e72263e2c48b8a62077a/src/components/about/AboutExperience.tsx#L140-L143) |
| 工程主次网格 | `WorkshopEngineeringGridLight` / `WorkshopEngineeringGridDark` | 沿用 Blueprint Grid 的 20 px 小格与 100 px 主线。五小格一主线也符合 AutoCAD 默认主线频率。[Blueprint Grid 源码](https://github.com/LeaVerou/css3patterns/blob/98adf4d231ee9f50be2b9713cbb210606385732f/index.html#L298-L310) · [AutoCAD GRIDMAJOR](https://help.autodesk.com/cloudhelp/2022/ENU/AutoCAD-LT-MAC/files/GUID-94C8162E-B852-469D-B434-5BB822B0215C.htm) |
| 等距点阵 | `WorkshopDotGridLight` / `WorkshopDotGridDark` | 沿用 Rhodia dotPad 的均匀灰点排布，映射到 26 px 视频间距。[Rhodia dotPad](https://rhodiapads.com/collections_boutique_dotPad.php) |

## 本地预览与导出

需要 Node.js 22 或以上版本及 npm。首次渲染时，Remotion 会下载本地渲染所需的浏览器。

```sh
npm ci
npm run dev
npm run typecheck
npm run preview
npm run export:assets
```

在 Remotion Studio 左侧选择背景。`preview` 输出到 `out/preview/`（960 × 540），`export:assets` 输出到 `out/assets/`（3840 × 2160）。默认批量导出全部背景的 MP4，并为静态纹样附带 PNG。MP4 均为 16 秒、30 fps、无音轨，可在剪辑时间线上首尾相接。

单独渲染一个构图时，使用以下命令。

```sh
npm run still -- WorkshopCornerMarksDark out/corners.png --scale=2
npm run render -- WorkshopGridCrossLight out/grid-cross-light.mp4 --scale=2
```

`src/workshop/catalog.json` 定义工程尺寸和各版颜色，`src/workshop/WorkshopBackground.tsx` 定义纹样。`out/` 与 `public/local/` 已加入 Git 忽略规则。
