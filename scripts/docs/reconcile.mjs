#!/usr/bin/env node
// The inputs of a reconcile (WI-AGENT-006, docs/method/working-cycle.md step 1): which session files no reconcile record covers yet, the
// latest reconcile record, and the commits since it. It reads; it writes nothing and commits nothing. The reconcile skill uses it.
// Records are docs/coordination/<YYYY-MM>/<YYYY-MM-DD>T<HHMM>Z-<kind>-<branch slug>-<4 hex>.md, kind `reconcile` or `grooming`; a reconcile
// record's front matter lists the session files it covers (`covers`), which is how coverage is known: session files are never marked.
//
//   node scripts/docs/reconcile.mjs                       the inputs for the current branch
//   node scripts/docs/reconcile.mjs --branch <name>       the same for another branch
//   node scripts/docs/reconcile.mjs --all                 uncovered session files on every branch (for a weekly or release reconcile)
//   node scripts/docs/reconcile.mjs --new-path <kind>     a fresh record path for the current branch (kind: reconcile or grooming)
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { findSessionFiles, parseFrontMatter, readSession, slugify } from './resume.mjs';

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

// The session files a reconcile record covers, across all reconcile records.
export function coveredSessions(records) {
  const covered = new Set();
  for (const r of records) if (r.kind === 'reconcile') for (const f of [r.data.covers ?? []].flat()) covered.add(String(f));
  return covered;
}

// Session files no reconcile record covers; with a branch, only that branch's (by the branch in the session's front matter).
export function uncoveredSessions(sessions, covered, branch) {
  return sessions.filter((s) => !covered.has(s.file) && (branch === undefined || s.data.branch === branch));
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
  const all = process.argv.includes('--all');
  const records = findRecords(root);
  const sessions = findSessionFiles(root).map((f) => readSession(root, f));
  const open = uncoveredSessions(sessions, coveredSessions(records), all ? undefined : branch);
  const last = records.find((r) => r.kind === 'reconcile' && (all || r.data.branch === branch));

  // The commits to read: since the last reconcile's head when it is on this branch's history, else since the branch left origin/main.
  const ref = branch === current ? 'HEAD' : branch;
  const lastHead = last?.data.head ? String(last.data.head) : null;
  const onHistory = lastHead && git(root, ['merge-base', '--is-ancestor', lastHead, ref], true) !== null;
  const base = onHistory ? lastHead : git(root, ['merge-base', 'origin/main', ref], true);
  const commits = base ? git(root, ['log', '--format=%h %s', `${base}..${ref}`], true) : null;

  const lines = [`Reconcile inputs: ${all ? 'every branch' : branch}`];
  lines.push(last ? `Last reconcile record: ${last.file} (head ${lastHead ?? '?'})` : 'Last reconcile record: none');
  lines.push(`Session files not covered by a reconcile record: ${open.length}`);
  for (const s of open) lines.push(`  ${s.file}  branch ${s.data.branch ?? '?'}  head ${s.data.head ?? '?'}`);
  const list = commits ? commits.split('\n').filter(Boolean) : [];
  lines.push(
    base
      ? `Commits since ${onHistory ? 'the last reconcile' : 'the branch left origin/main'} (${base.slice(0, 8)}..${ref}): ${list.length}`
      : 'Commits: no base found (no origin/main?)',
  );
  for (const c of list) lines.push(`  ${c.length > 140 ? c.slice(0, 137) + '...' : c}`);
  console.log(lines.join('\n'));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
