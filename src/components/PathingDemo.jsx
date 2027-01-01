import React, { useState } from 'react';

// A scratch Act 1 route planner. Every place, cost and reward here is invented.
const LIMIT = 80;

const NODES = {
  grave: { name: 'Gravemarket', kind: 'plaza', nation: 'Zombie Kingdom', x: 140, y: 120, icon: '🏰', boss: 'King Strongarm',
    quests: [
      { id: 'blight', name: 'Blight in the lower wards', cost: 10, hurt: 10, gives: { recruit: '🧟 Mossjaw' }, text: 'A recruit joins.' },
      { id: 'captain', name: 'Slay the pirate captain', cost: 15, hurt: 25, elite: true, gives: { relic: '🦜 Captain\'s Hook', gold: 50, xp: 2 }, text: 'Elite. Gear, gold and XP.' },
      { id: 'grain', name: 'Escort the grain cart', cost: 8, hurt: 5, gives: { gold: 40, xp: 1 }, text: 'Gold and a little XP.' },
    ],
    shop: [{ id: 'stew', name: '🍖 Rot stew (food)', gold: 10 }, { id: 'militia', name: '🧟 Hire a militia zombie', gold: 100, recruit: '🧟 Militia' }] },
  cove: { name: 'Pirate Cove', kind: 'haunt', nation: 'Zombie Kingdom', x: 70, y: 285, icon: '🏴‍☠️' },
  marrow: { name: 'Marrowgate', kind: 'plaza', nation: 'Skeleton Republic', x: 470, y: 95, icon: '💀',
    quests: [
      { id: 'ossuary', name: 'Quiet the ossuary', cost: 10, hurt: 10, gives: { recruit: '💀 Rattle' }, text: 'A soul-shooting recruit joins.' },
      { id: 'lantern', name: 'Recover the soul lantern', cost: 12, hurt: 15, gives: { relic: '🏮 Soul Lantern' }, text: 'Soul gear.' },
    ],
    shop: [{ id: 'charm', name: '🦴 Bone charm (gear)', gold: 80, relic: '🦴 Bone Charm' }] },
  orchard: { name: 'Bone Orchard', kind: 'haunt', nation: 'Skeleton Republic', x: 545, y: 225, icon: '🌳' },
  bazaar: { name: 'Sunken Bazaar', kind: 'plaza', nation: 'Desert Tribes', x: 400, y: 320, icon: '⛺',
    quests: [
      { id: 'golem', name: 'Salvage golem parts', cost: 10, hurt: 10, gives: { relic: '💎 Geode Heart' }, text: 'Magic gear.' },
      { id: 'wurm', name: 'Hunt the dune wurm', cost: 15, hurt: 25, elite: true, gives: { relic: '🐛 Wurm Fang', xp: 2 }, text: 'Elite. Gear and XP.' },
      { id: 'water', name: 'Guard the water caravan', cost: 8, hurt: 5, gives: { gold: 40, xp: 1 }, text: 'Gold and a little XP.' },
    ],
    shop: [{ id: 'prism', name: '🔮 Mana prism (gear)', gold: 90, relic: '🔮 Mana Prism' }, { id: 'dust', name: '🌪️ Hire a dust spirit', gold: 120, recruit: '🌪️ Dust Spirit' }] },
  temple: { name: 'Sand Temple', kind: 'expedition', nation: 'Desert Tribes', x: 555, y: 370, icon: '🛕' },
};

const ROADS = [['grave', 'cove', 5], ['grave', 'marrow', 12], ['grave', 'bazaar', 12], ['marrow', 'orchard', 5], ['bazaar', 'temple', 6], ['marrow', 'bazaar', 10], ['cove', 'bazaar', 14]];
const ENCOUNTERS = [{ name: 'easy', cost: 7, hurt: 8, xp: 1, gold: 15 }, { name: 'easy', cost: 7, hurt: 8, xp: 1, gold: 15 }, { name: 'hard', cost: 7, hurt: 18, xp: 2, gold: 30 }];
const EXPEDITION = { cost: 24, hurt: 35, gold: 60, xp: 3, relics: ['🗿 Idol of Sand', '⏳ Hourglass Shard', '🪨 Geomancer\'s Key'] };

const START = { at: 'grave', time: 0, hp: 100, gold: 50, xp: 0, relics: [], recruits: [], seen: { grave: true }, done: {}, fights: {}, route: [{ at: 'grave', time: 0 }], log: ['Day 1. You wake in Gravemarket. King Strongarm rules here.'], over: null };

