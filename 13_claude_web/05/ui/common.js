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

// 눈금 막대. segments: [{ size, color, label }], position: 0~1 (null이면 표시 없음)
function renderScale(container, segments, position = null) {
  const track = createElement('div', { className: 'scale-track' });
  const labels = createElement('div', { className: 'scale-labels' });
  for (const { size, color, label } of segments) {
    const bar = createElement('span');
    bar.style.flex = `${size} 1 0`;
    if (color) bar.style.background = color;
    track.append(bar);
    if (label !== undefined) {
      const text = createElement('span', { textContent: label });
      text.style.flex = `${size} 1 0`;
      labels.append(text);
    }
  }
  container.replaceChildren(track, labels);
  if (position !== null) {
    const marker = createElement('i', { className: 'scale-marker' });
    marker.style.left = `${Math.min(Math.max(position, 0), 1) * 100}%`;
    container.append(marker);
  }
}

function setFacts(list, facts) {
  list.replaceChildren(...facts.flatMap(([term, value]) => [
    createElement('dt', { textContent: term }),
    createElement('dd', { textContent: value }),
  ]));
}
