// SessionStart 훅: 운세 카드 3장을 뽑아 Claude에게 넘긴다.
const deck = [
  ['☀️ 태양', '미뤄둔 일을 시작하기 좋은 날이에요.'],
  ['🌙 달', '서두르지 말고 한 번 더 확인하세요.'],
  ['⭐ 별', '작게 시도한 것이 좋은 단서가 돼요.'],
  ['🍀 클로버', '뜻밖의 도움을 받을 수 있어요.'],
  ['🌊 파도', '계획이 바뀌어도 흐름을 타면 괜찮아요.'],
  ['🌱 새싹', '새로 배운 것 하나가 오래 남아요.'],
  ['🔑 열쇠', '막혔던 문제의 실마리가 보여요.'],
  ['🕯️ 촛불', '한 가지 일에 집중하면 잘 풀려요.'],
  ['🧭 나침반', '처음 목표를 다시 보면 방향이 잡혀요.'],
  ['☕ 찻잔', '잠깐 쉬어야 다음이 잘 돼요.'],
];

// Fisher-Yates 셔플 후 앞의 3장
for (let i = deck.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [deck[i], deck[j]] = [deck[j], deck[i]];
}
const cards = deck.slice(0, 3).map(([name, text], i) => `${i + 1}번: ${name} - ${text}`);

console.log(JSON.stringify({
  systemMessage: '🔮 오늘의 운세 카드 3장을 섞었어요. 아무 말이나 입력하면 고를 수 있어요.',
  hookSpecificOutput: {
    hookEventName: 'SessionStart',
    additionalContext: [
      '[오늘의 운세] 사용자의 첫 메시지에 답하기 전에 AskUserQuestion으로 카드를 고르게 하세요.',
      '선택지는 "1번 카드", "2번 카드", "3번 카드"이고, 고르기 전에는 카드 내용을 절대 보여주지 마세요.',
      '고른 뒤에 해당 카드의 이름과 운세를 알려주고, 원래 메시지에 이어서 답하세요. 한 세션에 한 번만 합니다.',
      ...cards,
    ].join('\n'),
  },
}));
