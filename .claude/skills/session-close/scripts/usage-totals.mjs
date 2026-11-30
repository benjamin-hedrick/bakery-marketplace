#!/usr/bin/env node
// Reads the session cost table in docs/method/ai-collaboration.md ("What the sessions cost") and prints what a new usage
// record must update by hand: the Total row, and the figures of the "By model" paragraph. Read-only; it changes nothing.
//
//   node .claude/skills/session-close/scripts/usage-totals.mjs [path to ai-collaboration.md]
//
// Table rows: | Session | Model | Work | Relative cost | API time | Lines added |, API time as "14 min" or "1 h 27 min".
import { readFileSync } from 'node:fs';

const file = process.argv[2] ?? 'docs/method/ai-collaboration.md';
const lines = readFileSync(file, 'utf8').split(/\r?\n/);
const start = lines.findIndex((l) => l.startsWith('## What the sessions cost'));
if (start < 0) throw new Error(`no "What the sessions cost" section in ${file}`);

const minutes = (s) => {
  const h = /(\d+)\s*h/.exec(s);
  const m = /(\d+)\s*min/.exec(s);
  if (!h && !m) return NaN;
  return (h ? Number(h[1]) * 60 : 0) + (m ? Number(m[1]) : 0);
};
const hm = (min) => (min >= 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${min} min`);
const num = (s) => Number(String(s).replace(/[*,]/g, ''));
const fmt = (n) => n.toLocaleString('en-US');

const rows = [];
let totalRow = null;
for (let i = start + 1; i < lines.length && !lines[i].startsWith('## '); i++) {
  const line = lines[i];
  if (!line.startsWith('|') || /^\|\s*-/.test(line) || line.startsWith('| Session')) continue;
  const cells = line
    .split('|')
    .slice(1, -1)
    .map((c) => c.trim());
  if (cells[0] === '**Total**') {
    totalRow = { cost: num(cells[3]), min: minutes(cells[4]), lines: num(cells[5]) };
    continue;
  }
  const row = {
    session: cells[0],
    model: cells[1] || '(none)',
    cost: num(cells[3]),
    min: minutes(cells[4]),
    lines: num(cells[5]),
  };
  if ([row.cost, row.min, row.lines].some(Number.isNaN)) console.log(`cannot read row: ${row.session}`);
  rows.push(row);
}

const sum = (rs, k) => rs.reduce((s, r) => s + (Number.isNaN(r[k]) ? 0 : r[k]), 0);
const cost = sum(rows, 'cost');
const min = sum(rows, 'min');
const added = sum(rows, 'lines');
console.log(`${rows.length} session rows`);
console.log(`Total row should read: | **Total** | |  | **${cost.toFixed(2)}** | **${hm(min)}** | **${fmt(added)}** |`);
if (totalRow) {
  const same = totalRow.cost.toFixed(2) === cost.toFixed(2) && totalRow.min === min && totalRow.lines === added;
  console.log(
    same
      ? 'The Total row in the file matches.'
      : `The Total row in the file differs: ${totalRow.cost} / ${hm(totalRow.min)} / ${fmt(totalRow.lines)}`,
  );
}

console.log('\nBy model:');
for (const model of [...new Set(rows.map((r) => r.model))]) {
  const rs = rows.filter((r) => r.model === model);
  const c = sum(rs, 'cost');
  const m = sum(rs, 'min');
  const l = sum(rs, 'lines');
  console.log(
    `${model} did ${rs.length} sessions, ${c.toFixed(2)} relative cost, ${hm(m)} API time and ${fmt(l)} lines added, ` +
      `which is ${((c / l) * 1000).toFixed(2)} relative cost per 1,000 lines added and ${(c / (m / 60)).toFixed(2)} per API hour`,
  );
}
