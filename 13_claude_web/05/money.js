// 더치페이와 할인 (원 단위)
function splitBill(total, people, unit) {
  if (!Number.isInteger(total) || total <= 0 || !Number.isInteger(people) || people < 1) return null;
  const each = Math.ceil(total / people / unit) * unit; // 모자라지 않게 올림
  return { each, collected: each * people, surplus: each * people - total };
}

// 추가 할인은 1차 할인된 가격에 적용한다
function discountPrice(price, rate, extraRate = 0) {
  const valid = (value) => value >= 0 && value <= 100;
  if (!(price > 0) || !valid(rate) || !valid(extraRate)) return null;
  const final = Math.round((price * (100 - rate) * (100 - extraRate)) / 10000);
  const saved = price - final;
  return { final, saved, effectiveRate: (saved / price) * 100 };
}

if (typeof module !== 'undefined') module.exports = { splitBill, discountPrice };
