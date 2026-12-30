import React, { useState } from 'react';

// Example of an interactive diagram inside a page. Click a step to read it.
const STEPS = [
  ['Run', 'Spawn in the boss region\'s central town. Recruit, farm and quest across three acts against the clock. Death sends you back in time.'],
  ['Quest line', 'Beat the same boss about three times and its quest line appears: three quests, with another main character.'],
  ['Two endings', 'Neutral: move forward at any cost and get out. True: slower, methodical, and they get what they needed.'],
  ['Memory', 'A true ending gives that region\'s memory. When you die you reset, but you keep it.'],
  ['Nine memories', 'All nine unlock a quest line across all three acts.'],
  ['True Act 4', 'Meet the other Players and Stray Soul.'],
];

export default function StoryFlow() {
  const [open, setOpen] = useState(0);
  return (
    <figure className="flow">
      <ol>
        {STEPS.map(([name], i) => (
          <li key={name}>
            <button aria-pressed={open === i} onClick={() => setOpen(i)}>{name}</button>
          </li>
        ))}
      </ol>
      <figcaption aria-live="polite">{STEPS[open][1]}</figcaption>
    </figure>
  );
}
