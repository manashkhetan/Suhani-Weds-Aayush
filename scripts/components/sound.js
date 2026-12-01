/**
 * Component: floating play / pause button for the background music.
 * Tries to start once the page has loaded (or after a short wait if a slow request holds
 * the load event back). Browsers that block sound until the visitor interacts start it
 * on their first tap, click or key press. Once paused with the button, it stays paused.
 * Markup: <button data-component="sound" aria-controls="audio-id" aria-pressed="false">
 *           … <span data-sound-label></span></button>
 */
import { i18n } from '../core/i18n.js';

const UNLOCK_EVENTS = ['pointerup', 'touchend', 'click', 'keydown'];

export function initSound(button) {
  const audio = document.getElementById(button.getAttribute('aria-controls'));
  const label = button.querySelector('[data-sound-label]');
  if (!audio) return;

  let pausedByVisitor = false;

  const sync = () => {
    const playing = !audio.paused;
    const text = i18n.t(playing ? 'music.pause' : 'music.play');
    button.setAttribute('aria-pressed', String(playing));
    label.textContent = text;
    button.title = text;
  };

  const stopListening = () => UNLOCK_EVENTS.forEach((type) => window.removeEventListener(type, onFirstGesture, true));

  const tryPlay = () => {
    if (pausedByVisitor || !audio.paused) return;
    audio.play().then(stopListening, sync);
  };

  function onFirstGesture(event) {
    if (button.contains(event.target)) return; // the button handles its own press
    tryPlay();
  }

  button.addEventListener('click', () => {
    if (audio.paused) {
      pausedByVisitor = false;
      audio.play().then(stopListening, sync);
    } else {
      pausedByVisitor = true;
      stopListening();
      audio.pause();
    }
  });

  audio.addEventListener('play', sync);
  audio.addEventListener('pause', sync);
  i18n.onChange(sync);
  sync();

  UNLOCK_EVENTS.forEach((type) => window.addEventListener(type, onFirstGesture, { capture: true, passive: true }));
  if (document.readyState === 'complete') tryPlay();
  else {
    const fallback = setTimeout(tryPlay, 2500);
    window.addEventListener('load', () => { clearTimeout(fallback); tryPlay(); }, { once: true });
  }
}
