import { useCallback, useState } from 'react';
import { CELLS, LOVE_LABELS, CRITIQUE_LABELS } from '../data/cells';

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

const ALL_CELLS_ORDER = [
  '2-1', '2-0', '2-2',
  '1-1', '1-0', '1-2',
  '0-0', '0-1', '0-2',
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

      {/* How scoring works */}
      <details className="chart-details">
        <summary className="chart-details-toggle">How scoring works</summary>
        <div className="chart-details-content">
          <p>Each axis is scored in two steps — first we check <em>whether</em> something is present, then we check <em>what kind</em> it is.</p>

          <div className="chart-details-axis" style={{ color: '#1878a8' }}>Self-Love</div>
          <ol>
            <li><strong>Is love present?</strong> Three questions check whether self-regard holds up under pressure — after failure, during struggle, and on your worst days. If not, you land on <em>None</em>.</li>
            <li><strong>Is it conditional?</strong> Two questions check whether that love depends on performance. But if your baseline is strong, those signals get discounted — the system treats temporary harshness as noise when the ground holds. Strong conditionality with a weaker floor means <em>Conditional</em>. Otherwise: <em>Unconditional</em>.</li>
          </ol>

          <div className="chart-details-axis" style={{ color: '#c07020' }}>Self-Critique</div>
          <ol>
            <li><strong>Is critique active?</strong> Three questions check whether self-examination is happening — involuntary and background critique weigh heavier than deliberate reflection. If not much is happening, you land on <em>None</em>.</li>
            <li><strong>Can you turn it off?</strong> Three questions check for an off switch — can you let go, can you rest, does stopping feel like falling behind? If the off switch works, critique is a <em>Conditional</em> tool. If it doesn't, it's an <em>Unconditional</em> treadmill.</li>
          </ol>
        </div>
      </details>

      {/* Reading recommendations for all cells */}
      <details className="chart-details">
        <summary className="chart-details-toggle">Reading recommendations for every cell</summary>
        <div className="chart-details-content">
          {ALL_CELLS_ORDER.map(key => {
            const cell = CELLS[key];
            const [l, c] = key.split('-').map(Number);
            const isPrimary = key === primaryKey;
            const isSecondary = key === secondaryKey;
            return (
              <div key={key} className={`chart-reading-item${isPrimary ? ' chart-reading-highlight' : ''}`}>
                <div className="chart-reading-header">
                  <span className="chart-reading-emoji">{cell.emoji}</span>
                  <span className="chart-reading-name">{cell.name}</span>
                  <span className="chart-reading-pos">
                    {LOVE_LABELS[l]} love, {CRITIQUE_LABELS[c]} critique
                  </span>
                  {isPrimary && <span className="chart-reading-badge">You</span>}
                  {isSecondary && <span className="chart-reading-badge chart-reading-badge-sec">Drift</span>}
                </div>
                <div className="chart-reading-book">
                  <a href={cell.reading.url} target="_blank" rel="noopener noreferrer">
                    <em>{cell.reading.title}</em>
                  </a> by {cell.reading.author}
                </div>
                <div className="chart-reading-why">{cell.reading.why}</div>
              </div>
            );
          })}
        </div>
      </details>

      <div className="share-box">
        <p>Curious what your friends or lovers score?</p>
        <button
          className="begin-btn"
          onClick={handleShare}
        >
          {shareText}
        </button>
        <p className="share-prompt" style={{ marginTop: '0.6rem', marginBottom: 0 }}>
          Everyone oscillates. It's more fun together.
        </p>
      </div>

      <button className="chart-action-btn" onClick={onRetake}>
        Retake the quiz
      </button>
      <button className="chart-action-btn chart-action-btn-subtle" onClick={onAbout}>
        About this project
      </button>
      <div style={{ height: '2rem' }} />
    </div>
  );
}
