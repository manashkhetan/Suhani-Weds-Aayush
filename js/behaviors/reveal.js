/**
 * Behaviour: fade elements with .reveal into view as they enter the viewport.
 * Shows everything at once when IntersectionObserver is missing or motion is reduced.
 */
import { reducedMotion } from '../core/motion.js';

export function initReveal(root = document) {
  const items = root.querySelectorAll('.reveal:not(.is-visible)');
  if (!('IntersectionObserver' in window) || reducedMotion()) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -50px 0px', threshold: 0.1 });
  items.forEach((el) => observer.observe(el));
}
