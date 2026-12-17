// 화면 코드에서 함께 쓰는 도우미
const $ = (selector) => document.querySelector(selector);

const CLOSE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

function createElement(tag, props = {}, ...children) {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...children);
  return el;
}

function removeButton(label, onClick) {
  const button = createElement('button', { type: 'button', className: 'icon-button', innerHTML: CLOSE_ICON });
  button.setAttribute('aria-label', label);
  button.addEventListener('click', onClick);
  return button;
}

const formatNumber = (value, digits = 0) =>
  value.toLocaleString('ko-KR', { maximumFractionDigits: digits });

function setFacts(list, facts) {
  list.replaceChildren(...facts.flatMap(([term, value]) => [
    createElement('dt', { textContent: term }),
    createElement('dd', { textContent: value }),
  ]));
}
