// 나이: 만 나이와 다음 생일
(() => {
  const form = $('#age-form');

  function render({ birth }) {
    const info = ageInfo(birth, todayString());
    $('#age-detail').hidden = !info;
    if (!info) {
      $('#age-result').textContent = '만 ?세';
      $('#age-hint').textContent = birth
        ? '1900년부터 오늘 사이의 날짜를 입력해 주세요.'
        : '생년월일을 고르면 바로 계산합니다.';
      return;
    }
    $('#age-result').textContent = `만 ${info.age}세`;
    $('#age-hint').textContent = '';
    renderScale($('#age-scale'),
      [{ size: info.progress, color: 'var(--accent)' }, { size: 1 - info.progress }]);
    $('#age-next').textContent = info.daysUntil === 0
      ? '오늘이 생일입니다'
      : `다음 생일까지 ${formatNumber(info.daysUntil)}일`;
    setFacts($('#age-facts'), [
      ['연 나이', `${info.yearAge}세`],
      ['살아온 날', `${formatNumber(info.livedDays)}일`],
      ['다음 생일', info.nextBirthday],
    ]);
  }

  $('#age-form').elements.birth.max = todayString();
  const binding = bindForm(form, 'age', render);
  window.addEventListener('focus', () => render(binding.read()));
})();
