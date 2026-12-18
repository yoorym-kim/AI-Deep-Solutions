// 카톡 전송 직전 검사: 200자, 필수 줄, 금지어. 어기면 exit 2 로 차단한다.
const MAX = 200;
const REQUIRED = [
  ["📈", "📈 오늘 증시 줄"],
  ["⏰", "⏰ 가져온 시각 줄"],
  ["▪ KOSPI", "▪ KOSPI 항목"],
  ["▪ KOSDAQ", "▪ KOSDAQ 항목"],
  ["📝", "📝 한 줄 정리"],
  ["※ 투자 추천 아님", "※ 투자 추천 아님 줄"],
];
const FORBIDDEN = ["사라", "팔라", "매수", "매도", "추천"];
const ALLOWED_PHRASE = "투자 추천 아님";

function check(message) {
  const problems = [];
  const length = Array.from(message).length;
  if (length > MAX) problems.push(`${length}자예요. ${MAX}자를 넘으면 안 돼요.`);
  for (const [needle, label] of REQUIRED) {
    if (!message.includes(needle)) problems.push(`필수 항목이 없어요: ${label}`);
  }
  const stripped = message.split(ALLOWED_PHRASE).join("");
  for (const word of FORBIDDEN) {
    if (stripped.includes(word)) problems.push(`금지어가 있어요: ${word}`);
  }
  return problems;
}

let raw = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (c) => (raw += c));
process.stdin.on("end", () => {
  let message;
  try {
    message = JSON.parse(raw).tool_input.message;
  } catch (e) {
    console.error("카톡 전송을 막았어요: 입력을 읽지 못했어요.");
    process.exit(2);
  }
  if (typeof message !== "string") {
    console.error("카톡 전송을 막았어요: message가 문자열이 아니에요.");
    process.exit(2);
  }
  const problems = check(message);
  if (problems.length) {
    console.error("카톡 전송을 막았어요:\n- " + problems.join("\n- "));
    process.exit(2);
  }
});
