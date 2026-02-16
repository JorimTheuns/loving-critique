export interface ScoringResult {
  loveLevel: number;
  critLevel: number;
  loveNorm: number;
  critNorm: number;
  // Debug data
  lovePresence: number;
  loveConditional: number;
  floorComposite: number;
  rawConditional: number;
  critPresence: number;
  critOffSwitch: number;
}

export interface QuizResult {
  primaryLove: number;
  primaryCrit: number;
  secondaryLove: number;
  secondaryCrit: number;
  scoring: ScoringResult;
}

export function computeScoring(answers: number[]): ScoringResult {
  const a = answers.map(v => (v - 1) / 4); // normalize to 0–1

  // LOVE
  const loveFloor = a[0];
  const loveHarsher = a[1];
  const loveDisengage = a[2];
  const loveDuring = a[3];
  const loveWorst = a[4];
  const loveEarned = a[5];

  let lovePresence = (loveFloor * 1.3 + loveDuring * 1.0 + loveWorst * 1.1) / 3.4;
  const disengagePull = loveDisengage * Math.max(0, 0.5 - loveFloor) * 1.0;
  lovePresence = Math.max(0, lovePresence - disengagePull);

  const floorComposite = (loveFloor * 1.2 + loveDuring * 0.8 + loveWorst * 1.0) / 3.0;
  const rawConditional = (loveHarsher * 1.0 + loveEarned * 1.1) / 2.1;
  const loveConditional = rawConditional * Math.max(0, 1 - floorComposite * 0.85);

  let loveLevel: number, loveNorm: number;
  if (lovePresence < 0.28) {
    loveLevel = 0;
    loveNorm = lovePresence / 0.28 * 0.33;
  } else if (loveConditional > 0.25 && floorComposite < 0.55) {
    loveLevel = 1;
    loveNorm = 0.36 + lovePresence * 0.29;
  } else {
    loveLevel = 2;
    loveNorm = 0.66 + lovePresence * 0.34;
  }

  // CRITIQUE
  const critDeliberate = a[6];
  const critInvoluntary = a[7];
  const critCanStop = a[8];
  const critSystem = a[9];
  const critIdentity = a[10];
  const canRest = a[11];

  const critPresence = (critDeliberate * 0.7 + critInvoluntary * 1.1 + critSystem * 1.0) / 2.8;
  const critOffSwitch = (critCanStop * 0.8 + canRest * 1.0 + (1 - critIdentity) * 1.0) / 2.8;

  let critLevel: number, critNorm: number;
  if (critPresence < 0.28) {
    critLevel = 0;
    critNorm = critPresence / 0.28 * 0.33;
  } else if (critOffSwitch >= 0.50) {
    critLevel = 1;
    critNorm = 0.36 + (1 - critOffSwitch) * 0.2 + critPresence * 0.08;
  } else {
    critLevel = 2;
    critNorm = 0.66 + critPresence * 0.34;
  }

  return {
    loveLevel, critLevel, loveNorm, critNorm,
    lovePresence, loveConditional, floorComposite, rawConditional,
    critPresence, critOffSwitch,
  };
}

export function computeResults(answers: number[]): QuizResult {
  const scoring = computeScoring(answers);
  const { loveLevel, critLevel, loveNorm, critNorm } = scoring;

  // Secondary: closest adjacent cell
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const candidates: { l: number; c: number; dist: number }[] = [];
  for (const [dl, dc] of dirs) {
    const nl = loveLevel + dl;
    const nc = critLevel + dc;
    if (nl >= 0 && nl <= 2 && nc >= 0 && nc <= 2 && !(nl === loveLevel && nc === critLevel)) {
      const cellLoveCenter = [0.18, 0.51, 0.83][nl];
      const cellCritCenter = [0.18, 0.51, 0.83][nc];
      const dist = Math.abs(loveNorm - cellLoveCenter) + Math.abs(critNorm - cellCritCenter);
      candidates.push({ l: nl, c: nc, dist });
    }
  }
  candidates.sort((a, b) => a.dist - b.dist);
  const sec = candidates[0];

  return {
    primaryLove: loveLevel,
    primaryCrit: critLevel,
    secondaryLove: sec.l,
    secondaryCrit: sec.c,
    scoring,
  };
}
