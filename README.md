# LibreCosta Motion Studio

LibreCosta 使用 Remotion、React 和 TypeScript 在本地维护可复用的视频资产。共享资产包含深浅工坊背景，SoFarAway 项目包含 HelloRun、AI 辅助开发和 Toy 发行包透明叠加层。

## 本地预览

需要 Node.js 22 或以上版本及 npm。首次安装依赖和下载 Remotion 渲染浏览器需要联网。

```sh
npm ci
npm run dev
npm run typecheck
```

Studio 左侧的 **Shared** 收录 Workshop 背景，**Projects → SoFarAway** 收录 SoFarAway 的透明叠加层。可直接在 `render`、`still` 或目标导出命令中使用 Composition ID。

## 目录与素材

| 路径 | 用途 |
| --- | --- |
| `src/shared/` | 默认画幅、共享字体和排版 Token、动画函数、通用组件及背景资产。 |
| `src/projects/sofaraway/` | SoFarAway 的 Composition、项目视觉和场景。 |
| `public/shared/` | 可公开分发的共享素材。 |
| `public/projects/sofaraway/` | 可公开分发的 SoFarAway 素材。 |
| `public/local/sofaraway/` | 本地原始素材，包含 HelloRun 封面和品牌图标。由 Git 忽略。 |
| `out/shared/` | 共享资产的本地渲染结果。 |
| `out/sofaraway/` | SoFarAway 项目的本地渲染结果。 |

`src/shared/video.json` 定义默认画幅和帧率。使用 `public/` 下的素材时，向 `staticFile()` 传入相对于该目录的路径。素材和渲染结果的公开范围见 [第三方声明](THIRD_PARTY_NOTICES.md) 和 [品牌说明](TRADEMARKS.md)。

### 迁移已有素材

- 把 `public/local/hellorun/HelloRun.jpg` 复制到 `public/local/sofaraway/HelloRun.jpg`。保留原始封面和旧路径。
- 如需归档旧背景输出，把 `out/preview/` 和 `out/assets/` 中的共享资产分别复制到 `out/shared/preview/` 和 `out/shared/assets/`。文件已存在时先比对，再决定是否需要另存。
- 让 Premiere Pro 继续引用当前 MOV 的原路径。新的 HelloRun 输出使用 `out/sofaraway/`，历史 `out/hellorun/` 可保留供当前时间轴和基准检查使用。

## 字体与排版

`src/shared/typography/fonts.ts` 从本地安装包集中加载 Noto Sans SC Variable 和 Inter Variable。`tokens.ts` 定义字体职责、字重与字号。需要等宽排版时，导入 `src/shared/typography/jetbrains-mono.ts` 并使用等宽字体 Token。SoFarAway 可按实际需要引入 Chakra Petch 或 Rajdhani。

