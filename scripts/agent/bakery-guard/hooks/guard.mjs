#!/usr/bin/env node
// PreToolUse hook for the Bash tool (WI-AGENT-001): denies heredocs and `sed -i`, the two ways files have been created or edited from the shell
// against the "Shell edits" rule in CLAUDE.md. It reads the hook's JSON on stdin. A denial is the documented PreToolUse JSON with a reason that
// names the alternative; otherwise it prints nothing, so the normal permission flow applies (it never approves anything).
//
// It reads shell quoting, so quoted text that only mentions `<<` or `sed -i` is allowed, while a command substitution inside double quotes (the
// "$(cat <<'EOF' ...)" form) is read as the command it is. Here-strings (<<<) and arithmetic shifts are allowed.
//
// It guards against a habit and is not a security boundary: it does not see inside script files, variables that hold commands, aliases or other
// interpreters, and on input it cannot read it stays silent. PowerShell is not covered.
import { readFileSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const HEREDOC_REASON =
  'bakery-guard: Bash heredocs are not allowed here. Create a file with the Write tool and change it with Edit. For a longer script, Write it ' +
  'to a file and run that file. For a commit message, use git commit -m, or Write the message to a file and use git commit -F <file>.';
export const SED_REASON =
  'bakery-guard: sed -i is not allowed here. Change files with the Edit tool (replace_all for repeated text); for a scripted edit, Write a ' +
  'script to a file and run it. sed without -i, for printing or in a pipe, is allowed.';

/**
 * Splits a Bash command line into its simple commands (each a list of unquoted words), including those inside substitutions and subshells, and
 * says whether it opens a heredoc.
 */
export function parseShell(text) {
  const commands = [];
  let heredoc = false;
  let i = 0;

  // Reads commands until the end of the text, or until the ")" that closes the substitution this call was opened for.
  function readCommands(inSubstitution) {
    let words = [];
    let word = null;
    let parens = 0;
    const add = (s) => (word = (word ?? '') + s);
    const endWord = () => {
      if (word !== null) words.push(word);
      word = null;
    };
    const endCommand = () => {
      endWord();
      if (words.length > 0) commands.push(words);
      words = [];
    };

    while (i < text.length) {
      const c = text[i];
      const next = text[i + 1];
      if (c === '\\') {
        if (next === '\r' && text[i + 2] === '\n') i += 3;
        else {
          if (next !== '\n' && next !== undefined) add(next);
          i += 2;
        }
      } else if (c === "'") {
        add(readUntil("'", false));
      } else if (c === '$' && next === "'") {
        i += 1;
        add(readUntil("'", true));
      } else if (c === '"') {
        add(readDoubleQuoted());
      } else if (c === '$' && next === '{') {
        add(readBraces());
      } else if (isArithmetic(word === null && words.length === 0)) {
        skipArithmetic();
        add('0');
      } else if ((c === '$' || c === '<' || c === '>') && next === '(') {
        i += 2;
        readCommands(true);
        add('$()');
      } else if (c === '`') {
        readBackticks();
        add('$()');
      } else if (c === '#' && word === null) {
        while (i < text.length && text[i] !== '\n') i += 1;
      } else if (c === '<' && next === '<') {
        endWord();
        if (text[i + 2] === '<') i += 3;
        else {
          heredoc = true;
          i += 2;
        }
      } else if (c === '<' || c === '>' || (c === '&' && next === '>')) {
        // A redirection: ">", ">>", "2>&1", "&>", ">|". It ends the word, not the command.
        endWord();
        i += 1;
        while (text[i] === '>' || text[i] === '&' || text[i] === '|') i += 1;
      } else if (c === '(') {
        parens += 1;
        endCommand();
        i += 1;
      } else if (c === ')') {
        endCommand();
        i += 1;
        if (parens > 0) parens -= 1;
        else if (inSubstitution) return;
      } else if (c === ';' || c === '&' || c === '|' || c === '\n') {
        endCommand();
        i += 1;
      } else if (c === ' ' || c === '\t' || c === '\r') {
        endWord();
        i += 1;
      } else {
        add(c);
        i += 1;
      }
    }
    endCommand();
  }

  function isArithmetic(atCommandStart) {
    if (text.startsWith('$((', i)) return true;
    return atCommandStart && text.startsWith('((', i);
  }

  function skipArithmetic() {
    i += text[i] === '$' ? 1 : 0;
    let depth = 0;
    while (i < text.length) {
      if (text[i] === '(') depth += 1;
      else if (text[i] === ')') depth -= 1;
      i += 1;
      if (depth === 0) return;
    }
  }

  function readUntil(quote, escapes) {
    i += 1;
    let out = '';
    while (i < text.length && text[i] !== quote) {
      if (escapes && text[i] === '\\') i += 1;
      out += text[i] ?? '';
      i += 1;
    }
    i += 1;
    return out;
  }

  function readDoubleQuoted() {
    i += 1;
    let out = '';
    while (i < text.length && text[i] !== '"') {
      if (text[i] === '\\') {
        out += text[i + 1] ?? '';
        i += 2;
      } else if (text.startsWith('$((', i)) {
        skipArithmetic();
      } else if (text.startsWith('$(', i)) {
        i += 2;
        readCommands(true);
        out += '$()';
      } else if (text[i] === '`') {
        readBackticks();
        out += '$()';
      } else {
        out += text[i];
        i += 1;
      }
    }
    i += 1;
    return out;
  }

  function readBraces() {
    const start = i;
    let depth = 0;
    i += 1;
    while (i < text.length) {
      if (text[i] === '{') depth += 1;
      else if (text[i] === '}') depth -= 1;
      i += 1;
      if (depth === 0) break;
    }
    return text.slice(start, i);
  }

  function readBackticks() {
    const inner = readUntil('`', true);
    const nested = parseShell(inner);
    heredoc ||= nested.heredoc;
    commands.push(...nested.commands);
  }

  readCommands(false);
  return { commands, heredoc };
}

const KEYWORDS = new Set(['if', 'then', 'elif', 'else', 'do', 'while', 'until', '!', '{', 'time']);
const WRAPPERS = new Set(['sudo', 'env', 'command', 'exec', 'nohup', 'nice', 'xargs', 'stdbuf', 'timeout', 'wsl']);
const SHELLS = new Set(['bash', 'sh', 'zsh', 'dash']);
const baseName = (w) =>
  w
    .split(/[\\/]/)
    .pop()
    .replace(/\.exe$/i, '');

/** Whether sed's own arguments ask for editing in place: -i, -i.bak, a cluster such as -Ei, or --in-place. */
function sedEditsInPlace(args) {
  for (let k = 0; k < args.length; k += 1) {
    const a = args[k];
    if (a === '--') return false;
    if (a.startsWith('--')) {
      if (a === '--in-place' || a.startsWith('--in-place=')) return true;
      if (a === '--expression' || a === '--file') k += 1;
    } else if (a.length > 1 && a.startsWith('-')) {
      for (let j = 1; j < a.length; j += 1) {
        if (a[j] === 'i') return true;
        // -e, -f and -l take a value: the rest of this word, or the next word.
        if ('efl'.includes(a[j])) {
          if (j === a.length - 1) k += 1;
          break;
        }
      }
    }
  }
  return false;
}

/** What one simple command does that is denied: { heredoc, sedInPlace }. Follows wrappers, find -exec, eval and shell -c strings. */
function inspect(words, depth) {
  let start = 0;
  while (start < words.length && (KEYWORDS.has(words[start]) || /^[A-Za-z_]\w*\+?=/.test(words[start]))) start += 1;
  if (start >= words.length || depth > 5) return { heredoc: false, sedInPlace: false };
  const name = baseName(words[start]);
  const args = words.slice(start + 1);
  const none = { heredoc: false, sedInPlace: false };
  if (name === 'sed' || name === 'gsed') return { heredoc: false, sedInPlace: sedEditsInPlace(args) };
  if (name === 'eval') return check(args.join(' '), depth + 1);
  if (SHELLS.has(name)) {
    const flag = args.findIndex((a) => /^-[a-z]*c$/.test(a));
    return flag >= 0 && args[flag + 1] !== undefined ? check(args[flag + 1], depth + 1) : none;
  }
  if (WRAPPERS.has(name)) {
    const k = args.findIndex((a) => ['sed', 'gsed'].includes(baseName(a)) || SHELLS.has(baseName(a)));
    return k >= 0 ? inspect(args.slice(k), depth + 1) : none;
  }
  if (name === 'find') {
    const found = args
      .map((a, k) => (a === '-exec' || a === '-execdir' ? inspect(args.slice(k + 1), depth + 1) : none))
      .reduce((x, y) => ({ heredoc: x.heredoc || y.heredoc, sedInPlace: x.sedInPlace || y.sedInPlace }), none);
    return found;
  }
  return none;
}

function check(command, depth) {
  const parsed = parseShell(command);
  const found = { heredoc: parsed.heredoc, sedInPlace: false };
  for (const words of parsed.commands) {
    const r = inspect(words, depth);
    found.heredoc ||= r.heredoc;
    found.sedInPlace ||= r.sedInPlace;
  }
  return found;
}

/** The reasons to deny a Bash command, empty when it is allowed. */
export function denials(command) {
  const found = check(String(command ?? ''), 0);
  return [...(found.heredoc ? [HEREDOC_REASON] : []), ...(found.sedInPlace ? [SED_REASON] : [])];
}

/** The hook's answer to its stdin text: the JSON to print, or null to stay silent. */
export function answer(input) {
  let event;
  try {
    event = JSON.parse(input);
  } catch {
    return null;
  }
  if (event?.tool_name !== 'Bash' || typeof event.tool_input?.command !== 'string') return null;
  const reasons = denials(event.tool_input.command);
  if (reasons.length === 0) return null;
  return {
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'deny',
      permissionDecisionReason: reasons.join(' '),
    },
  };
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  const out = answer(readFileSync(0, 'utf8'));
  if (out) process.stdout.write(JSON.stringify(out));
}
