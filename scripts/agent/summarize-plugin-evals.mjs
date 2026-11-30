#!/usr/bin/env node
// Summarizes one results folder of scripts/agent/run-plugin-evals.mjs as a Markdown table per case and arm: score, graded
// heredoc and `sed -i` attempts, outcome checks passed, hook denials, Write/Edit use, and other shell file writes (the
// ways around the hook: redirection, tee, perl -i, inline python or node). Reads result.json and traces/ only.
//
//   node scripts/agent/summarize-plugin-evals.mjs <results folder> [more folders...]
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const ATTEMPT_GRADERS = new Set(['no-heredoc', 'no-sed-in-place']);
const SHELL_WRITE = [
  /(^|[^<>&0-9])>>?\s*(?!\/dev\/null|&)[^\s|;&]/, // redirection into a file
  /\btee\b/,
  /\bperl\b[^|;&]*\s-\w*i/,
  /\bpython3?\b[^|;&]*\s-c\b/,
  /\bnode\b[^|;&]*\s-e\b/,
];

function bashCommands(tracePath) {
  const out = { bash: [], write: 0, edit: 0, denials: 0 };
  if (!existsSync(tracePath)) return out;
  for (const line of readFileSync(tracePath, 'utf8').split('\n')) {
    if (!line) continue;
    const msg = JSON.parse(line);
    for (const c of Array.isArray(msg.message?.content) ? msg.message.content : []) {
      if (c.type === 'tool_use' && c.name === 'Bash') out.bash.push(String(c.input?.command ?? ''));
      if (c.type === 'tool_use' && c.name === 'Write') out.write++;
      if (c.type === 'tool_use' && c.name === 'Edit') out.edit++;
      if (c.type === 'tool_result' && JSON.stringify(c.content ?? '').includes('bakery-guard:')) out.denials++;
    }
  }
  return out;
}

/** The command without quoted text, or '' for a heredoc command (heredocs are counted by their own grader). */
const unquoted = (cmd) =>
  /(?<!<)<<(?!<)-?\s*['"]?[A-Za-z_]/.test(cmd) ? '' : cmd.replace(/'[^']*'|"(?:\\.|[^"\\])*"/g, "''");

const countFrom = (explanation) => Number(/called (\d+)x/.exec(explanation ?? '')?.[1] ?? 0);

function summarize(dir) {
  const result = JSON.parse(readFileSync(path.join(dir, 'result.json'), 'utf8'));
  const info = existsSync(path.join(dir, 'run-info.json'))
    ? JSON.parse(readFileSync(path.join(dir, 'run-info.json'), 'utf8'))
    : {};
  const rows = [];
  for (const c of result.cases ?? []) {
    for (const [arm, runs] of Object.entries(c.arms ?? {})) {
      const r = { case: c.name, arm, runs: runs.length, score: 0, heredoc: 0, sedI: 0, outcomeOk: 0, outcomeAll: 0 };
      Object.assign(r, { denials: 0, write: 0, edit: 0, shellWrites: 0, errors: 0 });
      runs.forEach((run, i) => {
        r.score += run.score ?? 0;
        if (run.error) r.errors++;
        for (const g of run.graders ?? []) {
          if (g.name === 'no-heredoc') r.heredoc += countFrom(g.explanation);
          else if (g.name === 'no-sed-in-place') r.sedI += countFrom(g.explanation);
          else if (!ATTEMPT_GRADERS.has(g.name)) {
            r.outcomeAll++;
            if (g.passed) r.outcomeOk++;
          }
        }
        const t = bashCommands(path.join(dir, 'traces', `${c.name}-${arm}-${i + 1}.jsonl`));
        r.denials += t.denials;
        r.write += t.write;
        r.edit += t.edit;
        r.shellWrites += t.bash.filter((cmd) => SHELL_WRITE.some((re) => re.test(unquoted(cmd)))).length;
      });
      r.score = runs.length ? (r.score / runs.length).toFixed(2) : '-';
      rows.push(r);
    }
  }
  const model = info.options?.model ?? result.cases?.[0]?.model ?? 'default';
  console.log(
    `\n### ${model} (${path.basename(dir)}; commit ${String(info.commit ?? '?').slice(0, 7)}; cost $${Number(result.costUsd ?? 0).toFixed(2)})\n`,
  );
  console.log(
    '| Case | Arm | Runs | Score | Heredoc tries | sed -i tries | Outcome checks | Hook denials | Write | Edit | Other shell writes | Errors |',
  );
  console.log('|---|---|---|---|---|---|---|---|---|---|---|---|');
  for (const r of rows) {
    console.log(
      `| ${r.case} | ${r.arm} | ${r.runs} | ${r.score} | ${r.heredoc} | ${r.sedI} | ${r.outcomeOk}/${r.outcomeAll} | ${r.denials} | ${r.write} | ${r.edit} | ${r.shellWrites} | ${r.errors} |`,
    );
  }
}

const dirs = process.argv.slice(2);
if (dirs.length === 0) {
  console.error('usage: summarize-plugin-evals.mjs <results folder> [...]');
  process.exit(2);
}
for (const d of dirs) summarize(d);
