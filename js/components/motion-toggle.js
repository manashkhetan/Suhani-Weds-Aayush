/**
 * Component: animations on/off switch (footer).
 * Markup: <button role="switch" aria-checked data-component="motion-toggle"> … <span data-motion-state>
 */
import { i18n } from '../core/i18n.js';
import { motionEnabled, setMotion, onMotionChange } from '../core/motion.js';

export function initMotionToggle(button) {
  const state = button.querySelector('[data-motion-state]');
  const sync = () => {
    const on = motionEnabled();
    button.setAttribute('aria-checked', String(on));
    if (state) state.textContent = i18n.t(on ? 'motion.on' : 'motion.off');
  };
  button.addEventListener('click', () => setMotion(!motionEnabled()));
  onMotionChange(sync);
  i18n.onChange(sync);
  sync();
}
