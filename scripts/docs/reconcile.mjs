#!/usr/bin/env node
// The inputs of a reconcile (WI-AGENT-006, docs/method/working-cycle.md step 1): which session files no reconcile record covers yet, the
// latest reconcile record, and the commits since it. It reads; it writes nothing and commits nothing. The reconcile skill uses it.
// Records are docs/coordination/<YYYY-MM>/<YYYY-MM-DD>T<HHMM>Z-<kind>-<branch slug>-<4 hex>.md, kind `reconcile` or `grooming`; a reconcile
// record's front matter lists the session files it covers (`covers`), which is how coverage is known: session files are never marked.
//
//   node scripts/docs/reconcile.mjs                       the inputs for the current branch: the records and session files that name
//                                                         it or whose head is on its history (a stacked branch included; R20261203-2)
//   node scripts/docs/reconcile.mjs --branch <name>       the same for another branch
//   node scripts/docs/reconcile.mjs --all                 uncovered session files on every branch (for a weekly or release reconcile)
//   node scripts/docs/reconcile.mjs --new-path <kind>     a fresh record path for the current branch (kind: reconcile or grooming)
//   node scripts/docs/reconcile.mjs --roll-off            the session files ready to roll off (step 3), and where each goes; changes nothing
//   node scripts/docs/reconcile.mjs --roll-off --apply    moves them with `git mv` (staged, not committed)
// Roll-off (the lead, 2026-12-02): a session file moves to docs/history/sessions/<YYYY-MM>/ once a reconcile record that covers it has
// `status: applied`. The destination is a folder in this repository for now, so the organization is settled first and a later copy to
// another repository and a purge stay simple. resume.mjs reads the history folder too. The records themselves stay in docs/coordination/.
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { findSessionFiles, parseFrontMatter, readSession, sameSubject, slugify } from './resume.mjs';

export const COORDINATION_DIRS = ['docs/coordination', 'docs/history/coordination'];
export const KINDS = ['reconcile', 'grooming'];
export const RECORD_RE = /^(\d{4}-\d{2}-\d{2})T(\d{4})Z-(reconcile|grooming)-([a-z0-9-]+)-([0-9a-f]{4})\.md$/;

export function newRecordPath(kind, branch, now = new Date(), suffix = randomBytes(2).toString('hex')) {
  if (!KINDS.includes(kind)) throw new Error(`kind must be one of ${KINDS.join(', ')}: ${kind}`);
  const iso = now.toISOString();
  const day = iso.slice(0, 10);
  const time = iso.slice(11, 13) + iso.slice(14, 16);
  return `docs/coordination/${day.slice(0, 7)}/${day}T${time}Z-${kind}-${slugify(branch)}-${suffix}.md`;
}

// Every record under the coordination folders, newest first, with its kind and front matter.
export function findRecords(root) {
  const found = [];
  const walk = (rel) => {
    const abs = path.join(root, rel);
    if (!existsSync(abs)) return;
    for (const e of readdirSync(abs, { withFileTypes: true })) {
      const child = `${rel}/${e.name}`;
      if (e.isDirectory()) walk(child);
      else {
        const m = RECORD_RE.exec(e.name);
        if (m) found.push({ file: child, kind: m[3], data: parseFrontMatter(readFileSync(abs + '/' + e.name, 'utf8')).data });
      }
    }
  };
  for (const d of COORDINATION_DIRS) walk(d);
  return found.sort((a, b) => path.basename(b.file).localeCompare(path.basename(a.file)));
}

// The session files reconcile records cover, by file name: a name is unique (UTC time and a random suffix) and stays the same when
// roll-off moves the file to docs/history/sessions/, so a record written before the move still covers it. `status` filters the records.
export function coveredSessions(records, status) {
  const covered = new Set();
  for (const r of records)
    if (r.kind === 'reconcile' && (status === undefined || r.data.status === status))
      for (const f of [r.data.covers ?? []].flat()) covered.add(path.posix.basename(String(f)));
  return covered;
}

// The scope test for a record or session file: everything (undefined), the branch in its front matter (a name), or a function.
function scopeTest(scope) {
  if (scope === undefined) return () => true;
  if (typeof scope === 'function') return scope;
  return (x) => x.data.branch === scope;
}

// Session files no reconcile record covers, within the scope (see scopeTest).
export function uncoveredSessions(sessions, covered, scope) {
  const inScope = scopeTest(scope);
  return sessions.filter((s) => !covered.has(path.posix.basename(s.file)) && inScope(s));
}

