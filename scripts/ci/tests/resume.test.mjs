// Tests for scripts/docs/resume.mjs (WI-AGENT-003). The fixtures use made-up work item ids, so the traceability table credits this file
// only to the item named here.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NAME_RE, newSessionPath, parseFrontMatter, pickSession, section, slugify } from '../../docs/resume.mjs';

const script = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'docs', 'resume.mjs');

describe('resume: session files', () => {
  test('the front matter subset: text, numbers, booleans, lists, a short commit id with a leading zero', () => {
    const { data, body } = parseFrontMatter(
      '---\nmodel: Opus 5.5\nhead: 0a1b2c3\npushed: false\nwork_items: [WI-EXAMPLE-001, WI-EXAMPLE-002]\nregister: []\nrelative_cost: 1.73\n# a comment\n---\n# Title\n',
    );
    assert.deepEqual(data, {
      model: 'Opus 5.5',
      head: '0a1b2c3',
      pushed: false,
      work_items: ['WI-EXAMPLE-001', 'WI-EXAMPLE-002'],
      register: [],
      relative_cost: 1.73,
    });
    assert.equal(body, '# Title\n');
  });

  test('a section runs to the next level-two heading', () => {
    const body = '# T\n\n## Handoff\n\n- one\n### sub\n- two\n\n## Decisions\n\n- none\n';
    assert.equal(section(body, 'Handoff'), '- one\n### sub\n- two');
    assert.equal(section(body, 'Usage'), null);
  });

  test('a new path is UTC, in its month folder, with the branch slug and four hex', () => {
    const p = newSessionPath('feature/Agent_Method', new Date('2026-11-30T23:05:59Z'), '3fa2');
    assert.equal(p, 'docs/sessions/2026-11/2026-11-30T2305Z-feature-agent-method-3fa2.md');
    assert.match(path.basename(newSessionPath('main')), NAME_RE);
    assert.equal(slugify('///'), 'detached');
  });

  test('the branch named in the front matter wins; otherwise the latest overall, marked as another branch', () => {
    const sessions = [
      { file: 'b', data: { branch: 'feature/other' } },
      { file: 'a', data: { branch: 'feature/mine' } },
    ];
    assert.deepEqual(pickSession(sessions, 'feature/mine'), { session: sessions[1], sameBranch: true });
    assert.deepEqual(pickSession(sessions, 'feature/new'), { session: sessions[0], sameBranch: false });
    assert.deepEqual(pickSession([], 'main'), { session: null, sameBranch: false });
  });
});

