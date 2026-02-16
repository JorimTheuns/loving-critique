import { useCallback, useState } from 'react';
import { CELLS, LOVE_LABELS } from '../data/cells';

interface ChartScreenProps {
  primaryKey: string | null;
  secondaryKey: string | null;
  onRetake: () => void;
  onAbout: () => void;
}

const GRID_ORDER = [
  // row 0 (Unconditional love = index 2)
  ['2-0', '2-1', '2-2'],
  // row 1 (Conditional love = index 1)
  ['1-0', '1-1', '1-2'],
  // row 2 (None love = index 0)
  ['0-0', '0-1', '0-2'],
];

export function ChartScreen({ primaryKey, secondaryKey, onRetake, onAbout }: ChartScreenProps) {
  const [shareText, setShareText] = useState('Share this');

  const handleShare = useCallback(() => {
    const url = window.location.href;
    const text = 'I just took The Loving Critique Alignment Chart — find out where you land between self-love and self-critique.';

    if (navigator.share) {
      navigator.share({ title: 'The Loving Critique Alignment Chart', text, url }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text + '\n' + url).then(() => {
        setShareText('Copied!');
        setTimeout(() => setShareText('Share this'), 1500);
      }).catch(() => {
        setShareText('Copied!');
        setTimeout(() => setShareText('Share this'), 1500);
      });
    }
  }, []);

  return (
    <div className="screen screen-wide">
      <div className="chart-title">The Loving Critique Alignment Chart</div>
      <div className="chart-sub">where self-love meets self-critique</div>

      <div className="chart-wrapper">
        <div className="corner" />
        <div className="axis-title-x">{'← less · Self-Critique · more →'}</div>
        <div className="col-header" style={{ gridColumn: 3, gridRow: 2 }}>None</div>
        <div className="col-header" style={{ gridColumn: 4, gridRow: 2 }}>Conditional</div>
        <div className="col-header" style={{ gridColumn: 5, gridRow: 2 }}>Unconditional</div>
        <div className="axis-title-y">{'← less · Self-Love · more →'}</div>

        {GRID_ORDER.map((row, rowIdx) => {
          const loveIdx = 2 - rowIdx;
          return (
            <div key={rowIdx} style={{ display: 'contents' }}>
              <div className="row-header" style={{ gridRow: rowIdx + 3 }}>
                {LOVE_LABELS[loveIdx]}
              </div>
              {row.map((cellKey, colIdx) => {
                const cell = CELLS[cellKey];
                let highlight = '';
                if (cellKey === primaryKey) highlight = ' primary-highlight';
                else if (cellKey === secondaryKey) highlight = ' secondary-highlight';

                return (
                  <div
                    key={cellKey}
                    className={`cell ${cell.colorClass}${highlight}`}
                    style={{ gridRow: rowIdx + 3, gridColumn: colIdx + 3 }}
                  >
                    <div className="archetype">{cell.archetype}</div>
                    <div className="meme-name">{cell.name}</div>
                    <div className="description">{cell.description}</div>
                    <div className="emoji-bg">{cell.emoji}</div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      <p className="chart-footnote">
        <em>Self-love is a direction — more is better.</em>{' '}
        Self-critique needs balance — it's a tool, not a home.
        The healthiest cell pairs unconditional love with conditional critique:
        a ground that never moves, and a lens you can put down.
      </p>

      <div className="share-box">
        <p>Curious what your friends or lovers score?</p>
        <button
          className="begin-btn"
          onClick={handleShare}
          style={{ fontSize: '0.72rem', padding: '0.7rem 2rem' }}
        >
          {shareText}
        </button>
        <p className="share-prompt" style={{ marginTop: '0.6rem', marginBottom: 0 }}>
          Everyone oscillates. It's more fun together.
        </p>
      </div>

      <div className="retake-link" onClick={onRetake} tabIndex={0} role="button">
        Retake the quiz
      </div>
      <div className="about-link" onClick={onAbout} tabIndex={0} role="button">
        About this project
      </div>
      <div style={{ height: '2rem' }} />
    </div>
  );
}
