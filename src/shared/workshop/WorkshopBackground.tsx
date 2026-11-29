import type {CSSProperties} from 'react';
import {AbsoluteFill} from 'remotion';
import {z} from 'zod';
import video from '../video.json';
import catalog from './catalog.json';

export const patterns = Object.keys(catalog.patterns) as (keyof typeof catalog.patterns)[];
export const themes = Object.keys(catalog.themes) as (keyof typeof catalog.themes)[];

export const backgroundSchema = z.object({
  pattern: z.enum(patterns),
  theme: z.enum(themes),
});

type BackgroundProps = z.infer<typeof backgroundSchema>;
type Palette = (typeof catalog.themes)[BackgroundProps['theme']];

function svgTile(size: number, markup: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">${markup}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function patternStyle(pattern: BackgroundProps['pattern'], palette: Palette): CSSProperties {
  if (pattern === 'EngineeringGrid') {
    // Match the Blueprint grid geometry and keep thin minor lines visible at half scale.
    return {
      backgroundImage: svgTile(100, `
        <path d="M19.5 0V100 M39.5 0V100 M59.5 0V100 M79.5 0V100 M0 19.5H100 M0 39.5H100 M0 59.5H100 M0 79.5H100" stroke="${palette.grid}"/>
        <path d="M99 0V100 M0 99H100" stroke="${palette.major}" stroke-width="2"/>
      `),
      backgroundSize: '100px 100px',
    };
  }

  if (pattern === 'DotGrid') {
    return {
      backgroundImage: svgTile(26, `<circle cx="13" cy="13" r="1.6" fill="${palette.dot}"/>`),
      backgroundSize: '26px 26px',
    };
  }

  // LibreCosta website tile and lattice origin, with stroke colors adapted for video.
  return {
    backgroundImage: svgTile(104, `
      <path d="M.5 0V104 M26.5 0V104 M52.5 0V104 M78.5 0V104 M0 .5H104 M0 26.5H104 M0 52.5H104 M0 78.5H104" stroke="${palette.grid}"/>
      <path d="M18.5 78.5h16m-8-8v16" stroke="${palette.cross}"/>
    `),
    backgroundPosition: '9px 7px',
    backgroundSize: '104px 104px',
  };
}

const {width, height} = video;
const cornerInset = {x: 146, y: 114};
const cornerAnchors = [
  {x: cornerInset.x, y: cornerInset.y, sx: 1, sy: 1},
  {x: width - cornerInset.x, y: cornerInset.y, sx: -1, sy: 1},
  {x: cornerInset.x, y: height - cornerInset.y, sx: 1, sy: -1},
  {x: width - cornerInset.x, y: height - cornerInset.y, sx: -1, sy: -1},
];

function CornerMarks({color}: {color: string}) {
  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round">
      {cornerAnchors.map(({x, y, sx, sy}) => (
        // Fold the website’s StudioProfileMark around the diamond center (44, 42).
        <path
          key={`${x}-${y}`}
          transform={`translate(${x} ${y}) scale(${sx} ${sy}) translate(-44 -42)`}
          d="M0 42H36 M52 42H220 M44 0V34 M44 50V120 M44 34L52 42L44 50L36 42Z"
        />
      ))}
    </svg>
  );
}

export function WorkshopBackground({pattern, theme}: BackgroundProps) {
  const palette = catalog.themes[theme];

  return (
    <AbsoluteFill aria-hidden="true" style={{backgroundColor: palette.canvas, ...patternStyle(pattern, palette)}}>
      {pattern === 'CornerMarks' && <CornerMarks color={palette.corner} />}
    </AbsoluteFill>
  );
}
