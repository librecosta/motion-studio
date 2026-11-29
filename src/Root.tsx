import {Composition} from 'remotion';
import catalog from './workshop/catalog.json';
import {SoftGridMotion, softGridDefaultSpacing, softGridSchema, softGridThemes} from './workshop/SoftGridMotion';
import {WorkshopBackground, backgroundSchema, patterns, themes} from './workshop/WorkshopBackground';

export function Root() {
  return (
    <>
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
