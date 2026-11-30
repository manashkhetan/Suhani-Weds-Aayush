/**
 * Component: day-wise ceremony schedule, rendered from /content/ceremonies.js.
 *
 *  - A day rail (one link per date), fixed under the navbar while the schedule is on screen,
 *    that tracks the day in view.
 *  - One band per date, scrolled vertically; the date heading stays in view while its cards pass.
 *  - Ceremonies on the same date sit in a horizontal, snap-scrolling track of cards, with
 *    previous / next buttons that appear only when the track overflows.
 *  - Each date shows a live "in N days / tomorrow / today / celebrated" label (India time).
 *
 * Markup: <div class="ceremony-schedule" data-component="ceremony-schedule"></div>
 */
import { ceremonies } from '../../content/ceremonies.js';
import { i18n } from '../core/i18n.js';
import { h, svgIcon } from '../core/dom.js';
import { image } from '../core/paths.js';
import { motionEnabled } from '../core/motion.js';
import { relativeDay, dayParts } from '../core/dates.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const ICON = {
  calendar: [['rect', { x: '3', y: '4', width: '18', height: '18', rx: '2' }], ['path', { d: 'M16 2v4M8 2v4M3 10h18' }]],
  clock: [['circle', { cx: '12', cy: '12', r: '9' }], ['path', { d: 'M12 7v5l3 2' }]],
  pin: [['path', { d: 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z' }], ['circle', { cx: '12', cy: '10', r: '2.5' }]],
  map: [['path', { d: 'M7 17 17 7M9 7h8v8' }]],
  prev: [['path', { d: 'M15 18l-6-6 6-6' }]],
  next: [['path', { d: 'M9 18l6-6-6-6' }]],
};

/** A ceremony icon from the shared sprite, coloured by CSS (currentColor). */
function ceremonyIcon(id) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', 'ceremony-card__icon');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const use = document.createElementNS(SVG_NS, 'use');
  use.setAttribute('href', `${image('icons/ceremonies.svg')}#icon-${id}`);
  svg.append(use);
  return svg;
}

const whenText = (day) => {
  const r = relativeDay(day);
  return { state: r.state, text: i18n.t(r.key).replace('{n}', String(r.n)) };
};

function card(c) {
  const titleId = `ceremony-${c.id}`;
  const time = c.startsAt ? h('time', { datetime: c.startsAt }, i18n.pick(c.time)) : i18n.pick(c.time);
  return h('li', { class: 'day__item' },
    h('article', { class: 'ceremony-card', 'aria-labelledby': titleId, dataset: { theme: c.id } },
      h('div', { class: 'ceremony-card__visual' },
        h('div', { class: 'ceremony-card__arch' },
          h('img', {
            class: 'ceremony-card__image', src: image(c.image.large),
            srcset: `${image(c.image.small)} 480w, ${image(c.image.large)} 896w`,
            sizes: '(max-width: 600px) 75vw, 320px', width: '896', height: '1200',
            alt: c.alt, loading: 'lazy', decoding: 'async',
          }))),
      h('div', { class: 'ceremony-card__body' },
        h('p', { class: 'ceremony-card__tag' }, ceremonyIcon(c.id), h('span', {}, i18n.pick(c.tag))),
        h('h4', { class: 'ceremony-card__title', id: titleId }, i18n.pick(c.title)),
        h('p', { class: 'ceremony-card__subtitle' }, i18n.pick(c.subtitle)),
        h('dl', { class: 'ceremony-card__meta' },
          h('div', { class: 'ceremony-card__fact' }, svgIcon('ceremony-card__fact-icon', ICON.clock),
            h('dt', { class: 'visually-hidden' }, i18n.t('ceremony.time')), h('dd', {}, time)),
          h('div', { class: 'ceremony-card__fact' }, svgIcon('ceremony-card__fact-icon', ICON.pin),
            h('dt', { class: 'visually-hidden' }, i18n.t('ceremony.venue')), h('dd', {}, h('address', {}, i18n.pick(c.venue))))),
        h('p', { class: 'ceremony-card__desc' }, i18n.pick(c.description)),
        h('a', { class: 'btn btn--pill btn--sm ceremony-card__map', href: c.map, target: '_blank', rel: 'noopener noreferrer' },
          h('span', {}, i18n.t('ceremony.map')), svgIcon('btn__icon', ICON.map),
          h('span', { class: 'visually-hidden' }, ` ${i18n.t('ceremony.mapHint')}`)))));
}

/** Previous / next buttons for a day's horizontal track; hidden while the track fits. */
function wireTrack(track, prev, next) {
  let animId = null;

  const smoothScrollTrack = (deltaX, duration = 650) => {
    // Follows the site's own animations switch (footer), like every other motion on the page.
    if (!motionEnabled()) {
      track.scrollBy({ left: deltaX });
      return;
    }
    if (animId) {
      cancelAnimationFrame(animId);
      animId = null;
    }

    const start = track.scrollLeft;
    const max = track.scrollWidth - track.clientWidth;
    const target = Math.max(0, Math.min(max, start + deltaX));
    const distance = target - start;
    if (Math.abs(distance) < 1) return;

    const startTime = performance.now();
    // Temporarily disable CSS scroll snapping during JS-driven glide to eliminate mechanical jitter
    track.style.scrollSnapType = 'none';

    // Soft, luxurious quartic ease-out
    const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

    const stepAnim = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const ease = easeOutQuart(progress);
      track.scrollLeft = Math.round(start + distance * ease);

      if (progress < 1) {
        animId = requestAnimationFrame(stepAnim);
      } else {
        track.scrollLeft = target;
        track.style.scrollSnapType = '';
        animId = null;
        update();
      }
    };

    animId = requestAnimationFrame(stepAnim);
  };

  const step = () => {
    const items = track.querySelectorAll('.day__item');
    if (items.length > 1) {
      const diff = items[1].offsetLeft - items[0].offsetLeft;
      if (diff > 0) return diff;
    }
    const first = items[0];
    return first ? first.getBoundingClientRect().width : track.clientWidth;
  };

  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    const overflow = max > 2;
    track.parentElement.classList.toggle('has-overflow', overflow);
    track.parentElement.classList.toggle('at-start', track.scrollLeft <= 2);
    track.parentElement.classList.toggle('at-end', track.scrollLeft >= max - 2);
    prev.hidden = !overflow;
    next.hidden = !overflow;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max - 2;
  };

  prev.addEventListener('click', () => smoothScrollTrack(-step(), 650));
  next.addEventListener('click', () => smoothScrollTrack(step(), 650));
  track.addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(track);
  update();
}

