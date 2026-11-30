/**
 * Component registry. Any element with data-component="name" is mounted by the
 * matching init function, once. Components are self-contained: each receives only
 * its root element and finds everything it needs inside it.
 */
const registry = new Map();

export function register(name, init) {
  registry.set(name, init);
}

export function mountAll(root = document) {
  root.querySelectorAll('[data-component]').forEach((el) => {
    if (el.dataset.mounted) return;
    const init = registry.get(el.dataset.component);
    if (!init) return;
    try {
      init(el);
      el.dataset.mounted = 'true';
    } catch (error) {
      console.error(`[component:${el.dataset.component}] failed to mount`, error);
    }
  });
}
