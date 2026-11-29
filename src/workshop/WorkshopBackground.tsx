import {AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {z} from 'zod';
import {workshop as w, workshopLoopSeconds} from './tokens';

export const backgroundSchema = z.object({
  detail: z.number().min(0).max(1),
  motion: z.number().min(0).max(1),
});

type BackgroundProps = Partial<z.infer<typeof backgroundSchema>>;

const grid = (step: number, alpha: number) => ({
  backgroundImage: [
    `linear-gradient(to right, color-mix(in srgb, ${w.drafting} ${alpha}%, transparent) 1px, transparent 1px)`,
    `linear-gradient(to bottom, color-mix(in srgb, ${w.drafting} ${alpha}%, transparent) 1px, transparent 1px)`,
  ].join(', '),
  backgroundSize: `${step}px ${step}px`,
  backgroundPosition: '96px 84px',
});

const ruler = Array.from({length: 13}, (_, index) => index * 12);

export function WorkshopBackground({detail = 1, motion = 1}: BackgroundProps) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const loopFrames = workshopLoopSeconds * fps;
  const phase = (2 * Math.PI * (frame % loopFrames)) / loopFrames;
  // Periodic offsets keep both position and velocity continuous on the seam.
  const driftX = Math.sin(phase) * 17 * motion;
  const driftY = Math.sin(phase * 2) * 4 * motion;

  return (
    <AbsoluteFill aria-hidden="true" style={{background: w.paper, overflow: 'hidden'}}>
      <AbsoluteFill
        style={{background: 'linear-gradient(142deg, #e8ebee 0%, transparent 39%, #ffffff40 78%, #e7eaee 100%)'}}
      />
      <AbsoluteFill style={{backgroundImage: `url(${staticFile('workshop/paper-grain.png')})`}} />
      <AbsoluteFill
        style={{
          opacity: detail,
          maskImage: 'radial-gradient(ellipse at 50% 55%, transparent 20%, #000 95%)',
        }}
      >
        <AbsoluteFill style={grid(24, 10)} />
        <AbsoluteFill style={grid(144, 15)} />
      </AbsoluteFill>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        style={{position: 'absolute', inset: 0, opacity: detail, pointerEvents: 'none'}}
        fill="none"
        stroke={w.drafting}
      >
        <path
          d="M96 84h168m-168 0v150M1824 84h-124m124 0v116M96 996h120m-120 0v-100m1728 100h-142m142 0v-124"
          strokeOpacity={0.42}
        />
        <path d="M96 276v510m1728-528v508M336 84h1248M348 996h1224" strokeOpacity={0.13} />
        <path d="M144 84v168h132m1428 492h72v252M96 324h96m1584 516h48" strokeOpacity={0.25} />
        <g strokeOpacity={0.43}>
          {ruler.map((offset, index) => (
            <path key={offset} d={`M${120 + offset} 84v${index % 4 === 0 ? 11 : 5}m${1680 - 2 * offset} 902v${index % 4 === 0 ? 11 : 5}`} />
          ))}
          <path d="M84 84h24m-12-12v24m1716-12h24m-12-12v24M84 996h24m-12-12v24m1716-12h24m-12-12v24" />
        </g>
        <g transform={`translate(${driftX} ${driftY})`} strokeOpacity={0.26}>
          <path d="M1330 84v114h398m-451-44h367l84 44" />
          <path d="M1330 154h104m44 44h112" strokeDasharray="4 8" />
          <circle cx="1330" cy="154" r="5" fill={w.paper} />
          <path d="M1728 190v16m-8-8h16" />
        </g>
        <g transform={`translate(${-driftX * 0.64} ${-driftY})`} strokeOpacity={0.25}>
          <path d="M155 920h352l85-85h96m-462 61h257l59-61" />
          <path d="M226 920v76m281-76v76M592 835v85h50" strokeDasharray="4 8" />
          <circle cx="507" cy="920" r="5" fill={w.paper} />
        </g>
      </svg>
    </AbsoluteFill>
  );
}
