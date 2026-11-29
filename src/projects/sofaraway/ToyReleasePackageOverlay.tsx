import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {clampExtrapolation, easeOutProgress} from '../../shared/animation';
import {typography} from '../../shared/typography/tokens';

const ink = '#f4f0e9';
const mutedInk = '#c6c7ca';
const crossInk = '#e39488';
const stats = [
  {label: '15 FILES', start: 2.7, end: 3.3},
  {label: '4 WORLDS', start: 3.15, end: 3.75},
  {label: '4 SOUNDTRACKS', start: 3.6, end: 4.2},
] as const;

export function ToyReleasePackageOverlay() {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const time = frame / fps;
  const progress = (start: number, end: number) => easeOutProgress(time, start, end);
  const title = progress(1.6, 2.2);
  const fadeOut = interpolate(frame, [durationInFrames - 0.2 * fps, durationInFrames - 1], [1, 0], clampExtrapolation);

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        paddingTop: 218,
        color: ink,
        fontFamily: typography.family.sans,
        opacity: fadeOut,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 103}}>
        <svg width={122} height={122} viewBox="0 0 122 122" fill="none" aria-hidden="true">
          <g stroke={mutedInk} strokeWidth={3.8} strokeLinejoin="round" opacity={progress(0, 0.6)}>
            <path d="M57 15 98 38V83L57 106 16 83V38Z" />
            <path d="m16 38 41 23 41-23M57 61v45" />
          </g>
          <path d="m83 16 27 27m0-27L83 43" stroke={crossInk} strokeWidth={5.5} opacity={progress(0.35, 0.9)} />
        </svg>
        <svg width={122} height={122} viewBox="0 0 122 122" fill="none" aria-hidden="true">
          <g stroke={mutedInk} strokeWidth={3.8} strokeLinejoin="round" opacity={progress(0.8, 1.35)}>
            <rect x={15} y={27} width={85} height={66} />
            <circle cx={38} cy={46} r={6} />
            <path d="m15 80 23-18 14 11 21-20 27 25" />
          </g>
          <path d="m83 16 27 27m0-27L83 43" stroke={crossInk} strokeWidth={5.5} opacity={progress(1.1, 1.65)} />
        </svg>
      </div>

      <h1
        style={{
          margin: '18px 0 0',
          fontSize: 148,
          fontWeight: typography.weight.bold,
          lineHeight: '150px',
          letterSpacing: '-0.055em',
          opacity: title,
          transform: `translateY(${12 * (1 - title)}px)`,
        }}
      >
        {'< 500 KB'}
      </h1>
      <p style={{margin: '13px 0 0', fontSize: typography.size.label, lineHeight: '46px', opacity: progress(2.1, 2.75)}}>
        Final Toy Release Package
      </p>
      <p
        style={{
          margin: '8px 0 0',
          color: mutedInk,
          fontSize: typography.size.caption,
          lineHeight: '36px',
          fontVariantNumeric: 'tabular-nums',
          opacity: progress(2.4, 3.1),
        }}
      >
        488,308 bytes · 15 files
      </p>
      <ul
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 46,
          margin: '39px 0 0',
          padding: 0,
          listStyle: 'none',
          fontSize: 25,
          fontWeight: typography.weight.bold,
          letterSpacing: '0.06em',
          lineHeight: '34px',
        }}
      >
        {stats.map(({label, start, end}) => (
          <li key={label} style={{opacity: progress(start, end)}}>{label}</li>
        ))}
      </ul>
    </AbsoluteFill>
  );
}
