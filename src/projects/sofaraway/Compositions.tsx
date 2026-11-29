import {Composition} from 'remotion';
import video from '../../shared/video.json';
import {AiAssistedDevelopmentOverlay} from './AiAssistedDevelopmentOverlay';
import {HelloRunOverlay} from './HelloRunOverlay';
import {ToyReleasePackageOverlay} from './ToyReleasePackageOverlay';
import catalog from './catalog.json';

export function SoFarAwayCompositions() {
  return (
    <>
      <Composition
        id={catalog.helloRunOverlay.id}
        component={HelloRunOverlay}
        {...video}
        durationInFrames={catalog.helloRunOverlay.durationInSeconds * video.fps}
      />
      <Composition
        id={catalog.aiAssistedDevelopmentOverlay.id}
        component={AiAssistedDevelopmentOverlay}
        {...video}
        durationInFrames={catalog.aiAssistedDevelopmentOverlay.durationInSeconds * video.fps}
      />
      <Composition
        id={catalog.toyReleasePackageOverlay.id}
        component={ToyReleasePackageOverlay}
        {...video}
        durationInFrames={catalog.toyReleasePackageOverlay.durationInSeconds * video.fps}
      />
    </>
  );
}
