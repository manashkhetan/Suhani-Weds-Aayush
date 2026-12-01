/**
 * Dates reckoned in India Standard Time, whatever the visitor's own time zone,
 * so "today" and "in 3 days" match the calendar in Jhunjhunu.
 */
const IST = 'Asia/Kolkata';
const DAY_MS = 86_400_000;

/** Today's date in India as 'YYYY-MM-DD'. */
export function todayInIndia(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: IST, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

/** Whole days from today (in India) to a 'YYYY-MM-DD' date; negative once it has passed. */
export function daysUntil(isoDay, now = new Date()) {
  return Math.round((Date.parse(`${isoDay}T00:00:00Z`) - Date.parse(`${todayInIndia(now)}T00:00:00Z`)) / DAY_MS);
}

/** { state: 'today' | 'tomorrow' | 'future' | 'past', n } for a 'YYYY-MM-DD' date. */
export function relativeDay(isoDay, now = new Date()) {
  const n = daysUntil(isoDay, now);
  if (n === 0) return { state: 'today', n };
  if (n === 1) return { state: 'tomorrow', n };
  return n > 1 ? { state: 'future', n } : { state: 'past', n };
}

/** Day number, month and weekday names for a 'YYYY-MM-DD' date, in the given language. */
export function dayParts(isoDay, lang) {
  const date = new Date(`${isoDay}T12:00:00+05:30`);
  const locale = lang === 'hi' ? 'hi-IN' : 'en-IN';
  const part = (opts) => new Intl.DateTimeFormat(locale, { timeZone: IST, ...opts }).format(date);
  return {
    num: isoDay.slice(8, 10),
    month: part({ month: 'long' }),
    weekday: part({ weekday: 'long' }),
    weekdayShort: part({ weekday: 'short' }),
  };
}
