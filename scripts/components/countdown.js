/**
 * Component: countdown to the start of the wedding day (India time).
 * The ticking tiles are hidden from screen readers; a quiet text summary
 * ("142 days to go") is read instead. On the day and afterwards, a message replaces the tiles.
 * Pauses while the tab is hidden.
 * Markup: <div data-component="countdown"> [data-unit=days|hours|minutes|seconds]
 *         [data-count-summary] [data-count-message]
 */
import { WEDDING_DAY } from '../../data/site.js';
import { i18n } from '../core/i18n.js';
import { daysUntil } from '../core/time.js';

const pad = (n) => String(n).padStart(2, '0');

export function initCountdown(root) {
  const target = Date.parse(WEDDING_DAY);
  const units = Object.fromEntries([...root.querySelectorAll('[data-unit]')].map((el) => [el.dataset.unit, el]));
  const tiles = root.querySelector('.countdown__units');
  const summary = root.querySelector('[data-count-summary]');
  const message = root.querySelector('[data-count-message]');
  let timer = null;

  const render = () => {
    const now = Date.now();
    const left = target - now;
    const weddingDay = WEDDING_DAY.slice(0, 10);
    const dayOffset = daysUntil(weddingDay);

    if (left > 0) {
      const s = Math.floor(left / 1000);
      units.days.textContent = Math.floor(s / 86400);
      units.hours.textContent = pad(Math.floor((s % 86400) / 3600));
      units.minutes.textContent = pad(Math.floor((s % 3600) / 60));
      units.seconds.textContent = pad(s % 60);
      summary.textContent = i18n.t('count.summary', Math.ceil(left / 86_400_000));
      tiles.hidden = false;
      message.hidden = true;
      return;
    }

    tiles.hidden = true;
    summary.textContent = '';
    message.hidden = false;
    message.textContent = i18n.t(dayOffset === 0 ? 'count.today' : 'count.after');
  };

  const start = () => {
    clearInterval(timer);
    render();
    timer = setInterval(render, 1000);
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearInterval(timer);
    else start();
  });
  i18n.onChange(render);
  start();
}
