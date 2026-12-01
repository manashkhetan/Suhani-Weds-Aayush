/**
 * Tiny DOM helpers: an element builder and builders for the line-icon set.
 */
const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * h('a', { class: 'x', href: '#', dataset: { id: 1 } }, child, [children], 'text')
 * Falsy props and children are skipped; `true` sets an empty attribute.
 */
export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === false || value == null) continue;
    if (key === 'dataset') Object.assign(el.dataset, value);
    else el.setAttribute(key, value === true ? '' : value);
  }
  el.append(...children.flat(Infinity).filter((c) => c !== false && c != null));
  return el;
}

/** Line icons on a 24-unit grid, stroked by CSS (styles/components/icon.css). */
const SHAPES = {
  clock: [['circle', { cx: 12, cy: 12, r: 9 }], ['path', { d: 'M12 7v5l3 2' }]],
  pin: [['path', { d: 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z' }], ['circle', { cx: 12, cy: 10, r: 2.5 }]],
  calendar: [['rect', { x: 3, y: 4.5, width: 18, height: 16.5, rx: 2 }], ['path', { d: 'M16 2.5v4M8 2.5v4M3 10h18' }]],
  phone: [['path', { d: 'M21 16.4v2.9a1.9 1.9 0 0 1-2.1 1.9 18.8 18.8 0 0 1-8.2-2.9 18.5 18.5 0 0 1-5.7-5.7A18.8 18.8 0 0 1 2.1 4.3 1.9 1.9 0 0 1 4 2.2h2.9a1.9 1.9 0 0 1 1.9 1.6c.1.9.4 1.8.7 2.6a1.9 1.9 0 0 1-.4 2L7.8 9.6a15.2 15.2 0 0 0 5.7 5.7l1.2-1.2a1.9 1.9 0 0 1 2-.4c.8.3 1.7.6 2.6.7a1.9 1.9 0 0 1 1.7 2z' }]],
  arrowOut: [['path', { d: 'M7 17 17 7M9 7h8v8' }]],
  prev: [['path', { d: 'm15 18-6-6 6-6' }]],
  next: [['path', { d: 'm9 18 6-6-6-6' }]],
};

function svgRoot(className) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', `icon ${className}`.trim());
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  return svg;
}

export function icon(name, className = '') {
  const svg = svgRoot(className);
  svg.setAttribute('viewBox', '0 0 24 24');
  for (const [tag, attrs] of SHAPES[name]) {
    const shape = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) shape.setAttribute(k, v);
    svg.append(shape);
  }
  return svg;
}

/** An icon from an external sprite file: <svg><use href="sprite.svg#id"></use></svg>. */
export function spriteIcon(href, className = '') {
  const svg = svgRoot(className);
  const use = document.createElementNS(SVG_NS, 'use');
  use.setAttribute('href', href);
  svg.append(use);
  return svg;
}
