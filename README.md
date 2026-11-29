# LibreCosta Motion Studio

使用 Remotion、React 和 TypeScript 在本地制作 SoFarAway 口播视频的工坊背景。四种纹样各有浅色和深色版。画面只包含底色和定位图形，可直接铺在人物、录屏或字幕下方。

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

在 Remotion Studio 左侧选择背景。`preview` 将八款 PNG 和 MP4 输出到 `out/preview/`（960 × 540）。`export:assets` 将 4K PNG 和 MP4 输出到 `out/assets/`（3840 × 2160）。所有 MP4 均为 16 秒、30 fps、无音轨，图案位置和颜色全程固定。可在剪辑软件中直接延长 PNG，也可以把 MP4 首尾相接。

单独渲染一个构图时，使用以下命令。

```sh
npm run still -- WorkshopCornerMarksDark out/corners.png --scale=2
npm run render -- WorkshopGridCrossLight out/grid-cross-light.mp4 --scale=2
```

`src/workshop/catalog.json` 定义工程尺寸和各版颜色，`src/workshop/WorkshopBackground.tsx` 定义纹样。`out/` 与 `public/local/` 已加入 Git 忽略规则。
