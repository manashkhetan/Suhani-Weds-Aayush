/**
 * Component: family and well-wishers, rendered from data/family.js.
 * Layouts: feature (the host), pair (two hosts), single, roster (names + closing line).
 * Markup: <div class="family" data-component="family"></div>
 */
import { familyGroups } from '../../data/family.js';
import { i18n } from '../core/i18n.js';
import { h, icon } from '../core/dom.js';

function contact(person) {
  const name = i18n.pick(person.name);
  return h('a', { class: 'contact', href: `tel:+91${person.phone}`, 'data-press': true },
    icon('phone'),
    h('span', { class: 'sr-only' }, `${i18n.t('fam.call', name)}: `),
    h('span', { class: 'nums' }, person.phone));
}

function person(p) {
  const address = p.address ? i18n.pick(p.address) : null;
  return h('li', { class: 'family-card__person' },
    h('p', { class: 'family-card__name' }, i18n.pick(p.name)),
    address && h('address', { class: 'family-card__address' },
      icon('pin'),
      h('span', {}, address.flatMap((line, i) => (i ? [h('br'), line] : [line])))),
    p.phone && contact(p));
}

function group(g, index) {
  return h('li', { class: `family-card family-card--${g.layout} hover-card reveal`, style: `--i: ${Math.min(index, 3)}` },
    h('h3', { class: 'family-card__role' }, i18n.pick(g.role)),
    h('ul', { class: 'family-card__people', role: 'list' }, g.people.map(person)),
    g.closing && h('p', { class: 'family-card__closing' }, i18n.pick(g.closing)));
}

export function initFamily(root) {
  const render = () => {
    const grid = h('ul', { class: 'family__grid', role: 'list' }, familyGroups.map(group));
    root.replaceChildren(grid);
    // Cards rendered after the first paint are shown at once (no re-reveal on language change).
    if (root.dataset.mounted) grid.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in'));
    else document.dispatchEvent(new CustomEvent('reveal:scan', { detail: grid }));
  };
  render();
  i18n.onChange(render);
}
