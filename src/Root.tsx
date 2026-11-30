import {Composition, Folder} from 'remotion';
import {SoFarAwayCompositions} from './projects/sofaraway/Compositions';
import {LibreCostaStudioIdent, studioIdentSchema} from './shared/brand/LibreCostaStudioIdent';
import studioIdent from './shared/brand/catalog.json';
import video from './shared/video.json';
import {WorkshopCompositions} from './shared/workshop/Compositions';

export function Root() {
  return (
    <>
      <Folder name="Shared">
        <WorkshopCompositions />
        <Folder name="Brand">
          <Composition
            id={studioIdent.id}
            component={LibreCostaStudioIdent}
            {...video}
            durationInFrames={studioIdent.durationInSeconds * video.fps}
            schema={studioIdentSchema}
            defaultProps={{theme: 'dark', transparent: false, showTagline: true}}
          />
        </Folder>
      </Folder>
      <Folder name="Projects">
        <Folder name="SoFarAway">
          <SoFarAwayCompositions />
        </Folder>
      </Folder>
    </>
  );
}
