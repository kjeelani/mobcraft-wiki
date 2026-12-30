// Who can be cited in the wiki. Write [kaif], [aditya], [samarth], [bot] or [locked]
// anywhere in a page: a list item, a sentence, a heading or a table cell.
// To add a person: add a line here. Their key is the label.
export const PEOPLE = {
  kaif: { name: 'Kaif', color: '#1f8a7a' },
  aditya: { name: 'Aditya', color: '#d4731f' },
  samarth: { name: 'Samarth', color: '#3a63d1' },
};

export const MARKS = {
  bot: { name: 'Claude', color: '#8b5cf6', meaning: "Claude's suggestion or assumption. Not approved by anyone yet." },
  locked: { name: 'Locked', color: '#c08a12', meaning: 'Decided. A person said so explicitly.' },
  ...Object.fromEntries(
    Object.entries(PEOPLE).map(([k, p]) => [k, { ...p, meaning: `From ${p.name}. Not final yet.` }]),
  ),
};

export const MARK_KEYS = Object.keys(MARKS);
