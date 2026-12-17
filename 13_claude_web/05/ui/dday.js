// 디데이: 입력한 날짜를 바로 보여주고, 저장한 일정을 모아둔다
(() => {
  const form = $('#dday-form');
  const list = $('#dday-list');
  let items = loadValue('dday-list', []);
  if (!Array.isArray(items)) items = [];
  items = items.filter((item) => typeof item?.title === 'string' && parseDate(item.date));

  function renderPreview({ title, date, countFromOne }) {
    const result = dday(date, todayString(), countFromOne);
    $('#dday-result').textContent = result ? result.label : 'D-?';
    $('#dday-hint').textContent = result
      ? `${title.trim() || '선택한 날'} ${date}`
      : '날짜를 고르면 바로 계산합니다.';
    $('#dday-add').disabled = !result;
  }

  function renderList() {
    const today = todayString();
    const rows = items.map((item, index) => ({ item, index, ...dday(item.date, today, item.countFromOne) }));
    // 다가오는 일정은 가까운 순, 지난 일정은 그 뒤에 최근 순
    rows.sort((a, b) => (a.days < 0) - (b.days < 0) || Math.abs(a.days) - Math.abs(b.days));
    list.replaceChildren(...rows.map(({ item, index, label }) => createElement('li', {},
      createElement('div', { className: 'entry' },
        createElement('span', { textContent: item.title }),
        createElement('small', { textContent: item.date })),
      createElement('strong', { textContent: label }),
      removeButton(`${item.title} 삭제`, () => setItems(items.filter((_, i) => i !== index))))));
    $('#dday-empty').hidden = items.length > 0;
  }

  function setItems(next) {
    items = next;
    saveValue('dday-list', items);
    renderList();
  }

  const binding = bindForm(form, 'dday', renderPreview);

  function add() {
    const { title, date, countFromOne } = binding.read();
    if (!parseDate(date)) return;
    setItems([...items, { title: title.trim() || '이름 없는 일정', date, countFromOne }]);
  }

  $('#dday-add').addEventListener('click', add);
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.name) { e.preventDefault(); add(); }
  });

  renderList();
  // 탭을 켜둔 채 날짜가 바뀌어도 다시 볼 때 맞춰진다
  window.addEventListener('focus', () => { renderPreview(binding.read()); renderList(); });
})();
