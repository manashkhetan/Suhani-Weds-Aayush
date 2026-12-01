/**
 * Component: language switch. One button that names the other language;
 * pressing it switches the whole page.
 * Markup: <button data-component="lang-switch"><span data-lang-text></span>…</button>
 */
import { i18n } from '../core/i18n.js';

export function initLangSwitch(button) {
  const text = button.querySelector('[data-lang-text]');

  const sync = () => {
    text.textContent = i18n.t('lang.other');
    text.lang = i18n.lang === 'en' ? 'hi' : 'en';
  };

  button.addEventListener('click', () => i18n.toggle());
  i18n.onChange(sync);
  sync();
}
