import {Composition} from 'remotion';
import video from '../../shared/video.json';
import {AiAssistedDevelopmentOverlay} from './AiAssistedDevelopmentOverlay';
import {GameModesOverlay} from './GameModesOverlay';
import {HelloRunOverlay} from './HelloRunOverlay';
import {ProjectClosingOverlay, projectClosingSchema} from './ProjectClosingOverlay';
import {ToyFeaturesOverlay} from './ToyFeaturesOverlay';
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
      <Composition
        id={catalog.gameModesOverlay.id}
        component={GameModesOverlay}
        {...video}
        durationInFrames={catalog.gameModesOverlay.durationInSeconds * video.fps}
      />
      <Composition
        id={catalog.toyFeaturesOverlay.id}
        component={ToyFeaturesOverlay}
        {...video}
        durationInFrames={catalog.toyFeaturesOverlay.durationInSeconds * video.fps}
      />
      <Composition
        id={catalog.projectClosingOverlay.id}
        component={ProjectClosingOverlay}
        {...video}
        durationInFrames={catalog.projectClosingOverlay.durationInSeconds * video.fps}
        schema={projectClosingSchema}
        defaultProps={{openSourceAt: 9, playAt: 13}}
        calculateMetadata={({props}) => ({props: projectClosingSchema.parse(props)})}
      />
    </>
  );
}
