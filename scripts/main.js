/**
 * Entry: apply the language, mount every component, start the shared behaviours.
 * Loaded as a module, so it runs after the document has been parsed.
 */
import { i18n } from './core/i18n.js';
import { mount } from './core/mount.js';
import { initGate } from './components/gate.js';
import { initHeader } from './components/header.js';
import { initLangSwitch } from './components/lang-switch.js';
import { initCountdown } from './components/countdown.js';
import { initSchedule } from './components/schedule.js';
import { initFamily } from './components/family.js';
import { initSound } from './components/sound.js';
import { initMotionSwitch } from './components/motion-switch.js';
import { initReveal } from './behaviors/reveal.js';
import { initPress } from './behaviors/press.js';

i18n.apply();

mount({
  gate: initGate,
  header: initHeader,
  'lang-switch': initLangSwitch,
  countdown: initCountdown,
  schedule: initSchedule,
  family: initFamily,
  sound: initSound,
  'motion-switch': initMotionSwitch,
});

initReveal();
initPress();
