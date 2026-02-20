export interface QuestionMeta {
  text: string;
  short: string;
  axis: 'love' | 'critique' | 'both';
  role: string;
  color: string;
}

export const QUESTIONS: QuestionMeta[] = [
  // LOVE
  { text: "Even when I've messed up badly, there's a part of me that's fundamentally okay.", short: 'Floor after failure', axis: 'love', role: 'Is love present — your baseline after failure', color: '#1878a8' },
  { text: "After a big failure, the way I talk to myself internally gets noticeably harsher.", short: 'Voice harsher after failure', axis: 'love', role: 'Is love conditional — harsher voice means it depends on performance', color: '#1878a8' },
  { text: "When someone points out a flaw in me, I mostly just don't engage with it.", short: "Doesn't engage with criticism", axis: 'love', role: 'Modifier — disengagement only counts against you if the baseline is already low', color: '#1878a8' },
  { text: "I can hold myself warmly even in the middle of struggling with something.", short: 'Warm during struggle', axis: 'love', role: 'Is love present — warmth during struggle', color: '#1878a8' },
  { text: "Even on my worst days, I still basically like who I am.", short: 'Like yourself on worst days', axis: 'love', role: 'Is love present — self-regard on your worst days', color: '#1878a8' },
  { text: "Being kind to myself feels earned — like something I have to deserve, not something I can just give.", short: 'Kindness must be earned', axis: 'love', role: 'Is love conditional — kindness feels earned, not freely given', color: '#1878a8' },
  // CRITIQUE
  { text: "I regularly examine how I'm doing and what I could do differently.", short: 'Deliberate self-examination', axis: 'critique', role: 'Is critique active — deliberate reflection', color: '#c07020' },
  { text: "I find my mind reviewing my behavior even when I didn't intend to reflect.", short: 'Involuntary behavioral review', axis: 'critique', role: 'Is critique active — involuntary, weighs more', color: '#c07020' },
  { text: "Once I've looked honestly at something about myself, I can let it go.", short: 'Can let it go after examining', axis: 'critique', role: 'The off switch — can you stop after examining something?', color: '#c07020' },
  { text: "I sometimes feel like I should be working on myself even when nothing specific is wrong.", short: 'Should work on self even when fine', axis: 'critique', role: 'Is critique active — runs even when nothing is wrong', color: '#c07020' },
  { text: "If I stopped all self-improvement for a month, I'd feel like I was falling behind.", short: 'Stopping = falling behind', axis: 'critique', role: 'The off switch — higher means the treadmill is harder to stop', color: '#c07020' },
  // BRIDGE
  { text: "I can take a full day off without a quiet voice suggesting I should be doing more.", short: 'Can rest without the voice', axis: 'both', role: 'The off switch — can the whole system actually rest? (both axes)', color: '#708060' },
];

export const TOTAL_QUESTIONS = QUESTIONS.length;
