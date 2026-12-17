// 복리 투자 계산 (화면과 분리)
const MAX_AMOUNT = 1e15;
const FREQUENCIES = [1, 4, 12, 365];

// 입력이 잘못되면 안내 문구를, 정상이면 빈 문자열을 돌려준다
function validateInput({ principal, rate, years, frequency, monthly }) {
  const inRange = (value, max) => Number.isFinite(value) && value >= 0 && value <= max;

  if (!inRange(principal, MAX_AMOUNT)) return '원금은 0 이상 1,000조 이하의 숫자로 입력하세요.';
  if (!inRange(rate, 100)) return '연이율은 0~100% 사이로 입력하세요.';
  if (!Number.isInteger(years) || years < 1 || years > 100) return '기간은 1~100년의 정수로 입력하세요.';
  if (!FREQUENCIES.includes(frequency)) return '복리 주기를 선택하세요.';
  if (!inRange(monthly, MAX_AMOUNT)) return '월 적립금은 0 이상 1,000조 이하의 숫자로 입력하세요.';
  return '';
}

// rate는 % 단위, frequency는 1년에 이자가 붙는 횟수
function compound({ principal, rate, years, frequency, monthly }) {
  // 복리 주기와 상관없이 월 단위로 적립하려고 월 환산 이율을 쓴다
  const monthlyRate = (1 + rate / 100 / frequency) ** (frequency / 12) - 1;
  const yearly = [];
  let balance = principal;

  for (let year = 1; year <= years; year++) {
    for (let month = 0; month < 12; month++) {
      balance = balance * (1 + monthlyRate) + monthly; // 매월 말 납입
    }
    const paid = principal + monthly * 12 * year;
    yearly.push({ year, paid, balance, interest: balance - paid });
  }

  const { paid, interest } = yearly[yearly.length - 1];
  return { total: balance, paid, interest, yearly };
}
