import type {CSSProperties} from 'react';
import {Img, OffthreadVideo, staticFile, useVideoConfig} from 'remotion';
import {z} from 'zod';
import {workshop as w} from './tokens';

export const mediaSourceSchema = z.object({
  src: z.string().trim().min(1),
  kind: z.enum(['image', 'video']),
  fit: z.enum(['contain', 'cover']),
  startSeconds: z.number().min(0),
});

export type MediaSource = z.infer<typeof mediaSourceSchema>;

const mediaStyle: CSSProperties = {
  display: 'block',
  width: '100%',
  height: '100%',
  objectPosition: 'center',
};

export function MediaFrame({media}: {media: MediaSource}) {
  const {fps} = useVideoConfig();
  const src = staticFile(media.src);
  const style = {...mediaStyle, objectFit: media.fit};

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        padding: 12,
        boxSizing: 'border-box',
        background: w.mat,
        border: `1px solid ${w.rule}`,
        boxShadow: '0 8px 24px rgb(36 40 46 / 6%), 0 2px 3px rgb(36 40 46 / 5%)',
      }}
    >
      <div style={{width: '100%', height: '100%', overflow: 'hidden', background: w.opening}}>
        {media.kind === 'video' ? (
          <OffthreadVideo src={src} style={style} trimBefore={Math.round(media.startSeconds * fps)} muted />
        ) : (
          <Img src={src} style={style} alt="" />
        )}
      </div>
    </div>
  );
}
