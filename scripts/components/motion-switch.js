/**
 * Component: the footer's "Animations" on/off switch (role="switch").
 * Markup: <button role="switch" aria-checked="true" data-component="motion-switch">
 */
import { motion } from '../core/motion.js';

export function initMotionSwitch(button) {
  const sync = () => button.setAttribute('aria-checked', String(motion.on));
  button.addEventListener('click', () => motion.set(!motion.on));
  motion.onChange(sync);
  sync();
}
