/* =========================================================================
   SAFE GRADE 5 PYTHON EVALUATOR (Expression + Multi-line Sandbox)
   Supports:
   - Variables & augmented assignments: =, +=, -=, *=, /=
   - Arithmetic: +, -, *, /, //, %, ** and unary +/-
   - Parentheses: (...)
   - Comparisons: ==, !=, >, <, >=, <= (including chained e.g. 1 < x < 10)
   - Logical: and, or, not
   - Builtins: print(...), input("prompt"), int(...), float(...), str(...), len(...), round(...)
   - Friendly Grade 5 error messages (ZeroDivisionError, ValueError, NameError, SyntaxError)
   ========================================================================= */

function tokenizeExpr(src) {
  const tokens = [];
  let i = 0;
  const keywords = new Set(['True', 'False', 'and', 'or', 'not']);

  while (i < src.length) {
    const ch = src[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    // Comments inside line
    if (ch === '#') break;

    // Strings
    if (ch === '"' || ch === "'") {
      const quote = ch;
      i++;
      let str = '';
      while (i < src.length && src[i] !== quote) {
        if (src[i] === '\\' && i + 1 < src.length) {
          i++;
          const esc = src[i];
          str += esc === 'n' ? '\n' : esc === 't' ? '\t' : esc;
        } else {
          str += src[i];
        }
        i++;
      }
      if (i >= src.length) {
        throw new Error('SyntaxError: Missing closing quote on text string.');
      }
      i++;
      tokens.push({ type: 'STRING', value: str });
      continue;
    }

    // Numbers
    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(src[i + 1] || ''))) {
      let numStr = '';
      let seenDot = false;
      while (i < src.length && (/[0-9]/.test(src[i]) || (src[i] === '.' && !seenDot))) {
        if (src[i] === '.') seenDot = true;
        numStr += src[i];
        i++;
      }
      tokens.push({ type: 'NUMBER', value: Number(numStr) });
      continue;
    }

    // Two-character operators
    const two = src.slice(i, i + 2);
    if (['**', '//', '==', '!=', '>=', '<='].includes(two)) {
      tokens.push({ type: 'OP', value: two });
      i += 2;
      continue;
    }

    // Single-character operators / punctuation
    if ('+-*/%<>'.includes(ch)) {
      tokens.push({ type: 'OP', value: ch });
      i++;
      continue;
    }
    if (ch === '(' || ch === ')' || ch === ',') {
      tokens.push({ type: ch, value: ch });
      i++;
      continue;
    }

    // Identifiers / keywords
    if (/[a-zA-Z_]/.test(ch)) {
      let id = '';
      while (i < src.length && /[a-zA-Z0-9_]/.test(src[i])) {
        id += src[i];
        i++;
      }
      if (keywords.has(id)) {
        tokens.push({ type: 'KW', value: id });
      } else {
        tokens.push({ type: 'ID', value: id });
      }
      continue;
    }

    throw new Error(`SyntaxError: Unexpected symbol "${ch}".`);
  }
  return tokens;
}

function formatPyValue(val) {
  if (typeof val === 'boolean') return val ? 'True' : 'False';
  if (typeof val === 'number') {
    if (!Number.isFinite(val)) return String(val);
    return String(Number(val.toFixed(6)));
  }
  if (val === null || val === undefined) return 'None';
  return String(val);
}

function isTruthy(val) {
  return Boolean(val);
}

