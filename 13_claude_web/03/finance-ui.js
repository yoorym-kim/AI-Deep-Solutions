// 금융 탭: 입력 검증, 요약·표·그래프 표시
const SVG_NS = 'http://www.w3.org/2000/svg';
const PLOT = { left: 48, right: 356, top: 10, bottom: 178 };

const won = (value) => `${Math.round(value).toLocaleString('ko-KR')}원`;
const short = new Intl.NumberFormat('ko-KR', { notation: 'compact', maximumFractionDigits: 1 });

const form = document.getElementById('fin-form');
const chart = document.getElementById('fin-chart');
const tooltip = document.getElementById('fin-tooltip');

function readInput() {
  // 빈 칸이 0으로 계산되지 않도록 NaN으로 둔다
  const read = (name) => {
    const value = form.elements[name].value;
    return value === '' ? NaN : Number(value);
  };
  return {
    principal: read('principal'),
    rate: read('rate'),
    years: read('years'),
    frequency: read('frequency'),
    monthly: read('monthly'),
  };
}

function svg(name, attrs, text) {
  const node = document.createElementNS(SVG_NS, name);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  if (text !== undefined) node.textContent = text;
  chart.append(node);
  return node;
}

// 위쪽 모서리만 둥근 막대
function bar(className, x, y, width, height, round) {
  if (height <= 0) return;
  const r = round ? Math.min(4, width / 2, height) : 0;
  svg('path', {
    class: className,
    d: `M${x},${y + height}V${y + r}q0,${-r} ${r},${-r}h${width - 2 * r}q${r},0 ${r},${r}V${y + height}Z`,
  });
}

// 눈금 최댓값을 읽기 좋은 수로 올림한다
function niceMax(value) {
  if (value <= 0) return 1;
  const unit = 10 ** Math.floor(Math.log10(value));
  const step = [1, 1.2, 1.6, 2, 3, 4, 5, 6, 8].find((s) => s * unit >= value);
  return (step || 10) * unit;
}

function showTooltip(row, center) {
  tooltip.textContent =
    `${row.year}년차\n평가액 ${won(row.balance)}\n납입액 ${won(row.paid)}\n이자 ${won(row.interest)}`;
  tooltip.hidden = false;
  // 막대를 가리지 않도록 반대쪽에 띄운다
  const rightHalf = center > (PLOT.left + PLOT.right) / 2;
  tooltip.style.left = rightHalf ? '16%' : '';
  tooltip.style.right = rightHalf ? '' : '0';
}

function drawChart(rows) {
  chart.replaceChildren();
  tooltip.hidden = true;

  const max = niceMax(rows[rows.length - 1].balance);
  const height = PLOT.bottom - PLOT.top;
  const scale = (value) => (value / max) * height;

  for (const ratio of [0, 0.5, 1]) {
    const y = PLOT.bottom - ratio * height;
    svg('line', { class: 'grid', x1: PLOT.left, x2: PLOT.right, y1: y, y2: y });
    svg('text', { x: PLOT.left - 6, y: y + 3, 'text-anchor': 'end' }, short.format(max * ratio));
  }

  const slot = (PLOT.right - PLOT.left) / rows.length;
  const width = Math.min(24, slot * 0.7);
  const labelEvery = Math.ceil(rows.length / 10);

  rows.forEach((row, i) => {
    const center = PLOT.left + slot * (i + 0.5);
    const x = center - width / 2;
    const paid = scale(row.paid);
    const interest = scale(row.interest);
    // 두 색 사이에 틈을 두되, 이자가 아주 작으면 틈 없이 쌓는다
    const gap = interest > 3 ? 1.5 : 0;

    bar('paid', x, PLOT.bottom - paid, width, paid, interest <= 0);
    bar('interest', x, PLOT.bottom - paid - interest, width, interest - gap, true);

    if (row.year % labelEvery === 0) {
      svg('text', { x: center, y: PLOT.bottom + 14, 'text-anchor': 'middle' }, `${row.year}년`);
    }

    const hit = svg('rect', { class: 'hit', x: center - slot / 2, y: PLOT.top, width: slot, height });
    hit.addEventListener('pointerenter', () => showTooltip(row, center));
    hit.addEventListener('pointerleave', () => { tooltip.hidden = true; });
  });
}

function drawTable(rows) {
  document.getElementById('fin-rows').replaceChildren(...rows.map((row) => {
    const tr = document.createElement('tr');
    for (const text of [row.year, won(row.paid), won(row.interest), won(row.balance)]) {
      const td = document.createElement('td');
      td.textContent = text;
      tr.append(td);
    }
    return tr;
  }));
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = readInput();
  const error = validateInput(input);
  const output = document.getElementById('fin-output');

  document.getElementById('fin-error').textContent = error;
  output.hidden = Boolean(error);
  if (error) return;

  const result = compound(input);
  document.getElementById('fin-total').textContent = won(result.total);
  document.getElementById('fin-paid').textContent = won(result.paid);
  document.getElementById('fin-interest').textContent = won(result.interest);
  drawChart(result.yearly);
  drawTable(result.yearly);
});

// 입력을 바꾸면 이전 결과는 숨긴다
form.addEventListener('input', () => {
  document.getElementById('fin-output').hidden = true;
  document.getElementById('fin-error').textContent = '';
});
