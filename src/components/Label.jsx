import React, { Children, isValidElement } from 'react';
import { MARKS, PEOPLE } from '../people.js';

// Icons for the marks. Drawn small and chunky so they read at text size.
function Icon({ who }) {
  if (who === 'bot')
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.5v3" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="12" cy="2.6" r="1.6" fill="currentColor" />
        <rect x="3.5" y="6" width="17" height="14" rx="4" fill="currentColor" />
        <circle cx="9" cy="12.5" r="2" fill="#fff" />
        <circle cx="15" cy="12.5" r="2" fill="#fff" />
        <path d="M9 17h6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  if (who === 'locked')
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.5 10V7.5a4.5 4.5 0 0 1 9 0V10" stroke="currentColor" strokeWidth="2.6" fill="none" />
        <rect x="4" y="10" width="16" height="12" rx="3" fill="currentColor" />
        <circle cx="12" cy="15.5" r="2" fill="#fff" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="5" fill="currentColor" />
      <path d="M2.5 23a9.5 9.5 0 0 1 19 0z" fill="currentColor" />
    </svg>
  );
}

export function Cite({ who }) {
  const m = MARKS[who];
  if (!m) return null;
  const label = who === 'bot' ? 'Claude: suggestion, not approved' : who === 'locked' ? 'Locked: decided' : `${m.name}: not final`;
  return (
    <span className={`cite who-${who}`} style={{ '--who': m.color }} title={label} role="img" aria-label={label}>
      <Icon who={who} />
      {PEOPLE[who] && <b>{m.name[0]}</b>}
    </span>
  );
}

// MDX renders each mark as <cite data-who="…">.
export const CiteTag = (props) => <Cite who={props['data-who']} />;

// The first mark at the very start of a list item, if any.
function leadingMark(children) {
  for (const c of Children.toArray(children)) {
    if (typeof c === 'string') {
      if (c.trim()) return null;
      continue;
    }
    if (!isValidElement(c)) return null;
    if (c.type === CiteTag) return c.props['data-who'];
    return leadingMark(c.props.children);
  }
  return null;
}

// List items that start with a mark get a coloured edge.
export function LabelledItem({ children, ...rest }) {
  const who = leadingMark(children);
  if (!who) return <li {...rest}>{children}</li>;
  return (
    <li {...rest} className={`labelled who-${who}`} style={{ '--who': MARKS[who].color }}>
      {children}
    </li>
  );
}

export function Legend() {
  return (
    <ul className="legend">
      {Object.entries(MARKS).map(([k, v]) => (
        <li key={k}>
          <Cite who={k} /> <b>{v.name}.</b> {v.meaning} <code>[{k}]</code>
        </li>
      ))}
    </ul>
  );
}
