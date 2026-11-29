import {Composition} from 'remotion';
import video from '../../shared/video.json';
import {HelloRunOverlay} from './HelloRunOverlay';
import catalog from './catalog.json';

export function SoFarAwayCompositions() {
  return (
    <Composition
      id={catalog.helloRunOverlay.id}
      component={HelloRunOverlay}
      {...video}
      durationInFrames={catalog.helloRunOverlay.durationInSeconds * video.fps}
    />
  );
}
