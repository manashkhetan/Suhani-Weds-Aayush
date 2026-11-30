/**
 * Component: language toggle button. Markup: <button data-component="lang-toggle">
 */
import { i18n } from '../core/i18n.js';

export function initLangToggle(button) {
  button.addEventListener('click', () => i18n.toggle());
}
