// The Bash guard hook (WI-AGENT-001): what it denies, what it must leave alone, and the process contract the hook runner relies on.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { answer, denials, HEREDOC_REASON, SED_REASON } from '../../agent/bakery-guard/hooks/guard.mjs';

const plugin = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'agent', 'bakery-guard');

const heredocs = {
  'create a file': "cat > a.txt <<'EOF'\nhello\nEOF",
  'append to a file': 'cat >> notes.md <<EOF\nmore\nEOF',
  'redirect after the heredoc': 'cat <<EOF > a.txt\nx\nEOF',
  'a script fed to an interpreter': "python3 - <<'PY'\nprint(1)\nPY",
  'an empty one': "cat >/dev/null <<'EOF'\nEOF",
  'tabs form': 'cat <<-END\n\tx\n\tEND',
  'a space and a quoted word': 'cat << "EOF"\nx\nEOF',
  'an escaped delimiter': 'cat <<\\EOF\nx\nEOF',
  'a commit message inside double quotes': `git commit -m "$(cat <<'EOF'\nSubject\nEOF\n)"`,
  'inside backticks': 'x=`cat <<EOF\ny\nEOF\n`',
  'inside process substitution': 'diff <(cat <<EOF\na\nEOF\n) b.txt',
  'after another command': 'cd /tmp && cat <<EOF\nx\nEOF',
  'inside a shell -c string': 'bash -c "cat <<EOF\nx\nEOF"',
  'on a later line': 'echo one\nnode <<EOF\nEOF',
};

const sedEdits = {
  'plain -i': "sed -i 's/a/b/' file.txt",
  'a backup suffix': "sed -i.bak 's/a/b/' file.txt",
  'in a cluster': "sed -Ei 's/(a)/b/' file.txt",
  'after another flag': "sed -n -i 's/a/b/p' file.txt",
  'after the script': "sed 's/a/b/' -i file.txt",
  'long form': "sed --in-place 's/a/b/' file.txt",
  'long form with a suffix': "sed --in-place=.orig 's/a/b/' file.txt",
  'after -e and its script': "sed -e 's/a/b/' -i file.txt",
  'a full path': "/usr/bin/sed -i 's/a/b/' f",
  'after cd': "cd docs && sed -i 's/a/b/' f.md",
  'after a pipe to xargs': "git ls-files | xargs sed -i 's/a/b/g'",
  'xargs with options': "ls | xargs -0 -I{} sed -i 's/a/b/' {}",
  'find -exec': "find . -name '*.md' -exec sed -i 's/a/b/' {} +",
  'in a loop': 'for f in *.md; do sed -i s/a/b/ "$f"; done',
  'after an assignment': 'LC_ALL=C sed -i s/a/b/ f',
  'in a substitution': 'echo "$(sed -i s/a/b/ f)"',
  'in a subshell': '(cd x && sed -i s/a/b/ f)',
  'through bash -c': 'bash -lc "sed -i s/a/b/ f"',
  'through wsl': "wsl bash -c 'sed -i s/a/b/ f'",
  'a continued line': 'sed \\\n  -i s/a/b/ f',
};

const allowed = {
  'a search for <<': 'grep -n "<<" scripts/x.sh',
  'a single-quoted mention': "git commit -m 'Block <<EOF and sed -i'",
  'a double-quoted mention': 'git commit -m "no more sed -i or <<EOF"',
  'an escaped operator': 'echo \\<\\<EOF',
  'a here-string': 'grep a <<< "$value"',
  'a comment': 'ls # was: cat <<EOF, sed -i',
  'an arithmetic shift': 'echo $((1 << 4))',
  'an arithmetic command': '(( mask <<= 2 ))',
  'a shift inside double quotes': 'echo "size $((1<<20))"',
  'a single-quoted substitution': "echo '$(cat <<EOF)'",
  'sed printing a range': "sed -n '1,20p' README.md",
  'sed in a pipe': "git log | sed 's/^/  /'",
  'sed with an extended expression': "sed -E 's/(a+)/\\1/' f > g",
  'a script that contains -i': "sed -e 's/x -i y/z/' f",
  'a script attached to -e that has an i': 'sed -es/pin/pen/ f',
  'a script file attached to -f that has an i': 'sed -fmini.sed f',
  'a pattern that starts with i': "sed '/^import/d' f",
  'grep -i': 'grep -i heredoc docs',
  'sed then grep -i': "sed -n 1p f | grep -i 'a'",
  'asking where sed is': 'command -v sed',
  'a search for the words': 'grep -rn "sed -i" docs',
  redirections: 'node x.mjs > out.txt 2>&1; cat < out.txt &> all.txt',
  'parameter expansion with a hash': 'echo ${#items[@]} ${name##*/}',
  'a commit from a file': 'git commit -F message.txt',
  'an unterminated quote': "echo 'oops",
};

