import React, { useEffect, useMemo, useRef, useState } from 'react';

// A scratch play-through of one Act 1 fight. Every number here is invented.
// Grid: lane 0..2 is top..bottom. col 0 is the front row (nearest the enemy), col 2 the back.

const LANES = ['top', 'middle', 'bottom'];

const MOVES = {
  haymaker: { name: 'Haymaker', icon: '👊', kind: 'close', dmg: 8, cost: { stamina: 6 }, text: 'Close. 8 physical to the front enemy in a lane.' },
  guard: { name: 'Guard', icon: '🛡️', kind: 'self', block: 8, text: 'Block 8 until the enemy turn ends.' },
  swap: { name: 'Shoulder swap', icon: '🔄', kind: 'step', text: 'Move to a next-door space. Trade places if someone is there.' },
  eat: { name: 'Eat', icon: '🍖', kind: 'self', gain: 12, text: '+12 stamina. Uses the action.' },
  bash: { name: 'Bash', icon: '🪓', kind: 'close', dmg: 6, cost: { stamina: 4 }, text: 'Close. 6 physical.' },
  crack: { name: 'Crack', icon: '💥', kind: 'close', dmg: 3, cost: { stamina: 3 }, vuln: true, text: 'Close. 3 physical. Target takes double physical for the rest of your play.' },
  brace: { name: 'Brace', icon: '🧱', kind: 'self', block: 10, text: 'Block 10.' },
  arrow: { name: 'Arrow', icon: '🏹', kind: 'ranged', dmg: 4, cost: { stamina: 2 }, text: 'Ranged. 4 physical to any enemy.' },
  soulshot: { name: 'Soul shot', icon: '👻', kind: 'ranged', soulDmg: 8, cost: { soul: 3 }, text: 'Ranged. 8 soul damage. Ignores block and resistance. Costs 3 of your own soul.' },
  duck: { name: 'Duck', icon: '🫣', kind: 'self', block: 5, text: 'Block 5.' },
};

const START = [
  { id: 'hero', side: 'ally', name: 'You, the Brawler', short: 'You', icon: '🧑', hero: true, hp: 40, maxHp: 40, soul: 20, maxSoul: 20, stamina: 14, moves: ['haymaker', 'guard', 'swap', 'eat'] },
  { id: 'moss', side: 'ally', name: 'Mossjaw, zombie recruit', short: 'Mossjaw', icon: '🧟', hp: 26, maxHp: 26, soul: 30, maxSoul: 30, stamina: 20, moves: ['bash', 'crack', 'brace'] },
  { id: 'rattle', side: 'ally', name: 'Rattle, skeleton recruit', short: 'Rattle', icon: '💀', hp: 16, maxHp: 16, soul: 14, maxSoul: 14, stamina: 10, moves: ['arrow', 'soulshot', 'duck'] },
  { id: 'brute', side: 'foe', name: 'Zombie Brute', short: 'Brute', icon: '🧌', hp: 34, maxHp: 34, soul: 40, maxSoul: 40, pos: { lane: 0, col: 0 }, habit: 'Straight ahead',
    pattern: [{ hit: 8 }, { hit: 8 }, { area: 'front', hit: 12, name: 'Slam' }] },
  { id: 'zom', side: 'foe', name: 'Zombie', short: 'Zombie', icon: '🧟‍♂️', hp: 20, maxHp: 20, soul: 30, maxSoul: 30, pos: { lane: 1, col: 0 }, habit: 'Straight ahead',
    pattern: [{ hit: 5 }, { block: 6 }, { hit: 5 }] },
  { id: 'dust', side: 'foe', name: 'Dust Spirit', short: 'Dust', icon: '🌪️', hp: 12, maxHp: 12, soul: 11, maxSoul: 11, pos: { lane: 1, col: 1 }, habit: 'Back line', resist: 0.5,
    pattern: [{ hit: 4 }, { hit: 4 }, { hit: 6 }] },
];

const fresh = () => START.map((u) => ({ ...u, pos: u.pos ? { ...u.pos } : null, block: 0, vuln: false, dead: false }));
const same = (a, b) => a && b && a.lane === b.lane && a.col === b.col;
const at = (units, side, lane, col) => units.find((u) => u.side === side && !u.dead && u.pos && u.pos.lane === lane && u.pos.col === col);
const live = (units, side) => units.filter((u) => u.side === side && !u.dead && u.pos);
const cellName = (p) => `${LANES[p.lane]} ${['front', 'middle', 'back'][p.col]}`;

