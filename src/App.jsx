import React, { useEffect, useMemo, useState } from 'react';
import { GROUPS, PAGES, CONTENT, TEXT } from './pages.js';
import { LabelledItem, Tag, LABELS } from './components/Label.jsx';
import actMap from './components/actMap.js';

const routeFromHash = () => decodeURIComponent(location.hash.replace(/^#\/?/, '')) || 'home';

// Components used for every Markdown page.
const mdComponents = {
  li: LabelledItem,
  table: (props) => (
    <div className="scroll">
      <table {...props} />
    </div>
  ),
  a: ({ href = '', ...props }) =>
    /^https?:/.test(href) ? <a href={href} target="_blank" rel="noreferrer" {...props} /> : <a href={href} {...props} />,
};

function useRoute() {
  const [route, setRoute] = useState(routeFromHash);
  useEffect(() => {
    const on = () => {
      setRoute(routeFromHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

function snippet(text, q) {
  const i = text.toLowerCase().indexOf(q);
  if (i < 0) return '';
  const s = text.slice(Math.max(0, i - 50), i + 90).replace(/[#*|[\]`]/g, '').replace(/\s+/g, ' ');
  return (i > 50 ? '…' : '') + s + '…';
}

function Search({ onPick }) {
  const [q, setQ] = useState('');
  const results = useMemo(() => {
    const n = q.trim().toLowerCase();
    if (n.length < 2) return [];
    return PAGES.map((p) => {
      const t = TEXT[p.id] || '';
      const inTitle = p.title.toLowerCase().includes(n);
      const s = snippet(t, n);
      return inTitle || s ? { ...p, s, rank: inTitle ? 0 : 1 } : null;
    })
      .filter(Boolean)
      .sort((a, b) => a.rank - b.rank)
      .slice(0, 8);
  }, [q]);
  return (
    <div className="search">
      <label htmlFor="q" className="sr">Search the wiki</label>
      <input id="q" type="search" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} />
      {results.length > 0 && (
        <ul className="results">
          {results.map((r) => (
            <li key={r.id}>
              <a href={`#${r.id}`} onClick={() => { setQ(''); onPick(); }}>
                <b>{r.title}</b>
                {r.s && <span>{r.s}</span>}
              </a>
            </li>
          ))}
        </ul>
      )}
      {q.trim().length >= 2 && results.length === 0 && <p className="none">No matches.</p>}
    </div>
  );
}

function Sidebar({ route, open, close }) {
  return (
    <aside className={open ? 'side open' : 'side'} aria-label="Pages" id="side">
      <a className="brand" href="#home" onClick={close}>MobCraft</a>
      <Search onPick={close} />
      <nav>
        {GROUPS.map((g) => (
          <section key={g.title}>
            <h2>{g.title}</h2>
            <ul>
              {g.pages.map(([id, title]) => (
                <li key={id}>
                  <a href={`#${id}`} aria-current={route === id ? 'page' : undefined} onClick={close}>{title}</a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </nav>
    </aside>
  );
}

function Home() {
  return (
    <>
      <div className="hero">
        <div>
          <h1>MobCraft</h1>
          <p>
            A replayable, story-driven roguelike. You are the first Player to spawn in a thousand years. Every death sends you
            back in time. Recruit a party, cross a dangerous world against the clock, and gather nine memories to learn what
            happened to the others.
          </p>
          <p><a className="button" href="#start-here">Start here</a></p>
        </div>
        <figure>
          <div dangerouslySetInnerHTML={{ __html: actMap }} />
          <figcaption>A sketch of Act 1. Numbers are time costs.</figcaption>
        </figure>
      </div>
      {GROUPS.map((g) => (
        <section key={g.title} className="group">
          <h2>{g.title}</h2>
          <div className="cards">
            {g.pages.map(([id, title, desc]) => (
              <a key={id} href={`#${id}`}>
                <b>{title}</b>
                <span>{desc}</span>
              </a>
            ))}
          </div>
        </section>
      ))}
      <h2>What the labels mean</h2>
      <ul className="legend">
        {Object.entries(LABELS).map(([k, v]) => (
          <li key={k}><Tag kind={k} /> {v.meaning}</li>
        ))}
      </ul>
    </>
  );
}

function Pager({ id }) {
  const i = PAGES.findIndex((p) => p.id === id);
  if (i < 0) return null;
  const prev = PAGES[i - 1];
  const next = PAGES[i + 1];
  return (
    <nav className="pager" aria-label="Next and previous">
      {prev ? <a href={`#${prev.id}`}>← {prev.title}</a> : <span />}
      {next ? <a href={`#${next.id}`}>{next.title} →</a> : <span />}
    </nav>
  );
}

export default function App() {
  const route = useRoute();
  const [open, setOpen] = useState(false);
  const Page = CONTENT[route];
  const meta = PAGES.find((p) => p.id === route);

  useEffect(() => {
    document.title = meta ? `${meta.title} · MobCraft wiki` : 'MobCraft design wiki';
  }, [meta]);

  return (
    <div className="layout">
      <header className="top">
        <button aria-expanded={open} aria-controls="side" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <a href="#home">MobCraft</a>
      </header>
      <Sidebar route={route} open={open} close={() => setOpen(false)} />
      <main>
        {route === 'home' ? (
          <Home />
        ) : Page ? (
          <article>
            {meta && <p className="crumb">{meta.group}</p>}
            <Page components={mdComponents} />
            <Pager id={route} />
          </article>
        ) : (
          <article>
            <h1>Not found</h1>
            <p>There's no page called “{route}”. <a href="#home">Go home</a>.</p>
          </article>
        )}
      </main>
    </div>
  );
}
