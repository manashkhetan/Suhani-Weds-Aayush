/**
 * Behaviour: a soft ink ripple from the exact point of a click or tap on buttons, pills and
 * chips, so every press is acknowledged on touch screens as well as with a mouse.
 * Skipped when animations are off. Purely decorative: aria-hidden, no layout shift.
 */
import { motionEnabled } from '../core/motion.js';

const TARGETS = '.btn, .lang-toggle, .music-toggle, .track-btn, .phone-link, .motion-toggle, .site-nav__menu-toggle, .day-rail__link, [data-ripple]';

export function initRipple(root = document) {
  root.addEventListener('pointerdown', (event) => {
    if (!motionEnabled() || event.button > 0) return;
    const host = event.target.closest(TARGETS);
    if (!host || host.disabled) return;
    const rect = host.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2.2;
    const ink = document.createElement('span');
    ink.className = 'ripple';
    ink.setAttribute('aria-hidden', 'true');
    ink.style.setProperty('--ripple-size', `${size}px`);
    ink.style.setProperty('--ripple-x', `${event.clientX - rect.left - size / 2}px`);
    ink.style.setProperty('--ripple-y', `${event.clientY - rect.top - size / 2}px`);
    host.append(ink);
    ink.addEventListener('animationend', () => ink.remove(), { once: true });
  }, { passive: true });
}
