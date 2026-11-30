import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {z} from 'zod';
import {clampExtrapolation, easeOutProgress} from '../animation';
import {typography} from '../typography/tokens';

const themes = {
  dark: {background: '#0d0f12', ink: '#f2f0eb', tagline: '#a3a5aa'},
  light: {background: '#ffffff', ink: '#30343a', tagline: '#686d74'},
} as const;

export const studioIdentSchema = z.object({
  theme: z.enum(['dark', 'light']).describe('透明模式也沿用所选主题的前景颜色'),
  transparent: z.boolean().describe('关闭背景填色，保留品牌标识的 Alpha'),
  showTagline: z.boolean().describe('显示品牌标语'),
});

const brand = 'shared/brand';
const inkFilter = 'librecosta-studio-ident-ink';
const feather = 36;

export function LibreCostaStudioIdent({theme, transparent, showTagline}: z.infer<typeof studioIdentSchema>) {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const time = frame / fps;
  const palette = themes[theme];
  const edge = interpolate(time, [0.15, 1.3], [0, 100 + feather], {
    ...clampExtrapolation,
    easing: Easing.inOut(Easing.quad),
  });
  const wordmark = easeOutProgress(time, 1.05, 1.75);
  const tagline = easeOutProgress(time, 1.65, 2.25);
  const exit = interpolate(frame, [Math.round(4.5 * fps), durationInFrames - 1], [1, 0], clampExtrapolation);
  const recolor = `url(#${inkFilter})`;

  return (
    <AbsoluteFill style={{backgroundColor: transparent ? 'transparent' : palette.background}}>
      <svg aria-hidden="true" width={0} height={0} style={{position: 'absolute'}}>
        <defs>
          <filter id={inkFilter} colorInterpolationFilters="sRGB">
            <feFlood floodColor={palette.ink} result="ink" />
            <feComposite in="ink" in2="SourceAlpha" operator="in" />
          </filter>
        </defs>
      </svg>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 330, opacity: exit}}>
        <div style={{maskImage: `linear-gradient(90deg, #000 ${edge - feather}%, transparent ${edge}%)`}}>
          <Img
            src={staticFile(`${brand}/librecosta-monochrome-cutout.svg`)}
            alt=""
            style={{display: 'block', width: 238, height: 'auto', filter: recolor}}
          />
        </div>
        <Img
          src={staticFile(`${brand}/librecosta-wordmark.png`)}
          alt="LibreCosta"
          style={{
            display: 'block',
            width: 336,
            height: 'auto',
            marginTop: 50,
            filter: recolor,
            opacity: wordmark,
            transform: `translateY(${8 * (1 - wordmark)}px)`,
          }}
        />
        {showTagline && (
          <p
            lang="en"
            style={{
              position: 'absolute',
              top: 720,
              margin: 0,
              color: palette.tagline,
              fontFamily: typography.family.sans,
              fontSize: typography.size.caption,
              fontWeight: typography.weight.regular,
              lineHeight: '38px',
              whiteSpace: 'nowrap',
              opacity: tagline,
            }}
          >
            Independent software, Thoughtfully built.
          </p>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
