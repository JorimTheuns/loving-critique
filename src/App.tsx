import { useState, useCallback } from 'react';
import './App.css';
import { TOTAL_QUESTIONS } from './data/questions';
import { computeResults, type QuizResult } from './data/scoring';
import { IntroScreen } from './components/IntroScreen';
import { QuizScreen } from './components/QuizScreen';
import { DisclaimerScreen } from './components/DisclaimerScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { ChartScreen } from './components/ChartScreen';
import { AboutScreen } from './components/AboutScreen';

type Screen = 'intro' | 'quiz' | 'disclaimer' | 'results' | 'chart' | 'about';

function App() {
  const [screen, setScreen] = useState<Screen>('intro');
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    () => new Array(TOTAL_QUESTIONS).fill(null)
  );
  const [result, setResult] = useState<QuizResult | null>(null);

  const goToScreen = useCallback((s: Screen) => {
    setScreen(s);
    window.scrollTo(0, 0);
  }, []);

  const handleBegin = useCallback(() => {
    setCurrentQ(0);
    setAnswers(new Array(TOTAL_QUESTIONS).fill(null));
    setResult(null);
    goToScreen('quiz');
  }, [goToScreen]);

  const handleSelect = useCallback((value: number) => {
    setAnswers(prev => {
      const next = [...prev];
      next[currentQ] = value;
      return next;
    });
  }, [currentQ]);

  const handleNext = useCallback(() => {
    if (answers[currentQ] === null) return;
    if (currentQ < TOTAL_QUESTIONS - 1) {
      setCurrentQ(prev => prev + 1);
    } else {
      const r = computeResults(answers as number[]);
      setResult(r);
      goToScreen('disclaimer');
      // Fire-and-forget submission to analytics
      fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          answers,
          primaryLove: r.primaryLove,
          primaryCrit: r.primaryCrit,
          secondaryLove: r.secondaryLove,
          secondaryCrit: r.secondaryCrit,
        }),
      }).catch(() => {});
    }
  }, [currentQ, answers, goToScreen]);

  const handleBack = useCallback(() => {
    if (currentQ > 0) {
      setCurrentQ(prev => prev - 1);
    }
  }, [currentQ]);

  const handleShowChart = useCallback(() => {
    goToScreen('chart');
  }, [goToScreen]);

  const handleRetake = useCallback(() => {
    goToScreen('intro');
  }, [goToScreen]);

  const handleAbout = useCallback(() => {
    goToScreen('about');
  }, [goToScreen]);

  const handleAboutBack = useCallback(() => {
    // Go back to whichever screen makes sense
    goToScreen(result ? 'chart' : 'intro');
  }, [goToScreen, result]);

  const handleDisclaimerContinue = useCallback(() => {
    goToScreen('results');
  }, [goToScreen]);

  switch (screen) {
    case 'intro':
      return <IntroScreen onBegin={handleBegin} />;
    case 'quiz':
      return (
        <QuizScreen
          currentQ={currentQ}
          answers={answers}
          onSelect={handleSelect}
          onNext={handleNext}
          onBack={handleBack}
        />
      );
    case 'disclaimer':
      return <DisclaimerScreen onContinue={handleDisclaimerContinue} />;
    case 'results':
      return result ? (
        <ResultsScreen
          result={result}
          answers={answers as number[]}
          onShowChart={handleShowChart}
        />
      ) : null;
    case 'chart':
      return (
        <ChartScreen
          primaryKey={result ? `${result.primaryLove}-${result.primaryCrit}` : null}
          secondaryKey={result ? `${result.secondaryLove}-${result.secondaryCrit}` : null}
          onRetake={handleRetake}
          onAbout={handleAbout}
        />
      );
    case 'about':
      return <AboutScreen onBack={handleAboutBack} />;
  }
}

export default App;