// Where each enemy will strike this turn. Locked to spaces at the start of the turn.
function enemyPlan(units, turn) {
  const allies = live(units, 'ally');
  return live(units, 'foe').map((f, i) => {
    const act = f.pattern[turn % f.pattern.length];
    let cells = [];
    if (act.area === 'front') cells = [0, 1, 2].map((lane) => ({ lane, col: 0 }));
    else if (act.hit && allies.length) {
      let t;
      if (f.habit === 'Back line') {
        t = [...allies].sort((a, b) => b.pos.col - a.pos.col || a.pos.lane - b.pos.lane)[0];
      } else {
        const lane = f.pos.lane;
        t = [...allies].sort((a, b) => Math.abs(a.pos.lane - lane) - Math.abs(b.pos.lane - lane) || a.pos.lane - b.pos.lane || a.pos.col - b.pos.col)[0];
      }
      cells = [{ ...t.pos }];
    }
    return { side: 'foe', uid: f.id, order: i + 1, act, cells };
  });
}

function canUse(u, m) {
  const mv = MOVES[m];
  if (mv.cost?.stamina && u.stamina < mv.cost.stamina) return 'Not enough stamina';
  if (mv.cost?.soul && u.soul <= mv.cost.soul) return 'Would empty your soul';
  return null;
}

function describe(step, units) {
  const u = units.find((x) => x.id === step.uid);
  if (step.side === 'foe') {
    const a = step.act;
    if (a.block) return `${u.short} blocks ${a.block}`;
    return `${u.short}: ${a.name || 'hit'} ${a.hit} → ${a.area ? 'whole front row' : cellName(step.cells[0])}`;
  }
  const mv = MOVES[step.move];
  const t = step.target;
  const where = !t ? '' : t.lane != null && mv.kind === 'close' ? ` → ${LANES[t.lane]} lane` : t.fid ? ` → ${units.find((x) => x.id === t.fid).short}` : t.cell ? ` → ${cellName(t.cell)}` : '';
  return `${u.short}: ${mv.name}${where}`;
}

// Apply one step. Returns new units, a log line and which cells to flash.
function apply(units, step) {
  const U = units.map((u) => ({ ...u, pos: u.pos && { ...u.pos } }));
  const me = U.find((u) => u.id === step.uid);
  if (!me || me.dead) return { units, msg: null, cells: [] };
  const hurt = (target, dmg, soulDmg = 0) => {
    let d = dmg;
    if (target.side === 'foe' && target.vuln) d *= 2;
    if (target.resist) d = Math.floor(d * (1 - target.resist));
    const blocked = Math.min(target.block, d);
    target.block -= blocked;
    d -= blocked;
    target.hp = Math.max(0, target.hp - d);
    target.soul = Math.max(0, target.soul - soulDmg);
    if (target.hp === 0 || target.soul === 0) target.dead = true;
    return { d, blocked };
  };

  if (step.side === 'foe') {
    const a = step.act;
    if (a.block) {
      me.block = a.block;
      return { units: U, msg: `${me.short} blocks ${a.block}.`, cells: [me.pos], foe: true };
    }
    const parts = [];
    step.cells.forEach((c) => {
      const t = at(U, 'ally', c.lane, c.col);
      if (!t) return parts.push(`${cellName(c)} empty`);
      const r = hurt(t, a.hit);
      parts.push(`${t.short} −${r.d}${r.blocked ? ` (${r.blocked} blocked)` : ''}${t.dead ? ' ☠' : ''}`);
    });
    return { units: U, msg: `${me.short}: ${a.name || 'hit'} ${a.hit}. ${parts.join(', ')}.`, cells: step.cells, foe: true };
  }

  const mv = MOVES[step.move];
  if (canUse(me, step.move)) return { units, msg: `${me.short} can't: ${canUse(me, step.move).toLowerCase()}.`, cells: [] };
  if (mv.cost?.stamina) me.stamina -= mv.cost.stamina;
  if (mv.cost?.soul) me.soul -= mv.cost.soul;

  if (mv.kind === 'self') {
    if (mv.block) me.block += mv.block;
    if (mv.gain) me.stamina += mv.gain;
    return { units: U, msg: `${me.short}: ${mv.name}${mv.block ? `, block ${mv.block}` : ''}${mv.gain ? `, +${mv.gain} stamina` : ''}.`, cells: [me.pos] };
  }
  if (mv.kind === 'step') {
    const c = step.target.cell;
    const other = at(U, 'ally', c.lane, c.col);
    const from = { ...me.pos };
    me.pos = { ...c };
    if (other) other.pos = from;
    return { units: U, msg: `${me.short} moves to ${cellName(c)}${other ? `, swapping with ${other.short}` : ''}. Enemy plans stay on their spaces.`, cells: [c, from] };
  }
  let target;
  if (mv.kind === 'close') {
    const lane = step.target.lane;
    target = live(U, 'foe').filter((f) => f.pos.lane === lane).sort((a, b) => a.pos.col - b.pos.col)[0];
    if (!target) return { units: U, msg: `${me.short}: ${mv.name} swings at an empty ${LANES[lane]} lane.`, cells: [] };
  } else {
    target = U.find((u) => u.id === step.target.fid);
    if (!target || target.dead) return { units: U, msg: `${me.short}: ${mv.name}, but the target is gone.`, cells: [] };
  }
  const r = hurt(target, mv.dmg || 0, mv.soulDmg || 0);
  if (mv.vuln) target.vuln = true;
  const bits = [];
  if (mv.dmg) bits.push(`−${r.d} health${r.blocked ? ` (${r.blocked} blocked)` : ''}${target.resist ? ' (resisted half)' : ''}`);
  if (mv.soulDmg) bits.push(`−${mv.soulDmg} soul`);
  if (mv.vuln) bits.push('cracked');
  return { units: U, msg: `${me.short}: ${mv.name} → ${target.short} ${bits.join(', ')}${target.dead ? ' ☠' : ''}.`, cells: [target.pos], hitId: target.id };
}

