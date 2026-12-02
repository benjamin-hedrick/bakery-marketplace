// Tests for scripts/docs/reconcile.mjs (WI-AGENT-006, the reconcile step's inputs). The fixtures use made-up branch names.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import {
  coveredSessions,
  findRecords,
  newRecordPath,
  RECORD_RE,
  rollOffPlan,
  uncoveredSessions,
} from '../../docs/reconcile.mjs';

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
});
