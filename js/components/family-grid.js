/**
 * Component: family & well-wishers grid, rendered from /content/family.js.
 * Markup: <div class="family-grid" data-component="family-grid"></div>
 */
import { family } from '../../content/family.js';
import { i18n } from '../core/i18n.js';
import { h, svgIcon } from '../core/dom.js';

const PHONE_PATH = 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z';
const PIN_SHAPES = [
  ['path', { d: 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z' }],
  ['circle', { cx: '12', cy: '10', r: '2.5' }],
];

function phoneLink(person) {
  const name = i18n.pick(person.name);
  return h('a', { class: 'phone-link', href: `tel:+91${person.phone}` },
    svgIcon('phone-link__icon', [['path', { d: PHONE_PATH }]]),
    h('span', { class: 'visually-hidden' }, `${i18n.t('family.call')} ${name}: `),
    h('span', {}, person.phone));
}

function renderPerson(person) {
  const address = person.address ? i18n.pick(person.address) : null;
  return h('li', { class: 'family-card__person' },
    h('p', { class: 'family-card__name' }, i18n.pick(person.name)),
    address && h('address', { class: 'family-card__address' },
      svgIcon('family-card__address-icon', PIN_SHAPES),
      h('span', {}, address.flatMap((line, i) => (i ? [h('br'), line] : [line])))),
    person.phone && phoneLink(person));
}

function renderGroup(group, index) {
  const many = group.people.length > 1;
  const isRoster = Boolean(group.wide);
  const isSplit = many && !isRoster;
  const listClass = `family-card__people${
    isRoster ? ' family-card__people--roster' : isSplit ? ' family-card__people--split' : ''
  }`;
  const cardClasses = [
    'family-card',
    'reveal',
    group.featured ? 'family-card--featured' : '',
    group.wide ? 'family-card--wide' : '',
    isSplit ? 'family-card--hosts' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return h('li', {
    class: cardClasses,
    style: `--reveal-order: ${Math.min(index, 4)}`,
  },
  h('h3', { class: 'family-card__role' }, i18n.pick(group.role)),
  h('ul', { class: listClass, role: 'list' }, group.people.map(renderPerson)),
  group.closing && h('p', { class: 'family-card__closing' }, i18n.pick(group.closing)));
}

export function initFamilyGrid(root) {
  const render = () => {
    const list = h('ul', { class: 'family-grid__list', role: 'list' }, family.groups.map(renderGroup));
    root.replaceChildren(list);
    // Re-rendered cards are already on screen: show them immediately.
    if (root.dataset.mounted) list.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  };
  render();
  i18n.onChange(render);
}
