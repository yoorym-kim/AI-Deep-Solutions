// 단위 변환. factor는 기준 단위(m, kg, ㎡) 몇 개인지를 뜻한다.
const UNITS = {
  length: {
    name: '길이',
    units: {
      mm: ['밀리미터 (mm)', 0.001], cm: ['센티미터 (cm)', 0.01], m: ['미터 (m)', 1],
      km: ['킬로미터 (km)', 1000], inch: ['인치 (in)', 0.0254], ft: ['피트 (ft)', 0.3048],
      mile: ['마일 (mi)', 1609.344],
    },
  },
  weight: {
    name: '무게',
    units: {
      g: ['그램 (g)', 0.001], kg: ['킬로그램 (kg)', 1], t: ['톤 (t)', 1000],
      geun: ['근 (600g)', 0.6], lb: ['파운드 (lb)', 0.45359237], oz: ['온스 (oz)', 0.028349523125],
    },
  },
  temperature: {
    name: '온도',
    units: { c: ['섭씨 (°C)'], f: ['화씨 (°F)'], k: ['켈빈 (K)'] },
  },
  area: {
    name: '넓이',
    units: {
      m2: ['제곱미터 (㎡)', 1], pyeong: ['평', 400 / 121], ha: ['헥타르 (ha)', 10000],
      km2: ['제곱킬로미터 (㎢)', 1000000], ft2: ['제곱피트 (ft²)', 0.09290304],
    },
  },
};

const TO_CELSIUS = { c: (v) => v, f: (v) => ((v - 32) * 5) / 9, k: (v) => v - 273.15 };
const FROM_CELSIUS = { c: (v) => v, f: (v) => (v * 9) / 5 + 32, k: (v) => v + 273.15 };

function convert(category, value, from, to) {
  const units = UNITS[category]?.units;
  if (!units?.[from] || !units[to] || !Number.isFinite(value)) return null;
  const result = category === 'temperature'
    ? FROM_CELSIUS[to](TO_CELSIUS[from](value))
    : (value * units[from][1]) / units[to][1];
  return Number(result.toPrecision(10)); // 부동소수점 오차 정리
}

if (typeof module !== 'undefined') module.exports = { UNITS, convert };
