import {spawnSync} from 'node:child_process';
import {mkdirSync, mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import catalog from '../src/workshop/catalog.json' with {type: 'json'};

const root = fileURLToPath(new URL('../', import.meta.url));
const cli = fileURLToPath(new URL('./remotion-cli.js', import.meta.resolve('@remotion/cli/package.json')));
const [preset, ...stillFlags] = process.argv.slice(2);

if (preset !== 'preview' && preset !== 'assets') {
  console.error('Usage: node scripts/export-assets.mjs <preview|assets> [Remotion still flags]');
  process.exit(1);
}

function runCli(command, ...args) {
  const result = spawnSync(process.execPath, [cli, command, ...args], {
    cwd: root,
    stdio: 'inherit',
  });

  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`Remotion ${command} exited with ${result.status ?? result.signal}`);
  }
}

const {video, patterns, themes} = catalog;
const outDir = `out/${preset}`;
const preview = preset === 'preview';
const scale = preview ? '0.5' : '2';
const crf = preview ? '18' : '14';

mkdirSync(join(root, outDir), {recursive: true});
const bundleDir = mkdtempSync(join(tmpdir(), 'motion-studio-'));

try {
  runCli('bundle', 'src/index.ts', `--out-dir=${bundleDir}`, '--disable-git-source');

  for (const [pattern, slug] of Object.entries(patterns)) {
    for (const theme of Object.keys(themes)) {
      const id = `Workshop${pattern}${theme}`;
      const stem = `${outDir}/${slug}-${theme.toLowerCase()}`;
      const still = `${stem}.png`;
      const clip = `${stem}.mp4`;

      console.log(`\n${id} → ${still}, ${clip}`);
      runCli('still', bundleDir, id, still, '--frame=0', `--scale=${scale}`, ...stillFlags);

      // Repeat the rendered still to avoid opening Chromium for identical frames.
      runCli('ffmpeg',
        '-hide_banner', '-loglevel', 'error', '-y',
        '-loop', '1', '-framerate', String(video.fps), '-i', still,
        '-frames:v', String(video.durationInFrames),
        '-vf', 'scale=out_color_matrix=bt709,format=yuv420p',
        '-c:v', 'libx264', '-preset', 'veryfast', '-tune', 'stillimage',
        '-crf', crf, '-threads', '4',
        '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
        '-movflags', '+faststart', clip,
      );
    }
  }
} finally {
  rmSync(bundleDir, {recursive: true, force: true});
}
