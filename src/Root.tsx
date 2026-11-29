import {Composition} from 'remotion';
import {HelloRunOverlay} from './hellorun/HelloRunOverlay';
import catalog from './workshop/catalog.json';
import {SoftGridMotion, softGridDefaultSpacing, softGridSchema, softGridThemes} from './workshop/SoftGridMotion';
import {WorkshopBackground, backgroundSchema, patterns, themes} from './workshop/WorkshopBackground';

export function Root() {
  const {width, height, fps} = catalog.video;

  return (
    <>
      <Composition
        id="HelloRunOverlay"
        component={HelloRunOverlay}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={5 * fps}
      />
      {softGridThemes.map((theme) => (
        <Composition
          key={theme}
          id={`${catalog.softGrid.id}${theme}`}
          {...catalog.video}
          component={SoftGridMotion}
          schema={softGridSchema}
          defaultProps={{theme, spacing: softGridDefaultSpacing}}
        />
      ))}
      {patterns.flatMap((pattern) => themes.map((theme) => (
        <Composition
          key={`${pattern}${theme}`}
          id={`Workshop${pattern}${theme}`}
          {...catalog.video}
          component={WorkshopBackground}
          schema={backgroundSchema}
          defaultProps={{pattern, theme}}
        />
      )))}
    </>
  );
}
