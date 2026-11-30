import {spawnSync} from 'node:child_process';
import {mkdirSync, mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import sofaraway from '../src/projects/sofaraway/catalog.json' with {type: 'json'};
import brandIdent from '../src/shared/brand/catalog.json' with {type: 'json'};
import video from '../src/shared/video.json' with {type: 'json'};
import workshop from '../src/shared/workshop/catalog.json' with {type: 'json'};

const root = fileURLToPath(new URL('../', import.meta.url));
const [preset, ...flags] = process.argv.slice(2);
const usage = 'Usage: npm run <preview|export:assets> -- <scope> [Remotion flags]\n'
  + 'Scope: --shared | --project=sofaraway | --composition=<ID> | --soft-grid';

if (flags.includes('--help')) {
  console.log(usage);
  process.exit(0);
}

const selectors = flags.filter((flag) => /^--(?:shared|project|composition|soft-grid)(?:=|$)/.test(flag));
if ((preset !== 'preview' && preset !== 'assets') || selectors.length !== 1) {
  console.error(usage);
  process.exit(1);
}

const [scope] = selectors;
const renderFlags = flags.filter((flag) => flag !== scope);
const {durationInFrames, patterns, themes, softGrid} = workshop;
const sharedCompositions = [
  ...Object.entries(patterns).flatMap(([pattern, slug]) =>
    Object.keys(themes).map((theme) => ({
      id: `Workshop${pattern}${theme}`,
      slug: `${slug}-${theme.toLowerCase()}`,
      kind: 'static',
    })),
  ),
  ...Object.keys(softGrid.backgrounds).map((theme) => ({
    id: `${softGrid.id}${theme}`,
    slug: `${softGrid.slug}-${theme.toLowerCase()}`,
    kind: 'soft-grid',
  })),
];
const selectedProject = Object.values(sofaraway).filter(({id}) =>
  scope === '--project=sofaraway' || scope === `--composition=${id}`,
);
const selectedShared = sharedCompositions.filter(({id, kind}) =>
  scope === '--shared' || scope === `--composition=${id}` || (scope === '--soft-grid' && kind === 'soft-grid'),
);
const selectedBrandIdent = scope === '--shared' || scope === `--composition=${brandIdent.id}`;

if (selectedProject.length === 0 && selectedShared.length === 0 && !selectedBrandIdent) {
  console.error(`Unknown export scope ${scope}\n${usage}`);
  process.exit(1);
}

const cli = fileURLToPath(new URL('./remotion-cli.js', import.meta.resolve('@remotion/cli/package.json')));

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

const outDir = selectedProject.length > 0 ? 'out/sofaraway' : `out/shared/${preset}`;
const preview = preset === 'preview';
const scale = preview ? '0.5' : '2';
const crf = preview ? '18' : '14';

if (selectedProject.length > 0 || selectedShared.length > 0) {
  mkdirSync(join(root, outDir), {recursive: true});
}
const bundleDir = mkdtempSync(join(tmpdir(), 'motion-studio-'));

function exportBrandIdent() {
  const brandDir = 'out/shared/brand';
  const stem = `${brandDir}/${brandIdent.slug}`;
  const resolution = preview ? '1080p' : '4k';
  const pictureFlags = ['--image-format=png', '--color-space=bt709', '--muted'];
  // Preset filenames describe fixed variants and formats. Keep execution options such as concurrency.
  const presetFlags = new Set([
    '--props', '--codec', '--pixel-format', '--prores-profile', '--image-format', '--color-space',
    '--scale', '--width', '--height', '--fps', '--duration', '--frame', '--frames', '--every-nth-frame',
    '--sequence', '--no-sequence', '--crf', '--video-bitrate', '--muted', '--no-muted',
    '--enforce-audio-track', '--no-enforce-audio-track',
  ]);
  const brandFlags = renderFlags.filter((flag, index) =>
    !presetFlags.has(flag.split('=', 1)[0]) && (flag.startsWith('-') || !presetFlags.has(renderFlags[index - 1])),
  );

  mkdirSync(join(root, brandDir), {recursive: true});
  for (const theme of ['dark', 'light']) {
    const propsFile = join(bundleDir, `ident-${theme}.json`);
    writeFileSync(propsFile, JSON.stringify({theme, transparent: false, showTagline: true}));
    const props = `--props=${propsFile}`;
    const clip = `${stem}-${theme}-${resolution}.mp4`;
    console.log(`\n${brandIdent.id} → ${clip}`);
    runCli('render', bundleDir, brandIdent.id, clip,
      '--codec=h264', '--pixel-format=yuv420p', `--scale=${preview ? 1 : 2}`, `--crf=${preview ? 18 : 12}`,
      ...pictureFlags, props, ...brandFlags,
    );
    if (preview) continue;

    const still = `${stem}-${theme}.png`;
    const foreground = theme === 'dark' ? 'light' : 'dark';
    const alphaPropsFile = join(bundleDir, `ident-${theme}-transparent.json`);
    writeFileSync(alphaPropsFile, JSON.stringify({theme, transparent: true, showTagline: true}));
    const alphaClip = `${stem}-transparent-${foreground}.mov`;
    console.log(`\n${brandIdent.id} → ${still}, ${alphaClip}`);
    runCli('still', bundleDir, brandIdent.id, still,
      `--frame=${brandIdent.stillFrame}`, '--image-format=png', '--scale=1', props, ...brandFlags,
    );
    runCli('render', bundleDir, brandIdent.id, alphaClip,
      '--codec=prores', '--prores-profile=4444', '--pixel-format=yuva444p10le', '--scale=1',
      ...pictureFlags, `--props=${alphaPropsFile}`, ...brandFlags,
    );
  }
}

try {
  runCli('bundle', 'src/index.ts', `--out-dir=${bundleDir}`, '--disable-git-source');

  for (const {id, slug, previewSlug, stillFrame, stills = [{slug, frame: stillFrame}]} of selectedProject) {
    if (preview) {
      const clip = `${outDir}/${previewSlug}.mp4`;
      console.log(`\n${id} → ${clip}`);
      runCli('render', bundleDir, id, clip,
        '--codec=h264', '--pixel-format=yuv420p', '--image-format=png', '--color-space=bt709', '--muted', ...renderFlags,
      );
    } else {
      const clip = `${outDir}/${slug}.mov`;
      const images = stills.map(({slug: imageSlug, frame}) => ({file: `${outDir}/${imageSlug}.png`, frame}));
      console.log(`\n${id} → ${[clip, ...images.map(({file}) => file)].join(', ')}`);
      runCli('render', bundleDir, id, clip,
        '--codec=prores', '--prores-profile=4444', '--pixel-format=yuva444p10le',
        '--image-format=png', '--color-space=bt709', '--muted', ...renderFlags,
      );
      for (const {file, frame} of images) {
        runCli('still', bundleDir, id, file, `--frame=${frame}`, '--image-format=png', ...renderFlags);
      }
    }
  }

  for (const {id, slug, kind} of selectedShared) {
    const stem = `${outDir}/${slug}`;
    const clip = `${stem}.mp4`;
    if (kind === 'static') {
      const still = `${stem}.png`;

      console.log(`\n${id} → ${still}, ${clip}`);
      runCli('still', bundleDir, id, still, '--frame=0', `--scale=${scale}`, ...renderFlags);

      // Repeat the rendered still to avoid opening Chromium for identical frames.
      runCli('ffmpeg',
        '-hide_banner', '-loglevel', 'error', '-y',
        '-loop', '1', '-framerate', String(video.fps), '-i', still,
        '-frames:v', String(durationInFrames), '-an',
        '-vf', 'scale=out_color_matrix=bt709,format=yuv420p',
        '-c:v', 'libx264', '-preset', 'veryfast', '-tune', 'stillimage',
        '-crf', crf, '-threads', '4',
        '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
        '-movflags', '+faststart', clip,
      );
    } else {
      console.log(`\n${id} → ${clip}`);
      runCli('render', bundleDir, id, clip,
        // Preserve the faint one-pixel lines when the preview is rendered at half scale.
        '--codec=h264', `--scale=${scale}`, '--crf=8', '--x264-preset=fast',
        '--color-space=bt709', '--image-format=png', '--muted', ...renderFlags,
      );
    }
  }

  if (selectedBrandIdent) {
    exportBrandIdent();
  }
} finally {
  rmSync(bundleDir, {recursive: true, force: true});
}
