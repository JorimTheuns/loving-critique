export interface QuestionMeta {
  text: string;
  short: string;
  axis: 'love' | 'critique' | 'both';
  role: string;
  color: string;
}

export const QUESTIONS: QuestionMeta[] = [
  // LOVE
  { text: "Even when I've messed up badly, there's a part of me that's fundamentally okay.", short: 'Floor after failure', axis: 'love', role: 'presence (floor)', color: '#1878a8' },
  { text: "After a big failure, the way I talk to myself internally gets noticeably harsher.", short: 'Voice harsher after failure', axis: 'love', role: 'conditionality ↑ (reverse)', color: '#1878a8' },
  { text: "When someone points out a flaw in me, I mostly just don't engage with it.", short: "Doesn't engage with criticism", axis: 'love', role: 'absence detector', color: '#1878a8' },
  { text: "I can hold myself warmly even in the middle of struggling with something.", short: 'Warm during struggle', axis: 'love', role: 'presence (unconditional)', color: '#1878a8' },
  { text: "Even on my worst days, I still basically like who I am.", short: 'Like yourself on worst days', axis: 'love', role: 'presence (third signal)', color: '#1878a8' },
  { text: "Being kind to myself feels earned — like something I have to deserve, not something I can just give.", short: 'Kindness must be earned', axis: 'love', role: 'conditionality ↑ (reverse)', color: '#1878a8' },
  // CRITIQUE
  { text: "I regularly examine how I'm doing and what I could do differently.", short: 'Deliberate self-examination', axis: 'critique', role: 'presence (chosen)', color: '#c07020' },
  { text: "I find my mind reviewing my behavior even when I didn't intend to reflect.", short: 'Involuntary behavioral review', axis: 'critique', role: 'presence (always-on)', color: '#c07020' },
  { text: "Once I've looked honestly at something about myself, I can let it go.", short: 'Can let it go after examining', axis: 'critique', role: 'off switch (micro)', color: '#c07020' },
  { text: "I sometimes feel like I should be working on myself even when nothing specific is wrong.", short: 'Should work on self even when fine', axis: 'critique', role: 'presence (system-level)', color: '#c07020' },
  { text: "If I stopped all self-improvement for a month, I'd feel like I was falling behind.", short: 'Stopping = falling behind', axis: 'critique', role: 'off switch ↓ (reverse)', color: '#c07020' },
  // BRIDGE
  { text: "I can take a full day off without a quiet voice suggesting I should be doing more.", short: 'Can rest without the voice', axis: 'both', role: 'off switch (macro)', color: '#708060' },
];

export const TOTAL_QUESTIONS = QUESTIONS.length;
