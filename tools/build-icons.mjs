#!/usr/bin/env node
/**
 * Ceremony icon set: one line-drawing per ceremony on a 24px grid, 1.6px round strokes,
 * drawn in currentColor so the page's colour tokens decide the colour.
 *
 * Writes:
 *   assets/images/icons/ceremonies.svg          sprite of <symbol id="icon-{id}"> for <use href>
 *   assets/images/icons/ceremonies/{id}.svg     standalone files (gold by default) for <img> use
 *
 * Run after editing a drawing:  node tools/build-icons.mjs
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const GOLD = '#f5d99d';

// Each drawing: [title, inner SVG]. Strokes inherit from the root; `.f` marks small filled accents.
const icons = {
  'ganesh-pooja': ['Kalash with coconut and swastik', `
    <path d="M9.2 6.8c0-2.2 1.2-3.6 2.8-3.6s2.8 1.4 2.8 3.6"/>
    <path d="M12 3.2l-.6-1.3M12 3.2l.6-1.3"/>
    <path d="M9.4 6.8C7.6 5.2 5.4 5 3.6 6c1.6 1.6 3.8 2 5.8.8zM14.6 6.8c1.8-1.6 4-1.8 5.8-.8-1.6 1.6-3.8 2-5.8.8z"/>
    <path d="M8.6 7.2h6.8M9.6 7.2v1.6M14.4 7.2v1.6"/>
    <path d="M9.6 8.8C7 10 5.6 12.2 5.6 14.6c0 3.6 2.9 6 6.4 6s6.4-2.4 6.4-6c0-2.4-1.4-4.6-4-5.8z"/>
    <path d="M6.7 11.4h10.6"/>
    <path d="M12 13.2v4.4M9.8 15.4h4.4M12 13.2h2.2M14.2 15.4v2.2M12 17.6H9.8M9.8 15.4v-2.2"/>
    <path d="M9.4 20.4l-.6 1.4h6.4l-.6-1.4"/>`],
  'mangal-paath': ['Dadi Ji’s shrine with flag', `
    <path d="M5 21h14M6.2 21v-7.6h11.6V21"/>
    <path d="M10 21v-4a2 2 0 0 1 4 0v4"/>
    <path d="M5.4 13.4h13.2M7 13.4c.4-3.6 2.4-6.6 5-8.4 2.6 1.8 4.6 4.8 5 8.4"/>
    <path d="M9 10.4h6M12 5V1.6l3.6 1.2L12 4"/>
    <circle class="f" cx="12" cy="8.4" r=".7"/>
    <circle class="f" cx="8.4" cy="16.2" r=".55"/>
    <circle class="f" cx="15.6" cy="16.2" r=".55"/>`],
  'mehendi': ['Hennaed hand with mandala', `
    <path d="M9 22v-3.4c-1.2-.8-2.3-2-3-3.4l-1.6-3.2c-.4-.9.6-1.7 1.4-1.1L8 12.6V5.2a1.1 1.1 0 0 1 2.2 0V11"/>
    <path d="M10.2 11V3.6a1.1 1.1 0 0 1 2.2 0V11M12.4 11V4.2a1.1 1.1 0 0 1 2.2 0v7"/>
    <path d="M14.6 11.2V6a1.1 1.1 0 0 1 2.2 0v7.6c0 2.2-.8 3.8-2.2 5V22"/>
    <path d="M8 6.4h2.2M10.2 4.8h2.2M12.4 5.4h2.2M14.6 7.2h2.2"/>
    <circle cx="12.3" cy="15" r="1.5"/>
    <circle class="f" cx="12.3" cy="12.4" r=".5"/>
    <circle class="f" cx="14.9" cy="15" r=".5"/>
    <circle class="f" cx="12.3" cy="17.6" r=".5"/>
    <circle class="f" cx="9.7" cy="15" r=".5"/>
    <path d="M9 20.2h5.6"/>`],
  'engagement': ['Solitaire ring', `
    <circle cx="12" cy="15.4" r="5.6"/>
    <path d="M10.2 9.8l1.8 1 1.8-1"/>
    <path d="M8.6 6.4 10.4 4h3.2l1.8 2.4L12 10.2z"/>
    <path d="M8.6 6.4h6.8M10.4 4 12 6.4 13.6 4M12 6.4v3.8"/>
    <path d="M19 3v2.4M17.8 4.2h2.4"/>
    <path d="M4.8 7.4v1.6M4 8.2h1.6"/>`],
  'sangeet': ['Dholak with music notes', `
    <ellipse cx="5" cy="14" rx="1.6" ry="4"/>
    <ellipse cx="19" cy="14" rx="1.6" ry="4"/>
    <path d="M5 10c3-.9 11-.9 14 0M5 18c3 .9 11 .9 14 0"/>
    <path d="M6.8 9.9 9 17.9 11 9.5 13 18.2 15 9.5 17.2 17.9"/>
    <path d="M10.4 6.4V2.8l4-.8v3.6"/>
    <ellipse class="f" cx="9.5" cy="6.4" rx="1" ry=".8"/>
    <ellipse class="f" cx="13.5" cy="5.6" rx="1" ry=".8"/>`],
  'mayra': ['Bangles and a gift box', `
    <path d="M12.6 11h8v9.6h-8zM12 8.6h9.2V11H12zM16.6 8.6v12"/>
    <path d="M16.6 8.6c-1.6-2.2-3.6-2.4-3.8-1.2-.2 1 1.6 1.4 3.8 1.2zM16.6 8.6c1.6-2.2 3.6-2.4 3.8-1.2.2 1-1.6 1.4-3.8 1.2z"/>
    <ellipse cx="6.4" cy="13" rx="4" ry="1.6"/>
    <ellipse cx="6.4" cy="15.8" rx="4" ry="1.6"/>
    <ellipse cx="6.4" cy="18.6" rx="4" ry="1.6"/>
    <circle class="f" cx="4.2" cy="14.3" r=".5"/>
    <circle class="f" cx="6.4" cy="14.6" r=".5"/>
    <circle class="f" cx="8.6" cy="14.3" r=".5"/>`],
  'haldi': ['Urli of haldi with a marigold', `
    <path d="M3 12.6h18c0 4.2-4 7.4-9 7.4s-9-3.2-9-7.4zM2.2 12.6h19.6"/>
    <path d="M9.2 20h5.6l.6 1.4H8.6z"/>
    <path d="M6 12.6c1.4-2.2 3.6-3.2 6-3.2s4.6 1 6 3.2"/>
    <path d="M5.2 15.6q1.7 1 3.4 0t3.4 0 3.4 0 3.4 0"/>
    <path d="M14.2 5.4Q14.73 6.39 13.69 6.81Q13.45 7.91 12.38 7.57Q11.5 8.26 10.9 7.31Q9.78 7.26 9.93 6.15Q9.1 5.4 9.93 4.65Q9.78 3.54 10.9 3.49Q11.5 2.54 12.38 3.23Q13.45 2.89 13.69 3.99Q14.73 4.41 14.2 5.4z"/>
    <circle class="f" cx="12" cy="5.4" r=".9"/>`],
  'baraat': ['Decorated ghodi with a kalgi', `
    <path d="M18.8 21c.2-5.6-.6-10.4-3-14.2l.4-3.2-2 1.8c-2.2-.4-4.2.6-5.6 2.4L4.6 12.6c-.6.9-.2 2 .8 2.3l1.8.5c.8.2 1.6-.1 2-.8l1-1.4c1 .6 1.6 1.6 1.8 3l.4 4.8"/>
    <path d="M14.6 4.8c-.4-1.6.2-3 1.6-3.8 0 1.4-.4 2.6-1.6 3.8z"/>
    <path d="M7.4 10.2l2 3.4M10 7.8l4.4-1"/>
    <path d="M17.4 7.6c1.4.6 2.4 1.6 2.8 3M18.2 10.8c1.2.6 2 1.6 2.2 2.8M18.6 14.2c1 .6 1.6 1.4 1.8 2.6"/>
    <path d="M12.6 17.6c2 .8 4.2.8 6.2 0"/>
    <circle class="f" cx="11.6" cy="8.6" r=".6"/>
    <circle class="f" cx="6" cy="12.6" r=".45"/>
    <circle class="f" cx="14" cy="19" r=".5"/>
    <circle class="f" cx="15.8" cy="19.3" r=".5"/>
    <circle class="f" cx="17.5" cy="19" r=".5"/>`],
  'wedding': ['Havan kund with sacred fire', `
    <path d="M3.6 13.4h16.8l-1.6 2.2H5.2zM5.2 15.6h13.6v1.8H5.2zM6.6 17.4h10.8l-1 3.6H7.6z"/>
    <path d="M12 12.4c-2.4 0-3.8-1.8-3.2-4 .5-1.6 1.8-2.4 2-4.2 1.6 1 2.6 2.4 2.6 3.8.7-.5 1.1-1.2 1.2-2 1.4 1.4 1.8 3.2 1.4 4.4-.6 1.3-2 2-4 2z"/>
    <path d="M12 12.2c-.9-.2-1.3-1-.9-1.8.3-.6.8-.8.9-1.4.6.4 1 1 1 1.6"/>
    <path d="M6.8 13.2c-.8-1-.6-2.2.4-3M17.2 13.2c.8-1 .6-2.2-.4-3"/>
    <path d="M9.6 19.2h4.8"/>
    <circle class="f" cx="7.6" cy="5" r=".5"/>
    <circle class="f" cx="16.6" cy="4.2" r=".5"/>`],
};

const body = (inner) => inner.trim().split('\n').map((l) => `    ${l.trim()}`).join('\n');
const attrs = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';

const sprite = `<svg xmlns="http://www.w3.org/2000/svg">
  <!-- Generated by tools/build-icons.mjs. Ceremony icons: 24px grid, currentColor line drawings. -->
  <style>.f { fill: currentColor; stroke: none; }</style>
${Object.entries(icons).map(([id, [title, inner]]) => `  <symbol id="icon-${id}" viewBox="0 0 24 24" ${attrs}>
    <title>${title}</title>
${body(inner)}
  </symbol>`).join('\n')}
</svg>
`;

mkdirSync(join(ROOT, 'assets/images/icons/ceremonies'), { recursive: true });
writeFileSync(join(ROOT, 'assets/images/icons/ceremonies.svg'), sprite);
for (const [id, [title, inner]] of Object.entries(icons)) {
  writeFileSync(join(ROOT, `assets/images/icons/ceremonies/${id}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" color="${GOLD}" ${attrs}>
  <title>${title}</title>
  <style>.f { fill: currentColor; stroke: none; }</style>
${body(inner).replace(/^ {2}/gm, '')}
</svg>
`);
}
console.log(`${Object.keys(icons).length} ceremony icons written (sprite + standalone)`);
