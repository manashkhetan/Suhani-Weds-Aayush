/**
 * Component: the opening screen. Shown on every visit and every reload, and not skippable:
 * the only way in is to choose English or Hindi. That choice is a real tap, click or key press,
 * so the background music is allowed to start from it. The page language follows the choice,
 * the view returns to the hero, and the doors part (at once when animations are off).
 *
 * While it is open, everything else on the page is inert, so keyboard and screen-reader focus
 * stay on the two choices.
 * Markup: <div data-component="gate" data-audio="audio-id" role="dialog" aria-modal="true">
 *           … <button data-gate-lang="en"> <button data-gate-lang="hi"> …</div>
 */
import { i18n } from '../core/i18n.js';
import { motion } from '../core/motion.js';

const root = document.documentElement;
const SAFETY_MS = 2500; // longer than the door animation; never leave the screen up if transitionend is missed

export function initGate(gate) {
  const audio = document.getElementById(gate.dataset.audio);
  const choices = [...gate.querySelectorAll('[data-gate-lang]')];
  const rest = [...document.body.children].filter((el) => el !== gate && el.tagName !== 'SCRIPT');
  let opened = false;

  // Every load starts at the hero; reloads must not jump back to a remembered position.
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  rest.forEach((el) => { el.inert = true; });
  root.classList.add('gate-ready');

  // Focus the choice that matches the current language; again after load, because a link to
  // a #section can move focus to that section while the page finishes loading.
  const focusChoice = () => {
    if (opened || gate.contains(document.activeElement)) return;
    (choices.find((b) => b.dataset.gateLang === i18n.lang) || choices[0]).focus({ preventScroll: true });
  };
  focusChoice();
  requestAnimationFrame(focusChoice);
  window.addEventListener('load', focusChoice, { once: true });

  // Tab and Shift+Tab move between the two choices only.
  gate.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab' || opened) return;
    event.preventDefault();
    const i = choices.indexOf(document.activeElement);
    const next = event.shiftKey ? (i <= 0 ? choices.length - 1 : i - 1) : (i + 1) % choices.length;
    choices[next].focus();
  });

  const close = () => gate.classList.remove('is-opening');

  const open = (lang) => {
    if (opened) return;
    opened = true;

    // Inside the click: the browser counts this as the visitor's own gesture.
    if (audio && audio.paused) audio.play().catch(() => {});

    i18n.set(lang);
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    rest.forEach((el) => { el.inert = false; });
    gate.classList.add('is-opening');
    root.classList.remove('gate-on');
    document.getElementById('hero-heading')?.focus({ preventScroll: true });

    if (!motion.on) { close(); return; }
    let done = false;
    const finish = () => { if (!done) { done = true; close(); } };
    gate.querySelector('.gate__door')?.addEventListener('transitionend', finish, { once: true });
    setTimeout(finish, SAFETY_MS);
  };

  choices.forEach((button) => button.addEventListener('click', () => open(button.dataset.gateLang)));
}
