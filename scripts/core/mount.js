/**
 * Component mounting: each element with data-component="name" is passed once to the
 * matching init function. A component that throws logs its error and never stops the rest.
 */
export function mount(registry, root = document) {
  root.querySelectorAll('[data-component]').forEach((el) => {
    if (el.dataset.mounted) return;
    const init = registry[el.dataset.component];
    if (!init) return;
    try {
      init(el);
      el.dataset.mounted = 'true';
    } catch (error) {
      console.error(`[${el.dataset.component}]`, error);
    }
  });
}
