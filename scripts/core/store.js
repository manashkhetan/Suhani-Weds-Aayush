/**
 * Safe localStorage: private browsing or blocked storage never breaks the page.
 */
export const store = {
  get(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); } catch { /* storage unavailable: carry on */ }
  },
};
