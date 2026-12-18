// SessionStart 훅: 유니버셜 웨이트 타로 78장에서 1장을 뽑아 Claude에게 넘긴다. 리버스 없음.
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
const card = deck[randomInt(deck.length)];

console.log(JSON.stringify({
  systemMessage: `🔮 오늘의 타로 카드: ${card} — 아무 말이나 입력하면 풀이해 드려요.`,
  hookSpecificOutput: {
    hookEventName: 'SessionStart',
    additionalContext: [
      `[오늘의 타로] 뽑힌 카드: ${card} (유니버셜 웨이트, 정방향)`,
      '사용자의 첫 메시지에 답하기 전에 이 카드로 오늘의 운세를 원카드 리딩으로 짧게 풀이하세요.',
      '카드 그림의 상징과 오늘의 조언을 담고, 역방향 해석은 하지 마세요. 그다음 원래 메시지에 이어서 답하세요. 한 세션에 한 번만 합니다.',
    ].join('\n'),
  },
}));
