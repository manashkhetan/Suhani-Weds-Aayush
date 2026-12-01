/**
 * Language engine (English / Hindi).
 * - Static HTML: data-t="key" swaps text; data-t-attr="attr:key; attr2:key2" swaps attributes.
 * - Components: t(key, n) for interface copy, pick({ en, hi }) for content.
 * - First visit follows the browser language; the visitor's choice is remembered.
 */
import { copy } from '../../data/copy.js';
import { store } from './store.js';

const KEY = 'suhani-aayush-lang';
const LANGS = ['en', 'hi'];
const listeners = new Set();

function initialLang() {
  const saved = store.get(KEY);
  if (LANGS.includes(saved)) return saved;
  const prefs = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
  return /^hi\b/i.test(prefs[0]) ? 'hi' : 'en';
}

let current = initialLang();

export const i18n = {
  get lang() { return current; },

  t(key, n) {
    const entry = copy[key];
    const text = entry ? (entry[current] ?? entry.en) : key;
    return n === undefined ? text : text.replaceAll('{n}', String(n));
  },

  pick(value) {
    if (value == null || typeof value !== 'object' || Array.isArray(value)) return value;
    return value[current] ?? value.en;
  },

  set(lang) {
    if (!LANGS.includes(lang) || lang === current) return;
    current = lang;
    store.set(KEY, lang);
    this.apply();
    listeners.forEach((fn) => fn(lang));
  },

  toggle() { this.set(current === 'en' ? 'hi' : 'en'); },

  onChange(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  /** Apply the current language to the static markup under root. */
  apply(root = document) {
    document.documentElement.lang = current;
    document.title = this.t('meta.title');
    root.querySelectorAll('[data-t]').forEach((el) => { el.textContent = this.t(el.dataset.t); });
    root.querySelectorAll('[data-t-attr]').forEach((el) => {
      for (const pair of el.dataset.tAttr.split(';')) {
        const [attr, key] = pair.split(':').map((s) => s.trim());
        if (attr && key) el.setAttribute(attr, this.t(key));
      }
    });
  },
};
