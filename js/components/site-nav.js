/**
 * Component: site navigation.
 *  - adds .is-scrolled once the page scrolls
 *  - marks the link of the section in view with aria-current="location" (scrollspy)
 *  - on narrow screens, a disclosure button opens the section links as a menu
 *
 * Markup: <nav data-component="site-nav"> … <button data-nav-toggle aria-controls="id">
 *         <ul id="id" class="site-nav__links"> <a href="#section"> …
 */
import { i18n } from '../core/i18n.js';

const NARROW = window.matchMedia('(max-width: 760px)');

export function initSiteNav(nav) {
  const toggle = nav.querySelector('[data-nav-toggle]');
  const menu = toggle ? document.getElementById(toggle.getAttribute('aria-controls')) : null;
  const links = Array.from(nav.querySelectorAll('a[href^="#"]')).filter((a) => a.hash.length > 1);

  /* Publish the bar's height so sticky elements below it (the day rail) sit flush under it */
  new ResizeObserver(() => document.documentElement.style.setProperty('--nav-height', `${Math.round(nav.getBoundingClientRect().height)}px`)).observe(nav, { box: 'border-box' });

  /* Scrolled state */
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Scrollspy */
  const sections = links.map((a) => document.querySelector(a.hash)).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => {
          if (a.hash === `#${entry.target.id}`) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    sections.forEach((section) => spy.observe(section));
  }

  /* Mobile disclosure menu */
  if (!toggle || !menu) return;

  const labelFor = (open) => i18n.t(open ? 'nav.menuClose' : 'nav.menu');
  const setOpen = (open, { returnFocus = false } = {}) => {
    nav.classList.toggle('is-menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', labelFor(open));
    if (!open && returnFocus) toggle.focus();
  };
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  toggle.addEventListener('click', () => setOpen(!isOpen()));
  links.forEach((a) => a.addEventListener('click', () => setOpen(false)));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) setOpen(false, { returnFocus: true });
  });
  document.addEventListener('click', (event) => {
    if (isOpen() && !nav.contains(event.target)) setOpen(false);
  });
  NARROW.addEventListener('change', () => setOpen(false));
  i18n.onChange(() => toggle.setAttribute('aria-label', labelFor(isOpen())));
  setOpen(false);
}
