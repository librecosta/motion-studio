import '@fontsource-variable/inter';
import '@fontsource-variable/noto-sans-sc';
import {Composition} from 'remotion';
import {workshopLoopSeconds, video} from './workshop/tokens';
import {WorkshopBackground, backgroundSchema} from './workshop/WorkshopBackground';
import {
  ComparisonBoard,
  EditorialChapter,
  MediaStudy,
  comparisonDefaults,
  comparisonSchema,
  mediaStudyDefaults,
  mediaStudySchema,
  chapterDefaults,
  chapterSchema,
} from './sofaraway/compositions';

export function Root() {
  return (
    <>
      <Composition
        {...video}
        id="WorkshopBackground"
        component={WorkshopBackground}
        durationInFrames={workshopLoopSeconds * video.fps}
        schema={backgroundSchema}
        defaultProps={{detail: 1, motion: 1}}
      />
      <Composition
        {...video}
        id="MediaFrame"
        component={MediaStudy}
        durationInFrames={8 * video.fps}
        schema={mediaStudySchema}
        defaultProps={mediaStudyDefaults}
        calculateMetadata={({props}) => ({durationInFrames: Math.round(props.durationSeconds * video.fps)})}
      />
      <Composition
        {...video}
        id="ComparisonLayout"
        component={ComparisonBoard}
        durationInFrames={8 * video.fps}
        schema={comparisonSchema}
        defaultProps={comparisonDefaults}
        calculateMetadata={({props}) => ({durationInFrames: Math.round(props.durationSeconds * video.fps)})}
      />
      <Composition
        {...video}
        id="EditorialTitleCard"
        component={EditorialChapter}
        durationInFrames={5 * video.fps}
        schema={chapterSchema}
        defaultProps={chapterDefaults}
      />
    </>
  );
}
