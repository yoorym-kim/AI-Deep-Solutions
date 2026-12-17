const form = document.getElementById('form');
const errorBox = document.getElementById('error');
const slips = document.getElementById('slips');

const won = (value) => `${value.toLocaleString('ko-KR')}원`;
const digits = (text) => text.replace(/\D/g, '');
const toNumber = (text) => (digits(text) ? Number(digits(text)) : NaN);

// 40000000 → "4,000만 원"
function readable(value) {
  const eok = Math.floor(value / 1e8);
  const man = Math.floor((value % 1e8) / 1e4);
  const parts = [];
  if (eok) parts.push(`${eok.toLocaleString('ko-KR')}억`);
  if (man) parts.push(`${man.toLocaleString('ko-KR')}만`);
  return parts.length ? `${parts.join(' ')} 원` : won(value);
}

function createSlip() {
  const slip = document.getElementById('slip-template').content.firstElementChild.cloneNode(true);
  slip.addEventListener('animationend', (event) => {
    if (event.animationName === 'stamp') slip.classList.remove('printing');
  });
  slips.append(slip);
  return slip;
}

// result가 없으면 빈 명세서를 보여 준다
function renderSlip(slip, result, period) {
  const values = result && { ...result, yearly: result.net * 12 };
  for (const cell of slip.querySelectorAll('[data-key]')) {
    cell.textContent = values ? won(values[cell.dataset.key]) : '—';
  }
  slip.querySelector('.period').textContent = period;

  if (result && !slip.classList.contains('filled')) slip.classList.add('printing');
  slip.classList.toggle('filled', Boolean(result));
}

function readConditions() {
  const { year, severance, nontax, family, children } = form.elements;
  return {
    year: Number(year.value),
    severance: severance.checked,
    nontax: toNumber(nontax.value),
    family: family.valueAsNumber,
    children: children.valueAsNumber,
  };
}

const mainSlip = createSlip();

function update() {
  const conditions = readConditions();
  const annual = toNumber(form.elements.annual.value);
  const empty = Number.isNaN(annual);
  const error = empty ? '' : validateSalary({ ...conditions, annual });

  errorBox.textContent = error;
  document.getElementById('annual-hint').textContent =
    empty ? '세금을 떼기 전 금액을 입력하세요.' : readable(annual);

  const result = empty || error ? null : calculateSalary({ ...conditions, annual });
  renderSlip(mainSlip, result, `${conditions.year}년 기준`);
}

// 금액 칸은 입력하는 동안 쉼표를 붙이고 커서 위치를 지킨다
function formatMoney(input) {
  const before = digits(input.value.slice(0, input.selectionStart)).length;
  const raw = digits(input.value).slice(0, 11);
  input.value = raw ? Number(raw).toLocaleString('ko-KR') : '';

  let position = 0;
  for (let seen = 0; position < input.value.length && seen < before; position++) {
    if (/\d/.test(input.value[position])) seen++;
  }
  input.setSelectionRange(position, position);
}

form.addEventListener('input', (event) => {
  if (event.target.inputMode === 'numeric') formatMoney(event.target);
  update();
});
form.addEventListener('submit', (event) => event.preventDefault());

update();
