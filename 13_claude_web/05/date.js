// 날짜 계산. 시간대 영향을 피하려고 'YYYY-MM-DD'를 UTC 자정으로 다룬다.
const DAY_MS = 86400000;

function makeDate(year, month, day) {
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day); // 100년 미만 연도도 그대로 둔다
  return date;
}

// 없는 날짜(2월 30일 등)나 1900년 이전은 null
function parseDate(text) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text || '');
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);
  const date = makeDate(year, month, day);
  return year >= 1900 && date.getUTCMonth() === month - 1 && date.getUTCDate() === day ? date : null;
}

function todayString(now = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

const diffDays = (from, to) => Math.round((to - from) / DAY_MS);

// countFromOne: 시작한 날을 1일로 센다(기념일). 아직 오지 않은 날에는 영향이 없다.
function dday(targetText, todayText, countFromOne = false) {
  const target = parseDate(targetText);
  const today = parseDate(todayText);
  if (!target || !today) return null;
  const days = diffDays(today, target);
  if (days > 0) return { days, label: `D-${days}` };
  if (countFromOne) return { days, label: `D+${1 - days}` };
  return { days, label: days === 0 ? 'D-Day' : `D+${-days}` };
}

// 2월 29일생의 평년 생일은 3월 1일 (makeDate가 자동으로 넘긴다)
function ageInfo(birthText, todayText) {
  const birth = parseDate(birthText);
  const today = parseDate(todayText);
  if (!birth || !today || birth > today) return null;

  const birthdayIn = (year) => makeDate(year, birth.getUTCMonth() + 1, birth.getUTCDate());
  const year = today.getUTCFullYear();
  const passed = birthdayIn(year) <= today;
  const last = birthdayIn(passed ? year : year - 1);
  const isBirthday = diffDays(last, today) === 0;
  const next = isBirthday ? today : birthdayIn(passed ? year + 1 : year);

  return {
    age: last.getUTCFullYear() - birth.getUTCFullYear(),
    yearAge: year - birth.getUTCFullYear(),
    livedDays: diffDays(birth, today),
    nextBirthday: next.toISOString().slice(0, 10),
    daysUntil: diffDays(today, next),
    // 지난 생일에서 다음 생일까지 지나온 비율
    progress: isBirthday ? 0 : diffDays(last, today) / diffDays(last, next),
  };
}

if (typeof module !== 'undefined') module.exports = { parseDate, todayString, diffDays, dday, ageInfo };
