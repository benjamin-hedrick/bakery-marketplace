#!/usr/bin/env node
// Where to pick up (WI-AGENT-003): prints the handoff of the latest session file for the current branch (or the latest overall), and the live
// git state next to it, so a fresh session resumes from the repository alone. It reads; it writes nothing and commits nothing.
// Session files are docs/sessions/<YYYY-MM>/<YYYY-MM-DD>T<HHMM>Z-<branch slug>-<4 hex>.md (format: docs/sessions/README.md); archived
// months under docs/history/sessions/ are read too.
//
//   node scripts/docs/resume.mjs                    the handoff for the current branch, and the git state now
//   node scripts/docs/resume.mjs --branch <name>    the same for another branch
//   node scripts/docs/resume.mjs --fetch            run git fetch --prune first, so the remote's state is current (needs the network)
//   node scripts/docs/resume.mjs --list             every session file, newest first, with its branch, head and model
//   node scripts/docs/resume.mjs --new-path         a fresh session file path for the current branch (UTC time and a random suffix)
//
// What the script cannot know: whether a gate was run. It prints the gates the handoff records, and warns when commits other than session
// files were made after the head the handoff names, because those gates were not run on them. When that head is no longer on the branch's
// history (a rebase rewrote it), the one commit on the branch with the same subject stands in for it, and the output says so.
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const SESSION_DIRS = ['docs/sessions', 'docs/history/sessions'];
export const NAME_RE = /^(\d{4}-\d{2}-\d{2})T(\d{4})Z-([a-z0-9-]+)-([0-9a-f]{4})\.md$/;

// The front matter is a small YAML subset: `key: value`, with [a, b] lists, numbers, true/false and quoted strings.
export function parseFrontMatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text);
  if (!m) return { data: {}, body: text };
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line);
    if (kv) data[kv[1]] = parseValue(kv[2].trim());
  }
  return { data, body: text.slice(m[0].length) };
}