export function initCeremonySchedule(root) {
  const days = [...new Set(ceremonies.map((c) => c.day))];
  let spy = null;
  let railObserver = null;
  let scrollCleanUp = null;

  const render = () => {
    spy?.disconnect();
    railObserver?.disconnect();
    if (scrollCleanUp) {
      scrollCleanUp();
      scrollCleanUp = null;
    }

    const rail = h('nav', { class: 'day-rail', 'aria-label': i18n.t('schedule.rail') },
      h('ul', { class: 'day-rail__list', role: 'list' }, days.map((day) => {
        const p = dayParts(day, i18n.lang);
        return h('li', {}, h('a', { class: 'day-rail__link', href: `#day-${day}` },
          h('span', { class: 'day-rail__num' }, p.num),
          h('span', { class: 'day-rail__weekday' }, p.weekdayShort)));
      })));

    const bands = h('ol', { class: 'day-list', role: 'list' }, days.map((day) => {
      const p = dayParts(day, i18n.lang);
      const when = whenText(day);
      const list = ceremonies.filter((c) => c.day === day);
      const prev = h('button', { class: 'track-btn', type: 'button', 'aria-label': i18n.t('schedule.prev'), hidden: true }, svgIcon('track-btn__icon', ICON.prev));
      const next = h('button', { class: 'track-btn', type: 'button', 'aria-label': i18n.t('schedule.next'), hidden: true }, svgIcon('track-btn__icon', ICON.next));
      const track = h('div', {
        class: 'day__track', tabindex: '0', role: 'region', 'data-scroll-x': '',
        'aria-label': `${i18n.t('schedule.onDay')} ${p.weekday}, ${p.num} ${p.month}`,
      }, h('ul', { class: 'day__cards', role: 'list' }, list.map(card)));

      const band = h('li', { class: 'day', id: `day-${day}` },
        h('div', { class: 'day__inner' },
          h('header', { class: 'day__head' },
            h('h3', { class: 'day__title' },
              h('time', { class: 'day__num', datetime: day }, p.num),
              h('span', { class: 'day__label' }, h('span', { class: 'day__month' }, p.month), h('span', { class: 'day__weekday' }, p.weekday))),
            h('p', { class: 'day__when', dataset: { state: when.state, day } },
              svgIcon('day__when-icon', ICON.calendar),
              h('span', { class: 'day__when-text' }, when.text)),
            h('p', { class: 'day__count' }, i18n.t(list.length === 1 ? 'schedule.one' : 'schedule.many').replace('{n}', String(list.length))),
            h('div', { class: 'day__controls' }, prev, next)),
          h('div', { class: 'day__viewport' }, track)));
      wireTrack(track, prev, next);
      return band;
    }));

    root.replaceChildren(rail, bands);
    // Re-measure tracks once they are in the document.
    root.querySelectorAll('.day__track').forEach((t) => t.dispatchEvent(new Event('scroll')));

    // The rail's height feeds the sticky offset of each day heading.
    railObserver = new ResizeObserver(([entry]) => root.style.setProperty('--rail-height', `${Math.round(entry.target.getBoundingClientRect().height)}px`));
    railObserver.observe(rail, { box: 'border-box' });

    // Conditional visibility: show date rail only when user reaches the first ceremony date,
    // and hide when scrolling back above it or past the celebrations section.
    let ticking = false;
    const updateRailVisibility = () => {
      ticking = false;
      const firstDay = root.querySelector('.day');
      if (!firstDay || !rail) return;

      const nav = document.querySelector('.site-nav');
      const navBottom = nav ? nav.getBoundingClientRect().bottom : 56;
      const railH = rail.offsetHeight || 56;
      const triggerOffset = navBottom + railH + 30;
      const bottomThreshold = navBottom + railH;

      const firstRect = firstDay.getBoundingClientRect();
      const rootRect = root.getBoundingClientRect();

      const reachedFirstDate = firstRect.top <= triggerOffset;
      const insideSchedule = rootRect.bottom > bottomThreshold;
      const shouldShow = reachedFirstDate && insideSchedule;

      rail.classList.toggle('is-visible', shouldShow);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateRailVisibility);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('orientationchange', onScroll, { passive: true });
    updateRailVisibility();

    scrollCleanUp = () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('orientationchange', onScroll);
    };

    const links = Array.from(rail.querySelectorAll('a'));
    if ('IntersectionObserver' in window) {
      spy = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          links.forEach((a) => (a.hash === `#${e.target.id}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
        });
      }, { rootMargin: '-35% 0px -60% 0px' });
      bands.querySelectorAll('.day').forEach((el) => spy.observe(el));
    }
  };

  render();
  i18n.onChange(render);

  // Keep the relative labels honest if the page stays open past midnight.
  setInterval(() => {
    root.querySelectorAll('.day__when').forEach((el) => {
      const when = whenText(el.dataset.day);
      el.dataset.state = when.state;
      const textEl = el.querySelector('.day__when-text');
      if (textEl) textEl.textContent = when.text;
    });
  }, 60000);
}
