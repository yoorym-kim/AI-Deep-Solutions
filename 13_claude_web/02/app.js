// 화면 표시와 버튼·키보드 입력
const expressionEl = document.getElementById('expression');
const resultEl = document.getElementById('result');
const keysEl = document.querySelector('.keys');

let state = createState();

function render() {
  const { tokens, current } = state;
  expressionEl.textContent = tokens.join(' ');
  // 다음 숫자를 입력하기 전에는 직전 숫자를 보여준다
  resultEl.textContent = current || tokens[tokens.length - 2] || '0';
}

function input(key) {
  state = press(state, key);
  render();
}

keysEl.addEventListener('click', (e) => {
  const button = e.target.closest('button');
  if (button) input(button.dataset.key);
});

const KEY_MAP = {
  '*': '×', '/': '÷', '-': '−',
  Enter: '=', Backspace: '⌫', Escape: 'C', Delete: 'C',
};

document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const key = KEY_MAP[e.key] || e.key;
  if (!keysEl.querySelector(`[data-key="${CSS.escape(key)}"]`)) return;
  e.preventDefault(); // 포커스된 버튼이 Enter로 한 번 더 눌리는 것을 막는다
  input(key);
});
