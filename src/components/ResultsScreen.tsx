import { CELLS } from '../data/cells';
import { QUESTIONS } from '../data/questions';
import type { QuizResult } from '../data/scoring';

interface ResultsScreenProps {
  result: QuizResult;
  answers: number[];
  onShowChart: () => void;
}

function DebugBar({ value, color }: { value: number; color: string }) {
  const pct = Math.round(value * 100);
  return (
    <div className="debug-bar-row">
      <div className="debug-bar-track">
        <div className="debug-bar-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
      <span className="debug-bar-val">{pct}%</span>
    </div>
  );
}

export function ResultsScreen({ result, answers, onShowChart }: ResultsScreenProps) {
  const pk = `${result.primaryLove}-${result.primaryCrit}`;
  const sk = `${result.secondaryLove}-${result.secondaryCrit}`;
  const primary = CELLS[pk];
  const secondary = CELLS[sk];
  const s = result.scoring;

  const normalized = answers.map(v => (v - 1) / 4);

  return (
    <div className="screen">
      <div style={{ height: '0.5rem' }} />

      {/* Primary result */}
      <div className={`result-card rcard-${result.primaryLove}${result.primaryCrit}`}>
        <div className="result-label">Your primary mode</div>
        <div className="result-meme">{primary.name}</div>
        <div className="result-archetype">{primary.archetype}</div>
        <div className="result-desc">{primary.primary}</div>
        <div className="result-reading">
          <span className="reading-label">Suggested reading:</span>{' '}
          <a href={primary.reading.url} target="_blank" rel="noopener noreferrer" className="reading-link">
            <em>{primary.reading.title}</em>
          </a> by {primary.reading.author} — {primary.reading.why}
        </div>
        <div className="card-emoji">{primary.emoji}</div>
      </div>

      {/* Secondary result */}
      <div
        className={`result-card rcard-${result.secondaryLove}${result.secondaryCrit}`}
        style={{ opacity: 0.75 }}
      >
        <div className="result-label">You also drift into</div>
        <div className="result-meme">{secondary.name}</div>
        <div className="result-archetype">{secondary.archetype}</div>
        <div className="result-desc">{secondary.drift}</div>
        <div className="card-emoji">{secondary.emoji}</div>
      </div>

      <p className="oscillation-note">
        Most people don't live in one cell — they oscillate between two or three
        depending on context, stress, and who they're with.
      </p>

      {/* Debug / scoring detail */}
      <details className="debug-panel">
        <summary className="debug-toggle">Show how your answers were scored</summary>
        <div className="debug-content">
          {/* System explanation */}
          <div className="scoring-narrative">
            <div className="scoring-narrative-title">How the system works</div>
            <p>Each axis is scored in two steps — first we check <em>whether</em> something is present, then we check <em>what kind</em> it is.</p>

            <div className="scoring-narrative-axis" style={{ color: '#1878a8' }}>Self-Love</div>
            <ol>
              <li><strong>Is love present?</strong> Three questions check whether self-regard holds up under pressure — after failure, during struggle, and on your worst days.</li>
              <li><strong>Is it conditional?</strong> Two questions check whether that love depends on performance — does your inner voice get harsher after failure, and does kindness feel earned? But here's the key: if your baseline is strong, these signals get discounted. The system treats temporary harshness as noise when the ground holds.</li>
            </ol>
            <p className="scoring-narrative-note">One question (disengagement) is a modifier — it only counts against you if the baseline is already low. That's what separates "I don't engage because I'm secure" from "I don't engage because I've checked out."</p>

            <div className="scoring-narrative-axis" style={{ color: '#c07020' }}>Self-Critique</div>
            <ol>
              <li><strong>Is critique active?</strong> Three questions check whether self-examination is happening — and the system weighs involuntary and background critique heavier than deliberate reflection. Critique that runs by itself matters more than critique you choose.</li>
              <li><strong>Can you turn it off?</strong> Three questions check for an off switch — can you let go after examining something, can you rest without guilt, and does stopping feel like falling behind? If the off switch works, critique is a tool. If it doesn't, it's a treadmill.</li>
            </ol>
          </div>

          <div className="scoring-narrative-divider" />

          {/* Per-question breakdown */}
          {QUESTIONS.map((q, i) => (
            <div className="debug-q" key={i}>
              <div className="debug-q-text">Q{i + 1}: "{q.text}"</div>
              <div className="debug-q-answer">
                You answered: <strong>{answers[i]}</strong> / 5 &nbsp;&middot;&nbsp;
                <span style={{ color: q.color }}>{q.axis}</span> {q.role}
              </div>
              <DebugBar value={normalized[i]} color={q.color} />
            </div>
          ))}

          {/* Summary */}
          <div className="debug-summary">
            <div style={{ fontWeight: 600, fontSize: '0.62rem', marginBottom: '0.6rem' }}>
              How the levels are determined:
            </div>

            <div style={{ marginBottom: '0.8rem' }}>
              <div style={{ fontWeight: 600, fontSize: '0.58rem', color: '#1878a8', marginBottom: '0.3rem' }}>
                SELF-LOVE
              </div>
              <div>
                <strong>Step 1 — Presence</strong> (3 signals): Q1 (floor after failure) + Q4 (warm during struggle) + Q5 (like yourself on worst days)
                <DebugBar value={s.lovePresence} color="#1878a8" />
                <span style={{ color: 'var(--muted)' }}>
                  Q3 (doesn't engage with criticism) only pulls down when floor is low — security vs. dissociation
                </span>
                <br /><br />
                <strong>Step 2 — Conditionality</strong> (2 reverse signals): Q2 (voice harsher) + Q6 (kindness earned)
                <DebugBar value={s.loveConditional} color="#1878a8" />
                <span style={{ color: 'var(--muted)' }}>
                  Overridden by floor composite ({Math.round(s.floorComposite * 100)}%).
                  Raw conditional signal: {Math.round(s.rawConditional * 100)}%,
                  after floor override: {Math.round(s.loveConditional * 100)}%
                </span>
                <br /><br />
                <strong>Result:</strong> Presence {Math.round(s.lovePresence * 100)}%
                {s.lovePresence < 0.28
                  ? ' < 28% → None'
                  : s.loveConditional > 0.25 && s.floorComposite < 0.55
                    ? ', conditionality > 25% + floor composite < 55% → Conditional'
                    : ', floor holds → Unconditional'}
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 600, fontSize: '0.58rem', color: '#c07020', marginBottom: '0.3rem' }}>
                SELF-CRITIQUE
              </div>
              <div>
                <strong>Step 1 — Presence</strong> (3 signals): Q7 (deliberate) + Q8 (involuntary) + Q10 (should work on self even when fine)
                <DebugBar value={s.critPresence} color="#c07020" />
                <span style={{ color: 'var(--muted)' }}>
                  Involuntary and system-level weighted more — deliberate alone could be light
                </span>
                <br />
                <strong>Step 2 — Off switch</strong> (3 signals): Q9 (can let go) + Q12 (can rest) + Q11 reverse (stopping ≠ falling behind)
                <DebugBar value={s.critOffSwitch} color="#c07020" />
                <span style={{ color: 'var(--muted)' }}>
                  The treadmill signature: high Q9 (can finish individual items) but low Q12 and high Q11 (system never stops).
                  Three signals prevent one moderate answer from flipping the level.
                </span>
                <br /><br />
                <strong>Result:</strong> Presence {Math.round(s.critPresence * 100)}%
                {s.critPresence < 0.28
                  ? ' < 28% → None'
                  : s.critOffSwitch >= 0.50
                    ? ', off switch ≥ 50% → Conditional (tool)'
                    : ', off switch < 50% → Unconditional (treadmill)'}
              </div>
            </div>
          </div>
        </div>
      </details>

      <button className="begin-btn" onClick={onShowChart}>
        See the full chart
      </button>
    </div>
  );
}
