// The source log. One entry per meeting or chat session.
// Meetings are recordings: one page, one block of text.
// Chats are sessions: a page of numbered "## Message N" sections.
// To log a new chat: add src/content/chat-N.md, then add an entry here.
// Dates marked approx were not recorded at the time.
export const SOURCES = [
  {
    id: 'recording-1',
    type: 'Meeting',
    title: 'Recording 1: the first voice note',
    people: ['kaif'],
    date: '2026-12-29',
    approx: true,
    tags: ['story', 'Stray Soul', 'Players', 'regions'],
    summary: 'The pitch. Stray Soul, the banished Players, a new Player who rewinds time by dying, and the regions.',
  },
  {
    id: 'message-2',
    type: 'Chat',
    title: 'Chat 1: Mechanics, lore and the Act 1 bosses',
    people: ['kaif'],
    date: '2026-12-29',
    approx: true,
    tags: ['fights', 'time', 'Dominion', 'quest lines', 'memories', 'Act 1'],
    summary: 'No cards, fixed moves, time and Dominion, quest lines with neutral and true endings, the three Act 1 bosses.',
  },
  {
    id: 'chat-2',
    type: 'Chat',
    title: 'Chat 2: Labels, runbook and visuals',
    people: ['kaif'],
    date: '2026-12-30',
    tags: ['wiki', 'labels', 'fights', 'pathing', 'Whiteward', 'theme', 'Act 1'],
    summary: 'Who-said-it icons, an AI runbook, a Home section, interactive fight and pathing sketches, this source log, research into the Whiteward, and Act 1 reframed around generational guilt.',
  },
  {
    id: 'chat-3',
    type: 'Chat',
    title: 'Chat 3: Mechanics framework',
    people: ['kaif'],
    date: '2027-01-01',
    tags: ['fights', 'classes', 'enemies', 'Zombie Kingdom', 'testing', 'feats', 'merchants', 'notices', 'recruits', 'drops', 'MVP', 'King Strongarm'],
    summary: 'What to decide, and in what order, to test the core mechanics. Then the Brawler, all six Flower Fields encounters with balance tests, feats and levels, gear, the Gravemarket merchants, drops, the Zombie Kingdom\'s notices and recruits, the MVP tickets, and the King Strongarm fight.',
  },
];

// Split a chat page into its messages.
export function messagesOf(text) {
  const parts = text.split(/^## (Messages? [^\n]+)$/m);
  const out = [];
  for (let i = 1; i < parts.length; i += 2) out.push({ title: parts[i].trim(), body: parts[i + 1].trim() });
  return out;
}

// A meeting is one block of text, without its heading.
export function bodyOf(text) {
  return text.replace(/^# .*\n+/, '').trim();
}