字体版本由 `package-lock.json` 锁定，字形和 CSS 一起由本地 bundle 提供。依赖和渲染浏览器就绪后可离线渲染，Remotion 会等 CSS 字体就绪再捕获画面。 [Remotion 字体加载](https://www.remotion.dev/docs/fonts)

## HelloRun 透明叠加层

将标题封面放在 `public/local/sofaraway/HelloRun.jpg`。构图为 1920 × 1080、30 fps、5 秒，入场于 0.90 秒完成，4.60 秒开始淡出。

```sh
npm run export:assets -- --composition=HelloRunOverlay
npm run preview -- --composition=HelloRunOverlay
```

输出保存在 `out/sofaraway/`。使用 MOV 叠加到 Premiere Pro 的现有视频轨上方。透明 PNG 是入场稳定后的画面，MP4 用于查看节奏，空白区域显示为黑色。

## AI 辅助开发透明叠加层

`AiAssistedDevelopmentOverlay` 为 1920 × 1080、30 fps、5 秒，用于“借助 DeepSeek 和 GPT”这句口播。将以下 SVG 原样保存到 `public/local/sofaraway/ai-marks/`。

- `deepseek.svg` 使用蓝色鲸鱼图标 `ICON.svg`。 [DeepSeek 官方 SVG](https://raw.githubusercontent.com/deepseek-ai/awesome-deepseek-integration/main/docs/_logo%20svg/ICON.svg)
- `openai-blossom.svg` 使用压缩包中的 `OpenAI-logos/SVGs/OAI_OpenAI-Blossom_White.svg`。 [OpenAI 官方标识包](https://cdn.openai.com/brand/openai-logos.zip)

```sh
npm run export:assets -- --composition=AiAssistedDevelopmentOverlay
npm run preview -- --composition=AiAssistedDevelopmentOverlay
```

透明 MOV 和稳定帧 PNG 保存为 `out/sofaraway/ai-assisted-development-overlay.mov` 和 `.png`，H.264 预览保存为 `out/sofaraway/ai-assisted-development-preview.mp4`。

## Toy 发行包透明叠加层

`ToyReleasePackageOverlay` 为 1920 × 1080、30 fps、5 秒，用于 SoFarAway 宣传片 16–22 秒段落。等轴线框与图片轮廓的画法参考 Lucide 的两枚基础图标。 [Box](https://lucide.dev/icons/box) · [Image](https://lucide.dev/icons/image)

```sh
npm run export:assets -- --composition=ToyReleasePackageOverlay
npm run preview -- --composition=ToyReleasePackageOverlay
```

透明 MOV 和 4.5 秒稳定帧 PNG 保存为 `out/sofaraway/toy-release-package-overlay.mov` 和 `.png`，H.264 预览保存为 `out/sofaraway/toy-release-package-preview.mp4`。

## 玩法模式和 Toy 功能叠加层

在 Studio 的 **Projects → SoFarAway** 中选择 `GameModesOverlay`（5 秒）或 `ToyFeaturesOverlay`（8 秒）。两者沿用 HelloRun 的中英文信息层级和克制入场。Toy 功能图沿用其原图加说明的排版，右栏把四张成绩卡错位展开。

玩法模式的三个线性图标参考 Lucide 的计量表、山峰和飞机，用于区分分数挑战、沿途观光和自动飞行。 [Gauge](https://lucide.dev/icons/gauge) · [Mountain Snow](https://lucide.dev/icons/mountain-snow) · [Plane](https://lucide.dev/icons/plane)

将 `sofaraway-gameplay-assets.zip` 的内容原样解压到 `public/local/sofaraway/gameplay/`。`screenshots/` 和 `archives/` 提供 Toy 功能叠加层的素材。排行榜和云存档原图使用演示数据，画面上标有「功能演示」。`videos/` 中的玩法视频可直接导入 Premiere Pro。

```sh
npm run export:assets -- --composition=GameModesOverlay
npm run preview -- --composition=GameModesOverlay
npm run export:assets -- --composition=ToyFeaturesOverlay
npm run preview -- --composition=ToyFeaturesOverlay
```

`out/sofaraway/` 中的 `game-modes-overlay` 和 `toy-features-overlay` 各有透明 `.mov` 和稳定帧 `.png`，动态预览为 `game-modes-preview.mp4` 和 `toy-features-preview.mp4`。原始素材与导出文件均由 Git 忽略。

## SoFarAway 项目片尾

在 Studio 的 **Projects → SoFarAway** 中选择 `ProjectClosingOverlay`。默认 21 秒，`openSourceAt` 和 `playAt` 可在 Props 中调整，单位为秒，默认为 `9` 和 `13`。作品主标题使用项目本地加载的 Chakra Petch Bold，其他文案沿用共享 Inter 和 Noto Sans SC。双入口沿用玩法模式的线性图标与居中排版。 [Lucide 浏览器图示](https://lucide.dev/icons/panels-top-left) · [Lucide 游戏手柄图示](https://lucide.dev/icons/gamepad-2)

从官方标识包取出 `GitHub Logos/SVG/GitHub_Invertocat_White.svg`，原样保存到 Git 忽略的 `public/local/sofaraway/closing/github-mark.svg`。 [GitHub 官方标识包](https://brand.github.com/GitHub_Logos.zip)

```sh
npm run export:assets -- --composition=ProjectClosingOverlay
npm run preview -- --composition=ProjectClosingOverlay
```

输出位于 `out/sofaraway/`，包含 `project-closing-overlay.mov`、`project-closing-preview.mp4`，以及三幕稳定帧 `project-closing-identity.png`、`project-closing-open-source.png` 和 `project-closing-play.png`。三张 PNG 对应默认时序的 4、11、16 秒。调整切点后，可用 `npm run still` 的 `--frame` 和 `--props` 指定新时序下的截图帧。

## LibreCosta Studio Ident

在 Studio 的 **Shared → Brand** 中选择 `LibreCostaStudioIdent`。画面为 1920 × 1080、30 fps、5 秒。`theme` 控制深浅主题，`transparent` 控制背景填色，`showTagline` 控制标语。透明模式沿用主题的前景色，`dark` 主题对应浅色前景，`light` 主题对应深色前景。

From the Quiet 按分镜用一道柔边遮罩向右显露虎鲸，随后淡入原始字标与 Inter Regular 单行标语。A24 参考的是轮廓承担品牌辨识，August Night 参考的是从容揭示和留白。 [A24 / GrandArmy](https://vimeo.com/76374378) · [August Night / GrandArmy](https://www.grand-army.com/projects/august-night/)

```sh
npm run preview -- --composition=LibreCostaStudioIdent
npm run export:assets -- --composition=LibreCostaStudioIdent
```

文件保存在 `out/shared/brand/`。预览命令输出深浅两版 1080p H.264，资产命令输出深浅两版 4K H.264、3.2 秒稳定帧 PNG，以及浅色与深色前景两版透明 ProRes 4444 MOV。品牌母稿来源和使用范围见 [品牌说明](TRADEMARKS.md)。

## M01-F1 Soft Grid Motion

在 Studio 选择 `WorkshopSoftGridMotionLight` 或 `WorkshopSoftGridMotionDark`，可通过 `spacing` 调整网格间距。默认间距为 128 px，细线不透明度为 5%。网格在 16 秒内匀速向右下移动一格。

```sh
npm run preview -- --soft-grid
npm run export:assets -- --soft-grid
```

这两条命令分别在 `out/shared/preview/` 和 `out/shared/assets/` 生成 960 × 540 和 3840 × 2160 的深浅 MP4。

## 背景纹样

| 纹样 | Composition ID | 设计来源 |
| --- | --- | --- |
| 4×4 十字网格 | `WorkshopGridCrossLight` / `WorkshopGridCrossDark` | 沿用官网 26 px 小格、104 px 平铺块和十字落点，替换成适合视频的低对比配色。[LibreCosta 工坊网格](https://github.com/librecosta/website/blob/1ed8ff06f207bf60ed32e72263e2c48b8a62077a/src/components/workshop.module.css#L1-L10) |
| 四角菱形定位 | `WorkshopCornerMarksLight` / `WorkshopCornerMarksDark` | 把 About 页的菱形角标按原路径镜像到四角，沿用官网网格为底。[LibreCosta About 角标](https://github.com/librecosta/website/blob/1ed8ff06f207bf60ed32e72263e2c48b8a62077a/src/components/about/AboutExperience.tsx#L140-L143) |
| 工程主次网格 | `WorkshopEngineeringGridLight` / `WorkshopEngineeringGridDark` | 沿用 Blueprint Grid 的 20 px 小格与 100 px 主线。五小格一主线也符合 AutoCAD 默认主线频率。[Blueprint Grid 源码](https://github.com/LeaVerou/css3patterns/blob/98adf4d231ee9f50be2b9713cbb210606385732f/index.html#L298-L310) · [AutoCAD GRIDMAJOR](https://help.autodesk.com/cloudhelp/2022/ENU/AutoCAD-LT-MAC/files/GUID-94C8162E-B852-469D-B434-5BB822B0215C.htm) |
| 等距点阵 | `WorkshopDotGridLight` / `WorkshopDotGridDark` | 沿用 Rhodia dotPad 的均匀灰点排布，映射到 26 px 视频间距。[Rhodia dotPad](https://rhodiapads.com/collections_boutique_dotPad.php) |

## 导出约定

- 默认设计尺寸为 1920 × 1080，默认帧率为 30 fps。项目可根据 Premiere Pro 序列指定帧率。
- 透明动效使用 ProRes 4444 MOV，像素格式 `yuva444p10le`，PNG 渲染帧，BT.709。
- 静态透明资产使用 PNG，普通预览使用 H.264 MP4。
- 默认无音轨。需要音频时由 Composition 和定向渲染命令指定。

`preview` 和 `export:assets` 要求显式选择一个范围。`--shared` 处理共享资产，`--project=sofaraway` 处理项目资产，`--composition=<ID>` 处理单个构图。`--soft-grid` 可选择两个 Soft Grid 版本。Workshop 背景预览为 960 × 540，正式输出为 3840 × 2160。品牌片尾的规格见上文，SoFarAway 的尺寸由项目构图决定。

```sh
npm run preview -- --shared
npm run export:assets -- --composition=WorkshopGridCrossLight
```

使用 `render` 或 `still` 可覆盖输出路径或直接指定编码参数。

```sh
npm run render -- HelloRunOverlay out/sofaraway/hellorun-overlay.mov --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le --image-format=png --color-space=bt709 --muted
npm run still -- HelloRunOverlay out/sofaraway/hellorun-overlay.png --frame=36 --image-format=png
```

本地类型检查使用 `npm run typecheck`。视觉验收按改动范围导出对应 Composition，透明 MOV 可用 FFprobe 检查编码、尺寸、帧率和时长，再抽帧确认 Alpha 通道。 [Remotion 透明视频导出](https://www.remotion.dev/docs/transparent-videos)
