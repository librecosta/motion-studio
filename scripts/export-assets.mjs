import {spawnSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const cli = fileURLToPath(new URL('./remotion-cli.js', import.meta.resolve('@remotion/cli/package.json')));
const preset = process.argv[2];
const extraFlags = process.argv.slice(3);

if (preset !== 'preview' && preset !== 'assets') {
  console.error('Usage: node scripts/export-assets.mjs <preview|assets>');
  process.exit(1);
}

const clips = [
  {id: 'WorkshopBackground', name: 'M01-workshop-background', scale: 2},
  {id: 'MediaFrame', name: 'M02-media-frame', scale: 1},
  {id: 'ComparisonLayout', name: 'M03-comparison-layout', scale: 1},
  {id: 'EditorialTitleCard', name: 'M04-editorial-title-card', scale: 1},
];

mkdirSync(new URL(`../out/${preset}/`, import.meta.url), {recursive: true});

for (const clip of clips) {
  const output = `out/${preset}/${clip.name}.mp4`;
  console.log(`\n${clip.id} → ${output}`);
  const result = spawnSync(process.execPath, [
    cli, 'render', 'src/index.ts', clip.id, output,
    '--codec=h264',
    `--scale=${preset === 'preview' ? 0.5 : clip.scale}`,
    `--crf=${preset === 'preview' ? 21 : 17}`,
    '--x264-preset=fast',
    ...extraFlags,
  ], {cwd: root, stdio: 'inherit'});

  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
