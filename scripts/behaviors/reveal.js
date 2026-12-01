/**
 * Behaviour: elements with .reveal fade up as they enter the screen.
 * With animations off (or no IntersectionObserver), everything is shown at once.
 * Components that render later announce new content with a 'reveal:scan' event.
 */
import { motion } from '../core/motion.js';

export function initReveal() {
  const showAll = (root = document) => root.querySelectorAll('.reveal:not(.is-in)').forEach((el) => el.classList.add('is-in'));

  if (!('IntersectionObserver' in window)) {
    showAll();
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  const scan = (root = document) => {
    if (!motion.on) { showAll(root); return; }
    root.querySelectorAll('.reveal:not(.is-in)').forEach((el) => io.observe(el));
  };

  document.documentElement.classList.add('reveal-ready');
  document.addEventListener('reveal:scan', (e) => scan(e.detail || document));
  motion.onChange((on) => { if (!on) showAll(); });
  scan();
}