function parseValue(v) {
  if (v.startsWith('[') && v.endsWith(']')) {
    const inner = v.slice(1, -1).trim();
    return inner === '' ? [] : inner.split(',').map((x) => parseValue(x.trim()));
  }
  if (/^(["']).*\1$/.test(v)) return v.slice(1, -1);
  if (v === 'true' || v === 'false') return v === 'true';
  if (/^-?(0|[1-9]\d*)(\.\d+)?$/.test(v)) return Number(v); // a leading zero stays text, as in a short commit id
  return v;
}

// The text under a `## <name>` heading, up to the next `## ` heading.
export function section(body, name) {
  const lines = body.split(/\r?\n/);
  const start = lines.findIndex((l) => l.trim().toLowerCase() === `## ${name}`.toLowerCase());
  if (start < 0) return null;
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((l) => /^## /.test(l));
  return (end < 0 ? rest : rest.slice(0, end)).join('\n').trim();
}

export function slugify(branch) {
  return (
    branch
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'detached'
  );
}

export function newSessionPath(branch, now = new Date(), suffix = randomBytes(2).toString('hex')) {
  const iso = now.toISOString(); // 2026-11-30T23:15:42.123Z
  const day = iso.slice(0, 10);
  const time = iso.slice(11, 13) + iso.slice(14, 16);
  return `docs/sessions/${day.slice(0, 7)}/${day}T${time}Z-${slugify(branch)}-${suffix}.md`;
}

// Every session file under the session folders, newest first (the name starts with its UTC time, so the name orders them).
export function findSessionFiles(root) {
  const found = [];
  const walk = (rel) => {
    const abs = path.join(root, rel);
    if (!existsSync(abs)) return;
    for (const e of readdirSync(abs, { withFileTypes: true })) {
      const child = `${rel}/${e.name}`;
      if (e.isDirectory()) walk(child);
      else if (NAME_RE.test(e.name)) found.push(child);
    }
  };
  for (const d of SESSION_DIRS) walk(d);
  return found.sort((a, b) => path.basename(b).localeCompare(path.basename(a)));
}

export function readSession(root, rel) {
  const { data, body } = parseFrontMatter(readFileSync(path.join(root, rel), 'utf8'));
  return { file: rel, data, body };
}

// The latest session for the branch, by the branch named in the front matter; when there is none, the latest overall.
export function pickSession(sessions, branch) {
  const own = sessions.find((s) => s.data.branch === branch);
  if (own) return { session: own, sameBranch: true };
  return { session: sessions[0] ?? null, sameBranch: false };
}

function git(root, args, { allowFail = false } = {}) {
  try {
    return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  } catch (e) {
    if (allowFail) return null;
    throw e;
  }
}

function aheadBehind(root, ref, other) {
  const out = git(root, ['rev-list', '--left-right', '--count', `${ref}...${other}`], { allowFail: true });
  if (!out) return null;
  const [ahead, behind] = out.split(/\s+/).map(Number);
  return { ahead, behind };
}

// The live state, read locally. The remote-tracking refs are as fresh as the last fetch. `ref` is HEAD for the branch checked out, or the
// branch name for another one (then the working tree is not its own, and is not reported).
export function gitState(root, branch, recordedHead, ref = 'HEAD') {
  const state = { branch, head: git(root, ['log', '-1', '--format=%h %s', ref], { allowFail: true }) };
  if (ref === 'HEAD') {
    const status = git(root, ['status', '--porcelain'], { allowFail: true }) ?? '';
    state.changed = status === '' ? 0 : status.split('\n').length;
  }
  state.vsMain = aheadBehind(root, ref, 'origin/main');
  const remoteRef = `refs/remotes/origin/${branch}`;
  state.onOrigin = git(root, ['rev-parse', '--verify', '--quiet', remoteRef], { allowFail: true }) !== null;
  state.vsOrigin = state.onOrigin ? aheadBehind(root, ref, remoteRef) : null;
  state.sinceHandoff = null;
  if (recordedHead) {
    const known = git(root, ['cat-file', '-e', `${recordedHead}^{commit}`], { allowFail: true }) !== null;
    if (!known) state.sinceHandoff = { unknown: true };
    else {
      let base = recordedHead;
      let rewrittenTo;
      const onHistory = git(root, ['merge-base', '--is-ancestor', recordedHead, ref], { allowFail: true }) !== null;
      if (!onHistory) {
        // Rewritten by a rebase (before a push, or a rebase merge): the same work under a new id, found by its subject (WI-AGENT-003).
        const matches = sameSubject(root, recordedHead, ref);
        if (matches.length !== 1) {
          state.sinceHandoff = { offHistory: true, matches: matches.length };
          return state;
        }
        base = rewrittenTo = matches[0];
      }
      const log = git(root, ['log', '--format=%h %s', `${base}..${ref}`, '--', '.', ':(exclude)docs/sessions']);
      state.sinceHandoff = { commits: log === '' ? [] : log.split('\n'), rewrittenTo };
    }
  }
  return state;
}

// The commits on ref's history whose subject is the same as the commit's, as short ids.
export function sameSubject(root, commit, ref) {
  const subject = git(root, ['log', '-1', '--format=%s', commit], { allowFail: true });
  if (!subject) return [];
  const log = git(root, ['log', '--format=%h%x1f%s', ref], { allowFail: true }) ?? '';
  return log
    .split('\n')
    .map((l) => l.split('\x1f'))
    .filter(([, s]) => s === subject)
    .map(([h]) => h);
}

export function render({ picked, branch, state, fetched }) {
  const out = [];
  out.push(`Resume: ${branch}`);
  if (!picked.session) {
    out.push('', 'No session file yet (docs/sessions/). Read docs/product/backlog/current-plan.md and the git state below.');
  } else {
    const { file, data } = picked.session;
    if (!picked.sameBranch) out.push(`No session file names branch ${branch}; this is the latest overall (branch ${data.branch ?? '?'}).`);
    const usage = data.relative_cost !== undefined ? `relative cost ${data.relative_cost}` : 'usage not read';
    out.push(`Session file: ${file}`);
    out.push(
      `  model ${data.model ?? '?'}, head at close ${data.head ?? '?'}, pushed: ${data.pushed ?? '?'}, ${usage}; work items: ${[data.work_items ?? []].flat().join(', ') || 'none'}`,
    );
  }
  out.push('', `Git now (local refs${fetched ? ', just fetched' : '; run with --fetch, or git fetch --prune, for the remote as it is now'}):`);
  out.push(`  head ${state.head ?? '(none)'}`);
  if (state.changed !== undefined) out.push(`  working tree: ${state.changed === 0 ? 'clean' : `${state.changed} changed or untracked path(s)`}`);
  out.push(`  against origin/main: ${state.vsMain ? `${state.vsMain.ahead} ahead, ${state.vsMain.behind} behind` : 'unknown (no origin/main)'}`);
  out.push(
    `  on origin: ${state.onOrigin ? `yes, ${state.vsOrigin.ahead} ahead, ${state.vsOrigin.behind} behind origin/${branch}` : `no (no origin/${branch})`}`,
  );
  if (picked.session && picked.sameBranch) {
    const since = state.sinceHandoff;
    if (!since) out.push('  since the handoff: the session file names no head');
    else if (since.unknown) out.push(`  since the handoff: its head ${picked.session.data.head} is not in this clone (rewritten or not fetched)`);
    else if (since.offHistory)
      out.push(
        `  since the handoff: its head ${picked.session.data.head} is not on this branch's history (rewritten) and ${since.matches === 0 ? 'no commit here has' : `${since.matches} commits here have`} its subject; the commits since it are not known`,
      );
    else {
      if (since.rewrittenTo)
        out.push(
          `  its head ${picked.session.data.head} is not on this branch's history (rewritten by a rebase); ${since.rewrittenTo}, the one commit here with its subject, is used instead`,
        );
      if (since.commits.length === 0) out.push('  since the handoff: no commits outside docs/sessions/');
      else {
        out.push(`  since the handoff: ${since.commits.length} commit(s) outside docs/sessions/; the gates it records were not run on them:`);
        for (const c of since.commits) out.push(`    ${c}`);
      }
    }
  }
  if (picked.session) {
    const handoff = section(picked.session.body, 'Handoff');
    out.push('', '## Handoff', '', handoff ?? '(the session file has no Handoff section)');
  }
  return out.join('\n');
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
    console.log(newSessionPath(branch));
    return;
  }
  const sessions = findSessionFiles(root).map((f) => readSession(root, f));
  if (process.argv.includes('--list')) {
    if (sessions.length === 0) console.log('No session files.');
    for (const s of sessions) console.log(`${s.file}  branch ${s.data.branch ?? '?'}  head ${s.data.head ?? '?'}  ${s.data.model ?? '?'}`);
    return;
  }
  const fetched = process.argv.includes('--fetch');
  if (fetched) git(root, ['fetch', '--prune', '--quiet']);
  const picked = pickSession(sessions, branch);
  const recordedHead = picked.sameBranch ? picked.session?.data.head : undefined;
  const ref = branch === current ? 'HEAD' : branch;
  if (ref !== 'HEAD' && git(root, ['rev-parse', '--verify', '--quiet', ref], { allowFail: true }) === null) {
    console.error(`resume: no local branch ${branch}`);
    process.exit(2);
  }
  const state = gitState(root, branch, recordedHead ? String(recordedHead) : undefined, ref);
  console.log(render({ picked, branch, state, fetched }));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
