/**
 * Behaviour: a soft ripple spreads from the touch point on [data-press] controls.
 * Purely decorative (the press dip is CSS); skipped while animations are off.
 */
import { motion } from '../core/motion.js';

export function initPress() {
  document.addEventListener('pointerdown', (event) => {
    if (!motion.on || event.button > 0) return;
    const target = event.target.closest('[data-press]');
    if (!target || target.disabled) return;

    const box = target.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = `${event.clientX - box.left}px`;
    ripple.style.top = `${event.clientY - box.top}px`;
    ripple.style.setProperty('--ripple-size', `${Math.max(box.width, box.height) * 2.2}px`);
    target.append(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
  }, { passive: true });
}
