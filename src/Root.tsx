import {Folder} from 'remotion';
import {SoFarAwayCompositions} from './projects/sofaraway/Compositions';
import {WorkshopCompositions} from './shared/workshop/Compositions';

export function Root() {
  return (
    <>
      <Folder name="Shared">
        <WorkshopCompositions />
      </Folder>
      <Folder name="Projects">
        <Folder name="SoFarAway">
          <SoFarAwayCompositions />
        </Folder>
      </Folder>
    </>
  );
}