export function evaluatePythonExpression(exprText, env = {}, inputCtx = null) {
  const tokens = tokenizeExpr(exprText);
  if (tokens.length === 0) throw new Error('SyntaxError: Empty expression.');
  let pos = 0;

  const peek = () => tokens[pos] || null;
  const consume = () => tokens[pos++];

  function parseOr() {
    let left = parseAnd();
    while (peek()?.type === 'KW' && peek().value === 'or') {
      consume();
      const right = parseAnd();
      left = isTruthy(left) ? left : right;
    }
    return left;
  }

  function parseAnd() {
    let left = parseNot();
    while (peek()?.type === 'KW' && peek().value === 'and') {
      consume();
      const right = parseNot();
      left = isTruthy(left) ? right : left;
    }
    return left;
  }

  function parseNot() {
    if (peek()?.type === 'KW' && peek().value === 'not') {
      consume();
      return !isTruthy(parseNot());
    }
    return parseComparison();
  }

  function parseComparison() {
    let left = parseAddSub();
    const cmpOps = new Set(['==', '!=', '>', '<', '>=', '<=']);
    if (!(peek()?.type === 'OP' && cmpOps.has(peek().value))) {
      return left;
    }
    let result = true;
    let prev = left;
    while (peek()?.type === 'OP' && cmpOps.has(peek().value)) {
      const op = consume().value;
      const right = parseAddSub();
      let pass = false;
      if (op === '==') pass = prev === right;
      else if (op === '!=') pass = prev !== right;
      else if (op === '>') pass = prev > right;
      else if (op === '<') pass = prev < right;
      else if (op === '>=') pass = prev >= right;
      else if (op === '<=') pass = prev <= right;
      if (!pass) result = false;
      prev = right;
    }
    return result;
  }

  function parseAddSub() {
    let left = parseMulDiv();
    while (peek()?.type === 'OP' && (peek().value === '+' || peek().value === '-')) {
      const op = consume().value;
      const right = parseMulDiv();
      if (op === '+') {
        if (typeof left === 'string' && typeof right === 'string') {
          left = left + right;
        } else if (typeof left === 'string' || typeof right === 'string') {
          throw new Error('TypeError: Cannot add a text string and a number directly! Use int() or str().');
        } else {
          left = left + right;
        }
      } else {
        if (typeof left === 'string' || typeof right === 'string') {
          throw new Error('TypeError: Cannot subtract text strings.');
        }
        left = left - right;
      }
    }
    return left;
  }

  function parseMulDiv() {
    let left = parsePower();
    while (
      peek()?.type === 'OP' &&
      ['*', '/', '//', '%'].includes(peek().value)
    ) {
      const op = consume().value;
      const right = parsePower();
      if (op === '*') {
        if (typeof left === 'string' && typeof right === 'number') {
          left = left.repeat(Math.max(0, Math.min(20, Math.floor(right))));
        } else if (typeof left === 'number' && typeof right === 'string') {
          left = right.repeat(Math.max(0, Math.min(20, Math.floor(left))));
        } else {
          left = left * right;
        }
      } else {
        if (right === 0) {
          throw new Error('ZeroDivisionError: Python cannot divide or find remainder by zero!');
        }
        if (op === '/') left = left / right;
        else if (op === '//') left = Math.floor(left / right);
        else if (op === '%') {
          // Python modulo keeps divisor sign
          left = ((left % right) + right) % right;
        }
      }
    }
    return left;
  }

  function parsePower() {
    const base = parseUnary();
    if (peek()?.type === 'OP' && peek().value === '**') {
      consume();
      const exp = parsePower();
      return Math.pow(base, exp);
    }
    return base;
  }

  function parseUnary() {
    if (peek()?.type === 'OP' && (peek().value === '+' || peek().value === '-')) {
      const op = consume().value;
      const val = parseUnary();
      return op === '-' ? -val : +val;
    }
    return parsePrimary();
  }

  function parsePrimary() {
    const tok = peek();
    if (!tok) throw new Error('SyntaxError: Incomplete expression.');

    if (tok.type === 'NUMBER' || tok.type === 'STRING') {
      consume();
      return tok.value;
    }
    if (tok.type === 'KW' && (tok.value === 'True' || tok.value === 'False')) {
      consume();
      return tok.value === 'True';
    }
    if (tok.type === '(') {
      consume();
      const val = parseOr();
      if (peek()?.type !== ')') {
        throw new Error('SyntaxError: Missing closing parenthesis ")".');
      }
      consume();
      return val;
    }
    if (tok.type === 'ID') {
      const name = consume().value;
      if (peek()?.type === '(') {
        consume();
        const args = [];
        if (peek()?.type !== ')') {
          args.push(parseOr());
          while (peek()?.type === ',') {
            consume();
            args.push(parseOr());
          }
        }
        if (peek()?.type !== ')') {
          throw new Error(`SyntaxError: Missing ")" after ${name}(...).`);
        }
        consume();
        return callBuiltin(name, args, inputCtx);
      }
      if (!(name in env)) {
        throw new Error(`NameError: Variable "${name}" is not defined yet! Assign it first like ${name} = 10.`);
      }
      return env[name];
    }

    throw new Error(`SyntaxError: Unexpected "${tok.value}" in expression.`);
  }

  const value = parseOr();
  if (pos < tokens.length) {
    throw new Error(`SyntaxError: Unexpected token "${tokens[pos].value}".`);
  }
  return value;
}

