/**
 * Motion preference, owned by the visitor (footer switch), not by the operating system:
 * animations are ON by default and stay on unless the visitor turns them off.
 * The choice lives on <html data-motion="on|off"> (set before first paint by the inline
 * script in <head>) and in localStorage, and CSS switches every animation off from it.
 */
import { storage } from './storage.js';

const KEY = 'suhani-aayush-motion';
const root = document.documentElement;
const listeners = new Set();

export const motionEnabled = () => root.dataset.motion !== 'off';
export const reducedMotion = () => !motionEnabled();
export const scrollBehavior = () => (motionEnabled() ? 'smooth' : 'auto');

export function setMotion(on) {
  root.dataset.motion = on ? 'on' : 'off';
  storage.set(KEY, on ? 'on' : 'off');
  listeners.forEach((fn) => fn(on));
}

export function onMotionChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
