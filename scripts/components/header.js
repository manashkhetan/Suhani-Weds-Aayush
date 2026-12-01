/**
 * Component: site header.
 * - Publishes its height as --header-h (sticky offsets and anchor scrolling use it).
 * - Turns solid once the page scrolls past the very top.
 * - Narrow screens: the menu button opens and closes the section links
 *   (Escape, a link, or a tap outside closes it; focus returns to the button).
 * - Marks the link of the section in view with aria-current.
 * Markup: <header class="header" data-component="header"> … [data-nav-toggle] … #nav-menu
 */
import { i18n } from '../core/i18n.js';

export function initHeader(header) {
  const root = document.documentElement;
  const toggle = header.querySelector('[data-nav-toggle]');
  const label = header.querySelector('[data-nav-label]');
  const menu = header.querySelector('#nav-menu');
  const links = [...menu.querySelectorAll('a[href^="#"]')];

  /* Height */
  new ResizeObserver(() => {
    root.style.setProperty('--header-h', `${Math.round(header.getBoundingClientRect().height)}px`);
  }).observe(header, { box: 'border-box' });

  /* Solid after scrolling */
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      header.classList.toggle('is-solid', window.scrollY > 8);
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Menu (narrow screens). Without scripts the links simply stay visible. */
  header.classList.add('js-nav');
  const isOpen = () => header.classList.contains('is-open');
  const syncLabel = () => { label.textContent = i18n.t(isOpen() ? 'nav.close' : 'nav.open'); };

  const setOpen = (open, { restoreFocus = false } = {}) => {
    header.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    syncLabel();
    if (!open && restoreFocus) toggle.focus();
  };

  toggle.addEventListener('click', () => setOpen(!isOpen()));
  links.forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) setOpen(false, { restoreFocus: true });
  });
  document.addEventListener('pointerdown', (e) => {
    if (isOpen() && !header.contains(e.target)) setOpen(false);
  });
  window.matchMedia('(min-width: 48rem)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
  i18n.onChange(syncLabel);

  /* Current section */
  const sections = links.map((a) => document.querySelector(a.hash)).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => {
        if (a.hash === `#${entry.target.id}`) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => spy.observe(s));

  // Above the first section (the hero), no link is current.
  const hero = document.getElementById('top');
  if (hero) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio > 0.5) links.forEach((a) => a.removeAttribute('aria-current'));
    }, { threshold: [0.5] }).observe(hero);
  }
}
