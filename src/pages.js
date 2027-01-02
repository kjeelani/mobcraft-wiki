// The sidebar. To add a page: put <id>.md (or .mdx) in src/content/,
// then add it to a group below. Pages not listed here still work by URL.
export const GROUPS = [
  {
    title: 'Home',
    pages: [
      ['start-here', 'Overview', 'The game on one page, with a diagram'],
      ['questions', 'Open questions', 'What we still need to decide'],
      ['mvp', 'MVP tickets', 'Everything to settle before a playable Act 1'],
      ['runbook', 'AI runbook', 'How Claude runs every MobCraft session. Shareable'],
    ],
  },
  {
    title: 'Gameplay',
    pages: [
      ['run-loop', 'Loop per run', 'Map, time, rest, notices, drops, gear and run length'],
      ['pathing', 'Pathing', 'Where to go, what it costs, and Dominion'],
      ['fights', 'Fights', 'Turns, damage types, position and the Act 1 bosses'],
      ['outside-run', 'Loop outside a run', 'Unlocks, starts and what carries over'],
      ['classes', 'Classes', 'The Brawler and the Alchemist'],
      ['feats', 'Feats and gear', 'Levels, feat draws, Brawler cards and gear slots'],
      ['merchants', 'Merchants', 'Prices, Jockey and the blacksmith in Gravemarket'],
      ['events', 'Notices', 'The plaza board, and the Zombie Kingdom\'s nine notices and recruits'],
      ['test-framework', 'Testing the mechanics', 'What to decide, in what order, before any numbers'],
      ['balancing', 'Balancing scratchpad', 'Raw numbers, parked for later'],
    ],
  },
  {
    title: 'Story',
    pages: [
      ['history', 'Players and Stray Soul', 'The history, and why your arrival is a problem'],
      ['lore', 'Lore', 'The world, the nations and the places'],
      ['nine-regions', 'The nine regions', 'One question each, across all acts'],
      ['quest-lines', 'Quest lines and memories', 'How the story moves across runs'],
    ],
  },
  {
    title: 'Act 1',
    pages: [
      ['zombie-kingdom', 'Zombie Kingdom', 'King Strongarm, the wall, and the crown'],
      ['strongarm', 'King Strongarm', 'The boss fight: kit, guards, cycle and Dominion'],
      ['flower-fields', 'Flower Fields', 'The first farming spot, with all six encounters'],
      ['skeleton-republic', 'Skeleton Republic', 'Soulmass, and why they fear you'],
      ['desert', 'Desert Tribes', 'The Templar, geomancy and willing souls'],
    ],
  },
  {
    title: 'Craft',
    pages: [
      ['process', 'How we tighten this', 'Small rounds, and what comes next'],
      ['story-method', 'Story method', 'Questions first, plot last'],
      ['art-direction', 'Art direction', 'Look and naming'],
      ['story-references', 'Story references', 'Anime and games that share our ideas. Spoilers'],
      ['research', 'Games to learn from', 'One thing to look for in each'],
    ],
  },
  {
    title: 'Sources',
    pages: [
      ['sources', 'Source log', 'Every meeting and chat, word for word. Filter by person, type and date'],
    ],
  },
];

export const PAGES = GROUPS.flatMap((g) => g.pages.map(([id, title, desc]) => ({ id, title, desc, group: g.title })));

const modules = import.meta.glob('./content/*.{md,mdx}', { eager: true });
const raw = import.meta.glob('./content/*.{md,mdx}', { eager: true, query: '?raw', import: 'default' });

const idOf = (path) => path.replace(/^.*\//, '').replace(/\.mdx?$/, '');
export const CONTENT = Object.fromEntries(Object.entries(modules).map(([p, m]) => [idOf(p), m.default]));
export const TEXT = Object.fromEntries(Object.entries(raw).map(([p, t]) => [idOf(p), t]));