function callBuiltin(name, args, inputCtx) {
  if (name === 'int') {
    if (args.length < 1) return 0;
    const v = args[0];
    if (typeof v === 'boolean') return v ? 1 : 0;
    const trimmed = String(v).trim();
    if (!/^-?\d+(\.\d+)?$/.test(trimmed)) {
      throw new Error(`ValueError: Cannot convert "${v}" into an integer with int()!`);
    }
    return Math.trunc(Number(trimmed));
  }
  if (name === 'float') {
    if (args.length < 1) return 0.0;
    const n = Number(String(args[0]).trim());
    if (!Number.isFinite(n)) {
      throw new Error(`ValueError: Cannot convert "${args[0]}" into a number with float()!`);
    }
    return n;
  }
  if (name === 'str') {
    return args.length < 1 ? '' : formatPyValue(args[0]);
  }
  if (name === 'len') {
    if (args.length !== 1 || typeof args[0] !== 'string') {
      throw new Error('TypeError: len() needs a text string, like len("Python").');
    }
    return args[0].length;
  }
  if (name === 'round') {
    const n = Number(args[0]);
    const digits = args[1] !== undefined ? Number(args[1]) : 0;
    return Number(n.toFixed(Math.max(0, Math.min(6, digits))));
  }
  if (name === 'input') {
    const promptText = args[0] !== undefined ? String(args[0]) : 'Enter value:';
    if (!inputCtx) return '';
    const idx = inputCtx.cursor++;
    const supplied = idx < inputCtx.values.length ? String(inputCtx.values[idx]) : '';
    inputCtx.prompts.push({ prompt: promptText, value: supplied });
    return supplied;
  }
  throw new Error(`NameError: Unknown function "${name}()". Try print(), input(), int(), or str().`);
}

function splitPrintArgs(inner) {
  const args = [];
  let cur = '';
  let depth = 0;
  let quote = null;
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (quote) {
      cur += ch;
      if (ch === '\\' && i + 1 < inner.length) {
        cur += inner[++i];
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
    } else if (ch === '(') {
      depth++;
      cur += ch;
    } else if (ch === ')') {
      depth--;
      cur += ch;
    } else if (ch === ',' && depth === 0) {
      args.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) args.push(cur.trim());
  return args;
}

export function extractInputPrompts(codeText) {
  const prompts = [];
  const regex = /\binput\s*\(\s*(?:(["'])(.*?)\1)?\s*\)/g;
  let m;
  while ((m = regex.exec(codeText)) !== null) {
    prompts.push(m[2] !== undefined ? m[2] : 'Enter value:');
  }
  return prompts;
}

export function runPythonProgram(codeText, inputValues = []) {
  const lines = String(codeText || '').split(/\r?\n/);
  const env = {};
  const output = [];
  const inputCtx = { values: inputValues, cursor: 0, prompts: [] };
  let lastValue = undefined;

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i].trim();
    if (!rawLine || rawLine.startsWith('#')) continue;

    try {
      // Handle print(...)
      const printMatch = rawLine.match(/^print\s*\((.*)\)$/);
      if (printMatch) {
        const inner = printMatch[1].trim();
        if (!inner) {
          output.push('');
        } else {
          const argExprs = splitPrintArgs(inner);
          const rendered = argExprs.map(arg => formatPyValue(evaluatePythonExpression(arg, env, inputCtx)));
          output.push(rendered.join(' '));
        }
        continue;
      }

      // Handle augmented assignment: var += expr, -=, *=, /=
      const augMatch = rawLine.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*(\+=|-=|\*=|\/=)\s*(.+)$/);
      if (augMatch) {
        const [, varName, op, rhs] = augMatch;
        if (!(varName in env)) {
          throw new Error(`NameError: Variable "${varName}" must be given a starting value before using "${op}".`);
        }
        const rhsVal = evaluatePythonExpression(rhs, env, inputCtx);
        if (op === '+=') env[varName] = env[varName] + rhsVal;
        else if (op === '-=') env[varName] = env[varName] - rhsVal;
        else if (op === '*=') env[varName] = env[varName] * rhsVal;
        else if (op === '/=') {
          if (rhsVal === 0) throw new Error('ZeroDivisionError: Cannot divide by zero!');
          env[varName] = env[varName] / rhsVal;
        }
        lastValue = env[varName];
        continue;
      }

      // Handle simple assignment: var = expr (but not ==)
      const assignMatch = rawLine.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=(?!=)\s*(.+)$/);
      if (assignMatch) {
        const [, varName, rhs] = assignMatch;
        const val = evaluatePythonExpression(rhs, env, inputCtx);
        env[varName] = val;
        lastValue = val;
        continue;
      }

      // Standalone expression evaluation
      const val = evaluatePythonExpression(rawLine, env, inputCtx);
      lastValue = val;
      output.push(formatPyValue(val));
    } catch (err) {
      return {
        ok: false,
        line: i + 1,
        error: `Line ${i + 1}: ${err.message}`,
        output,
        env
      };
    }
  }

  return {
    ok: true,
    output,
    env,
    lastValue: lastValue !== undefined ? formatPyValue(lastValue) : null,
    usedInputs: inputCtx.prompts
  };
}
