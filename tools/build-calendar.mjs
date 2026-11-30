#!/usr/bin/env node
/**
 * Writes assets/calendar/wedding.ics (all nine ceremonies) from /content/ceremonies.js.
 * Ceremonies with a fixed time become timed events; evening / muhurat ones become all-day events.
 *
 * Run after editing anything in /content:  node tools/build-calendar.mjs
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ceremonies } from '../content/ceremonies.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

/* ---------- calendar (RFC 5545) ---------- */
const fold = (line) => {
  const out = [];
  let rest = line;
  while (Buffer.byteLength(rest, 'utf8') > 74) {
    let cut = 74;
    while (Buffer.byteLength(rest.slice(0, cut), 'utf8') > 74) cut -= 1;
    out.push(rest.slice(0, cut));
    rest = ` ${rest.slice(cut)}`;
  }
  out.push(rest);
  return out.join('\r\n');
};
const icsText = (s) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
const utc = (iso) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const ymd = (day) => day.replace(/-/g, '');
const nextDay = (day) => { const d = new Date(`${day}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + 1); return d.toISOString().slice(0, 10).replace(/-/g, ''); };

const events = ceremonies.map((c) => [
  'BEGIN:VEVENT',
  `UID:${c.id}-2026@suhani-aayush`,
  'DTSTAMP:20261130T000000Z',
  ...(c.startsAt ? [`DTSTART:${utc(c.startsAt)}`] : [`DTSTART;VALUE=DATE:${ymd(c.day)}`, `DTEND;VALUE=DATE:${nextDay(c.day)}`]),
  `SUMMARY:${icsText(`${c.title.en} · Suhani & Aayush`)}`,
  `LOCATION:${icsText(c.venue.en)}`,
  `DESCRIPTION:${icsText(`${c.time.en}. ${c.subtitle.en}. Map: ${c.map}`)}`,
  `URL:${c.map}`,
  'END:VEVENT',
].map(fold).join('\r\n'));

const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Khetan and Agarwal families//Wedding//EN', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Suhani & Aayush wedding', 'X-WR-TIMEZONE:Asia/Kolkata', ...events, 'END:VCALENDAR', ''].join('\r\n');

mkdirSync(join(ROOT, 'assets/calendar'), { recursive: true });
writeFileSync(join(ROOT, 'assets/calendar/wedding.ics'), ics);
console.log(`assets/calendar/wedding.ics written (${ceremonies.length} ceremonies)`);
