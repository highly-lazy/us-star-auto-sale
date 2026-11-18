// Seasonal helpers. The Thanksgiving skin switches itself on for November
// and off after the holiday weekend, so nobody has to remember a flag.

// US Thanksgiving: the fourth Thursday of November, local time.
export function thanksgivingDate(year) {
  const nov1 = new Date(year, 10, 1);
  const firstThu = 1 + ((4 - nov1.getDay() + 7) % 7);
  return new Date(year, 10, firstThu + 21);
}

// True from Nov 1 through the Sunday after Thanksgiving.
export function isThanksgivingSeason(now = new Date()) {
  const tg = thanksgivingDate(now.getFullYear());
  const start = new Date(now.getFullYear(), 10, 1);
  const end = new Date(tg.getFullYear(), tg.getMonth(), tg.getDate() + 4);
  return now >= start && now < end;
}

// The sale runs through the Sunday after Thanksgiving; the countdown points
// at Thanksgiving Day first, then at the end of the weekend.
export function thanksgivingPhase(now = new Date()) {
  const tg = thanksgivingDate(now.getFullYear());
  const saleEnd = new Date(tg.getFullYear(), tg.getMonth(), tg.getDate() + 4);
  if (now < tg) return { phase: "before", target: tg };
  const tgEnd = new Date(tg.getFullYear(), tg.getMonth(), tg.getDate() + 1);
  if (now < tgEnd) return { phase: "today", target: saleEnd };
  return { phase: "weekend", target: saleEnd };
}
