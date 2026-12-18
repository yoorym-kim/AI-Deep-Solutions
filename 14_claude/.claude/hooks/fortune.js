// SessionStart 훅: 유니버셜 웨이트 타로 78장에서 뒤집힌 카드 3장을 깔고 1장을 고르게 하도록 Claude에게 넘긴다. 리버스 없음.
const { randomInt } = require('crypto');

const major = [
  '바보', '마법사', '여사제', '여황제', '황제', '교황', '연인', '전차',
  '힘', '은둔자', '운명의 수레바퀴', '정의', '매달린 사람', '죽음', '절제', '악마',
  '탑', '별', '달', '태양', '심판', '세계',
].map((name, i) => `메이저 ${i}번 ${name}`);

const suits = ['완드', '컵', '소드', '펜타클'];
const ranks = ['에이스', '2', '3', '4', '5', '6', '7', '8', '9', '10', '페이지', '나이트', '퀸', '킹'];
const minor = suits.flatMap((suit) => ranks.map((rank) => `${suit} ${rank}`));

const deck = [...major, ...minor];
// 중복 없이 3장
const rest = [...deck];
const cards = [1, 2, 3].map((n) => `${n}번: ${rest.splice(randomInt(rest.length), 1)[0]}`);

console.log(JSON.stringify({
  systemMessage: "🔮 오늘의 타로: 🂠 🂠 🂠 — 아무 말이나 입력하면 한 장을 고를 수 있어요.",
  hookSpecificOutput: {
    hookEventName: "SessionStart",
    additionalContext: [
      "[오늘의 타로] 사용자의 첫 메시지에 답하기 전에 AskUserQuestion으로 뒤집힌 카드를 고르게 하세요.",
      "선택지는 \"1번 카드\", \"2번 카드\", \"3번 카드\"이고, 고르기 전에는 카드 이름을 절대 보여주지 마세요.",
      "고른 카드 1장만 공개해 유니버셜 웨이트 정방향 원카드 리딩으로 짧게 풀이하세요. 나머지 2장은 공개하지 말고, 역방향 해석은 하지 마세요.",
      "그다음 원래 메시지에 이어서 답하세요. 한 세션에 한 번만 합니다.",
      ...cards,
    ].join("\n"),
  },
}));
