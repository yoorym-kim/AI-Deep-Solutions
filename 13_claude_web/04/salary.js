// 연봉 실수령액 계산 (화면과 분리)
const MAX_ANNUAL = 1e10;
const MAX_FAMILY = 20;

// 근로자 부담 요율. 국민연금 상·하한은 2026.7~2027.6 기준,
// 건강보험 상·하한은 2026년 값, 2027년 고용보험은 인상이 확정되지 않아 0.9%
const RATES = {
  2027: { pension: 0.05, health: 0.03595, care: 0.9994 / 7.19, employment: 0.009 },
  2026: { pension: 0.0475, health: 0.03595, care: 0.9448 / 7.19, employment: 0.009 },
};
const PENSION_BASE = { min: 410000, max: 6590000 };
const HEALTH_PREMIUM = { min: 10080, max: 4591740 };

// 월급여 1,000만 원 초과 구간: [초과 기준, 더하는 금액, 반영 비율, 세율]
const HIGH_PAY = [
  [87000000, 31034600, 1, 0.45],
  [45000000, 13394600, 1, 0.42],
  [30000000, 7394600, 1, 0.40],
  [28000000, 6610600, 0.98, 0.40],
  [14000000, 1397000, 0.98, 0.38],
  [10000000, 25000, 0.98, 0.35],
];

// 10원 미만 버림 (부동소수점 오차 보정)
const floor10 = (value) => Math.floor(value / 10 + 1e-7) * 10;
const clamp = (value, { min, max }) => Math.min(Math.max(value, min), max);

// 입력이 잘못되면 안내 문구를, 정상이면 빈 문자열을 돌려준다
function validateSalary({ annual, nontax, family, children }) {
  if (!Number.isFinite(annual) || annual <= 0 || annual > MAX_ANNUAL) return '연봉은 1원 이상 100억 원 이하로 입력하세요.';
  if (!Number.isFinite(nontax) || nontax < 0 || nontax > MAX_ANNUAL) return '비과세액은 0원 이상으로 입력하세요.';
  if (!Number.isInteger(family) || family < 1 || family > MAX_FAMILY) return `부양가족 수는 본인을 포함해 1~${MAX_FAMILY}명으로 입력하세요.`;
  if (!Number.isInteger(children) || children < 0 || children >= family) return '8~20세 자녀 수는 부양가족 수보다 적어야 합니다.';
  return '';
}

// 간이세액표에서 가족 수에 맞는 금액을 읽는다
function tableTax(row, family) {
  if (family <= 11) return row[family];
  return Math.max(0, row[11] - (row[10] - row[11]) * (family - 11));
}

function incomeTax(taxable, family, children) {
  const thousands = taxable / 1000;
  let tax = 0;

  if (taxable >= 10000000) {
    tax = tableTax(TAX_TABLE[TAX_TABLE.length - 1], family);
    const tier = HIGH_PAY.find(([over]) => taxable > over);
    if (tier) {
      const [over, extra, portion, rate] = tier;
      tax += (taxable - over) * portion * rate + extra;
    }
  } else if (thousands >= TAX_TABLE[0][0]) {
    let row = TAX_TABLE[0];
    for (const next of TAX_TABLE) {
      if (next[0] > thousands) break;
      row = next;
    }
    tax = tableTax(row, family);
  }

  let childCredit = 0;
  if (children === 1) childCredit = 20830;
  else if (children >= 2) childCredit = 45830 + (children - 2) * 33330;
  return floor10(Math.max(0, tax - childCredit));
}

function calculateSalary({ annual, severance, nontax, family, children, year }) {
  const rates = RATES[year];
  const gross = Math.floor(annual / (severance ? 13 : 12));
  const taxable = Math.max(0, gross - nontax);

  const pension = taxable && floor10(clamp(Math.floor(taxable / 1000) * 1000, PENSION_BASE) * rates.pension);
  const health = taxable && floor10(clamp(taxable * rates.health, HEALTH_PREMIUM));
  const care = floor10(health * rates.care);
  const employment = floor10(taxable * rates.employment);
  const tax = incomeTax(taxable, family, children);
  const localTax = floor10(tax * 0.1);

  const deduction = pension + health + care + employment + tax + localTax;
  return { gross, pension, health, care, employment, tax, localTax, deduction, net: gross - deduction };
}