const dominion = (t) => (t <= LIMIT ? 0 : t <= 85 ? 1 : t <= 90 ? 2 : 3);
const DOM = ['', 'Dominion I: Hunger I', 'Dominion II: Poison II, Hunger III', 'Dominion III: Poison V, Eternal Starvation'];
const roadsFrom = (id) => ROADS.filter((r) => r[0] === id || r[1] === id).map((r) => ({ to: r[0] === id ? r[1] : r[0], cost: r[2] }));

function TimeBar({ time, preview }) {
  const max = 100;
  const pct = (v) => `${Math.min(100, (100 * v) / max)}%`;
  return (
    <div className="tbar">
      <div className="tzone d1" style={{ left: pct(80), width: pct(5) }} />
      <div className="tzone d2" style={{ left: pct(85), width: pct(5) }} />
      <div className="tzone d3" style={{ left: pct(90), width: pct(10) }} />
      <div className="tfill" style={{ width: pct(time) }} />
      {preview > time && <div className="tprev" style={{ left: pct(time), width: `calc(${pct(preview)} - ${pct(time)})` }} />}
      <span className="tmark" style={{ left: pct(80) }}>80</span>
      <span className="tnow">{time} time{preview > time ? ` → ${preview}` : ''}{dominion(preview || time) ? ` · ${DOM[dominion(preview || time)].split(':')[0]}` : ''}</span>
    </div>
  );
}

