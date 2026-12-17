// 계산 로직 (화면과 분리)
const OPERATORS = ['+', '−', '×', '÷'];
const MAX_DIGITS = 15;
const ERROR = '오류';

function createState() {
  return { tokens: [], current: '', done: false };
}

// 부동소수점 오차 정리 (0.1 + 0.2 → 0.3)
function format(value) {
  if (!Number.isFinite(value)) return ERROR;
  return String(Number(value.toPrecision(12)));
}

// 곱셈·나눗셈을 먼저 계산한다
function evaluate(tokens) {
  const terms = [Number(tokens[0])];
  for (let i = 1; i < tokens.length; i += 2) {
    const op = tokens[i];
    const value = Number(tokens[i + 1]);
    if (op === '×') terms[terms.length - 1] *= value;
    else if (op === '÷') terms[terms.length - 1] /= value;
    else terms.push(op === '−' ? -value : value);
  }
  return format(terms.reduce((sum, term) => sum + term, 0));
}

function press(state, key) {
  let { tokens, current, done } = state;

  if (key === 'C' || current === ERROR) {
    const fresh = createState();
    return key === 'C' ? fresh : press(fresh, key);
  }

  if (/^[0-9.]$/.test(key)) {
    if (done) { tokens = []; current = ''; }
    if (key === '.') {
      if (!current.includes('.')) current = (current || '0') + '.';
    } else if (current.replace(/\D/g, '').length < MAX_DIGITS) {
      current = current === '0' ? key : current + key;
    }
    return { tokens, current, done: false };
  }

  if (OPERATORS.includes(key)) {
    if (done) tokens = [];
    if (current !== '') tokens = [...tokens, current, key];
    else if (tokens.length) tokens = [...tokens.slice(0, -1), key]; // 연산자 교체
    else tokens = ['0', key];
    return { tokens, current: '', done: false };
  }

  if (key === '=') {
    if (done || !tokens.length) return state;
    const full = current !== '' ? [...tokens, current] : tokens.slice(0, -1);
    return { tokens: [...full, '='], current: evaluate(full), done: true };
  }

  if (key === '⌫') {
    if (done) return { tokens: [], current, done };
    return { tokens, current: current.slice(0, -1), done };
  }

  if (key === '±' || key === '%') {
    if (current === '') return state;
    if (done) tokens = [];
    if (key === '%') current = format(Number(current) / 100);
    else if (current.startsWith('-')) current = current.slice(1);
    else if (current !== '0') current = '-' + current;
    return { tokens, current, done: false };
  }

  return state;
}

if (typeof module !== 'undefined') module.exports = { createState, press };
