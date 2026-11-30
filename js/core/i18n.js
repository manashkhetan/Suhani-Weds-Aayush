/**
 * Bilingual (en / hi) text engine.
 *
 * Markup hooks, resolved against the message catalogue on every language change:
 *   data-i18n="key"                 → element.textContent
 *   data-i18n-attr="attr:key; …"    → element attributes (aria-label, title, alt…)
 * Components that render from content data call i18n.pick({ en, hi }) and re-render on change.
 */
import { storage } from './storage.js';

const STORAGE_KEY = 'suhani-aayush-lang';
const SUPPORTED = ['en', 'hi'];
const listeners = new Set();

let messages = {};
let current = 'en';

export const i18n = {
  get lang() {
    return current;
  },

  /** The language the visitor chose earlier, or null on a first visit. */
  get saved() {
    const value = storage.get(STORAGE_KEY);
    return SUPPORTED.includes(value) ? value : null;
  },

  register(catalogue) {
    messages = { ...messages, ...catalogue };
  },

  t(key) {
    const entry = messages[key];
    if (!entry) return '';
    return entry[current] ?? entry.en ?? '';
  },

  pick(value) {
    if (value === null || value === undefined) return '';
    if (typeof value !== 'object' || Array.isArray(value)) return value;
    return value[current] ?? value.en ?? '';
  },

  set(lang, { remember = true } = {}) {
    if (!SUPPORTED.includes(lang)) return;
    current = lang;
    document.documentElement.lang = lang;
    if (remember) storage.set(STORAGE_KEY, lang);
    applyToDocument();
    listeners.forEach((fn) => fn(lang));
  },

  toggle() {
    this.set(current === 'en' ? 'hi' : 'en');
  },

  onChange(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  /** Translate data-i18n hooks inside a subtree (used after a component renders). */
  apply(root = document) {
    root.querySelectorAll('[data-i18n]').forEach((el) => {
      const text = i18n.t(el.dataset.i18n);
      if (text) el.textContent = text;
    });
    root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':').map((part) => part.trim());
        const text = attr && key ? i18n.t(key) : '';
        if (text) el.setAttribute(attr, text);
      });
    });
  },
};

function applyToDocument() {
  const title = i18n.t('page.title');
  if (title) document.title = title;
  i18n.apply(document);
}
