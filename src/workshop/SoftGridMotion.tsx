import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {z} from 'zod';
import catalog from './catalog.json';

export const softGridThemes = Object.keys(catalog.softGrid.backgrounds) as (keyof typeof catalog.softGrid.backgrounds)[];
export const softGridDefaultSpacing = 128;

export const softGridSchema = z.object({
  theme: z.enum(softGridThemes),
  spacing: z.number().int().positive(),
});

type SoftGridMotionProps = z.infer<typeof softGridSchema>;

function axisPositions(length: number, spacing: number, offset: number) {
  // Include one extra line so the lattice covers both edges throughout the cycle.
  return Array.from({length: Math.ceil(length / spacing) + 1}, (_, index) => index * spacing + offset);
}

export function SoftGridMotion({theme, spacing}: SoftGridMotionProps) {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const loopFrames = catalog.video.durationInFrames;
  const offset = ((frame % loopFrames) / loopFrames - 0.5) * spacing;
  const gridPath = [
    ...axisPositions(width, spacing, offset).map((x) => `M${x} 0V${height}`),
    ...axisPositions(height, spacing, offset).map((y) => `M0 ${y}H${width}`),
  ].join(' ');

  return (
    <AbsoluteFill aria-hidden="true" style={{backgroundColor: catalog.softGrid.backgrounds[theme]}}>
      <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
        <path d={gridPath} fill="none" stroke={theme === 'Light' ? '#000' : '#fff'} strokeWidth="1" opacity={0.05} />
      </svg>
    </AbsoluteFill>
  );
}
