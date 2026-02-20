import { useEffect } from 'react';
import { QUESTIONS, TOTAL_QUESTIONS } from '../data/questions';

interface QuizScreenProps {
  currentQ: number;
  answers: (number | null)[];
  onSelect: (value: number) => void;
  onNext: () => void;
  onBack: () => void;
}

export function QuizScreen({ currentQ, answers, onSelect, onNext, onBack }: QuizScreenProps) {
  const progress = ((currentQ + 1) / TOTAL_QUESTIONS) * 100;
  const isLast = currentQ === TOTAL_QUESTIONS - 1;
  const hasAnswer = answers[currentQ] !== null;

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= 5) {
        onSelect(num);
      } else if (e.key === 'Enter' && hasAnswer) {
        onNext();
      } else if (e.key === 'Backspace' && currentQ > 0) {
        e.preventDefault();
        onBack();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSelect, onNext, onBack, hasAnswer, currentQ]);

  return (
    <div className="screen" key={currentQ}>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="q-number">Question {currentQ + 1} of {TOTAL_QUESTIONS}</div>
      <div className="q-text">{QUESTIONS[currentQ].text}</div>
      <div className="scale-labels">
        <span>Rarely</span>
        <span>Almost always</span>
      </div>
      <div className="scale-options" role="radiogroup" aria-label="Answer scale">
        {[1, 2, 3, 4, 5].map((val) => (
          <div
            key={val}
            className={`scale-opt${answers[currentQ] === val ? ' selected' : ''}`}
            onClick={() => onSelect(val)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect(val);
              }
            }}
            role="radio"
            aria-checked={answers[currentQ] === val}
            aria-label={`${val} out of 5`}
            tabIndex={0}
          >
            {val}
          </div>
        ))}
      </div>
      <div className="nav-row">
        <button
          className="nav-btn back"
          onClick={onBack}
          disabled={currentQ === 0}
        >
          Back
        </button>
        <button
          className="nav-btn next"
          onClick={onNext}
          disabled={!hasAnswer}
        >
          {isLast ? 'See results' : 'Next'}
        </button>
      </div>
    </div>
  );
}
