// Turns [bot], [kaif], [locked] and the other marks in src/people.js into a
// <cite data-who="..."> element, wherever they appear in a page.
import { MARK_KEYS } from './people.js';

const RX = new RegExp(`\\[(${MARK_KEYS.join('|')})\\] ?`, 'g');

function split(value) {
  const out = [];
  let last = 0;
  RX.lastIndex = 0;
  for (let m; (m = RX.exec(value)); ) {
    if (m.index > last) out.push({ type: 'text', value: value.slice(last, m.index) });
    out.push({ type: 'cite', data: { hName: 'cite', hProperties: { dataWho: m[1] } }, children: [] });
    last = m.index + m[0].length;
  }
  if (!out.length) return null;
  if (last < value.length) out.push({ type: 'text', value: value.slice(last) });
  return out;
}

function walk(node) {
  if (!Array.isArray(node.children)) return;
  node.children = node.children.flatMap((child) => {
    if (child.type === 'text') return split(child.value) || [child];
    walk(child);
    return [child];
  });
}

export default function remarkCite() {
  return walk;
}