describe('resume: against a throwaway repository', () => {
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
      {
        cwd,
        encoding: 'utf8',
      },
    ).trim();

  test('prints the handoff, and the commits made after its head outside docs/sessions/', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'resume-test-'));
    try {
      git(dir, 'init', '-q', '-b', 'feature/x');
      writeFileSync(path.join(dir, 'a.txt'), 'one\n');
      git(dir, 'add', '-A');
      git(dir, 'commit', '-q', '-m', 'the work');
      const head = git(dir, 'rev-parse', '--short', 'HEAD');
      mkdirSync(path.join(dir, 'docs', 'sessions', '2026-11'), { recursive: true });
      const file = 'docs/sessions/2026-11/2026-11-30T2300Z-feature-x-00ff.md';
      writeFileSync(
        path.join(dir, file),
        `---\nmodel: Opus 5.5\nbranch: feature/x\nhead: ${head}\npushed: false\nusage: not read\n---\n\n# S\n\n## Handoff\n\n- **Next:** step two.\n\n## Decisions\n\n- None.\n`,
      );
      git(dir, 'add', '-A');
      git(dir, 'commit', '-q', '-m', 'session file');

      let r = spawnSync(process.execPath, [script], { cwd: dir, encoding: 'utf8' });
      assert.equal(r.status, 0, r.stderr);
      assert.match(r.stdout, new RegExp(`Session file: ${file}`));
      assert.match(r.stdout, /usage not read/);
      assert.match(r.stdout, /working tree: clean/);
      assert.match(r.stdout, /against origin\/main: unknown/);
      assert.match(r.stdout, /on origin: no/);
      assert.match(r.stdout, /since the handoff: no commits outside docs\/sessions\//);
      assert.match(r.stdout, /## Handoff\n\n- \*\*Next:\*\* step two\./);
      assert.doesNotMatch(r.stdout, /## Decisions/);

      writeFileSync(path.join(dir, 'a.txt'), 'two\n');
      git(dir, 'commit', '-q', '-am', 'later work');
      r = spawnSync(process.execPath, [script], { cwd: dir, encoding: 'utf8' });
      assert.match(
        r.stdout,
        /since the handoff: 1 commit\(s\) outside docs\/sessions\/; the gates it records were not run on them:\n {4}\w+ later work/,
      );

      git(dir, 'checkout', '-q', '-b', 'feature/y');
      r = spawnSync(process.execPath, [script], { cwd: dir, encoding: 'utf8' });
      assert.match(
        r.stdout,
        /No session file names branch feature\/y; this is the latest overall \(branch feature\/x\)/,
      );
      assert.doesNotMatch(r.stdout, /since the handoff/);

      r = spawnSync(process.execPath, [script, '--branch', 'feature/none'], { cwd: dir, encoding: 'utf8' });
      assert.equal(r.status, 2);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test('a head rewritten by a rebase: the one commit with its subject stands in, and the output says so; none or several: not guessed', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'resume-test-'));
    const run = () => spawnSync(process.execPath, [script], { cwd: dir, encoding: 'utf8' });
    try {
      git(dir, 'init', '-q', '-b', 'main');
      writeFileSync(path.join(dir, 'base.txt'), 'base\n');
      git(dir, 'add', '-A');
      git(dir, 'commit', '-q', '-m', 'base');
      git(dir, 'checkout', '-q', '-b', 'feature/r');
      writeFileSync(path.join(dir, 'a.txt'), 'one\n');
      git(dir, 'add', '-A');
      git(dir, 'commit', '-q', '-m', 'the work');
      const oldHead = git(dir, 'rev-parse', '--short', 'HEAD');
      const writeSession = () => {
        mkdirSync(path.join(dir, 'docs', 'sessions', '2026-11'), { recursive: true });
        writeFileSync(
          path.join(dir, 'docs/sessions/2026-11/2026-11-30T2300Z-feature-r-00aa.md'),
          `---\nmodel: Opus 5.5\nbranch: feature/r\nhead: ${oldHead}\npushed: false\n---\n\n# S\n\n## Handoff\n\n- **Next:** more.\n`,
        );
        git(dir, 'add', '-A');
        git(dir, 'commit', '-q', '-m', 'session file');
      };
      writeSession();

      git(dir, 'checkout', '-q', 'main');
      writeFileSync(path.join(dir, 'm.txt'), 'main moved\n');
      git(dir, 'add', '-A');
      git(dir, 'commit', '-q', '-m', 'main moved');
      git(dir, 'checkout', '-q', 'feature/r');
      git(dir, 'rebase', '-q', 'main');
      const newHead = git(dir, 'rev-parse', '--short', 'HEAD~1');
      assert.notEqual(newHead, oldHead);

      let r = run();
      assert.equal(r.status, 0, r.stderr);
      assert.match(
        r.stdout,
        new RegExp(
          `its head ${oldHead} is not on this branch's history \\(rewritten by a rebase\\); ${newHead}, the one commit here with its subject, is used instead`,
        ),
      );
      assert.match(r.stdout, /since the handoff: no commits outside docs\/sessions\//);
      assert.doesNotMatch(r.stdout, /main moved/);

      writeFileSync(path.join(dir, 'a.txt'), 'two\n');
      git(dir, 'commit', '-q', '-am', 'the work');
      r = run();
      assert.match(
        r.stdout,
        /is not on this branch's history \(rewritten\) and 2 commits here have its subject; the commits since it are not known/,
      );

      git(dir, 'reset', '-q', '--hard', 'main');
      writeFileSync(path.join(dir, 'a.txt'), 'one\n');
      git(dir, 'add', '-A');
      git(dir, 'commit', '-q', '-m', 'the work, renamed');
      writeSession();
      r = run();
      assert.match(r.stdout, /is not on this branch's history \(rewritten\) and no commit here has its subject/);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
