export interface CellData {
  name: string;
  archetype: string;
  emoji: string;
  primary: string;
  drift: string;
  description: string;
  colorClass: string;
  reading: { title: string; author: string; why: string; url: string };
}

export const CELLS: Record<string, CellData> = {
  '0-0': {
    name: 'NPC Mode', archetype: 'Dissociation', emoji: '🫥',
    primary: "You've stepped back from the game. Days blend together, and you're mostly just... here. Not great, not terrible. The volume on self-awareness is turned way down.",
    drift: "Under stress or exhaustion, you slip into autopilot — checking out rather than checking in.",
    description: 'Checked out. No self-regard, no self-examination. Just scrolling. "Crashing out" as ambient lifestyle.',
    colorClass: 'c00',
    reading: { title: 'Lost Connections', author: 'Johann Hari', why: 'You\'re not depressed, you\'re disconnected — and scrolling through existence won\'t fix what only reconnection can.', url: 'https://www.goodreads.com/book/show/34921573-lost-connections' },
  },
  '0-1': {
    name: 'Quiet Quitting (on Yourself)', archetype: 'Functional freeze', emoji: '😶',
    primary: "You check in with yourself when something forces the question — a review, a conflict, a deadline — but otherwise the thermostat is set to whatever.",
    drift: "When external pressure arrives, you evaluate yourself — but only while someone's watching.",
    description: 'Self-evaluation only when externally demanded. No warmth underneath. Meeting expectations, nothing more.',
    colorClass: 'c01',
    reading: { title: 'The Body Keeps the Score', author: 'Bessel van der Kolk', why: 'Your nervous system checked out long before you did. This shows how dissociation turns you into a competent ghost — and maps the way back.', url: 'https://www.goodreads.com/book/show/18693771-the-body-keeps-the-score' },
  },
  '0-2': {
    name: 'The Doom Spiral', archetype: 'Self-destruction', emoji: '🌀',
    primary: "The inner critic has the mic and nobody's coming to take it away. You can always find something wrong if you look. And you always look.",
    drift: "When things go wrong, the critique amplifies and the self-compassion drops away entirely.",
    description: 'Relentless self-attack with zero cushion. "I\'m the problem, it\'s me" — without the wink. Just the conviction.',
    colorClass: 'c02',
    reading: { title: 'Soul Without Shame', author: 'Byron Brown', why: 'The inner critic isn\'t your conscience — it\'s your bully. This book teaches you to recognize self-attack for what it is: a voice that will never be satisfied no matter how much you submit.', url: 'https://www.goodreads.com/book/show/98402' },
  },
  '1-0': {
    name: 'Main Character Syndrome', archetype: 'Fragile narcissism', emoji: '🎬',
    primary: "When the vibes are right, you feel genuinely great. You just don't spend much time examining why. Why would you? The movie's playing.",
    drift: "When things are going well, you coast on the feeling without looking underneath it.",
    description: "Loves self when the plot cooperates, never examines the script. Unexamined confidence is brittle confidence.",
    colorClass: 'c10',
    reading: { title: 'Narcissism: Denial of the True Self', author: 'Alexander Lowen', why: 'Loving your image isn\'t the same as knowing yourself. The reason you can\'t look inward is because the performance collapses the second you stop believing your own press.', url: 'https://www.goodreads.com/book/show/664920' },
  },
  '1-1': {
    name: 'New Year New Me', archetype: 'The default mode', emoji: '🔄',
    primary: "You feel good when things work, not so good when they don't, and occasionally resolve to change. This is where most people live. You're in good company.",
    drift: "This is your gravitational center — where you return when nothing extraordinary is pulling you elsewhere.",
    description: "Likes self when performing well, critiques when failing. The 3:52 AM routine. Perpetual restart without rewrite.",
    colorClass: 'c11',
    reading: { title: 'Four Thousand Weeks', author: 'Oliver Burkeman', why: 'You have roughly 4,000 weeks to live and you\'re spending them in an endless restart loop. "Becoming your best self" is just procrastination with a vision board.', url: 'https://www.goodreads.com/book/show/54785515-four-thousand-weeks' },
  },
  '1-2': {
    name: 'Sigma Grindset', archetype: 'Perfectionism', emoji: '📈',
    primary: "You hold yourself to relentless standards. The love is there — you feel it when you perform — but it has to be earned. Every time. Rest feels like regression.",
    drift: "Under pressure, you double down on self-improvement and forget that you're allowed to stop.",
    description: "Love earned through relentless improvement. Critique never stops. Acceptance is always one achievement away.",
    colorClass: 'c12',
    reading: { title: 'The Gifts of Imperfection', author: 'Brené Brown', why: 'Your worthiness isn\'t something you earn through achievement. Perfectionism is just fear wearing a productivity costume.', url: 'https://www.goodreads.com/book/show/7015403-the-gifts-of-imperfection' },
  },
  '2-0': {
    name: 'Delulu Is the Solulu', archetype: 'Spiritual bypass', emoji: '✨',
    primary: "You've decided you're great, and you're not particularly interested in re-examining that belief. The vibes are immaculate. The introspection is optional.",
    drift: "Faced with uncomfortable truths, you pivot to positivity rather than sitting with what's real.",
    description: 'Unconditional self-acceptance without examination. "Good vibes only." Manifestation without accountability.',
    colorClass: 'c20',
    reading: { title: 'Spiritual Bypassing', author: 'Robert Augustus Masters', why: '"Good vibes only" is what you say when you\'d rather pretend you\'re enlightened than face what you\'ve been avoiding with all that unconditional self-love.', url: 'https://www.goodreads.com/book/show/7802901-spiritual-bypassing' },
  },
  '2-1': {
    name: 'Soft Life', archetype: 'Integration', emoji: '🌊',
    primary: "The ground doesn't move. You can look at yourself honestly — your edges, your patterns — because nothing you find threatens who you are. Critique is a tool with an off switch.",
    drift: "At your best, love and honesty coexist without one consuming the other.",
    description: "Unshakeable ground of self-regard. Critique as tool — picked up when useful, set down when not. Arrived, not arriving.",
    colorClass: 'c21',
    reading: { title: 'Emergent Strategy', author: 'adrienne maree brown', why: 'You\'ve found the ground. Now use it. Small actions, deep relationships, decentralized power — a field guide for growing change instead of just holding it.', url: 'https://www.goodreads.com/book/show/29633913-emergent-strategy' },
  },
  '2-2': {
    name: 'Doing The Work™', archetype: 'Therapeutic treadmill', emoji: '🔮',
    primary: "You love yourself and you never stop processing. The compassion is real. So is the constant excavation. You're always in your healing era.",
    drift: "Under the guise of growth, you sometimes forget that arrival is allowed — that you can just be.",
    description: "Perpetual processing that never arrives. Therapy-speak as identity. Always healing, never just being.",
    colorClass: 'c22',
    reading: { title: 'Tiny Beautiful Things', author: 'Cheryl Strayed', why: 'Stop workshopping your existence and just live it. Your messy, unfinished life is already happening — that\'s the whole point.', url: 'https://www.goodreads.com/book/show/63193458-tiny-beautiful-things' },
  },
};

export const LOVE_LABELS = ['None', 'Conditional', 'Unconditional'] as const;
export const CRITIQUE_LABELS = ['None', 'Conditional', 'Unconditional'] as const;
