import {Composition} from 'remotion';
import catalog from './workshop/catalog.json';
import {WorkshopBackground, backgroundSchema, patterns, themes} from './workshop/WorkshopBackground';

export function Root() {
  return (
    <>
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
