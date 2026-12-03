// Tests for scripts/docs/reconcile.mjs (WI-AGENT-006, the reconcile step's inputs). The fixtures use made-up branch names.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  coveredSessions,
  findRecords,
  lastRecord,
  newRecordPath,
  RECORD_RE,
  rollOffPlan,
  uncoveredSessions,
} from '../../docs/reconcile.mjs';

const script = fileURLToPath(new URL('../../docs/reconcile.mjs', import.meta.url));

describe('reconcile: records and coverage', () => {
  test('a new record path names the month, the UTC time, the kind, the branch slug and a suffix', () => {
    const p = newRecordPath('reconcile', 'feature/Example Branch', new Date('2026-12-02T09:05:00Z'), 'ab12');
    assert.equal(p, 'docs/coordination/2026-12/2026-12-02T0905Z-reconcile-feature-example-branch-ab12.md');
    assert.ok(RECORD_RE.test(path.basename(p)));
    assert.throws(() => newRecordPath('standup', 'main'), /kind must be one of/);
  });

  test('coverage comes from reconcile records only, and a session listed by any of them is covered', () => {
    const records = [
      { kind: 'reconcile', data: { covers: ['docs/sessions/2026-12/a.md', 'docs/sessions/2026-12/b.md'] } },
      { kind: 'grooming', data: { covers: ['docs/sessions/2026-12/c.md'] } },
      { kind: 'reconcile', data: { covers: 'docs/sessions/2026-12/d.md' } },
      { kind: 'reconcile', data: {} },
    ];
    assert.deepEqual([...coveredSessions(records)].sort(), ['a.md', 'b.md', 'd.md']);
  });

  test('a session file rolled off to history is still covered by the record written before the move', () => {
    const records = [{ kind: 'reconcile', data: { status: 'applied', covers: ['docs/sessions/2026-12/a.md'] } }];
    const sessions = [{ file: 'docs/history/sessions/2026-12/a.md', data: { branch: 'feature/one' } }];
    assert.deepEqual(uncoveredSessions(sessions, coveredSessions(records), undefined), []);
  });

  test('uncovered sessions are filtered by the branch in their front matter, or not at all', () => {
    const sessions = [
      { file: 'a.md', data: { branch: 'feature/one' } },
      { file: 'b.md', data: { branch: 'feature/one' } },
      { file: 'c.md', data: { branch: 'feature/two' } },
    ];
    const covered = new Set(['a.md']);
    assert.deepEqual(
      uncoveredSessions(sessions, covered, 'feature/one').map((s) => s.file),
      ['b.md'],
    );
    assert.deepEqual(
      uncoveredSessions(sessions, covered, undefined).map((s) => s.file),
      ['b.md', 'c.md'],
    );
  });

  test('roll-off takes only sessions covered by an applied reconcile record, still under docs/sessions, to the same month in history', () => {
    const records = [
      {
        kind: 'reconcile',
        data: { status: 'applied', covers: ['docs/sessions/2026-12/a.md', 'docs/history/sessions/2026-11/old.md'] },
      },
      { kind: 'reconcile', data: { status: 'proposed', covers: ['docs/sessions/2026-12/b.md'] } },
      { kind: 'grooming', data: { status: 'applied', covers: ['docs/sessions/2026-12/c.md'] } },
    ];
    const files = [
      'docs/sessions/2026-12/a.md',
      'docs/sessions/2026-12/b.md',
      'docs/sessions/2026-12/c.md',
      'docs/history/sessions/2026-11/old.md',
    ];
    assert.deepEqual(rollOffPlan(records, files), [
      { from: 'docs/sessions/2026-12/a.md', to: 'docs/history/sessions/2026-12/a.md' },
    ]);
  });

  test('records are found under the coordination folders, newest first, and other files are ignored', () => {
    const root = mkdtempSync(path.join(tmpdir(), 'reconcile-test-'));
    try {
      mkdirSync(path.join(root, 'docs/coordination/2026-12'), { recursive: true });
      const write = (name, text) => writeFileSync(path.join(root, 'docs/coordination/2026-12', name), text);
      write(
        '2026-12-01T1000Z-reconcile-feature-one-aaaa.md',
        '---\nbranch: feature/one\nhead: 0a1b2c3\ncovers: [x.md]\n---\n',
      );
      write('2026-12-02T1000Z-grooming-main-bbbb.md', '---\nbranch: main\n---\n');
      write('notes.md', '# not a record\n');
      const found = findRecords(root);
      assert.deepEqual(
        found.map((r) => [r.kind, r.data.branch]),
        [
          ['grooming', 'main'],
          ['reconcile', 'feature/one'],
        ],
      );
      assert.equal(found[1].data.head, '0a1b2c3');
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  test('the last record and the uncovered sessions take a scope: everything, a branch name, or a test', () => {
    const records = [
      { kind: 'grooming', data: { branch: 'feature/one' } },
      { kind: 'reconcile', data: { branch: 'all', head: 'h2' } },
      { kind: 'reconcile', data: { branch: 'feature/one', head: 'h1' } },
    ];
    assert.equal(lastRecord(records, undefined).data.head, 'h2');
    assert.equal(lastRecord(records, 'feature/one').data.head, 'h1');
    assert.equal(lastRecord(records, (r) => r.data.head === 'h2').data.head, 'h2');
    assert.equal(lastRecord(records, 'feature/none'), undefined);
  });
});

describe('reconcile: against a throwaway repository', () => {
  const git = (cwd, ...args) =>
    execFileSync(
      'git',
      [
        '-c',
        'user.name=Test',
        '-c',
        'user.email=test@example.invalid',
        '-c',
        'commit.gpgsign=false',
        '-c',
        'core.autocrlf=false',
        ...args,
      ],
      { cwd, encoding: 'utf8' },
    ).trim();
  const write = (dir, rel, text) => {
    mkdirSync(path.join(dir, path.dirname(rel)), { recursive: true });
    writeFileSync(path.join(dir, rel), text);
  };
  const commit = (dir, message) => {
    git(dir, 'add', '-A');
    git(dir, 'commit', '-q', '-m', message);
    return git(dir, 'rev-parse', '--short', 'HEAD');
  };
  const session = (branch, head) =>
    `---\nmodel: Opus 5.5\nbranch: ${branch}\nhead: ${head}\npushed: false\n---\n\n# S\n`;

  test('a branch stacked on another sees the record and the session files on its history, not only those named for it (R20261203-2)', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'reconcile-test-'));
    const run = () => spawnSync(process.execPath, [script], { cwd: dir, encoding: 'utf8' });
    try {
      git(dir, 'init', '-q', '-b', 'main');
      write(dir, 'base.txt', 'base\n');
      commit(dir, 'base');
      git(dir, 'checkout', '-q', '-b', 'feature/parent');
      write(dir, 'a.txt', 'one\n');
      const first = commit(dir, 'first work');
      write(dir, 'docs/sessions/2026-12/2026-12-01T1000Z-feature-parent-00aa.md', session('feature/parent', first));
      commit(dir, 'session one');
      write(
        dir,
        'docs/coordination/2026-12/2026-12-01T1100Z-reconcile-all-00bb.md',
        `---\nkind: reconcile\nbranch: all\nhead: ${first}\ncovers: [docs/sessions/2026-12/2026-12-01T1000Z-feature-parent-00aa.md]\nstatus: applied\n---\n`,
      );
      const recordCommit = commit(dir, 'the reconcile record');
      write(dir, 'b.txt', 'two\n');
      const second = commit(dir, 'second work');
      write(dir, 'docs/sessions/2026-12/2026-12-01T1200Z-feature-parent-00cc.md', session('feature/parent', second));
      commit(dir, 'session two');

      git(dir, 'checkout', '-q', '-b', 'feature/child');
      write(dir, 'c.txt', 'three\n');
      const third = commit(dir, 'child work');
      write(dir, 'docs/sessions/2026-12/2026-12-01T1300Z-feature-child-00dd.md', session('feature/child', third));
      commit(dir, 'session three');

      // A session file of a branch that is not on this history: not this branch's to reconcile.
      write(dir, 'docs/sessions/2026-12/2026-12-01T1400Z-feature-other-00ee.md', session('feature/other', '1234567'));
      commit(dir, 'a file naming another branch');

      const r = run();
      assert.equal(r.status, 0, r.stderr);
      assert.match(r.stdout, /Reconcile inputs: feature\/child/);
      assert.match(
        r.stdout,
        new RegExp(
          `Last reconcile record: docs/coordination/2026-12/2026-12-01T1100Z-reconcile-all-00bb\\.md \\(head ${first}\\)`,
        ),
      );
      assert.match(r.stdout, /Session files not covered by a reconcile record: 2/);
      assert.match(r.stdout, /2026-12-01T1200Z-feature-parent-00cc\.md {2}branch feature\/parent/);
      assert.match(r.stdout, /2026-12-01T1300Z-feature-child-00dd\.md {2}branch feature\/child/);
      assert.doesNotMatch(r.stdout, /feature-other-00ee/);
      assert.doesNotMatch(r.stdout, /feature-parent-00aa/);
      assert.match(r.stdout, /Commits since the last reconcile \(\w+\.\.HEAD\): 7/);
      assert.match(r.stdout, new RegExp(`\\b${recordCommit}\\b`));
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
