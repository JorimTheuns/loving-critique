interface DisclaimerScreenProps {
  onContinue: () => void;
}

export function DisclaimerScreen({ onContinue }: DisclaimerScreenProps) {
  return (
    <div className="screen">
      <div className="disclaimer-screen-content">
        <div className="disclaimer-title">Before you see your results</div>
        <p>This quiz was designed from first principles, not from a scientific framework. It hasn't been tested for validity or reliability.</p>
        <p>Your result is a mirror that might prompt reflection — not an objective measure of how good you are at loving or critiquing yourself.</p>
        <p>Answers shift with mood, context, and time. That's normal. The value of a framework like this isn't that it's <em>right</em> — it's that it might give you language for something you already feel.</p>
      </div>
      <button className="begin-btn" onClick={onContinue}>
        Show my results
      </button>
    </div>
  );
}