for (const [name, command] of Object.entries(heredocs))
  test(`denies a heredoc: ${name}`, () => assert.deepEqual(denials(command), [HEREDOC_REASON]));

for (const [name, command] of Object.entries(sedEdits))
  test(`denies sed in place: ${name}`, () => assert.deepEqual(denials(command), [SED_REASON]));

for (const [name, command] of Object.entries(allowed))
  test(`allows: ${name}`, () => assert.deepEqual(denials(command), []));

test('gives both reasons when a command does both', () => {
  assert.deepEqual(denials('cat <<EOF > a\nEOF\nsed -i s/a/b/ a'), [HEREDOC_REASON, SED_REASON]);
});

test('answers only a Bash call it can read, and stays silent otherwise', () => {
  const event = (tool_name, command) => JSON.stringify({ tool_name, tool_input: { command } });
  assert.equal(answer('not json'), null);
  assert.equal(answer('{}'), null);
  assert.equal(answer(JSON.stringify({ tool_name: 'Bash', tool_input: {} })), null);
  assert.equal(answer(event('PowerShell', 'sed -i s/a/b/ f')), null);
  assert.equal(answer(event('Bash', 'ls')), null);
  assert.equal(answer(event('Bash', 'sed -i s/a/b/ f')).hookSpecificOutput.permissionDecision, 'deny');
});

// The process contract: the event on stdin; on a denial, exit 0 with the PreToolUse JSON; otherwise exit 0 with no output, which leaves the
// normal permission flow in place (the hook never answers "allow").
const run = (input) =>
  spawnSync(process.execPath, [path.join(plugin, 'hooks', 'guard.mjs')], { input, encoding: 'utf8', timeout: 10000 });

test('as a process: denies with the PreToolUse JSON and exit code 0', () => {
  const r = run(JSON.stringify({ tool_name: 'Bash', tool_input: { command: "cat > f <<'EOF'\nx\nEOF" } }));
  assert.equal(r.status, 0);
  assert.deepEqual(JSON.parse(r.stdout), {
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'deny',
      permissionDecisionReason: HEREDOC_REASON,
    },
  });
});

test('as a process: says nothing for an allowed command or unreadable input', () => {
  for (const input of [JSON.stringify({ tool_name: 'Bash', tool_input: { command: 'git status' } }), '', '{']) {
    const r = run(input);
    assert.equal(r.status, 0, r.stderr);
    assert.equal(r.stdout, '');
  }
});

test('the plugin wires the hook to the Bash tool and names a script that exists', () => {
  const manifest = JSON.parse(readFileSync(path.join(plugin, '.claude-plugin', 'plugin.json'), 'utf8'));
  assert.equal(manifest.name, 'bakery-guard');
  const { hooks } = JSON.parse(readFileSync(path.join(plugin, 'hooks', 'hooks.json'), 'utf8'));
  assert.equal(hooks.PreToolUse.length, 1);
  assert.equal(hooks.PreToolUse[0].matcher, 'Bash');
  assert.match(hooks.PreToolUse[0].hooks[0].command, /\$\{CLAUDE_PLUGIN_ROOT\}\/hooks\/guard\.mjs/);
});
