import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {clampExtrapolation, easeOutProgress} from '../../shared/animation';
import {typography} from '../../shared/typography/tokens';

const metadata = [
  ['开发团队', 'HelloEnjoy'],
  ['发行时间', '2013.09'],
  ['图形渲染', 'Three.js / WebGL'],
  ['场景制作', 'Unity'],
  ['发行平台', 'itch.io'],
] as const;

const ink = '#f4f0e9';
const muted = '#c3bfb8';

export function HelloRunOverlay() {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const time = frame / fps;
  const lastFrameTime = (durationInFrames - 1) / fps;
  const fadeOut = interpolate(time, [4.6, lastFrameTime], [1, 0], clampExtrapolation);
  const picture = easeOutProgress(time, 0.1, 0.55);
  const heading = easeOutProgress(time, 0.2, 0.57);
  const rule = easeOutProgress(time, 0.35, 0.68);

  return (
    <AbsoluteFill
      style={{color: ink, fontFamily: typography.family.sans, fontWeight: typography.weight.regular, opacity: easeOutProgress(time, 0, 0.18) * fadeOut}}
    >
      <div
        style={{
          position: 'absolute',
          top: 238,
          left: 156,
          display: 'grid',
          gridTemplateColumns: '768px 662px',
          columnGap: 178,
          alignItems: 'start',
        }}
      >
        <figure
          style={{
            margin: 0,
            opacity: picture,
            transform: `translateY(${10 * (1 - picture)}px) scale(${0.99 + 0.01 * picture})`,
            transformOrigin: 'center top',
          }}
        >
          <Img
            src={staticFile('local/sofaraway/HelloRun.jpg')}
            alt="HelloRun 标题封面"
            style={{display: 'block', width: '100%', height: 'auto'}}
          />
          <figcaption style={{marginTop: 55, color: '#aca9a4', fontSize: typography.size.caption, lineHeight: '36px'}}>
            HelloRun™ · HelloEnjoy
          </figcaption>
        </figure>

        <section aria-label="HelloRun 作品档案">
          <div style={{opacity: heading}}>
            <p style={{margin: 0, color: muted, fontSize: typography.size.caption, lineHeight: '36px', letterSpacing: '0.025em'}}>
              CREATIVE INSPIRATION
            </p>
            <h1 style={{margin: '14px 0 0', fontSize: typography.size.title, fontWeight: typography.weight.bold, lineHeight: '100px', letterSpacing: '-0.035em'}}>
              HelloRun
            </h1>
          </div>
          <div
            aria-hidden="true"
            style={{marginTop: 7, width: 568, height: 2, backgroundColor: '#85827e', transform: `scaleX(${rule})`, transformOrigin: 'left center'}}
          />
          <dl style={{margin: '34px 0 0'}}>
            {metadata.map(([label, value], index) => {
              const start = 0.45 + index * 0.075;
              return (
                <div
                  key={label}
                  style={{display: 'grid', gridTemplateColumns: '172px 1fr', columnGap: 28, alignItems: 'baseline', opacity: easeOutProgress(time, start, start + 0.15)}}
                >
                  <dt style={{color: muted, fontFamily: typography.family.chinese, fontSize: typography.size.label, lineHeight: '58px'}}>
                    {label}
                  </dt>
                  <dd style={{margin: 0, fontSize: typography.size.body, lineHeight: '58px', fontVariantNumeric: 'tabular-nums'}}>
                    {value}
                  </dd>
                </div>
              );
            })}
          </dl>
        </section>
      </div>
    </AbsoluteFill>
  );
}
