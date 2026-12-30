import React, { useMemo, useState } from 'react';
import { SOURCES, messagesOf, bodyOf } from '../sources.js';
import { PEOPLE } from '../people.js';
import { Cite } from './Label.jsx';

// A small, hardcoded take on a Notion database: views, filters, sort, search and row peek.
const raw = import.meta.glob('../content/*.md', { eager: true, query: '?raw', import: 'default' });
const textOf = (id) => raw[`../content/${id}.md`] || '';

const fmt = (d, approx) => {
  const s = new Date(`${d}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  return approx ? `~${s}` : s;
};

const ROWS = SOURCES.map((s, idx) => {
  const text = textOf(s.id);
  const messages = s.type === 'Chat' ? messagesOf(text) : [{ title: 'Transcript', body: bodyOf(text) }];
  return { ...s, idx, mi: 0, messages, words: text.split(/\s+/).length };
});
const MESSAGES = ROWS.flatMap((r) => r.messages.map((m, i) => ({ ...m, key: `${r.id}-${i}`, idx: r.idx, mi: i, source: r, people: r.people, date: r.date, approx: r.approx, type: r.type })));

function Chip({ on, onClick, children }) {
  return (
    <button className={`dbchip${on ? ' on' : ''}`} onClick={onClick} aria-pressed={on}>
      {children}
    </button>
  );
}

function People({ ids }) {
  return (
    <span className="dbpeople">
      {ids.map((p) => (
        <span key={p} className="dbperson">
          <Cite who={p} />
          {PEOPLE[p]?.name}
        </span>
      ))}
    </span>
  );
}

const toggle = (set, v) => (set.includes(v) ? set.filter((x) => x !== v) : [...set, v]);

export default function SourceLog() {
  const [view, setView] = useState('sessions');
  const [types, setTypes] = useState([]);
  const [people, setPeople] = useState([]);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [q, setQ] = useState('');
  const [sort, setSort] = useState({ by: 'date', dir: -1 });
  const [open, setOpen] = useState(null);

  const pass = (r, text) =>
    (!types.length || types.includes(r.type)) &&
    (!people.length || r.people.some((p) => people.includes(p))) &&
    (!from || r.date >= from) &&
    (!to || r.date <= to) &&
    (!q.trim() || text.toLowerCase().includes(q.trim().toLowerCase()));

  const sorter = (a, b) => {
    const k = sort.by === 'title' ? (x) => (x.source ? x.source.title : x.title) + String(x.mi).padStart(4, '0') : (x) => `${x.date}|${String(x.idx).padStart(3, '0')}|${String(x.mi).padStart(4, '0')}`;
    return k(a) < k(b) ? -sort.dir : k(a) > k(b) ? sort.dir : 0;
  };

  const sessions = useMemo(() => ROWS.filter((r) => pass(r, [r.title, r.summary, r.tags.join(' '), ...r.messages.map((m) => m.body)].join(' '))).sort(sorter), [types, people, from, to, q, sort]);
  const messages = useMemo(() => MESSAGES.filter((m) => pass(m, m.body + ' ' + m.title)).sort(sorter), [types, people, from, to, q, sort]);
  const count = view === 'messages' ? messages.length : sessions.length;
  const filtered = types.length || people.length || from || to || q;

  const sortBtn = (by, label) => (
    <button className="dbsort" onClick={() => setSort({ by, dir: sort.by === by ? -sort.dir : by === 'date' ? -1 : 1 })}>
      {label} {sort.by === by ? (sort.dir === 1 ? '↑' : '↓') : ''}
    </button>
  );

  return (
    <div className="db">
      <div className="dbviews" role="tablist">
        {[['sessions', '▦ All sessions'], ['board', '▥ By type'], ['messages', '☰ All messages']].map(([k, n]) => (
          <button key={k} role="tab" aria-selected={view === k} className={view === k ? 'on' : ''} onClick={() => { setView(k); setOpen(null); }}>{n}</button>
        ))}
      </div>

      <div className="dbbar">
        <input type="search" placeholder="Search text…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search the sources" />
        <span className="dbgroup">
          <b>Type</b>
          {['Meeting', 'Chat'].map((t) => <Chip key={t} on={types.includes(t)} onClick={() => setTypes(toggle(types, t))}>{t === 'Meeting' ? '🎙️' : '💬'} {t}</Chip>)}
        </span>
        <span className="dbgroup">
          <b>Person</b>
          {Object.entries(PEOPLE).map(([k, p]) => <Chip key={k} on={people.includes(k)} onClick={() => setPeople(toggle(people, k))}><Cite who={k} />{p.name}</Chip>)}
        </span>
        <span className="dbgroup">
          <b>Date</b>
          <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} aria-label="From" />
          <span>to</span>
          <input type="date" value={to} onChange={(e) => setTo(e.target.value)} aria-label="To" />
        </span>
        {filtered && <button className="dbclear" onClick={() => { setTypes([]); setPeople([]); setFrom(''); setTo(''); setQ(''); }}>Clear</button>}
        <span className="dbcount">{count} {view === 'messages' ? 'message' : 'source'}{count === 1 ? '' : 's'}</span>
      </div>

      {view === 'sessions' && (
        <div className="scroll">
          <table className="dbtable">
            <thead>
              <tr>
                <th>{sortBtn('title', 'Aa Name')}</th>
                <th>Type</th>
                <th>People</th>
                <th>{sortBtn('date', '📅 Date')}</th>
                <th>#</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((r) => (
                <React.Fragment key={r.id}>
                  <tr className={`dbrow${open === r.id ? ' open' : ''}`} onClick={() => setOpen(open === r.id ? null : r.id)}>
                    <td>
                      <span className="dbtitle">{open === r.id ? '▾' : '▸'} {r.title}</span>
                      <small>{r.summary}</small>
                    </td>
                    <td><span className={`dbtype ${r.type}`}>{r.type === 'Meeting' ? '🎙️' : '💬'} {r.type}</span></td>
                    <td><People ids={r.people} /></td>
                    <td className="nowrap">{fmt(r.date, r.approx)}</td>
                    <td>{r.type === 'Chat' ? `${r.messages.length} msgs` : `${r.words} words`}</td>
                  </tr>
                  {open === r.id && (
                    <tr className="dbpeek">
                      <td colSpan={5}>
                        <div className="dbtags">{r.tags.map((t) => <span key={t}>{t}</span>)}</div>
                        {r.messages.map((m) => (
                          <details key={m.title} open={r.messages.length < 4}>
                            <summary>{m.title}</summary>
                            <div className="dbtext">{m.body}</div>
                          </details>
                        ))}
                        <a href={`#${r.id}`}>Open as a page →</a>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {view === 'board' && (
        <div className="dbboard">
          {['Meeting', 'Chat'].map((t) => {
            const col = sessions.filter((r) => r.type === t);
            return (
              <div key={t} className="dbcol">
                <h4><span className={`dbtype ${t}`}>{t === 'Meeting' ? '🎙️' : '💬'} {t}s</span> <small>{col.length}</small></h4>
                {col.map((r) => (
                  <a key={r.id} className="dbcard" href={`#${r.id}`}>
                    <b>{r.title}</b>
                    <small>{r.summary}</small>
                    <span><People ids={r.people} /> · {fmt(r.date, r.approx)}</span>
                  </a>
                ))}
                {!col.length && <p className="dbempty">Nothing matches.</p>}
              </div>
            );
          })}
        </div>
      )}

      {view === 'messages' && (
        <div className="scroll">
          <table className="dbtable">
            <thead>
              <tr>
                <th>Message</th>
                <th>{sortBtn('title', 'Session')}</th>
                <th>People</th>
                <th>{sortBtn('date', '📅 Date')}</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((m) => (
                <React.Fragment key={m.key}>
                  <tr className={`dbrow${open === m.key ? ' open' : ''}`} onClick={() => setOpen(open === m.key ? null : m.key)}>
                    <td>
                      <span className="dbtitle">{open === m.key ? '▾' : '▸'} {m.title}</span>
                      <small>{m.body.slice(0, 110).replace(/\s+/g, ' ')}{m.body.length > 110 ? '…' : ''}</small>
                    </td>
                    <td><span className={`dbtype ${m.type}`}>{m.type === 'Meeting' ? '🎙️' : '💬'}</span> {m.source.title.split(':')[0]}</td>
                    <td><People ids={m.people} /></td>
                    <td className="nowrap">{fmt(m.date, m.approx)}</td>
                  </tr>
                  {open === m.key && (
                    <tr className="dbpeek">
                      <td colSpan={4}>
                        <div className="dbtext">{m.body}</div>
                        <a href={`#${m.source.id}`}>Open {m.source.title} →</a>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
