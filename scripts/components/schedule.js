/**
 * Component: ceremony schedule, rendered from data/ceremonies.js.
 *
 *  - Day rail: one link per date. It is sticky in CSS (no script); this file only marks
 *    the day in view with aria-current and publishes the rail height as --rail-h.
 *  - One band per date with a live "in N days / tomorrow / today / celebrated" chip.
 *  - Ceremonies on the same date sit in a horizontal track. When a day has more cards than
 *    fit, the day is pinned on screen and scrolling the page (down or up) slides its cards
 *    sideways, so nobody passes a day without seeing every ceremony. A sideways swipe or
 *    the previous / next buttons move the page by the same amount, so the two stay in step.
 *  - Re-renders when the language changes; refreshes the day chips every minute.
 *
 * Markup: <div class="schedule" data-component="schedule"></div>
 */
import { ceremonies, days } from '../../data/ceremonies.js';
import { media } from '../../data/site.js';
import { i18n } from '../core/i18n.js';
import { h, icon, spriteIcon } from '../core/dom.js';
import { asset } from '../core/assets.js';
import { motion } from '../core/motion.js';
import { relativeDay, dayParts } from '../core/time.js';

const WHEN = {
  today: { key: 'when.today', chip: 'chip--today' },
  tomorrow: { key: 'when.tomorrow', chip: '' },
  future: { key: 'when.inDays', chip: '' },
  past: { key: 'when.past', chip: 'chip--past' },
};

function whenChip(day) {
  const r = relativeDay(day);
  const w = WHEN[r.state];
  return { text: i18n.t(w.key, r.n), className: `chip chip--tone day__when ${w.chip}`.trim() };
}

function card(c) {
  const titleId = `cer-${c.id}`;
  const venue = i18n.pick(c.venue);
  const time = c.startsAt ? h('time', { datetime: c.startsAt }, i18n.pick(c.time)) : i18n.pick(c.time);

  return h('li', { class: 'day__slot' },
    h('article', { class: 'ceremony-card hover-card', 'aria-labelledby': titleId, 'data-theme': c.id },
      h('div', { class: 'ceremony-card__visual' },
        h('div', { class: 'ceremony-card__arch' }, h('div', { class: 'ceremony-card__frame' },
          h('img', {
            class: 'ceremony-card__image',
            src: asset(c.image.large),
            srcset: `${asset(c.image.small)} 480w, ${asset(c.image.large)} 896w`,
            sizes: '(orientation: landscape) 300px, (max-width: 40rem) 70vw, 240px',
            width: 896, height: 1200,
            alt: i18n.pick(c.alt),
            loading: 'lazy', decoding: 'async',
          })))),
      h('div', { class: 'ceremony-card__body' },
        h('p', { class: 'ceremony-card__kind' },
          spriteIcon(`${asset(media.iconSprite)}#icon-${c.id}`, 'ceremony-card__icon'),
          h('span', {}, i18n.pick(c.kind))),
        h('h4', { class: 'ceremony-card__title', id: titleId }, i18n.pick(c.title)),
        h('p', { class: 'ceremony-card__line' }, i18n.pick(c.line)),
        h('dl', { class: 'ceremony-card__facts' },
          h('div', { class: 'ceremony-card__fact' }, icon('clock'),
            h('dt', { class: 'sr-only' }, i18n.t('card.time')), h('dd', {}, time)),
          h('div', { class: 'ceremony-card__fact' }, icon('pin'),
            h('dt', { class: 'sr-only' }, i18n.t('card.venue')), h('dd', {}, h('address', {}, venue)))),
        h('p', { class: 'ceremony-card__about' }, i18n.pick(c.about)),
        h('a', {
          class: 'btn btn--ghost-night btn--sm ceremony-card__map',
          href: c.map, target: '_blank', rel: 'noopener noreferrer', 'data-press': true,
        },
        h('span', {}, i18n.t('card.map')),
        h('span', { class: 'sr-only' }, ` ${i18n.t('card.mapHint', venue)}`),
        icon('arrowOut')))));
}

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const cssPx = (el, name) => parseFloat(getComputedStyle(el).getPropertyValue(name)) || 0;

