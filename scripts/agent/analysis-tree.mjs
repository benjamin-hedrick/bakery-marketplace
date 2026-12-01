#!/usr/bin/env node
// Builds the tree an analysis packet is run in (WI-AGENT-005): the packet's pinned commit, exported with `git archive` so there is
// no git history to read, with every Markdown file removed except the documents the packet lists under "## Read", and `.claude/`
// removed (the assistant's rules and skills name known answers). The tree holds the code and the packet's own documents only.
//
//   node scripts/agent/analysis-tree.mjs --packet docs/agent-tasks/analysis/AP-002-trace-propagation.md --out <new folder>
//
// Options: --commit <sha> (default: the packet's "pinned to commit"), --check-words <file> (words from the private key, one a
// line; reports document-like files in the tree that contain one), --repo <dir> (default: this repository).
// The output folder must be new or empty and outside the repository. Nothing outside it is written or deleted.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, realpathSync, rmSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const defaultRepo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

/** Files whose text is checked for leak words: documents and data, not source code (code is what the packet asks about). */
export const DOCUMENT_EXTENSIONS = new Set(['.md', '.txt', '.yml', '.yaml', '.json', '.html', '.xml', '.csv']);

/** The pinned commit and the Markdown documents listed under "## Read" (backticked paths ending in .md, no wildcards). */
export function parsePacket(text) {
  const pin = text.match(/pinned to commit `([0-9a-f]{7,40})`/)?.[1] ?? null;
  const read = text.match(/^## Read\s*$([\s\S]*?)(?=^## |(?![\s\S]))/m)?.[1] ?? '';
  const keep = [...read.matchAll(/`([^`*?\s]+\.md)`/g)].map((m) => m[1].replace(/^\.\//, ''));
  return { pin, keep: [...new Set(keep)] };
}

/** True when `child` is `parent` or inside it. */
export function isInside(parent, child) {
  const rel = path.relative(parent, child);
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
}

function walk(dir, base = dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, base, out);
    else out.push(path.relative(base, full).split(path.sep).join('/'));
  }
  return out;
}

function git(repo, args) {
  const r = spawnSync('git', ['-C', repo, ...args], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`git ${args.join(' ')}: ${(r.stderr || r.stdout).trim()}`);
  return r.stdout.trim();
}

/** Builds the tree; returns what was kept, removed and found. Throws before writing anything when an input is wrong. */
export function buildTree({ packet, out, commit, repo = defaultRepo, checkWords }) {
  const repoReal = realpathSync(repo);
  const { pin, keep } = parsePacket(readFileSync(packet, 'utf8'));
  const sha = commit ?? pin;
  if (!sha) throw new Error('no commit: the packet has no "pinned to commit `<sha>`" line and --commit was not given');
  const target = path.resolve(out);
  if (isInside(repoReal, target) || isInside(repoReal, existsSync(target) ? realpathSync(target) : target)) {
    throw new Error(`refusing: the output folder is inside the repository (${target})`);
  }
  if (existsSync(target) && readdirSync(target).length > 0)
    throw new Error(`refusing: the output folder is not empty (${target})`);
  const full = git(repoReal, ['rev-parse', '--verify', `${sha}^{commit}`]);
  for (const doc of keep) {
    if (spawnSync('git', ['-C', repoReal, 'cat-file', '-e', `${full}:${doc}`]).status !== 0) {
      throw new Error(`the packet lists ${doc}, which is not in commit ${sha}`);
    }
  }

  mkdirSync(target, { recursive: true });
  const tar = '.analysis-tree.tar';
  git(repoReal, ['archive', '--format=tar', '-o', path.join(target, tar), full]);
  // Relative names and the folder as the working directory: some tar builds read "C:" in a path as a remote host.
  const x = spawnSync('tar', ['-xf', tar], { cwd: target, encoding: 'utf8' });
  if (x.status !== 0) throw new Error(`tar: ${(x.stderr || x.stdout).trim()}`);

  const remove = (rel) => {
    const p = path.resolve(target, rel);
    if (!isInside(target, p) || p === target) throw new Error(`refusing to delete outside the tree: ${p}`);
    rmSync(p, { recursive: true, force: true });
  };
  remove(tar);
  const removed = [];
  if (existsSync(path.join(target, '.claude'))) {
    remove('.claude');
    removed.push('.claude/');
  }
  const keepSet = new Set(keep);
  for (const rel of walk(target)) {
    if (rel.toLowerCase().endsWith('.md') && !keepSet.has(rel)) {
      remove(rel);
      removed.push(rel);
    }
  }

  const hits = [];
  if (checkWords) {
    const words = readFileSync(checkWords, 'utf8')
      .split(/\r?\n/)
      .map((w) => w.trim())
      .filter((w) => w && !w.startsWith('#'));
    for (const rel of walk(target)) {
      if (!DOCUMENT_EXTENSIONS.has(path.extname(rel).toLowerCase())) continue;
      const text = readFileSync(path.join(target, rel), 'utf8');
      for (const w of words) if (text.includes(w)) hits.push({ file: rel, word: w });
    }
  }
  return { tree: target, commit: full, kept: keep, removed, hits };
}

function parseArgs(argv) {
  const opts = {};
  for (let i = 0; i < argv.length; i += 2) {
    const key = argv[i]?.replace(/^--/, '');
    if (!['packet', 'out', 'commit', 'check-words', 'repo'].includes(key) || argv[i + 1] === undefined) {
      throw new Error(`unknown or incomplete option: ${argv[i]}`);
    }
    opts[key === 'check-words' ? 'checkWords' : key] = argv[i + 1];
  }
  if (!opts.packet || !opts.out) throw new Error('--packet and --out are required');
  return opts;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    const r = buildTree(parseArgs(process.argv.slice(2)));
    console.log(`tree: ${r.tree}`);
    console.log(`commit: ${r.commit}`);
    console.log(`documents kept: ${r.kept.length ? r.kept.join(', ') : 'none'}`);
    console.log(`removed: ${r.removed.length} (Markdown files and .claude/)`);
    if (r.hits.length) {
      console.log(`LEAK CHECK: ${r.hits.length} hit(s) in document files:`);
      for (const h of r.hits) console.log(`  ${h.file}: ${h.word}`);
      process.exitCode = 3;
    } else
      console.log(
        'leak check: no hits' + (process.argv.includes('--check-words') ? '' : ' (not run: no --check-words)'),
      );
  } catch (e) {
    console.error(String(e.message ?? e));
    process.exitCode = 1;
  }
}
