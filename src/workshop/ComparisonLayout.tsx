import {MediaFrame, type MediaSource} from './MediaFrame';
import {workshop as w} from './tokens';

export type ComparisonPanel = {
  title: string;
  caption: string;
  media: MediaSource;
};

type ComparisonLayoutProps = {
  left: ComparisonPanel;
  right: ComparisonPanel;
  leftShare: number;
};

export function ComparisonLayout({left, right, leftShare}: ComparisonLayoutProps) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `minmax(0, ${leftShare}fr) minmax(0, ${1 - leftShare}fr)`,
        gridTemplateRows: 'auto minmax(0, 1fr) auto',
        columnGap: 48,
        rowGap: 18,
        minHeight: 0,
      }}
    >
      {[
        {side: 'left', panel: left},
        {side: 'right', panel: right},
      ].map(({side, panel}) => (
        <section
          key={side}
          style={{display: 'grid', gridTemplateRows: 'subgrid', gridRow: 'span 3', minWidth: 0}}
        >
          <h2 style={{margin: 0, color: w.ink, fontSize: 28, fontWeight: 580, overflowWrap: 'anywhere'}}>
            {panel.title}
          </h2>
          <MediaFrame media={panel.media} />
          <p style={{margin: 0, color: w.secondary, fontSize: 23, lineHeight: 1.45, overflowWrap: 'anywhere'}}>
            {panel.caption}
          </p>
        </section>
      ))}
    </div>
  );
}
