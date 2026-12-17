// 입력값 저장·복원. 저장이 막혀 있거나 값이 깨져 있어도 계산은 계속 동작해야 한다.
const STORE_PREFIX = 'daily-calc:';

function loadValue(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(STORE_PREFIX + key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function saveValue(key, value) {
  try {
    localStorage.setItem(STORE_PREFIX + key, JSON.stringify(value));
  } catch {}
}

// 폼의 name 있는 입력들을 저장·복원하고, 바뀔 때마다 onChange(값들)를 부른다
function bindForm(form, key, onChange) {
  const fields = () => [...form.elements].filter((el) => el.name);
  const read = () => Object.fromEntries(
    fields().map((el) => [el.name, el.type === 'checkbox' ? el.checked : el.value]));

  function write(values) {
    for (const el of fields()) {
      if (!(el.name in values)) continue;
      if (el.type === 'checkbox') el.checked = values[el.name] === true;
      else el.value = values[el.name];
      // 목록에 없는 값이 들어온 select는 첫 항목으로 되돌린다
      if (el.tagName === 'SELECT' && el.selectedIndex < 0) el.selectedIndex = 0;
    }
  }

  function update() {
    saveValue(key, read());
    onChange(read());
  }

  write(loadValue(key, {}));
  form.addEventListener('input', update);
  form.addEventListener('submit', (e) => e.preventDefault());
  // reset 이벤트는 값이 비워지기 전에 발생한다
  form.addEventListener('reset', () => setTimeout(update));
  onChange(read());
  return { read, write, update };
}
