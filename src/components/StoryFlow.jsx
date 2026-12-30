import React, { useState } from 'react';
import { Cite } from './Label.jsx';

// How the story moves, one step at a time. Click a step to read it.
const NINE = [
  ['Act 1', ['King Strongarm', 'Soulmass', 'The Templar']],
  ['Act 2', ['Frost', 'Witch Society', 'Spider Caves']],
  ['Act 3', ['Doomed Bastion', 'Nether Fortress', 'Ocean']],
];

const Endings = () => (
  <>
    <div className="endings">
      <div className="ending neutral">
        <h4>Neutral ending</h4>
        <p className="motto">"Move forward at any cost."</p>
        <p><Cite who="kaif" />You beat the boss head-on and get what <b>you</b> needed: a way out of the region and on to the next act. The region's real problem stays, or gets a rough patch.</p>
        <ul>
          <li><b>Strongarm</b> knocks you down and banishes you. You leave. The isolation stays.</li>
          <li><b>The Templar</b> aims his golem at the wall, not the kingdom. You break out. Nothing is solved.</li>
          <li><b>Soulmass</b> is split and exorcised. The skeletons thank you, but see you as a necessary evil and want you gone.</li>
        </ul>
        <p className="why"><Cite who="kaif" />This is reckless progress: real change, ramifications unthought, like AI companies today.</p>
      </div>
      <div className="ending true">
        <h4>True ending</h4>
        <p className="motto">"Take the long way."</p>
        <p><Cite who="kaif" />Only through the boss's quest line: three quests beside another character, which eats a big part of the act's time. You learn the culture and its old wounds, and help it face them. Often a different or harder fight. Often bittersweet. The region gets what <b>it</b> needed.</p>
        <ul>
          <li><b>Strongarm.</b> With the prince, you really kill the king.</li>
          <li><b>The Templar.</b> A skeleton archaeologist helps you bring the three nations' leaders to one table.</li>
          <li><b>Soulmass.</b> A Husk Shaman calms the angriest spirits while you survive a 15-turn ritual.</li>
        </ul>
        <p className="why"><Cite who="kaif" />Reward: that boss's memory.</p>
      </div>
    </div>
  </>
);

const Memories = () => (
  <>
    <p><Cite who="kaif" /><b>One memory per boss.</b> Each of the nine bosses has its own quest line, and its true ending gives its own memory. When you die you reset, but every memory you've earned stays. Once a boss's memory is yours, that quest line is gone for good.</p>
    <div className="nine">
      {NINE.map(([act, bosses], a) => (
        <div key={act} className="nine-row">
          <span>{act}</span>
          {bosses.map((b, i) => (
            <span key={b} className={a === 0 && i === 0 ? 'mem got' : 'mem'} title={b}>
              <i>{a === 0 && i === 0 ? '👑' : '?'}</i>
              {b}
            </span>
          ))}
        </div>
      ))}
    </div>
    <p className="why"><Cite who="kaif" />Example: kill Strongarm in his true ending, pick up the crown to hand to the prince, and you see the shame buried in it. That memory is the crown slot. <Cite who="bot" />Boss names outside Act 1 are region names for now.</p>
  </>
);

const STEPS = [
  ['Run', <p><Cite who="kaif" />Spawn in the boss region's central town. Recruit, farm and quest across three acts against the clock. Death sends you back in time.</p>],
  ['Quest line', <p><Cite who="kaif" />Beat the same boss about three times and its quest line appears: three quests, with another main character. It stays every run until you finish it.</p>],
  ['Two endings', <Endings />],
  ['Memory', <Memories />],
  ['Nine memories', <p><Cite who="kaif" />All nine memories unlock one last quest line that spans all three acts.</p>],
  ['True Act 4', <p><Cite who="kaif" />Meet the other Players and Stray Soul, and learn what happened to this land and why you're here.</p>],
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
      <div className="flow-body" aria-live="polite">{STEPS[open][1]}</div>
    </figure>
  );
}
