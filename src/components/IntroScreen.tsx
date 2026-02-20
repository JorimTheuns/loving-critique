interface IntroScreenProps {
  onBegin: () => void;
}

const GRID_EMOJIS = [
  ['✨', '🌊', '🔮'],
  ['🎬', '🔄', '📈'],
  ['🫥', '😶', '🌀'],
];

const GRID_COLORS = [
  ['oklch(0.93 0.045 145)', 'oklch(0.93 0.045 195)', 'oklch(0.93 0.045 310)'],
  ['oklch(0.93 0.045 85)', 'oklch(0.93 0.045 120)', 'oklch(0.93 0.045 55)'],
  ['oklch(0.93 0.045 250)', 'oklch(0.93 0.045 280)', 'oklch(0.93 0.045 15)'],
];

export function IntroScreen({ onBegin }: IntroScreenProps) {
  return (
    <div className="screen">
      <div className="intro-grid">
        {GRID_EMOJIS.map((row, r) => (
          <div className="intro-grid-row" key={r}>
            {row.map((emoji, c) => (
              <div
                className="intro-grid-cell"
                key={c}
                style={{ background: GRID_COLORS[r][c] }}
              >
                {emoji}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="intro-title">
        The Loving Critique<br />Alignment Chart
      </div>
      <p className="intro-sub">
        Twelve questions. No wrong answers.<br />
        Find out where you live on the map<br />
        between self-love and self-critique.
      </p>
      <button className="begin-btn" onClick={onBegin}>
        Begin
      </button>
      <p className="intro-hotkeys">
        Keyboard friendly: 1–5 to answer, Enter to continue, Backspace to go back
      </p>
    </div>
  );
}
