#!/usr/bin/env node
// Runs a plugin's eval suite with `claude plugin eval` and keeps what a later reading needs: the result JSON, the HTML report,
// one trace per run, and the commit the cases came from. Run it inside WSL2 (native Windows has no sandbox for Bash cases):
//
//   wsl.exe -d Ubuntu-24.04 --cd /mnt/c/git/bakery-marketplace -- bash -lc \
//     "node scripts/agent/run-plugin-evals.mjs --model claude-opus-5-5 --tag hook --max-cost-usd 8"
//
// Options: --plugin <dir> (default scripts/agent/bakery-guard; a skill folder such as .claude/skills/pre-push also works),
// --model, --tag, --case, --runs, --ablation (none for one arm), --judge-model (llm graders; the eval's default is
// haiku), --max-cost-usd (required).
// Results go to <plugin>/evals/results/<UTC stamp>-<model>/ (git-ignored: traces hold local paths and account details).
// Three local traps this script handles (WI-AGENT-001): the eval's sandbox denies writes under /tmp, so TMPDIR is moved to
// ~/.eval-tmp; kept run folders are opened (mode 000) and deleted after their trace is copied, since they hold a copy of
// the run's Claude configuration; scaffold scripts run (--scaffold), so only use it on cases written in this repo.
import { spawnSync } from 'node:child_process';
import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

function parseArgs(argv) {
  const opts = { plugin: 'scripts/agent/bakery-guard' };
  for (let i = 0; i < argv.length; i += 2) {
    const key = argv[i]?.replace(/^--/, '');
    if (
      !['plugin', 'model', 'tag', 'case', 'runs', 'ablation', 'judge-model', 'max-cost-usd'].includes(key) ||
      argv[i + 1] === undefined
    ) {
      throw new Error(`unknown or incomplete option: ${argv[i]}`);
    }
    opts[key] = argv[i + 1];
  }
  if (!opts['max-cost-usd']) throw new Error('--max-cost-usd is required');
  return opts;
}

function git(...args) {
  const r = spawnSync('git', ['-C', root, ...args], { encoding: 'utf8' });
  return r.status === 0 ? r.stdout.trim() : 'unknown';
}

/** Copy each run's trace next to the results, then delete the kept run folder (only under ~/.eval-tmp). */
function collectTraces(result, outDir, tmpRoot) {
  const traceDir = path.join(outDir, 'traces');
  mkdirSync(traceDir, { recursive: true });
  const kept = new Set();
  for (const c of result.cases ?? []) {
    for (const [arm, runs] of Object.entries(c.arms ?? {})) {
      runs.forEach((run, i) => {
        if (!run.tracePath || !existsSync(run.tracePath)) return;
        copyFileSync(run.tracePath, path.join(traceDir, `${c.name}-${arm}-${i + 1}.jsonl`));
        kept.add(path.dirname(path.dirname(run.tracePath)));
      });
    }
  }
  for (const dir of kept) {
    if (path.dirname(dir) !== tmpRoot || !path.basename(dir).startsWith('claude-eval-')) continue;
    for (const d of [dir, path.join(dir, 'sealed')]) if (existsSync(d)) chmodSync(d, 0o700);
    spawnSync('chmod', ['-R', 'u+rwx', dir]);
    rmSync(dir, { recursive: true, force: true });
  }
  return kept.size;
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const pluginDir = path.resolve(root, opts.plugin);
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '');
  const outDir = path.join(pluginDir, 'evals', 'results', `${stamp}-${opts.model ?? 'default'}`);
  const tmpRoot = path.join(homedir(), '.eval-tmp');
  mkdirSync(outDir, { recursive: true });
  mkdirSync(tmpRoot, { recursive: true });

  const args = [
    'plugin',
    'eval',
    '.',
    '--no-publish',
    '--trust-plugin',
    '--scaffold',
    '--keep-temp',
    '--threshold',
    '0',
  ];
  args.push('--allow-tools', 'Bash', 'Write', 'Edit', 'Read', '--max-cost-usd', opts['max-cost-usd']);
  for (const k of ['model', 'tag', 'case', 'runs', 'ablation', 'judge-model'])
    if (opts[k]) args.push(`--${k}`, opts[k]);
  args.push('--output-dir', outDir, '--json', path.join(outDir, 'result.json'));

  const info = {
    startedAt: new Date().toISOString(),
    commit: git('rev-parse', 'HEAD'),
    casesChangedSinceCommit: git('status', '--porcelain', '--', path.join(opts.plugin, 'evals')) !== '',
    options: opts,
  };
  console.log(`eval: ${opts.model ?? 'default model'} -> ${path.relative(root, outDir)}`);
  const run = spawnSync('claude', args, {
    cwd: pluginDir,
    stdio: 'inherit',
    env: { ...process.env, TMPDIR: tmpRoot },
  });
  info.exitCode = run.status;
  info.finishedAt = new Date().toISOString();

  const resultPath = path.join(outDir, 'result.json');
  if (existsSync(resultPath)) {
    const result = JSON.parse(readFileSync(resultPath, 'utf8'));
    info.keptFoldersRemoved = collectTraces(result, outDir, tmpRoot);
    info.costUsd = result.costUsd;
  }
  writeFileSync(path.join(outDir, 'run-info.json'), `${JSON.stringify(info, null, 2)}\n`);
  console.log(`exit ${run.status}; cost ${info.costUsd ?? 'unknown'}; traces kept: ${info.keptFoldersRemoved ?? 0}`);
  process.exit(run.status ?? 2);
}

main();
