import '@fontsource/chakra-petch/latin-700.css';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {z} from 'zod';
import {clampExtrapolation, easeOutProgress} from '../../shared/animation';
import {typography} from '../../shared/typography/tokens';

const ink = '#f4f0e9';
const secondaryInk = '#d0cfcc';
const eyebrow = {
  margin: 0,
  color: secondaryInk,
  fontSize: typography.size.caption,
  lineHeight: '36px',
  letterSpacing: '0.2em',
} as const;

export const projectClosingSchema = z.object({
  openSourceAt: z.number().min(1).max(19).describe('开源幕开始时间（秒）'),
  playAt: z.number().min(2).max(20).describe('游玩入口幕开始时间（秒）'),
}).refine(({openSourceAt, playAt}) => playAt >= openSourceAt + 1, {
  path: ['playAt'],
  message: '从开源幕到游玩入口幕至少间隔 1 秒',
});

function Identity() {
  return (
    <>
      <p lang="en" style={eyebrow}>MUSIC IN MOTION</p>
      <h1
        lang="en"
        style={{
          margin: '15px 0 0',
          fontFamily: '"Chakra Petch", sans-serif',
          fontSize: 144,
          fontWeight: typography.weight.bold,
          lineHeight: '154px',
          letterSpacing: '0.045em',
          WebkitTextStrokeWidth: 3,
        }}
      >
        SOFARAWAY
      </h1>
      <p lang="zh-CN" style={{margin: '19px 0 0', fontSize: 44, lineHeight: '62px', letterSpacing: '0.025em'}}>
        一场由代码构筑的音乐飞行
      </p>
      <p lang="en" style={{margin: '23px 0 0', color: secondaryInk, fontSize: typography.size.caption, lineHeight: '38px'}}>
        Created by LibreCosta
      </p>
    </>
  );
}

function OpenSource() {
  return (
    <>
      <p lang="en" style={eyebrow}>OPEN SOURCE</p>
      <h1
        lang="en"
        style={{margin: '17px 0 0', fontSize: 113, fontWeight: typography.weight.bold, lineHeight: '128px', letterSpacing: '-0.045em'}}
      >
        BSD 3-Clause
      </h1>
      <p lang="zh-CN" style={{margin: '20px 0 0', fontSize: typography.size.body, lineHeight: '58px'}}>
        自由学习 · 修改 · 再创作
      </p>
      <div style={{display: 'flex', alignItems: 'center', gap: 15, marginTop: 36, fontSize: 32, lineHeight: '44px'}}>
        <Img src={staticFile('local/sofaraway/closing/github-mark.svg')} alt="GitHub" width={37} height={37} style={{objectFit: 'contain'}} />
        <span lang="en">github.com/librecosta/sofaraway</span>
      </div>
    </>
  );
}

const entries = [
  {
    title: '浏览器游玩',
    titleLang: 'zh-CN',
    detail: 'sofaraway.librecosta.cn',
    detailLang: 'en',
    icon: <><rect x={9} y={14} width={62} height={48} rx={3} /><path d="M9 26h62m-53-6h1m6 0h1m6 0h1" /></>,
  },
  {
    title: 'Bilibili Toy',
    titleLang: 'en',
    detail: '通过视频关联小工具进入',
    detailLang: 'zh-CN',
    icon: <path d="M26 24h28c9 0 15 5 17 14l4 14c3 11-6 14-12 8L52 49H28L17 60C11 66 2 63 5 52l4-14c2-9 8-14 17-14Zm-3 7v12m-6-6h12m27-3h.1m8 7h.1" />,
  },
] as const;

function Play() {
  return (
    <>
      <h1 lang="en" style={{...eyebrow, color: ink, fontSize: typography.size.label, lineHeight: '48px'}}>
        FREE TO PLAY
      </h1>
      <ul style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 104, width: 1060, margin: '50px 0 0', padding: 0, listStyle: 'none'}}>
        {entries.map(({title, titleLang, detail, detailLang, icon}) => (
          <li key={title} style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <svg aria-hidden="true" width={83} height={83} viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
              {icon}
            </svg>
            <h2 lang={titleLang} style={{margin: '22px 0 0', fontSize: 45, lineHeight: '60px', fontWeight: typography.weight.bold}}>
              {title}
            </h2>
            <p lang={detailLang} style={{margin: '9px 0 0', color: secondaryInk, fontSize: 30, lineHeight: '44px'}}>
              {detail}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}

const scenes = [Identity, OpenSource, Play] as const;

export function ProjectClosingOverlay({openSourceAt, playAt}: z.infer<typeof projectClosingSchema>) {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const cuts = [0, Math.round(openSourceAt * fps), Math.round(playAt * fps), durationInFrames] as const;
  const stage = frame < cuts[1] ? 0 : frame < cuts[2] ? 1 : 2;
  const entered = easeOutProgress((frame - cuts[stage]) / fps, 0, 0.62);
  const stageEnd = cuts[stage + 1];
  const fadeFrames = Math.round((stage === 2 ? 0.5 : 0.4) * fps);
  const visible = interpolate(frame, [stageEnd - fadeFrames, stageEnd - 1], [1, 0], clampExtrapolation);
  const Scene = scenes[stage];

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        textAlign: 'center',
        paddingTop: 250,
        color: ink,
        fontFamily: typography.family.sans,
        paintOrder: 'stroke fill',
        // A narrow dark edge keeps the lettering legible over ORBIT's bright gates.
        WebkitTextStroke: '2px rgba(15, 17, 22, 0.8)',
      }}
    >
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: entered * visible, transform: `translateY(${12 * (1 - entered)}px)`}}>
        <Scene />
      </div>
    </AbsoluteFill>
  );
}
