import {Composition} from 'remotion';
import video from '../video.json';
import {SoftGridMotion, softGridDefaultSpacing, softGridSchema, softGridThemes} from './SoftGridMotion';
import {WorkshopBackground, backgroundSchema, patterns, themes} from './WorkshopBackground';
import catalog from './catalog.json';

export function WorkshopCompositions() {
  return (
    <>
      {softGridThemes.map((theme) => (
        <Composition
          key={theme}
          id={`${catalog.softGrid.id}${theme}`}
          {...video}
          durationInFrames={catalog.durationInFrames}
          component={SoftGridMotion}
          schema={softGridSchema}
          defaultProps={{theme, spacing: softGridDefaultSpacing}}
        />
      ))}
      {patterns.flatMap((pattern) => themes.map((theme) => (
        <Composition
          key={`${pattern}${theme}`}
          id={`Workshop${pattern}${theme}`}
          {...video}
          durationInFrames={catalog.durationInFrames}
          component={WorkshopBackground}
          schema={backgroundSchema}
          defaultProps={{pattern, theme}}
        />
      )))}
    </>
  );
}
