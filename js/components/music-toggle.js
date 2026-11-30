/**
 * Component: background-music play / pause toggle.
 * Tries to play on opening; browsers that block sound until the visitor interacts start it on
 * their first tap, click or key press. Stays playing until paused with the button.
 * Markup: <button data-component="music-toggle" aria-controls="audio-id" aria-pressed="false">
 */
import { i18n } from '../core/i18n.js';

export function initMusicToggle(button) {
  const audio = document.getElementById(button.getAttribute('aria-controls'));
  if (!audio) return;

  let manuallyPaused = false;

  const sync = () => {
    const playing = !audio.paused;
    const label = i18n.t(playing ? 'music.pause' : 'music.play');
    button.setAttribute('aria-pressed', String(playing));
    button.setAttribute('aria-label', label);
    button.title = label;
  };

  const removeInteractionListeners = () => {
    interactionEvents.forEach((evt) => {
      window.removeEventListener(evt, onFirstInteraction, { capture: true });
    });
  };

  const startPlayback = () => {
    if (manuallyPaused || !audio.paused) return;
    const playPromise = audio.play();
    if (playPromise && playPromise.then) {
      playPromise
        .then(() => {
          removeInteractionListeners();
          sync();
        })
        .catch(() => {
          // Autoplay policy prevented immediate playback without user gesture.
          // The interaction listeners will trigger playback on first user gesture.
          sync();
        });
    }
  };

  const onFirstInteraction = (e) => {
    // If the user's first interaction was clicking the toggle button itself, let button click handler manage it
    if (e && e.target && button.contains(e.target)) return;
    if (manuallyPaused) {
      removeInteractionListeners();
      return;
    }
    startPlayback();
  };

  const interactionEvents = ['pointerup', 'touchend', 'click', 'keydown'];
  const addInteractionListeners = () => {
    interactionEvents.forEach((evt) => {
      window.addEventListener(evt, onFirstInteraction, { passive: true, capture: true });
    });
  };

  button.addEventListener('click', () => {
    if (audio.paused) {
      manuallyPaused = false;
      const attempt = audio.play();
      if (attempt && attempt.catch) attempt.catch(sync);
    } else {
      manuallyPaused = true;
      removeInteractionListeners();
      audio.pause();
    }
  });

  audio.addEventListener('play', sync);
  audio.addEventListener('pause', sync);
  i18n.onChange(sync);
  sync();

  // Try to play immediately on page load, and fall back to first user interaction
  addInteractionListeners();
  // Start once the page has loaded (so the hero image wins the bandwidth), or after a short
  // wait if a slow third-party request (web fonts) holds the load event back.
  if (document.readyState === 'complete') startPlayback();
  else {
    const fallback = setTimeout(startPlayback, 2500);
    window.addEventListener('load', () => { clearTimeout(fallback); startPlayback(); }, { once: true });
  }
}
