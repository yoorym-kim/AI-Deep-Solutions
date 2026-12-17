// BMI: 대한비만학회 기준
const BMI_LEVELS = [
  { min: 0, name: '저체중' },
  { min: 18.5, name: '정상' },
  { min: 23, name: '비만 전 단계' },
  { min: 25, name: '1단계 비만' },
  { min: 30, name: '2단계 비만' },
  { min: 35, name: '3단계 비만' },
];

function calculateBmi(heightCm, weightKg) {
  if (!(heightCm >= 50 && heightCm <= 250) || !(weightKg >= 10 && weightKg <= 400)) return null;
  const square = (heightCm / 100) ** 2;
  // 화면에 보이는 소수 첫째 자리 값으로 판정해야 숫자와 판정이 어긋나지 않는다
  const bmi = Math.round((weightKg / square) * 10) / 10;
  const level = BMI_LEVELS.findLastIndex((item) => bmi >= item.min);
  return {
    bmi,
    level,
    name: BMI_LEVELS[level].name,
    normalMin: 18.5 * square,
    normalMax: 22.9 * square,
  };
}

if (typeof module !== 'undefined') module.exports = { calculateBmi };
