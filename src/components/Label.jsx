import React, { cloneElement, isValidElement } from 'react';

// A list item that starts with [raw], [leaning], [locked] or [idea]
// gets a coloured tag instead of the bracketed word.
export const LABELS = {
  raw: { name: 'Raw', meaning: 'Said once. Only tidied.' },
  leaning: { name: 'Leaning', meaning: 'Sounded sure about it.' },
  locked: { name: 'Locked', meaning: 'Explicitly decided. Nothing is yet.' },
  idea: { name: 'Suggestion', meaning: "Claude's idea, not yours." },
};
const RX = /^\[(raw|leaning|locked|idea)\]\s*/;

function strip(node) {
  if (typeof node === 'string') {
    const m = node.match(RX);
    return m ? [m[1], node.slice(m[0].length)] : null;
  }
  if (Array.isArray(node)) {
    if (!node.length) return null;
    const r = strip(node[0]);
    return r ? [r[0], [r[1], ...node.slice(1)]] : null;
  }
  if (isValidElement(node) && node.props.children != null) {
    const r = strip(node.props.children);
    return r ? [r[0], cloneElement(node, undefined, ...[].concat(r[1]))] : null;
  }
  return null;
}

export function Tag({ kind }) {
  return <span className={`tag ${kind}`}>{LABELS[kind].name}</span>;
}

export function LabelledItem({ children, ...rest }) {
  const r = strip(children);
  if (!r) return <li {...rest}>{children}</li>;
  return (
    <li {...rest} className={`labelled ${r[0]}`}>
      <Tag kind={r[0]} /> {r[1]}
    </li>
  );
}
