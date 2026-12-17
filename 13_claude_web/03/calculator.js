// 공학 계산 로직 (화면과 분리). eval 대신 직접 만든 파서를 사용한다
const ERROR = '오류';
const MAX_TOKENS = 200;
const BINARY = ['+', '−', '×', '÷', '^'];
const FUNCTIONS = ['sin(', 'cos(', 'tan(', 'asin(', 'acos(', 'atan(', '√(', 'log(', 'ln('];

const isDigit = (token) => /^[0-9.]$/.test(token);
// 계산 결과를 이어 쓸 때 생기는 '(-4)', '(1e+21)' 형태의 숫자 토큰
const isWrapped = (token) => /^\(.+\)$/.test(token);

function createState() {
  return { tokens: [], expression: '', result: '', done: false };
}

// 잘못된 값이 다음 계산에 섞이지 않도록 바로 중단한다
function check(value) {
  if (!Number.isFinite(value)) throw new Error(ERROR);
  return value;
}

// 0.1+0.2−0.3 처럼 거의 0인 오차는 0으로 본다
function add(a, b) {
  const sum = a + b;
  return Math.abs(sum) <= 1e-15 * Math.max(Math.abs(a), Math.abs(b)) ? 0 : sum;
}

function factorial(value) {
  const n = Math.round(value);
  if (Math.abs(value - n) > 1e-9 || n < 0 || n > 170) throw new Error(ERROR);
  let product = 1;
  for (let i = 2; i <= n; i++) product *= i;
  return product;
}

function applyFunction(name, x, angle) {
  const toRad = angle === 'DEG' ? Math.PI / 180 : 1;
  const snap = (v) => (Math.abs(v) < 1e-12 ? 0 : v);

  switch (name) {
    case 'sin(': return snap(Math.sin(x * toRad));
    case 'cos(': return snap(Math.cos(x * toRad));
    case 'tan(': {
      const cos = snap(Math.cos(x * toRad));
      if (cos === 0) throw new Error(ERROR);
      return snap(Math.sin(x * toRad)) / cos;
    }
    case 'asin(': return Math.asin(x) / toRad;
    case 'acos(': return Math.acos(x) / toRad;
    case 'atan(': return Math.atan(x) / toRad;
    case '√(': return Math.sqrt(x);
    case 'log(': return Math.log10(x);
    case 'ln(': return Math.log(x);
  }
}

// 낱개로 입력된 숫자를 하나의 수로 묶는다
function tokenize(tokens) {
  const items = [];
  let digits = '';
  const flush = () => {
    if (digits) items.push(check(Number(digits)));
    digits = '';
  };

  for (const token of tokens) {
    if (isDigit(token)) {
      digits += token;
      continue;
    }
    flush();
    items.push(isWrapped(token) ? Number(token.slice(1, -1)) : token);
  }
  flush();
  return items;
}

// 우선순위: 괄호 → ! % → ^ → 단항 − → × ÷ → + −
function parse(items, angle) {
  let pos = 0;
  const peek = () => items[pos];
  const startsValue = (item) =>
    typeof item === 'number' || item === 'π' || item === 'e' || item === '(' || FUNCTIONS.includes(item);

  function expression() {
    let value = term();
    while (peek() === '+' || peek() === '−') {
      const sign = items[pos++] === '+' ? 1 : -1;
      value = check(add(value, sign * term()));
    }
    return value;
  }

  function term() {
    let value = unary();
    for (;;) {
      if (peek() === '×') { pos++; value = check(value * unary()); }
      else if (peek() === '÷') { pos++; value = check(value / unary()); }
      else if (startsValue(peek())) value = check(value * power()); // 2π, 2(3)
      else return value;
    }
  }

  function unary() {
    if (peek() === '−') { pos++; return -unary(); }
    return power();
  }

  function power() {
    const base = postfix();
    if (peek() !== '^') return base;
    pos++;
    return check(base ** unary());
  }

  function postfix() {
    let value = primary();
    for (;;) {
      if (peek() === '!') { pos++; value = check(factorial(value)); }
      else if (peek() === '%') { pos++; value /= 100; }
      else return value;
    }
  }

  // 닫지 않은 괄호는 수식 끝에서 자동으로 닫힌다
  function group() {
    const value = expression();
    if (peek() === ')') pos++;
    return value;
  }

  function primary() {
    const item = items[pos++];
    if (typeof item === 'number') return item;
    if (item === 'π') return Math.PI;
    if (item === 'e') return Math.E;
    if (item === '(') return group();
    if (FUNCTIONS.includes(item)) return check(applyFunction(item, group(), angle));
    throw new Error(ERROR);
  }

  const value = expression();
  if (pos < items.length) throw new Error(ERROR);
  return value;
}

// 결과는 유효숫자 12자리 문자열
function evaluate(tokens, angle = 'DEG') {
  try {
    const value = parse(tokenize(tokens), angle);
    return String(Number(value.toPrecision(12)));
  } catch {
    return ERROR;
  }
}

function toText(tokens) {
  return tokens.join('').replace(/a(sin|cos|tan)\(/g, '$1⁻¹(').replace(/-/g, '−');
}

// 계산 결과를 다음 수식의 첫 값으로 바꾼다
function resultTokens(result) {
  return /^\d+(\.\d+)?$/.test(result) ? result.split('') : [`(${result})`];
}

function edit(tokens, key) {
  const last = tokens[tokens.length - 1];

  if (isDigit(key)) {
    let start = tokens.length;
    while (start > 0 && isDigit(tokens[start - 1])) start--;
    const number = tokens.slice(start).join('');
    if (key === '.') {
      if (number.includes('.')) return tokens;
      return number ? [...tokens, '.'] : [...tokens, '0', '.'];
    }
    if (number === '0') return [...tokens.slice(0, -1), key];
    return [...tokens, key];
  }

  if (BINARY.includes(key)) {
    // 2×−3 처럼 연산자 뒤의 음수 부호는 허용한다
    if (key === '−' && ['×', '÷', '^', '('].includes(last)) return [...tokens, key];
    const next = [...tokens];
    while (BINARY.includes(next[next.length - 1])) next.pop();
    const open = next[next.length - 1];
    if (open === '(' || FUNCTIONS.includes(open)) return key === '−' ? [...next, key] : next;
    if (!next.length) return key === '−' ? [key] : ['0', key];
    return [...next, key];
  }

  return [...tokens, key];
}

function press(state, key, angle = 'DEG') {
  const { tokens, result, done } = state;

  if (key === 'C') return createState();

  if (key === '=') {
    if (done || !tokens.length) return state;
    return { tokens, expression: `${toText(tokens)} =`, result: evaluate(tokens, angle), done: true };
  }

  let base = tokens;
  if (key === '⌫') {
    // 계산 직후에는 지우지 않고 수식 편집으로 돌아간다
    base = done ? tokens : tokens.slice(0, -1);
  } else {
    if (done) {
      const carries = [...BINARY, '%', '!'].includes(key) && result !== ERROR;
      base = carries ? resultTokens(result) : [];
    }
    if (base.length >= MAX_TOKENS) return state;
    base = edit(base, key);
  }
  return { tokens: base, expression: toText(base), result: '', done: false };
}
