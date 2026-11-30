/**
 * Calendar helpers for the wedding, always reckoned in India time (IST, UTC+5:30),
 * so "today" is the same for a guest in Jhunjhunu and a guest abroad.
 */
const IST_OFFSET_MIN = 330;

/** Today's date in India as YYYY-MM-DD. */
export function todayInIndia(now = Date.now()) {
  const d = new Date(now + (IST_OFFSET_MIN + new Date(now).getTimezoneOffset()) * 60000);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Whole days from today (in India) to an ISO calendar day; negative once it has passed. */
export function daysUntil(day, now = Date.now()) {
  const [ty, tm, td] = todayInIndia(now).split('-').map(Number);
  const [y, m, d] = day.split('-').map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(ty, tm - 1, td)) / 86400000);
}

/** { state: 'past' | 'today' | 'soon', key, n } for an "in N days" label. */
export function relativeDay(day, now = Date.now()) {
  const n = daysUntil(day, now);
  if (n < 0) return { state: 'past', key: 'when.past', n };
  if (n === 0) return { state: 'today', key: 'when.today', n };
  if (n === 1) return { state: 'soon', key: 'when.tomorrow', n };
  return { state: 'soon', key: 'when.inDays', n };
}

/** Weekday, short weekday and month names for an ISO day in the given language. */
export function dayParts(day, lang) {
  const date = new Date(`${day}T12:00:00+05:30`);
  const locale = lang === 'hi' ? 'hi-IN' : 'en-IN';
  const opt = (o) => date.toLocaleDateString(locale, { ...o, timeZone: 'Asia/Kolkata' });
  return { num: day.slice(8, 10), weekday: opt({ weekday: 'long' }), weekdayShort: opt({ weekday: 'short' }), month: opt({ month: 'long' }) };
}
