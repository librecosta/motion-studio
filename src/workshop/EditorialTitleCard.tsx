import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {workshop as w} from './tokens';

export type EditorialTitleCardProps = {
  series: string;
  chapter: string;
  title: string;
  subtitle: string;
};

export function EditorialTitleCard({series, chapter, title, subtitle}: EditorialTitleCardProps) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = interpolate(frame / fps, [0, 0.8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div style={{alignSelf: 'center', width: '100%', paddingBottom: 38, color: w.ink}}>
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 36,
          alignItems: 'baseline',
          width: '100%',
          paddingBottom: 22,
          color: w.accent,
          fontSize: 27,
        }}
      >
        <span style={{fontWeight: 570}}>{series}</span>
        <span style={{fontVariantNumeric: 'tabular-nums'}}>{chapter}</span>
      </header>
      <div style={{width: '100%', height: 1, background: w.rule}}>
        <div style={{width: 148 * progress, height: 2, background: w.accent}} />
      </div>
      <div style={{opacity: progress, transform: `translateY(${(1 - progress) * 13}px)`}}>
        <h1
          style={{
            maxWidth: '100%',
            margin: '58px 0 30px',
            fontSize: 138,
            fontWeight: 650,
            letterSpacing: '-0.026em',
            lineHeight: 1.16,
            overflowWrap: 'anywhere',
            textWrap: 'balance',
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p style={{margin: 0, maxWidth: 1080, color: w.secondary, fontSize: 34, lineHeight: 1.45}}>{subtitle}</p>
        )}
      </div>
    </div>
  );
}
