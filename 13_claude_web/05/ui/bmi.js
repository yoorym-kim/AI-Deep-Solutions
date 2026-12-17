// BMI: 값, 판정, 구간 막대
(() => {
  // 막대는 BMI 15~40을 그린다
  const SEGMENTS = [
    { size: 3.5, color: 'var(--cobalt)', label: '' },
    { size: 4.5, color: 'var(--green)', label: '18.5' },
    { size: 2, color: 'var(--yellow)', label: '23' },
    { size: 5, color: 'var(--orange)', label: '25' },
    { size: 5, color: 'var(--red)', label: '30' },
    { size: 5, color: 'var(--danger)', label: '35' },
  ];

  bindForm($('#bmi-form'), 'bmi', ({ height, weight }) => {
    const info = calculateBmi(Number(height), Number(weight));
    $('#bmi-result').textContent = info ? info.bmi.toFixed(1) : '--';
    $('#bmi-verdict').textContent = info ? info.name
      : height && weight ? '키는 50~250cm, 몸무게는 10~400kg으로 입력해 주세요.'
      : '키와 몸무게를 입력해 주세요.';
    renderScale($('#bmi-scale'), SEGMENTS, info ? (info.bmi - 15) / 25 : null);
    setFacts($('#bmi-facts'), info
      ? [['정상 체중 범위', `${info.normalMin.toFixed(1)} ~ ${info.normalMax.toFixed(1)}kg`]]
      : []);
  });
})();
