/**
 * Animations switch, owned by the visitor (footer), not by the operating system:
 * on by default, off only when the visitor turns it off. Stored on <html data-motion>
 * (applied before first paint by the inline script in index.html) and in localStorage.
 */
import { store } from './store.js';

const KEY = 'suhani-aayush-motion';
const root = document.documentElement;
const listeners = new Set();

export const motion = {
  get on() { return root.dataset.motion !== 'off'; },

  set(on) {
    root.dataset.motion = on ? 'on' : 'off';
    store.set(KEY, on ? 'on' : 'off');
    listeners.forEach((fn) => fn(on));
  },

  onChange(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
};