/**
 * One day's track, linked to the page scroll.
 * While the day is pinned, each pixel scrolled down moves the cards one pixel sideways
 * (and back when scrolling up). Returns { measure, sync } for the shared scroll loop.
 */
function linkTrack(root, day, inner, viewport, track, prev, next) {
  let max = 0;
  let pinTop = 0;
  let expected = 0;

  const slots = () => [...track.querySelectorAll('.day__slot')];

  /** Page scroll position (px) at which this day's sideways travel starts. */
  const startY = () => {
    const naturalTop = day.getBoundingClientRect().top + cssPx(day, 'padding-top');
    return window.scrollY + naturalTop - pinTop;
  };

  const buttons = () => {
    const x = track.scrollLeft;
    prev.hidden = next.hidden = max <= 2;
    prev.disabled = x <= 2;
    next.disabled = x >= max - 2;
    viewport.classList.toggle('can-back', max > 2 && x > 2);
    viewport.classList.toggle('can-forward', max > 2 && x < max - 2);
  };

  const sync = () => {
    if (max > 2) {
      expected = Math.round(clamp(window.scrollY - startY(), 0, max));
      if (Math.abs(track.scrollLeft - expected) > 0.5) track.scrollLeft = expected;
    }
    buttons();
  };

  const measure = () => {
    max = Math.max(0, track.scrollWidth - track.clientWidth);
    const pinned = max > 2;
    day.classList.toggle('is-pinned', pinned);
    day.style.setProperty('--travel', `${pinned ? max : 0}px`);
    if (pinned) {
      // Keep the whole day on screen when it fits; when it is taller than the screen,
      // pin it with its bottom edge at the bottom of the screen instead.
      const gap = cssPx(document.documentElement, '--pin-gap');
      const wanted = cssPx(document.documentElement, '--header-h') + cssPx(root, '--rail-h') + gap;
      pinTop = Math.round(Math.min(wanted, window.innerHeight - inner.offsetHeight - gap));
      day.style.setProperty('--pin-top', `${pinTop}px`);
    }
    sync();
  };

  /** Move the page so the track lands on the next / previous card. */
  const goTo = (dir) => {
    const x = track.scrollLeft;
    const lefts = slots().map((s) => Math.min(max, s.offsetLeft - slots()[0].offsetLeft));
    const target = dir > 0 ? lefts.find((l) => l > x + 2) ?? max : [...lefts].reverse().find((l) => l < x - 2) ?? 0;
    window.scrollTo({ top: startY() + target, behavior: motion.on ? 'smooth' : 'instant' });
  };

  // A sideways swipe or trackpad scroll on the cards moves the page to match.
  track.addEventListener('scroll', () => {
    if (max <= 2 || Math.abs(track.scrollLeft - expected) <= 1) { buttons(); return; }
    expected = track.scrollLeft;
    window.scrollTo({ top: startY() + track.scrollLeft, behavior: 'instant' });
  }, { passive: true });

  prev.addEventListener('click', () => goTo(-1));
  next.addEventListener('click', () => goTo(1));

  return { measure, sync };
}

