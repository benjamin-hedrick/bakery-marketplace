// Tests for scripts/agent/analysis-tree.mjs (WI-AGENT-005). Each test builds a small git repository in a temporary folder, so
// nothing here reads or writes this repository except the one test that parses a real packet.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildTree, isInside, parsePacket } from '../../agent/analysis-tree.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');

function fixtureRepo() {
  const dir = mkdtempSync(path.join(tmpdir(), 'analysis-tree-'));
  const repo = path.join(dir, 'repo');
  const files = {
    'README.md': '# readme names the answer: secret-answer\n',
    'CLAUDE.md': 'rules\n',
    '.claude/rules/a.md': 'rule\n',
    '.claude/settings.json': '{}\n',
    'docs/architecture/adr/0001-kept.md': '# kept\n',
    'docs/architecture/notes.md': 'secret-answer\n',
    'docs/governance/open-items-register.md': 'secret-answer\n',
    'apps/x/README.md': 'secret-answer\n',
    'apps/x/src/a.ts': 'export const a = "secret-answer"; // code is the subject, never checked\n',
    'apps/x/config.yml': 'flag: secret-answer\n',
  };
  for (const [rel, text] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(repo, rel)), { recursive: true });
    writeFileSync(path.join(repo, rel), text);
  }
  const g = (...a) =>
    execFileSync('git', ['-C', repo, '-c', 'user.name=t', '-c', 'user.email=t@example.invalid', ...a], {
      encoding: 'utf8',
    });
  g('init', '-q');
  g('add', '-A');
  g('commit', '-q', '-m', 'fixture');
  const sha = g('rev-parse', '--short', 'HEAD').trim();
  const packet = path.join(dir, 'AP-999.md');
  writeFileSync(
    packet,
    `# AP-999\n\n**Version:** 1 · pinned to commit \`${sha}\` · 2026-12-01\n\n## Read\n\n- \`docs/architecture/adr/0001-kept.md\`\n- \`apps/x/src/*.ts\`\n\n## Do not read\n\n- \`docs/architecture/notes.md\`\n`,
  );
  return { dir, repo, sha, packet };
}

describe('analysis-tree', () => {
  test('a real packet: the pin and the listed documents, not the wildcards or the "Do not read" section', () => {
    const { pin, keep } = parsePacket(
      readFileSync(path.join(root, 'docs/agent-tasks/analysis/AP-002-trace-propagation.md'), 'utf8'),
    );
    assert.equal(pin, 'd7c2de9');
    assert.deepEqual(keep, ['docs/architecture/adr/0016-opentelemetry-tracing.md']);
  });

  test('a packet with no Read section keeps no document', () => {
    assert.deepEqual(parsePacket('pinned to commit `abc1234`\n## Output\n`x.md`\n'), { pin: 'abc1234', keep: [] });
  });

  test('isInside', () => {
    assert.equal(isInside('/a/b', '/a/b/c'), true);
    assert.equal(isInside('/a/b', '/a/b'), true);
    assert.equal(isInside('/a/b', '/a/bc'), false);
    assert.equal(isInside('/a/b', '/a'), false);
  });

  test('the tree: no history, no .claude, only the listed Markdown, the code kept, leak words found in documents only', () => {
    const f = fixtureRepo();
    try {
      const words = path.join(f.dir, 'words.txt');
      writeFileSync(words, '# a comment\nsecret-answer\n');
      const out = path.join(f.dir, 'tree');
      const r = buildTree({ packet: f.packet, out, repo: f.repo, checkWords: words });
      assert.equal(existsSync(path.join(out, '.git')), false);
      assert.equal(existsSync(path.join(out, '.claude')), false);
      assert.equal(existsSync(path.join(out, 'docs/architecture/adr/0001-kept.md')), true);
      for (const gone of [
        'README.md',
        'CLAUDE.md',
        'docs/architecture/notes.md',
        'docs/governance/open-items-register.md',
        'apps/x/README.md',
      ]) {
        assert.equal(existsSync(path.join(out, gone)), false, gone);
      }
      assert.equal(existsSync(path.join(out, 'apps/x/src/a.ts')), true);
      assert.equal(existsSync(path.join(out, '.analysis-tree.tar')), false);
      assert.deepEqual(r.hits, [{ file: 'apps/x/config.yml', word: 'secret-answer' }]);
    } finally {
      rmSync(f.dir, { recursive: true, force: true });
    }
  });

  test('refuses an output folder inside the repository, a non-empty one, a missing pin and a listed document the commit lacks', () => {
    const f = fixtureRepo();
    try {
      assert.throws(
        () => buildTree({ packet: f.packet, out: path.join(f.repo, 'tree'), repo: f.repo }),
        /inside the repository/,
      );
      const full = path.join(f.dir, 'full');
      mkdirSync(full);
      writeFileSync(path.join(full, 'x'), '');
      assert.throws(() => buildTree({ packet: f.packet, out: full, repo: f.repo }), /not empty/);
      const noPin = path.join(f.dir, 'nopin.md');
      writeFileSync(noPin, '## Read\n');
      assert.throws(() => buildTree({ packet: noPin, out: path.join(f.dir, 't2'), repo: f.repo }), /no commit/);
      const missing = path.join(f.dir, 'missing.md');
      writeFileSync(missing, `pinned to commit \`${f.sha}\`\n## Read\n\`docs/nope.md\`\n`);
      assert.throws(() => buildTree({ packet: missing, out: path.join(f.dir, 't3'), repo: f.repo }), /not in commit/);
      assert.equal(existsSync(path.join(f.dir, 't3')), false, 'nothing written before the inputs are checked');
    } finally {
      rmSync(f.dir, { recursive: true, force: true });
    }
  });
});
