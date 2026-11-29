import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {clampExtrapolation, easeOutProgress} from '../../shared/animation';
import {typography} from '../../shared/typography/tokens';

const ink = '#f4f0e9';
const markDirectory = 'local/sofaraway/ai-marks';

export function AiAssistedDevelopmentOverlay() {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const time = frame / fps;
  const deepSeek = easeOutProgress(time, 0, 0.9);
  const plus = easeOutProgress(time, 0.9, 1.6);
  const openAi = easeOutProgress(time, 1.6, 2.5);
  const caption = easeOutProgress(time, 2.5, 3.2);
  const duration = durationInFrames / fps;
  const fadeOut = interpolate(time, [duration - 0.2, duration - 1 / fps], [1, 0], clampExtrapolation);

  return (
    <AbsoluteFill
      style={{paddingTop: 260, alignItems: 'center', color: ink, fontFamily: typography.family.sans, opacity: fadeOut}}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '240px 84px 240px',
          columnGap: 50,
          height: 212,
          placeItems: 'center',
        }}
      >
        <Img
          src={staticFile(`${markDirectory}/deepseek.svg`)}
          alt="DeepSeek"
          style={{width: 232, height: 174, objectFit: 'contain', opacity: deepSeek, transform: `translateY(${12 * (1 - deepSeek)}px)`}}
        />
        <div aria-hidden="true" style={{position: 'relative', width: 58, height: 58, opacity: plus}}>
          <div style={{position: 'absolute', left: 0, top: 23, width: 58, height: 12, backgroundColor: ink}} />
          <div style={{position: 'absolute', left: 23, top: 0, width: 12, height: 58, backgroundColor: ink}} />
        </div>
        <div style={{position: 'relative', width: 240, height: 212}}>
          {/* The original Blossom SVG includes its clear space. */}
          <Img
            src={staticFile(`${markDirectory}/openai-blossom.svg`)}
            alt="OpenAI GPT"
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 326,
              height: 326,
              opacity: openAi,
              transform: `translate(-50%, calc(-50% + ${12 * (1 - openAi)}px))`,
            }}
          />
        </div>
      </div>
      <p
        style={{
          margin: '44px 0 0',
          fontSize: typography.size.body,
          fontWeight: typography.weight.regular,
          lineHeight: '54px',
          opacity: caption,
        }}
      >
        AI-Assisted Development
      </p>
    </AbsoluteFill>
  );
}
