// 버튼·키보드 입력과 화면 갱신
const KEY_MAP = { '*': '×', '/': '÷', '-': '−', Enter: '=', Backspace: '⌫', Escape: 'C' };
const DIRECT_KEYS = /^[0-9.+^()%!=]$/;

let state = createState();
let angle = 'DEG';

const $ = (id) => document.getElementById(id);

function render() {
  $('expression').textContent = state.expression;
  $('result').textContent = state.done ? state.result : preview();
  $('expression').scrollTop = $('expression').scrollHeight;
  $('mode').textContent = angle;
  $('angle').textContent = angle;
}

// 입력 중에는 마지막 숫자를 크게 보여준다
function preview() {
  const match = state.expression.match(/[0-9.]+$/);
  return match ? match[0] : state.expression ? '' : '0';
}

function handle(key) {
  state = press(state, key, angle);
  render();
}

document.querySelectorAll('[data-key]').forEach((button) => {
  button.addEventListener('click', () => handle(button.dataset.key));
});

$('angle').addEventListener('click', () => {
  angle = angle === 'DEG' ? 'RAD' : 'DEG';
  // 계산 결과가 떠 있으면 새 각도 단위로 다시 계산한다
  if (state.done) state.result = evaluate(state.tokens, angle);
  render();
});

document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || $('panel-sci').hidden) return;
  const key = KEY_MAP[e.key] || (DIRECT_KEYS.test(e.key) ? e.key : null);
  if (!key) return;
  // 탭 버튼의 Enter는 탭 전환에 쓴다
  if (e.key === 'Enter' && e.target.closest('.tabs')) return;
  // Enter가 포커스된 버튼을 한 번 더 누르지 않게 한다
  e.preventDefault();
  handle(key);
});

const tabs = document.querySelectorAll('.tab');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((other) => {
      other.setAttribute('aria-pressed', other === tab);
      $(other.dataset.panel).hidden = other !== tab;
    });
  });
});

render();
