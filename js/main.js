/**
 * v1 entry point: registers components, applies the visitor's language, mounts everything.
 */
import { i18n } from './core/i18n.js';
import { register, mountAll } from './core/registry.js';
import { messages } from './i18n/messages.js';

import { initSiteNav } from './components/site-nav.js';
import { initLangToggle } from './components/lang-toggle.js';
import { initCountdown } from './components/countdown.js';
import { initCeremonySchedule } from './components/ceremony-schedule.js';
import { initFamilyGrid } from './components/family-grid.js';
import { initMusicToggle } from './components/music-toggle.js';
import { initMotionToggle } from './components/motion-toggle.js';
import { initReveal } from './behaviors/reveal.js';
import { initSmoothScroll } from './behaviors/smooth-scroll.js';
import { initRipple } from './behaviors/ripple.js';

i18n.register(messages);
// Language: the visitor's earlier choice, else the browser's language; switched from the navbar.
const browserLang = (navigator.language || '').toLowerCase().startsWith('hi') ? 'hi' : 'en';
i18n.set(i18n.saved || browserLang, { remember: false });

register('site-nav', initSiteNav);
register('lang-toggle', initLangToggle);
register('countdown', initCountdown);
register('ceremony-schedule', initCeremonySchedule);
register('family-grid', initFamilyGrid);
register('music-toggle', initMusicToggle);
register('motion-toggle', initMotionToggle);

mountAll();
initSmoothScroll();
initReveal();
initRipple();
