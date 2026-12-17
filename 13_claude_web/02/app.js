// 화면 표시와 버튼·키보드 입력
const expressionEl = document.getElementById('expression');
const resultEl = document.getElementById('result');
const keysEl = document.querySelector('.keys');
const historyEl = document.getElementById('history-list');
const emptyEl = document.getElementById('history-empty');
const clearEl = document.getElementById('history-clear');

let state = createState();
let records = loadHistory();

function render() {
  const { tokens, current } = state;
  expressionEl.textContent = tokens.join(' ');
  // 다음 숫자를 입력하기 전에는 직전 숫자를 보여준다
  resultEl.textContent = current || tokens[tokens.length - 2] || '0';
}

function createButton(className, text, action, index) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.textContent = text;
  button.dataset.action = action;
  button.dataset.index = index;
  return button;
}

function renderHistory() {
  historyEl.replaceChildren(...records.map(({ expression, result }, index) => {
    const item = document.createElement('li');
    const recall = createButton('recall', '', 'recall', index);
    const expressionLine = document.createElement('span');
    const resultLine = document.createElement('strong');
    expressionLine.textContent = expression;
    resultLine.textContent = result;
    recall.append(expressionLine, resultLine);
    const remove = createButton('remove', '×', 'remove', index);
    remove.setAttribute('aria-label', `${expression} ${result} 삭제`);
    item.append(recall, remove);
    return item;
  }));
  emptyEl.hidden = records.length > 0;
  clearEl.hidden = records.length === 0;
}

function setRecords(items) {
  records = items;
  saveHistory(records);
  renderHistory();
}

function input(key) {
  const wasDone = state.done;
  state = press(state, key);
  render();
  // '='로 새로 계산이 끝났을 때만 기록한다
  if (key === '=' && !wasDone && state.done && state.current !== ERROR) {
    setRecords(addHistory(records, { expression: state.tokens.join(' '), result: state.current }));
  }
}

// 식을 입력하던 중이면 다음 숫자 자리에, 아니면 새 값으로 불러온다
function recallResult(result) {
  const typing = !state.done && state.tokens.length > 0;
  state = typing
    ? { tokens: state.tokens, current: result, done: false }
    : { tokens: [], current: result, done: true };
  render();
}

keysEl.addEventListener('click', (e) => {
  const button = e.target.closest('button');
  if (button) input(button.dataset.key);
});

historyEl.addEventListener('click', (e) => {
  const button = e.target.closest('button');
  if (!button) return;
  const index = Number(button.dataset.index);
  if (button.dataset.action === 'remove') setRecords(removeHistory(records, index));
  else recallResult(records[index].result);
});

clearEl.addEventListener('click', () => setRecords([]));

const KEY_MAP = {
  '*': '×', '/': '÷', '-': '−',
  Enter: '=', Backspace: '⌫', Escape: 'C', Delete: 'C',
};

document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  // 계산기 밖의 버튼(기록·테마)에서는 Enter가 그 버튼을 누르게 둔다
  const button = e.target.closest('button');
  if (e.key === 'Enter' && button && !keysEl.contains(button)) return;
  const key = KEY_MAP[e.key] || e.key;
  if (!keysEl.querySelector(`[data-key="${CSS.escape(key)}"]`)) return;
  e.preventDefault(); // 포커스된 버튼이 Enter로 한 번 더 눌리는 것을 막는다
  input(key);
});

renderHistory();
