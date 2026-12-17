// 단위 변환: 고른 단위의 결과를 크게, 나머지 단위는 표로
(() => {
  const form = $('#units-form');
  const { category, from, to } = form.elements;
  const DEFAULTS = { length: ['cm', 'inch'], weight: ['kg', 'lb'], temperature: ['c', 'f'], area: ['pyeong', 'm2'] };

  const option = (value, text) => createElement('option', { value, textContent: text });
  const format = (value) => (value !== 0 && (Math.abs(value) < 1e-6 || Math.abs(value) >= 1e15)
    ? value.toExponential(4)
    : formatNumber(value, 6));

  // 종류에 맞는 단위 목록을 채운다
  function fillUnits() {
    const options = () => Object.entries(UNITS[category.value].units).map(([key, [name]]) => option(key, name));
    from.replaceChildren(...options());
    to.replaceChildren(...options());
    [from.value, to.value] = DEFAULTS[category.value];
  }

  category.replaceChildren(...Object.entries(UNITS).map(([key, { name }]) => option(key, name)));
  // 기본 선택은 저장값을 고르기 전에 정해야 저장값을 덮어쓰지 않는다
  [...category.options].find((item) => item.value === 'area').defaultSelected = true;
  // 저장된 단위를 복원하려면 먼저 저장된 종류의 목록이 있어야 한다
  const saved = loadValue('units', {}).category;
  category.value = Object.hasOwn(UNITS, saved) ? saved : 'area';
  fillUnits();

  // bindForm보다 먼저 등록해야 목록을 바꾼 뒤에 값이 저장된다
  category.addEventListener('input', fillUnits);
  form.addEventListener('reset', () => setTimeout(fillUnits));

  const binding = bindForm(form, 'units', (values) => {
    const value = values.value === '' ? NaN : Number(values.value);
    const result = convert(values.category, value, values.from, values.to);
    const units = UNITS[values.category].units;
    $('#units-result').textContent = result === null ? '--' : format(result);
    $('#units-unit').textContent = result === null ? '값을 입력해 주세요.' : units[values.to][0];
    setFacts($('#units-facts'), result === null ? [] : Object.entries(units)
      .filter(([key]) => key !== values.from && key !== values.to)
      .map(([key, [name]]) => [name, format(convert(values.category, value, values.from, key))]));
  });

  $('#units-swap').addEventListener('click', () => {
    [from.value, to.value] = [to.value, from.value];
    binding.update();
  });
})();
