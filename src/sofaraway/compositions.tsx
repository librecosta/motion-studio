import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill} from 'remotion';
import {z} from 'zod';
import {ComparisonLayout} from '../workshop/ComparisonLayout';
import {EditorialTitleCard} from '../workshop/EditorialTitleCard';
import {MediaFrame, mediaSourceSchema} from '../workshop/MediaFrame';
import {WorkshopBackground} from '../workshop/WorkshopBackground';
import {workshop as w} from '../workshop/tokens';

const windowRatios = {wide: 16 / 9, standard: 4 / 3, portrait: 3 / 4} as const;
const scene = {src: 'examples/terrain-study.webp', kind: 'image', fit: 'contain', startSeconds: 0} as const;
const durationSeconds = z.number().min(1).max(120);

export const mediaStudySchema = z.object({
  title: z.string().max(56),
  caption: z.string().max(160),
  aperture: z.enum(['wide', 'standard', 'portrait']),
  media: mediaSourceSchema,
  durationSeconds,
});

export const mediaStudyDefaults: z.infer<typeof mediaStudySchema> = {
  title: '场景观察',
  caption: 'SoFarAway 场景占位图',
  aperture: 'wide',
  media: scene,
  durationSeconds: 8,
};

const panelSchema = z.object({
  title: z.string().max(48),
  caption: z.string().max(132),
  media: mediaSourceSchema,
});

export const comparisonSchema = z.object({
  title: z.string().max(56),
  left: panelSchema,
  right: panelSchema,
  leftShare: z.number().min(0.25).max(0.75),
  durationSeconds,
});

export const comparisonDefaults: z.infer<typeof comparisonSchema> = {
  title: '从 HelloRun 到 SoFarAway',
  leftShare: 0.5,
  left: {
    title: 'HelloRun',
    caption: '线框占位图，展示地形的构造线与网格。',
    media: {...scene, src: 'examples/terrain-wireframe.webp'},
  },
  right: {
    title: 'SoFarAway',
    caption: '渲染占位图，展示空间层次与明暗关系。',
    media: scene,
  },
  durationSeconds: 8,
};

export const chapterSchema = z.object({
  series: z.string().max(40),
  chapter: z.string().max(20),
  title: z.string().min(1).max(32),
  subtitle: z.string().max(100),
});

export const chapterDefaults: z.infer<typeof chapterSchema> = {
  series: 'SoFarAway',
  chapter: '02',
  title: '程序化图形',
  subtitle: '从生成规则到游戏画面',
};

function Sheet({children, style}: {children: ReactNode; style: CSSProperties}) {
  return (
    <AbsoluteFill>
      <WorkshopBackground detail={0.68} motion={0.62} />
      <AbsoluteFill
        style={{
          padding: `${w.inset.block}px ${w.inset.inline}px`,
          fontFamily: w.sans,
          color: w.ink,
          boxSizing: 'border-box',
          ...style,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

function SheetHeading({children}: {children: ReactNode}) {
  return (
    <h1
      style={{
        margin: 0,
        paddingBottom: 19,
        borderBottom: `1px solid ${w.rule}`,
        fontSize: 48,
        lineHeight: 1.2,
        fontWeight: 620,
        letterSpacing: '-0.024em',
        overflowWrap: 'anywhere',
      }}
    >
      {children}
    </h1>
  );
}

export function MediaStudy({title, caption, aperture, media}: z.infer<typeof mediaStudySchema>) {
  return (
    <Sheet style={{display: 'grid', gridTemplateRows: 'auto minmax(0, 1fr) auto', gap: 23}}>
      <SheetHeading>{title}</SheetHeading>
      <div style={{display: 'grid', placeItems: 'center', containerType: 'size'}}>
        <div style={{width: `min(100%, calc(100cqh * ${windowRatios[aperture]}))`, aspectRatio: windowRatios[aperture]}}>
          <MediaFrame media={media} />
        </div>
      </div>
      <p style={{margin: 0, textAlign: 'center', color: w.secondary, fontSize: 23, lineHeight: 1.45}}>{caption}</p>
    </Sheet>
  );
}

export function ComparisonBoard({title, left, right, leftShare}: z.infer<typeof comparisonSchema>) {
  return (
    <Sheet style={{display: 'grid', gridTemplateRows: 'auto minmax(0, 1fr)', gap: 34}}>
      <SheetHeading>{title}</SheetHeading>
      <div style={{display: 'grid', paddingBottom: 134, paddingTop: 62, minHeight: 0}}>
        <ComparisonLayout left={left} right={right} leftShare={leftShare} />
      </div>
    </Sheet>
  );
}

export function EditorialChapter(props: z.infer<typeof chapterSchema>) {
  return (
    <Sheet style={{display: 'grid'}}>
      <EditorialTitleCard {...props} />
    </Sheet>
  );
}
