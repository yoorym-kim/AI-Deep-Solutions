// 주소의 해시(#bmi 등)에 맞는 계산기 화면만 보여준다
const views = [...document.querySelectorAll('.view')];
const links = [...document.querySelectorAll('.nav a')];

function showView() {
  const id = location.hash.slice(1);
  const current = views.find((view) => view.id === `view-${id}`) || views[0];
  for (const view of views) view.hidden = view !== current;
  for (const link of links) {
    if (`view-${link.hash.slice(1)}` === current.id) {
      link.setAttribute('aria-current', 'page');
      link.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    } else {
      link.removeAttribute('aria-current');
    }
  }
  document.title = `${current.querySelector('h1').textContent} - 생활 계산기`;
}

window.addEventListener('hashchange', showView);
showView();
