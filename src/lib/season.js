// Seasonal helpers. The Christmas skin switches itself on for December and
// off on New Year's Day, so nobody has to remember a flag.

// Christmas Day and the end of the year-end sale (midnight, New Year's Day),
// local time, for the season that contains `now`.
function christmasDates(now) {
  const year = now.getFullYear();
  return {
    start: new Date(year, 11, 1),
    christmas: new Date(year, 11, 25),
    dayAfter: new Date(year, 11, 26),
    saleEnd: new Date(year + 1, 0, 1),
  };
}

// True from Dec 1 through Dec 31.
export function isChristmasSeason(now = new Date()) {
  const { start, saleEnd } = christmasDates(now);
  return now >= start && now < saleEnd;
}

// The countdown points at Christmas Day first, then at the end of the
// year-end sale on New Year's Eve.
export function christmasPhase(now = new Date()) {
  const { christmas, dayAfter, saleEnd } = christmasDates(now);
  if (now < christmas) return { phase: "before", target: christmas };
  if (now < dayAfter) return { phase: "today", target: saleEnd };
  return { phase: "after", target: saleEnd };
}