function Bar({ v, max, kind }) {
  return (
    <span className={`fbar ${kind}`} title={`${kind} ${v}/${max}`}>
      <i style={{ width: `${(100 * v) / max}%` }} />
      <b>{v}</b>
    </span>
  );
}

function Token({ u, active, onClick, draggable, onDragStart, planIcon, order }) {
  return (
    <button className={`token ${u.side}${active ? ' active' : ''}${u.hero ? ' hero' : ''}`} onClick={onClick} draggable={draggable} onDragStart={onDragStart} title={u.name}>
      <span className="face">{u.icon}</span>
      <span className="nm">{u.short}</span>
      <Bar v={u.hp} max={u.maxHp} kind="hp" />
      <Bar v={u.soul} max={u.maxSoul} kind="soul" />
      {u.side === 'ally' && <span className="sta" title="Stamina">⚡{u.stamina}</span>}
      {u.block > 0 && <span className="blk" title="Block">🛡{u.block}</span>}
      {u.vuln && <span className="vul" title="Cracked: double physical">💥</span>}
      {planIcon && (
        <span className="intent" title="What it will do">
          <em>{order}</em>
          {planIcon}
        </span>
      )}
    </button>
  );
}

export default function FightDemo() {
  const [units, setUnits] = useState(fresh);
  const [phase, setPhase] = useState('place'); // place, plan, resolve, won, lost
  const [turn, setTurn] = useState(0);
  const [sel, setSel] = useState('hero');
  const [play, setPlay] = useState([]);
  const [pending, setPending] = useState(null);
  const [theirs, setTheirs] = useState([]);
  const [steps, setSteps] = useState([]);
  const [idx, setIdx] = useState(0);
  const [flash, setFlash] = useState(null);
  const [log, setLog] = useState([]);
  const [hover, setHover] = useState(null);
  const dragItem = useRef(null);
  const unitsRef = useRef(units);
  unitsRef.current = units;

  const livePlan = useMemo(() => (phase === 'place' ? enemyPlan(units, 0) : theirs), [phase, units, theirs]);
  const byId = (id) => units.find((u) => u.id === id);
  const bench = units.filter((u) => u.side === 'ally' && !u.pos);

  // Resolve one step at a time.
  useEffect(() => {
    if (phase !== 'resolve') return;
    if (idx >= steps.length) {
      const U = unitsRef.current.map((u) => ({ ...u, block: u.side === 'ally' ? 0 : u.block, vuln: false }));
      const next = turn + 1;
      setUnits(U);
      setTurn(next);
      setTheirs(enemyPlan(U, next));
      setPlay([]);
      setFlash(null);
      setLog((l) => [...l, `— Turn ${next + 1} —`]);
      setPhase('plan');
      return;
    }
    const t = setTimeout(() => {
      const step = steps[idx];
      let U = unitsRef.current;
      if (step.side === 'foe' && idx > 0 && steps[idx - 1].side === 'ally') {
        // Enemy turn starts: their old block wears off, your crack wears off.
        U = U.map((u) => (u.side === 'foe' ? { ...u, block: 0, vuln: false } : u));
      }
      const r = apply(U, step);
      setUnits(r.units);
      setFlash({ uid: step.uid, cells: r.cells, foe: r.foe, hitId: r.hitId });
      if (r.msg) setLog((l) => [...l, r.msg]);
      const hero = r.units.find((u) => u.hero);
      if (hero.dead) return setPhase('lost');
      if (!live(r.units, 'foe').length) return setPhase('won');
      setIdx(idx + 1);
    }, 800);
    return () => clearTimeout(t);
  }, [phase, idx, steps, turn]);

  function place(lane, col) {
    if (phase !== 'place' || !sel) return;
    const U = units.map((u) => ({ ...u }));
    const me = U.find((u) => u.id === sel);
    const other = at(U, 'ally', lane, col);
    if (other && other.id !== me.id) other.pos = me.pos;
    me.pos = { lane, col };
    setUnits(U);
    const nextBench = U.find((u) => u.side === 'ally' && !u.pos);
    setSel(nextBench ? nextBench.id : null);
  }

  function addMove(uid, move) {
    if (phase !== 'plan') return;
    const u = byId(uid);
    if (!u || u.dead || canUse(u, move)) return;
    const kind = MOVES[move].kind;
    if (kind === 'self') return commit({ uid, move });
    setPending({ uid, move });
  }
  function commit(entry) {
    setPlay((p) => {
      const i = p.findIndex((x) => x.uid === entry.uid);
      if (i >= 0) return p.map((x, j) => (j === i ? entry : x));
      return [...p, entry];
    });
    setPending(null);
  }
  function pickFoeCell(lane, col) {
    if (!pending) return;
    const mv = MOVES[pending.move];
    const f = at(units, 'foe', lane, col);
    if (mv.kind === 'close') commit({ ...pending, target: { lane } });
    else if (mv.kind === 'ranged' && f) commit({ ...pending, target: { fid: f.id } });
  }
  function pickAllyCell(lane, col) {
    if (phase === 'place') return place(lane, col);
    if (pending && MOVES[pending.move].kind === 'step') {
      const me = byId(pending.uid);
      if (Math.abs(me.pos.lane - lane) + Math.abs(me.pos.col - col) === 1) commit({ ...pending, target: { cell: { lane, col } } });
      return;
    }
    const u = at(units, 'ally', lane, col);
    if (u) setSel(u.id);
  }
  function start() {
    setTheirs(enemyPlan(units, 0));
    setLog(['— Turn 1 —']);
    setPhase('plan');
    setSel('hero');
  }
  function resolve() {
    setPending(null);
    setSteps([...play.map((p) => ({ side: 'ally', ...p })), ...theirs]);
    setIdx(0);
    setPhase('resolve');
  }
  function reset() {
    setUnits(fresh());
    setPhase('place');
    setTurn(0);
    setPlay([]);
    setTheirs([]);
    setPending(null);
    setLog([]);
    setFlash(null);
    setSel('hero');
  }
  function reorder(from, to) {
    setPlay((p) => {
      const q = [...p];
      const [x] = q.splice(from, 1);
      q.splice(to, 0, x);
      return q;
    });
  }

  const threatsAt = (lane, col) => livePlan.filter((s) => s.cells.some((c) => c.lane === lane && c.col === col));
  const isHover = (side, lane, col) => hover && hover.side === side && hover.cells.some((c) => c.lane === lane && c.col === col);
  const isFlash = (side, lane, col) => {
    if (!flash) return false;
    return flash.cells?.some((c) => c && c.lane === lane && c.col === col) && ((side === 'ally') === !!(flash.foe || !flash.hitId));
  };

  const pend = pending && MOVES[pending.move];
  const selUnit = sel && byId(sel);

  function grid(side) {
    const cols = side === 'ally' ? [2, 1, 0] : [0, 1, 2];
    return (
      <div className={`fgrid ${side}`}>
        {[0, 1, 2].map((lane) =>
          cols.map((col) => {
            const u = at(units, side, lane, col);
            const threats = side === 'ally' ? threatsAt(lane, col) : [];
            const targetable =
              pend &&
              ((side === 'foe' && pend.kind === 'close' && live(units, 'foe').some((f) => f.pos.lane === lane)) ||
                (side === 'foe' && pend.kind === 'ranged' && u) ||
                (side === 'ally' && pend.kind === 'step' && Math.abs(byId(pending.uid).pos.lane - lane) + Math.abs(byId(pending.uid).pos.col - col) === 1));
            const plan = side === 'foe' && u && livePlan.find((s) => s.uid === u.id);
            const actingNow = flash && u && flash.uid === u.id;
            return (
              <div
                key={`${lane}-${col}`}
                className={`fcell${targetable ? ' targetable' : ''}${threats.length ? ' threat' : ''}${isHover(side, lane, col) ? ' hover' : ''}${isFlash(side, lane, col) ? ' flash' : ''}${actingNow ? ' acting' : ''}`}
                onClick={() => (side === 'ally' ? pickAllyCell(lane, col) : pickFoeCell(lane, col))}
                onDragOver={(e) => phase === 'place' && side === 'ally' && e.preventDefault()}
                onDrop={(e) => {
                  if (phase !== 'place' || side !== 'ally') return;
                  const id = e.dataTransfer.getData('text/unit');
                  if (id) {
                    setSel(id);
                    const U = units.map((x) => ({ ...x }));
                    const me = U.find((x) => x.id === id);
                    const other = at(U, 'ally', lane, col);
                    if (other && other.id !== id) other.pos = me.pos;
                    me.pos = { lane, col };
                    setUnits(U);
                  }
                }}
              >
                {u && (
                  <Token
                    u={u}
                    active={side === 'ally' && sel === u.id}
                    draggable={phase === 'place' && side === 'ally'}
                    onDragStart={(e) => e.dataTransfer.setData('text/unit', u.id)}
                    onClick={() => {}}
                    order={plan?.order}
                    planIcon={plan ? (plan.act.block ? `🛡${plan.act.block}` : `${plan.act.area ? '💢' : '⚔'}${plan.act.hit}`) : null}
                  />
                )}
                {threats.length > 0 && (
                  <span className="threats">
                    {threats.map((t) => (
                      <em key={t.uid} title={`${byId(t.uid).short} hits here`}>{t.order}·{t.act.hit}</em>
                    ))}
                  </span>
                )}
                {u && u.side === 'ally' && play.findIndex((p) => p.uid === u.id) >= 0 && (
                  <span className="queued">{play.findIndex((p) => p.uid === u.id) + 1}</span>
                )}
              </div>
            );
          }),
        )}
      </div>
    );
  }

  return (
    <figure className="fight">
      <ol className="phases">
        {[['place', 'Position'], ['plan', 'Stack your play'], ['resolve', 'Resolve']].map(([k, n], i) => (
          <li key={k} className={phase === k || (k === 'resolve' && ['won', 'lost'].includes(phase)) ? 'on' : ''}>
            <b>{i + 1}</b> {n}
          </li>
        ))}
        <li className="turn">{phase === 'place' ? 'Before the fight' : `Turn ${turn + 1}`}</li>
      </ol>

      <div className="fboard">
        <div className="side-lbl ally">Your side · back → front</div>
        <div className="side-lbl foe">Enemy · front → back</div>
        {grid('ally')}
        <div className="vs">⚔️</div>
        {grid('foe')}
      </div>

      {phase === 'place' && (
        <div className="fpanel">
          <p>
            <b>Place your party.</b> You can see the enemy and what each one will do first. Red marks show which of your spaces their
            first attacks would land on. Watch them move as you place. Click a unit, then a space, or drag it.
          </p>
          <div className="bench">
            {units.filter((u) => u.side === 'ally').map((u) => (
              <button key={u.id} className={`bench-u${sel === u.id ? ' on' : ''}${u.pos ? ' placed' : ''}`} draggable onDragStart={(e) => e.dataTransfer.setData('text/unit', u.id)} onClick={() => setSel(u.id)}>
                {u.icon} {u.short}
              </button>
            ))}
          </div>
          <button className="go" disabled={bench.length > 0} onClick={start}>Start the fight</button>
        </div>
      )}

      {phase === 'plan' && (
        <div className="fpanel">
          <div className="tray">
            <div className="tray-who">
              {live(units, 'ally').map((u) => (
                <button key={u.id} className={sel === u.id ? 'on' : ''} onClick={() => { setSel(u.id); setPending(null); }}>
                  {u.icon} {u.short}
                </button>
              ))}
            </div>
            {selUnit && !selUnit.dead && (
              <div className="cards">
                {selUnit.moves.map((m) => {
                  const mv = MOVES[m];
                  const no = canUse(selUnit, m);
                  return (
                    <button
                      key={m}
                      className={`mcard ${mv.kind}${no ? ' no' : ''}${pending?.move === m ? ' picking' : ''}`}
                      draggable={!no}
                      onDragStart={(e) => e.dataTransfer.setData('text/move', `${selUnit.id}:${m}`)}
                      onClick={() => addMove(selUnit.id, m)}
                      title={no || mv.text}
                    >
                      <span className="mi">{mv.icon}</span>
                      <b>{mv.name}</b>
                      <small>{mv.text}</small>
                      {mv.cost && <i className="mc">{mv.cost.stamina ? `⚡${mv.cost.stamina}` : `👻${mv.cost.soul}`}</i>}
                      {no && <i className="why">{no}</i>}
                    </button>
                  );
                })}
              </div>
            )}
            {pend && (
              <p className="pick">
                {pend.kind === 'close' && 'Pick a lane on the enemy side. A close hit lands on whoever stands at the front of that lane when it resolves.'}
                {pend.kind === 'ranged' && 'Pick any enemy.'}
                {pend.kind === 'step' && 'Pick a space next to this unit on your side.'}{' '}
                <button onClick={() => setPending(null)}>Cancel</button>
              </p>
            )}
          </div>
        </div>
      )}

      {phase !== 'place' && (
        <div className="timelines">
          <div
            className="tl mine"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              const d = e.dataTransfer.getData('text/move');
              if (d) {
                const [uid, m] = d.split(':');
                addMove(uid, m);
              }
            }}
          >
            <h4>Your play</h4>
            {play.length === 0 && <span className="empty">Drag moves here, or click them. Order matters: they resolve left to right.</span>}
            {play.map((p, i) => {
              const u = byId(p.uid);
              const mv = MOVES[p.move];
              const cur = phase === 'resolve' && steps[idx] === undefined ? false : phase === 'resolve' && idx === i;
              return (
                <div
                  key={p.uid}
                  className={`slot${cur ? ' now' : ''}${phase === 'resolve' && i < idx ? ' done' : ''}`}
                  draggable={phase === 'plan'}
                  onDragStart={() => (dragItem.current = i)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.stopPropagation();
                    if (dragItem.current != null) reorder(dragItem.current, i);
                    dragItem.current = null;
                  }}
                >
                  <em>{i + 1}</em>
                  <span>{u.icon}{mv.icon}</span>
                  <small>{describe({ side: 'ally', ...p }, units).split(': ')[1]}</small>
                  {phase === 'plan' && (
                    <span className="ctl">
                      <button disabled={i === 0} onClick={() => reorder(i, i - 1)} aria-label="Earlier">◀</button>
                      <button disabled={i === play.length - 1} onClick={() => reorder(i, i + 1)} aria-label="Later">▶</button>
                      <button onClick={() => setPlay(play.filter((_, j) => j !== i))} aria-label="Remove">✕</button>
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          <div className="tl theirs">
            <h4>Their play</h4>
            {theirs.map((s, i) => {
              const k = play.length + i;
              return (
                <div
                  key={s.uid}
                  className={`slot foe${phase === 'resolve' && idx === k ? ' now' : ''}${phase === 'resolve' && k < idx ? ' done' : ''}`}
                  onMouseEnter={() => setHover({ side: 'ally', cells: s.cells })}
                  onMouseLeave={() => setHover(null)}
                >
                  <em>{s.order}</em>
                  <span>{byId(s.uid).icon}{s.act.block ? '🛡' : s.act.area ? '💢' : '⚔'}</span>
                  <small>{describe(s, units).split(': ')[1] || describe(s, units)}</small>
                </div>
              );
            })}
          </div>
          {phase === 'plan' && (
            <button className="go" onClick={resolve}>Resolve turn ▸</button>
          )}
          {phase === 'resolve' && <p className="resolving">Your play first, then theirs…</p>}
          {(phase === 'won' || phase === 'lost') && (
            <p className={`result ${phase}`}>
              {phase === 'won' ? `Won on turn ${turn + 1}.` : 'Your hero fell. The run is over, and time rewinds.'} <button onClick={reset}>Play it again</button>
            </p>
          )}
        </div>
      )}

      {log.length > 0 && (
        <ol className="flog">
          {log.slice(-7).map((l, i) => <li key={i + l}>{l}</li>)}
        </ol>
      )}
      {phase !== 'place' && phase !== 'resolve' && !['won', 'lost'].includes(phase) && (
        <button className="reset" onClick={reset}>Start over</button>
      )}
    </figure>
  );
}