// The newest reconcile record within the scope (records come newest first from findRecords).
export function lastRecord(records, scope) {
  const inScope = scopeTest(scope);
  return records.find((r) => r.kind === 'reconcile' && inScope(r));
}

// The commit on ref's history that stands for a recorded head: the head itself, or, when a rebase rewrote it, the one commit on
// ref's history with its subject (as resume.mjs does, WI-AGENT-003). Null when the head is unknown here or no single commit matches.
export function headOnHistory(root, head, ref) {
  if (head === undefined || head === null || head === '') return null;
  const h = String(head);
  if (git(root, ['cat-file', '-e', `${h}^{commit}`], true) === null) return null;
  if (git(root, ['merge-base', '--is-ancestor', h, ref], true) !== null) return h;
  const matches = sameSubject(root, h, ref);
  return matches.length === 1 ? matches[0] : null;
}

// Session files still under docs/sessions/ that an applied reconcile record covers, with where each goes.
export function rollOffPlan(records, sessionFiles) {
  const applied = coveredSessions(records, 'applied');
  return sessionFiles
    .filter((f) => f.startsWith('docs/sessions/') && applied.has(path.posix.basename(f)))
    .map((from) => ({ from, to: from.replace(/^docs\/sessions\//, 'docs/history/sessions/') }));
}

function git(root, args, allowFail = false) {
  try {
    return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  } catch (e) {
    if (allowFail) return null;
    throw e;
  }
}

function arg(name) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

function main() {
  const root = git(process.cwd(), ['rev-parse', '--show-toplevel']);
  const current = git(root, ['rev-parse', '--abbrev-ref', 'HEAD']);
  const branch = arg('--branch') ?? current;
  if (process.argv.includes('--new-path')) {
    console.log(newRecordPath(arg('--new-path'), branch));
    return;
  }
  const records = findRecords(root);
  if (process.argv.includes('--roll-off')) {
    const plan = rollOffPlan(records, findSessionFiles(root));
    const apply = process.argv.includes('--apply');
    console.log(`Session files ready to roll off (covered by an applied reconcile record): ${plan.length}`);
    for (const { from, to } of plan) {
      console.log(`  ${from} -> ${to}`);
      if (apply) {
        mkdirSync(path.join(root, path.dirname(to)), { recursive: true });
        git(root, ['mv', from, to]);
      }
    }
    if (apply && plan.length > 0) console.log('Moved and staged; not committed.');
    else if (plan.length > 0) console.log('Nothing moved: add --apply to move them.');
    return;
  }
  const all = process.argv.includes('--all');
  const ref = branch === current ? 'HEAD' : branch;
  // For one branch, a record or session file is in scope when it names the branch or its head is on the branch's history: a branch
  // stacked on another, or cut from main after a reconcile, carries records and session files written on other branches.
  const scope = all ? undefined : (x) => x.data.branch === branch || headOnHistory(root, x.data.head, ref) !== null;
  const sessions = findSessionFiles(root).map((f) => readSession(root, f));
  const open = uncoveredSessions(sessions, coveredSessions(records), scope);
  const last = lastRecord(records, scope);

  // The commits to read: since the last reconcile's head when it is on this branch's history (or its subject is, after a rebase), else
  // since the branch left origin/main.
  const lastHead = last?.data.head ? String(last.data.head) : null;
  const lastId = headOnHistory(root, lastHead, ref);
  const base = lastId ?? git(root, ['merge-base', 'origin/main', ref], true);
  const commits = base ? git(root, ['log', '--format=%h %s', `${base}..${ref}`], true) : null;

  const lines = [`Reconcile inputs: ${all ? 'every branch' : branch}`];
  lines.push(
    last
      ? `Last reconcile record: ${last.file} (head ${lastHead ?? '?'}${lastId && lastId !== lastHead ? `, rewritten by a rebase: ${lastId} has its subject` : ''})`
      : 'Last reconcile record: none',
  );
  lines.push(`Session files not covered by a reconcile record: ${open.length}`);
  for (const s of open) lines.push(`  ${s.file}  branch ${s.data.branch ?? '?'}  head ${s.data.head ?? '?'}`);
  const list = commits ? commits.split('\n').filter(Boolean) : [];
  lines.push(
    base
      ? `Commits since ${lastId ? 'the last reconcile' : 'the branch left origin/main'} (${base.slice(0, 8)}..${ref}): ${list.length}`
      : 'Commits: no base found (no origin/main?)',
  );
  for (const c of list) lines.push(`  ${c.length > 140 ? c.slice(0, 137) + '...' : c}`);
  console.log(lines.join('\n'));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
