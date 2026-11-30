/**
 * Component: countdown.
 * Counts down to data-target (ISO date-time). On the day the root's data-state becomes "today",
 * after the day "after"; CSS swaps the units for the matching message.
 *
 * Markup: <div data-component="countdown" data-target="2026-12-12T00:00:00+05:30">
 *           <b data-unit="days|hours|minutes|seconds"></b> …
 */
const DAY = 86400000;

export function initCountdown(root) {
  const target = new Date(root.dataset.target).getTime();
  if (Number.isNaN(target)) return;

  const units = {};
  root.querySelectorAll('[data-unit]').forEach((el) => { units[el.dataset.unit] = el; });
  const pad = (n) => String(n).padStart(2, '0');

  let timer = null;
  const tick = () => {
    const now = Date.now();
    const left = target - now;

    if (left <= 0) {
      const over = now >= target + DAY;
      root.dataset.state = over ? 'after' : 'today';
      if (over && timer) clearInterval(timer);
      return;
    }

    root.dataset.state = 'counting';
    if (units.days) units.days.textContent = String(Math.floor(left / DAY));
    if (units.hours) units.hours.textContent = pad(Math.floor(left / 3600000) % 24);
    if (units.minutes) units.minutes.textContent = pad(Math.floor(left / 60000) % 60);
    if (units.seconds) units.seconds.textContent = pad(Math.floor(left / 1000) % 60);
  };

  tick();
  timer = setInterval(tick, 1000);
}
