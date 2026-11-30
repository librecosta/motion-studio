import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {easeOutProgress} from '../../shared/animation';
import {typography} from '../../shared/typography/tokens';

const assets = 'local/sofaraway/gameplay';
const ink = '#f4f0e9';
const secondaryInk = '#c6c7ca';
const features = [
  {title: '排行榜', label: 'LEADERBOARDS', file: 'leaderboard.png', width: 1248, height: 1196, start: 0.15},
  {title: '云存档', label: 'CLOUD SAVE', file: 'cloud-save.png', width: 1120, height: 832, start: 1.15},
] as const;

// Back to front. The level name and score on the front card stay unobstructed.
const cards = [
  {level: 'orbit', x: -51, y: 22, rotation: -6.5},
  {level: 'descent', x: 55, y: 18, rotation: 6},
  {level: 'daybreak', x: 19, y: 0, rotation: 2.5},
  {level: 'elsewhere', x: -2, y: 28, rotation: 0},
] as const;

function FeatureHeading({title, label}: {title: string; label: string}) {
  return (
    <>
      <h2 lang="zh-CN" style={{margin: 0, fontSize: typography.size.label, fontWeight: typography.weight.bold, lineHeight: '48px'}}>
        {title}
      </h2>
      <p lang="en" style={{margin: '1px 0 15px', color: secondaryInk, fontSize: 23, lineHeight: '28px', letterSpacing: '0.09em'}}>
        {label}
      </p>
    </>
  );
}

export function ToyFeaturesOverlay() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const time = frame / fps;
  const header = easeOutProgress(time, 0, 0.55);
  const fan = easeOutProgress(time, 2.35, 3.25);

  function entrance(start: number) {
    const progress = easeOutProgress(time, start, start + 0.7);
    return {opacity: progress, transform: `translateY(${12 * (1 - progress)}px)`};
  }

  return (
    <AbsoluteFill style={{padding: '143px 104px 0', color: ink, fontFamily: typography.family.sans}}>
      <h1
        lang="en"
        style={{
          margin: '0 0 35px',
          color: secondaryInk,
          fontSize: typography.size.caption,
          fontWeight: typography.weight.regular,
          lineHeight: '36px',
          letterSpacing: '0.14em',
          opacity: header,
        }}
      >
        BILIBILI TOY EDITION
      </h1>
      <div style={{display: 'grid', gridTemplateColumns: '458px 514px 636px', gap: 52, alignItems: 'start'}}>
        {features.map(({title, label, file, width, height, start}) => (
          <figure key={file} style={{margin: 0, ...entrance(start)}}>
            <figcaption><FeatureHeading title={title} label={label} /></figcaption>
            <Img
              src={staticFile(`${assets}/screenshots/${file}`)}
              alt={title}
              width={width}
              height={height}
              style={{display: 'block', width: '100%', height: 'auto'}}
            />
            <p lang="zh-CN" style={{margin: '10px 0 0', color: secondaryInk, fontSize: 20, lineHeight: '28px'}}>功能演示</p>
          </figure>
        ))}
        <figure style={{margin: 0, ...entrance(2.15)}}>
          <figcaption><FeatureHeading title="全息成绩卡" label="FLIGHT ARCHIVE" /></figcaption>
          <div style={{position: 'relative', height: 412}}>
            {cards.map(({level, x, y, rotation}) => (
              <Img
                key={level}
                src={staticFile(`${assets}/archives/archive-${level}.png`)}
                alt={`${level.toUpperCase()} Flight Archive`}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: '50%',
                  width: 474,
                  height: 355.5,
                  transform: `translateX(-50%) translate(${x * fan}px, ${28 + (y - 28) * fan}px) rotate(${rotation * fan}deg)`,
                }}
              />
            ))}
          </div>
        </figure>
      </div>
    </AbsoluteFill>
  );
}
