import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {easeOutProgress} from '../../shared/animation';
import {typography} from '../../shared/typography/tokens';

const ink = '#f4f0e9';
const mutedInk = '#c6c7ca';

const modes = [
  {
    title: '标准模式',
    english: 'STANDARD',
    description: '挑战更高分数',
    start: 0,
    end: 0.76,
    glyph: <path d="M15 59a26 26 0 1 1 50 0M23 43l5 5m12-15v5m17 5-5 5M36 57l14-17m-11 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z" />,
  },
  {
    title: '观光模式',
    english: 'SIGHTSEEING',
    description: '欣赏沿途风景',
    start: 0.53,
    end: 1.33,
    glyph: <path d="m11 58 23-34 14 21 8-12 14 25H11Zm15-22 8 4 8-4m6 9 9 13" />,
  },
  {
    title: '自动演示',
    english: 'SHOWCASE',
    description: '沉浸式自动飞行',
    start: 1.11,
    end: 2,
    glyph: <path d="M40 13c4 5 6 10 6 16v7l20 12v7l-20-6v9l6 6v4l-12-4-12 4v-4l6-6v-9l-20 6v-7l20-12v-7c0-6 2-11 6-16Z" />,
  },
] as const;

export function GameModesOverlay() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const time = frame / fps;

  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 255, color: ink, fontFamily: typography.family.sans}}>
      <ul
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          width: 1320,
          margin: 0,
          padding: 0,
          listStyle: 'none',
          textAlign: 'center',
        }}
      >
        {modes.map(({title, english, description, start, end, glyph}) => {
          const progress = easeOutProgress(time, start, end);

          return (
            <li
              key={english}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                opacity: progress,
                transform: `translateY(${16 * (1 - progress)}px)`,
              }}
            >
              <svg
                aria-hidden="true"
                width={112}
                height={112}
                viewBox="0 0 80 80"
                fill="none"
                stroke="currentColor"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {glyph}
              </svg>
              <h2
                lang="zh-CN"
                style={{
                  margin: '25px 0 0',
                  fontFamily: typography.family.chinese,
                  fontSize: 54,
                  fontWeight: typography.weight.bold,
                  lineHeight: '68px',
                }}
              >
                {title}
              </h2>
              <p
                lang="en"
                style={{
                  margin: '11px 0 0',
                  fontSize: typography.size.caption,
                  fontWeight: typography.weight.bold,
                  lineHeight: '34px',
                  letterSpacing: '0.1em',
                }}
              >
                {english}
              </p>
              <p
                lang="zh-CN"
                style={{
                  margin: '22px 0 0',
                  color: mutedInk,
                  fontFamily: typography.family.chinese,
                  fontSize: typography.size.caption,
                  lineHeight: '42px',
                }}
              >
                {description}
              </p>
            </li>
          );
        })}
      </ul>
    </AbsoluteFill>
  );
}
