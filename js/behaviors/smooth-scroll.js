/**
 * Behaviour: in-page anchor links scroll smoothly (respecting reduced motion),
 * move keyboard focus to the target, and update the URL without adding history entries.
 */
import { scrollBehavior } from '../core/motion.js';

export function initSmoothScroll() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!location.hash) window.scrollTo(0, 0);

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.hash.length < 2) return;
    const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    history.replaceState(null, '', link.hash);
  });
}
