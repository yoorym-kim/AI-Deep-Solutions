// 계산 기록 (최신순, localStorage에 저장)
const HISTORY_KEY = 'daily-calc:history';
const HISTORY_LIMIT = 50;

// 저장된 값이 없거나 깨졌으면 빈 목록으로 시작한다
function loadHistory() {
  try {
    const items = JSON.parse(localStorage.getItem(HISTORY_KEY));
    if (!Array.isArray(items)) return [];
    return items
      .filter((item) => typeof item?.expression === 'string' && typeof item?.result === 'string')
      .slice(0, HISTORY_LIMIT);
  } catch {
    return [];
  }
}

// 저장이 막혀 있어도 계산기는 계속 동작해야 한다
function saveHistory(items) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
  } catch {}
}

function addHistory(items, entry) {
  return [entry, ...items].slice(0, HISTORY_LIMIT);
}

function removeHistory(items, index) {
  return items.filter((_, i) => i !== index);
}

if (typeof module !== 'undefined') {
  module.exports = { loadHistory, saveHistory, addHistory, removeHistory, HISTORY_LIMIT };
}
