interface AboutScreenProps {
  onBack: () => void;
}

export function AboutScreen({ onBack }: AboutScreenProps) {
  return (
    <div className="screen about-screen">
      <div className="about-section">
        <h2 className="about-heading">Why this exists</h2>
        <p className="about-text">
          This started with a conversation I had with a close friend about dating.
          She had a great checklist for evaluating potential partners — but "does this
          person love themselves?" was entirely missing from it.
        </p>
        <p className="about-text">
          Her most recent ex was a doom spiral person who undermined
          the relationship by believing she was "out of his league." She didn't
          think that was an issue. It was.
        </p>
        <p className="about-text">
          That made me want to encode something RuPaul has been saying for decades:
        </p>
        <blockquote className="about-quote">
          "If you can't love yourself, how the hell you gonna love anybody else?"
        </blockquote>
        <p className="about-text">
          So I made a quiz. Twelve questions that map where you sit between
          self-love and self-critique — not to judge, but to make visible
          something most people never look at directly.
        </p>
      </div>

      <div className="about-section">
        <h2 className="about-heading">The bigger picture</h2>
        <p className="about-text">
          My mission is to accelerate a new spiritual awakening. Not in any
          dogmatic way — just through little projects that help people see
          themselves more clearly.
        </p>
        <p className="about-text">
          This is the first one. There will be more.
        </p>
      </div>

      <button className="about-back" onClick={onBack}>
        Back
      </button>
      <div style={{ height: '2rem' }} />
    </div>
  );
}