export function initSchedule(root) {
  let cleanup = () => {};
  let tracks = [];

  const render = () => {
    cleanup();
    tracks = [];
    const lang = i18n.lang;

    const rail = h('nav', { class: 'day-rail', 'aria-label': i18n.t('rail.label') },
      h('ol', { class: 'day-rail__list', role: 'list', style: `--days: ${days.length}` },
        days.map((day) => {
          const p = dayParts(day, lang);
          return h('li', {}, h('a', { class: 'day-rail__link', href: `#day-${day}` },
            h('span', { class: 'day-rail__num nums', 'aria-hidden': 'true' }, p.num),
            h('span', { class: 'day-rail__weekday', 'aria-hidden': 'true' }, p.weekdayShort),
            h('span', { class: 'sr-only' }, `${p.weekday}, ${Number(p.num)} ${p.month}`)));
        })));

    const bands = h('ol', { class: 'days', role: 'list' }, days.map((day) => {
      const p = dayParts(day, lang);
      const list = ceremonies.filter((c) => c.day === day);
      const when = whenChip(day);
      const prev = h('button', { class: 'icon-btn', type: 'button', 'aria-label': i18n.t('day.prev'), hidden: true, 'data-press': true }, icon('prev'));
      const next = h('button', { class: 'icon-btn', type: 'button', 'aria-label': i18n.t('day.next'), hidden: true, 'data-press': true }, icon('next'));
      const track = h('div', {
        class: 'day__track', tabindex: 0, role: 'region',
        'aria-label': i18n.t('day.region', `${p.weekday}, ${Number(p.num)} ${p.month}`),
      }, h('ul', { class: 'day__cards', role: 'list' }, list.map(card)));
      const viewport = h('div', { class: 'day__viewport' }, track);

      const inner = h('div', { class: 'day__inner' },
          h('header', { class: 'day__head' },
            h('h3', { class: 'day__title' },
              h('time', { class: 'day__num nums', datetime: day }, p.num),
              h('span', { class: 'day__label' },
                h('span', { class: 'day__month' }, p.month),
                h('span', { class: 'day__weekday' }, p.weekday))),
            h('p', { class: 'day__meta' },
              h('span', { class: when.className, 'data-day': day }, icon('calendar'), h('span', { 'data-when-text': true }, when.text)),
              h('span', { class: 'day__count' }, i18n.t(list.length === 1 ? 'day.one' : 'day.many', list.length))),
            h('div', { class: 'day__controls' }, prev, next)),
          viewport);
      const band = h('li', { class: 'day', id: `day-${day}` }, inner);
      tracks.push({ band, inner, viewport, track, prev, next });
      return band;
    }));

    root.replaceChildren(rail, bands);
    const linked = tracks.map((t) => linkTrack(root, t.band, t.inner, t.viewport, t.track, t.prev, t.next));

    // Rail height feeds the sticky offset of the day headings and anchor scrolling.
    const railSize = new ResizeObserver(() => {
      root.style.setProperty('--rail-h', `${Math.round(rail.getBoundingClientRect().height)}px`);
    });
    railSize.observe(rail, { box: 'border-box' });

    // The day in view is marked in the rail.
    const links = [...rail.querySelectorAll('a')];
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => {
          if (a.hash === `#${entry.target.id}`) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    bands.querySelectorAll('.day').forEach((el) => spy.observe(el));

    // One scroll loop and one resize loop drive every day.
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => { frame = 0; linked.forEach((t) => t.sync()); });
    };
    let measuring = 0;
    const onResize = () => {
      cancelAnimationFrame(measuring);
      measuring = requestAnimationFrame(() => linked.forEach((t) => t.measure()));
    };
    const sizes = new ResizeObserver(onResize);
    tracks.forEach((t) => { sizes.observe(t.track); sizes.observe(t.inner); });
    sizes.observe(rail);
    sizes.observe(document.querySelector('.header') || document.body);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    linked.forEach((t) => t.measure());

    cleanup = () => {
      railSize.disconnect();
      spy.disconnect();
      sizes.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  };

  render();
  i18n.onChange(render);

  // Keep "in N days" honest if the page stays open past midnight.
  setInterval(() => {
    root.querySelectorAll('.day__when').forEach((chip) => {
      const when = whenChip(chip.dataset.day);
      chip.className = when.className;
      chip.querySelector('[data-when-text]').textContent = when.text;
    });
  }, 60_000);
}