export default function PathingDemo() {
  const [hist, setHist] = useState([START]);
  const [preview, setPreview] = useState(0);
  const s = hist[hist.length - 1];
  const here = NODES[s.at];

  function act(cost, change, line) {
    const n = { ...s, ...change(s), time: s.time + cost };
    n.log = [...s.log, line + (dominion(n.time) > dominion(s.time) ? ` ⚠ ${DOM[dominion(n.time)]} has begun.` : '')];
    if (n.hp <= 0) {
      n.hp = 0;
      n.over = 'dead';
      n.log.push('You fall. Time rewinds to day 1.');
    }
    setHist([...hist, n]);
    setPreview(0);
  }
  const hov = (cost) => ({ onMouseEnter: () => setPreview(s.time + cost), onMouseLeave: () => setPreview(0), onFocus: () => setPreview(s.time + cost), onBlur: () => setPreview(0) });
  const warn = (cost) => {
    const d = dominion(s.time + cost);
    return d > dominion(s.time) ? <i className="dwarn">brings {DOM[d].split(':')[0]}</i> : null;
  };
  const gain = (g) => ({ gold: s.gold + (g.gold || 0), xp: s.xp + (g.xp || 0), relics: g.relic ? [...s.relics, g.relic] : s.relics, recruits: g.recruit ? [...s.recruits, g.recruit] : s.recruits });

  function travel(to, cost) {
    act(cost, (p) => ({ at: to, seen: { ...p.seen, [to]: true }, route: [...p.route, { at: to, time: p.time + cost }] }), `Travel to ${NODES[to].name} (${cost}).`);
  }

  const fightsHere = s.fights[s.at] || 0;
  const roads = roadsFrom(s.at);

  return (
    <figure className="pathing">
      <div className="pmap">
        <svg viewBox="0 0 620 430" role="img" aria-label="Sketch map of Act 1 with roads and time costs">
          <path d="M0 0h620v430H0z" fill="#4f8fae" />
          <path d="M30 80Q90 14 240 34T480 26Q600 50 590 190T575 380Q480 425 330 410T70 398Q8 330 26 210z" fill="#a9cf8e" />
          <path d="M330 410Q300 300 400 255T590 200L575 380Q480 425 330 410z" fill="#ecd08a" />
          <path d="M395 30Q380 120 470 170T590 160L590 60Q520 20 395 30z" fill="#cfd6c8" />
          {ROADS.map(([a, b, c]) => {
            const A = NODES[a], B = NODES[b];
            const open = roads.some((r) => r.to === b && a === s.at) || roads.some((r) => r.to === a && b === s.at);
            return (
              <g key={a + b}>
                <path d={`M${A.x} ${A.y}L${B.x} ${B.y}`} stroke={open ? '#2a2118' : '#5b4a35'} strokeWidth={open ? 6 : 4} strokeDasharray="3 10" strokeLinecap="round" />
                <circle cx={(A.x + B.x) / 2} cy={(A.y + B.y) / 2} r="15" fill={open ? '#ffd34d' : '#fff'} stroke="#2a2118" strokeWidth="2.5" />
                <text x={(A.x + B.x) / 2} y={(A.y + B.y) / 2 + 6} textAnchor="middle" fontSize="16" fontWeight="700" fill="#2a2118">{c}</text>
              </g>
            );
          })}
          <polyline points={s.route.map((r) => `${NODES[r.at].x},${NODES[r.at].y}`).join(' ')} fill="none" stroke="#b0322f" strokeWidth="5" strokeLinejoin="round" opacity=".85" />
          {Object.entries(NODES).map(([id, n]) => {
            const road = roads.find((r) => r.to === id);
            const can = road && !s.over;
            return (
              <g key={id} className={`pnode${id === s.at ? ' here' : ''}${can ? ' can' : ''}`} onClick={() => can && travel(id, road.cost)} {...(can ? hov(road.cost) : {})}>
                <ellipse cx={n.x} cy={n.y + 22} rx="40" ry="11" fill="#00000030" />
                <circle cx={n.x} cy={n.y} r="28" fill={id === s.at ? '#ffd34d' : '#f2e4c2'} stroke="#2a2118" strokeWidth="4" />
                <text x={n.x} y={n.y + 10} textAnchor="middle" fontSize="28">{n.icon}</text>
                <text x={n.x} y={n.y + 50} textAnchor="middle" fontSize="16" fontWeight="700" fill="#16301f" className="plabel">{n.name}</text>
                {n.kind === 'plaza' && (
                  <g>
                    <rect x={n.x + 16} y={n.y - 36} width="40" height="22" rx="6" fill="#fff" stroke="#2a2118" strokeWidth="2" />
                    <text x={n.x + 36} y={n.y - 20} textAnchor="middle" fontSize="13" fontWeight="700" fill="#2a2118">📜{s.seen[id] ? n.quests.filter((q) => !s.done[q.id]).length : `${n.quests.length}?`}</text>
                  </g>
                )}
                {n.boss && <text x={n.x - 30} y={n.y - 22} fontSize="22">👑</text>}
              </g>
            );
          })}
        </svg>
      </div>

      <TimeBar time={s.time} preview={preview} />

      <div className="pstats">
        <span title="Health">❤️ {s.hp}</span>
        <span title="Gold">🪙 {s.gold}</span>
        <span title="XP to spend">⭐ {s.xp} XP</span>
        <span title="Gear">🎒 {s.relics.length ? s.relics.join(' ') : 'no gear'}</span>
        <span title="Party">🧑 You{s.recruits.length ? ` + ${s.recruits.join(', ')}` : ', alone'}</span>
      </div>

      {s.over ? (
        <div className="ppanel over">
          {s.over === 'dead' ? <h4>You fell on the road.</h4> : <h4>You face King Strongarm</h4>}
          {s.over === 'boss' && (
            <p>
              At {s.time} time, with {s.recruits.length} recruit{s.recruits.length === 1 ? '' : 's'}, {s.relics.length} piece{s.relics.length === 1 ? '' : 's'} of gear and {s.xp} XP.{' '}
              {dominion(s.time) ? <b>{DOM[dominion(s.time)]} lasts until the act ends.</b> : 'A fair fight. No Dominion.'}
            </p>
          )}
          <button onClick={() => { setHist([START]); setPreview(0); }}>Plan another route</button>
        </div>
      ) : (
        <div className="ppanel">
          <h4>
            {here.icon} {here.name} <small>{here.nation} · {here.kind === 'plaza' ? 'central town' : here.kind === 'haunt' ? 'haunt' : 'expedition'}</small>
          </h4>

          {here.kind === 'plaza' && (
            <div className="pcols">
              <div>
                <h5>📜 Quest board</h5>
                {here.quests.map((q) => (
                  <button key={q.id} disabled={s.done[q.id]} className={`pact${q.elite ? ' elite' : ''}`} {...hov(q.cost)}
                    onClick={() => act(q.cost, () => ({ ...gain(q.gives), hp: s.hp - q.hurt, done: { ...s.done, [q.id]: true } }), `Quest: ${q.name} (${q.cost}). ${q.text}`)}>
                    <b>{q.name}</b> <em>{q.cost}⏳</em>
                    <small>{s.done[q.id] ? 'Done.' : `${q.text} −${q.hurt}❤️`}</small>
                    {!s.done[q.id] && warn(q.cost)}
                  </button>
                ))}
              </div>
              <div>
                <h5>🛒 Merchant</h5>
                {here.shop.map((g) => (
                  <button key={g.id} disabled={s.gold < g.gold || s.done[g.id]} className="pact"
                    onClick={() => act(0, () => ({ gold: s.gold - g.gold, relics: g.relic ? [...s.relics, g.relic] : s.relics, recruits: g.recruit ? [...s.recruits, g.recruit] : s.recruits, hp: g.id === 'stew' ? Math.min(100, s.hp + 10) : s.hp, done: { ...s.done, [g.id]: g.id !== 'stew' } }), `Bought ${g.name}.`)}>
                    <b>{g.name}</b> <em>{g.gold}🪙</em>
                  </button>
                ))}
                <h5>🔥 Rest</h5>
                <button className="pact" disabled={s.hp >= 100} {...hov(8)} onClick={() => act(8, () => ({ hp: Math.min(100, s.hp + 40) }), 'Rest (8). +40 health.')}>
                  <b>Rest at the inn</b> <em>8⏳</em>
                  <small>+40❤️</small>
                  {warn(8)}
                </button>
              </div>
            </div>
          )}

          {here.kind === 'haunt' && (
            <div>
              <p>Up to three encounters: easy, easy, then hard. Elites only come from quests.</p>
              <div className="pfights">
                {ENCOUNTERS.map((e, i) => <span key={i} className={i < fightsHere ? 'done' : i === fightsHere ? 'next' : ''}>{e.name === 'hard' ? '💀' : '⚔️'}</span>)}
              </div>
              {fightsHere < 3 && (
                <button className="pact" {...hov(7)} onClick={() => { const e = ENCOUNTERS[fightsHere]; act(e.cost, () => ({ ...gain(e), hp: s.hp - e.hurt, fights: { ...s.fights, [s.at]: fightsHere + 1 } }), `${here.name}: ${e.name} encounter (7). +${e.xp} XP, +${e.gold} gold.`); }}>
                  <b>Fight the {ENCOUNTERS[fightsHere].name} encounter</b> <em>7⏳</em>
                  <small>+{ENCOUNTERS[fightsHere].xp} XP, +{ENCOUNTERS[fightsHere].gold}🪙, −{ENCOUNTERS[fightsHere].hurt}❤️</small>
                  {warn(7)}
                </button>
              )}
            </div>
          )}

          {here.kind === 'expedition' && (
            <div>
              <p>An expedition locks you in for a whole day: fight, fight, elite, fight, rest. It costs less than doing those one by one, and pays three pieces of gear.</p>
              <button className="pact elite" disabled={s.done.temple} {...hov(EXPEDITION.cost)}
                onClick={() => act(EXPEDITION.cost, () => ({ gold: s.gold + EXPEDITION.gold, xp: s.xp + EXPEDITION.xp, relics: [...s.relics, ...EXPEDITION.relics], hp: s.hp - EXPEDITION.hurt, done: { ...s.done, temple: true } }), `Expedition into the Sand Temple (24). Three pieces of gear.`)}>
                <b>Embark</b> <em>24⏳</em>
                <small>{s.done.temple ? 'Done.' : `+3 gear, +${EXPEDITION.gold}🪙, +${EXPEDITION.xp} XP, −${EXPEDITION.hurt}❤️`}</small>
                {!s.done.temple && warn(EXPEDITION.cost)}
              </button>
            </div>
          )}

          <h5>🧭 Roads from here</h5>
          <div className="proads">
            {roads.map((r) => (
              <button key={r.to} className="pact road" {...hov(r.cost)} onClick={() => travel(r.to, r.cost)}>
                {NODES[r.to].icon} {NODES[r.to].name} <em>{r.cost}⏳</em>
                {!s.seen[r.to] && NODES[r.to].kind === 'plaza' && <small>Board: {NODES[r.to].quests.length} quests, unseen</small>}
                {warn(r.cost)}
              </button>
            ))}
          </div>

          <div className="pfoot">
            {here.boss && s.time > 0 && (
              <button className="go" onClick={() => setHist([...hist, { ...s, over: 'boss', log: [...s.log, 'You march on King Strongarm.'] }])}>👑 Face King Strongarm</button>
            )}
            <button className="undo" disabled={hist.length < 2} onClick={() => setHist(hist.slice(0, -1))}>↶ Undo</button>
          </div>
        </div>
      )}

      <ol className="flog">
        {s.log.slice(-6).map((l, i) => <li key={i + l}>{l}</li>)}
      </ol>
    </figure>
  );
}
