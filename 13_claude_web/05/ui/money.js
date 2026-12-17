// 더치페이와 할인
(() => {
  const won = (value) => `${formatNumber(value)}원`;

  function setAmount(el, value) {
    el.replaceChildren(value === null ? '--' : formatNumber(value), createElement('small', { textContent: '원' }));
  }

  bindForm($('#split-form'), 'split', ({ total, people, unit }) => {
    const info = splitBill(Number(total), Number(people), Number(unit));
    setAmount($('#split-result'), info ? info.each : null);
    setFacts($('#split-facts'), info
      ? [['모이는 금액', won(info.collected)], ['남는 돈', won(info.surplus)]]
      : [['입력', '금액과 인원을 정수로 적어 주세요']]);
  });

  bindForm($('#discount-form'), 'discount', ({ price, rate, extra }) => {
    const info = rate === '' ? null : discountPrice(Number(price), Number(rate), Number(extra));
    setAmount($('#discount-result'), info ? info.final : null);
    const paid = info ? 100 - info.effectiveRate : 100;
    renderScale($('#discount-scale'), info
      ? [{ size: paid }, { size: info.effectiveRate, color: 'var(--accent)' }]
      : [{ size: 1 }]);
    setFacts($('#discount-facts'), info
      ? [['아끼는 금액', won(info.saved)], ['실제 할인율', `${formatNumber(info.effectiveRate, 1)}%`]]
      : [['입력', '가격과 할인율(0~100)을 적어 주세요']]);
  });
})();
