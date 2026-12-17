// 기본 계산기: 버튼·키보드 입력과 계산 기록
(() => {
  const view = $('#view-basic');
  const keys = view.querySelector('.keys');
  const historyList = $('#history-list');

  // 저장된 상태가 깨져 있으면 처음부터 시작한다
  function restore() {
    const saved = loadValue('basic', null);
    const valid = saved && Array.isArray(saved.tokens)
      && saved.tokens.every((token) => typeof token === 'string')
      && typeof saved.current === 'string' && typeof saved.done === 'boolean';
    return valid ? saved : createState();
  }

  let state = restore();
  let records = loadHistory();

  function render() {
    const { tokens, current } = state;
    $('#expression').textContent = tokens.join(' ');
    // 다음 숫자를 입력하기 전에는 직전 숫자를 보여준다
    $('#result').textContent = current || tokens[tokens.length - 2] || '0';
    saveValue('basic', state);
  }

  function renderHistory() {
    historyList.replaceChildren(...records.map(({ expression, result }, index) => {
      const recall = createElement('button', { type: 'button', className: 'recall' },
        createElement('span', { textContent: expression }),
        createElement('strong', { textContent: result }));
      recall.addEventListener('click', () => recallResult(result));
      const remove = removeButton(`${expression} ${result} 삭제`,
        () => setRecords(removeHistory(records, index)));
      return createElement('li', {}, recall, remove);
    }));
    $('#history-empty').hidden = records.length > 0;
    $('#history-clear').hidden = records.length === 0;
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

  keys.addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (button) input(button.dataset.key);
  });
  $('#history-clear').addEventListener('click', () => setRecords([]));

  const KEY_MAP = {
    '*': '×', '/': '÷', '-': '−',
    Enter: '=', Backspace: '⌫', Escape: 'C', Delete: 'C',
  };

  document.addEventListener('keydown', (e) => {
    if (view.hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    // 계산기 밖의 버튼·링크에서는 Enter가 그것을 누르게 둔다
    const target = e.target.closest('button, a');
    if (e.key === 'Enter' && target && !keys.contains(target)) return;
    const key = KEY_MAP[e.key] || e.key;
    if (!keys.querySelector(`[data-key="${CSS.escape(key)}"]`)) return;
    e.preventDefault(); // 포커스된 버튼이 Enter로 한 번 더 눌리는 것을 막는다
    input(key);
  });

  render();
  renderHistory();
})();
