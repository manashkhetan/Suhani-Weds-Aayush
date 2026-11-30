# Suhani & Aayush · Wedding Invitation

A bilingual (English / हिन्दी) wedding invitation for Suhani Khetan and Aayush Agarwal: nine ceremonies from
6 to 12 December 2026 in Jhunjhunu, Rajasthan.

Live: https://manashkhetan.github.io/Suhani-Weds-Aayush/

Plain HTML, CSS and JavaScript (ES modules). No framework, no bundler; hosted on GitHub Pages.

## Repository layout

```
index.html                 page shell
404.html  robots.txt  site.webmanifest  .nojekyll
content/                   ★ single source of truth for every fact on the page (bilingual { en, hi })
  site.js                  couple, lineage, wedding date, venues, map links, media paths
  ceremonies.js            the nine ceremonies in order: day, time, venue, map, copy, image, icon
  family.js                family & well-wishers, roles, phone numbers
assets/                    media
  images/ceremonies/       {id}-480.webp, {id}-896.webp
  images/hero/  emblem/  favicons/  social/og-share.jpg
  images/art/haveli-arch.svg   cusped arch used as a mask for ceremony paintings
  images/icons/ceremonies.svg  icon sprite (<use href="…#icon-{id}">), plus icons/ceremonies/{id}.svg standalone (generated)
  audio/                   wedding-music.webm (Opus) + wedding-music.mp3 (fallback)
  calendar/wedding.ics     all nine ceremonies (generated)
css/                       design system, loaded in this order:
  tokens/                  primitives → color → typography → spacing → sizing → shape → elevation → motion → layers → ceremony-themes
  base/                    reset, global, typography (incl. Hindi switch), a11y (animations-off switch), interaction (hover / press / focus / ripple)
  layout/                  section, container, stack
  components/              one file per component: site-nav, lang-toggle, hero, invocation, couple, countdown,
                           ceremony-schedule, ceremony-card, family-card, phone-link, music-toggle, motion-toggle, site-footer…
  utilities/               reveal + helpers
js/                        runtime + components
  core/                    dom, i18n, registry, storage, motion (visitor's on/off choice), dates (India time), paths
  components/              site-nav, lang-toggle, countdown, ceremony-schedule, family-grid,
                           music-toggle, motion-toggle
  behaviors/               reveal, smooth-scroll, ripple
  i18n/messages.js         interface copy (facts come from /content)
  main.js                  entry: register components, mount
tools/build-icons.mjs      writes the ceremony icon sprite and standalone icons
tools/build-calendar.mjs   writes assets/calendar/wedding.ics from /content
```

### How the pieces fit

- **Content** is data. Change a time, venue or name in `content/` and the page picks it up: the ceremony schedule
  and family cards render from it in the browser. Run `node tools/build-calendar.mjs` afterwards to refresh the calendar file.
- **Design tokens** (`css/tokens/`) are the only place raw colours,
  sizes, durations and font names live. Components reference tokens only; this is enforced by a lint
  (`lint_hardcodes.py` reports zero raw values).
- **Components** are self-contained. In HTML, `data-component="name"` marks a root; `js/core/registry.js`
  mounts the matching init function, which only touches its own subtree. Component CSS adapts to the component's
  own width with container queries, so the same component works in a full-width section, a sidebar or a phone.
- **Language**: the navbar toggle; `js/core/i18n.js` swaps every `data-i18n` / `data-i18n-attr` hook and notifies
  components. First visit follows the browser language; the choice is stored in `localStorage` (`suhani-aayush-lang`).
- **Music**: tries to start once the page has loaded; where the browser blocks sound (most phones), it starts on the
  visitor's first tap, click or key press. The floating button pauses and resumes it.
- **Animations**: on by default for everyone, whatever the device's reduced-motion setting; the footer switch turns
  them off (`html[data-motion="off"]`, stored as `suhani-aayush-motion`, applied before first paint).
- **Interaction**: hover effects only on devices that can hover (no stuck states on phones); every control eases
  in and out, dips on press and shows a ripple from the touch point; focus rings appear instantly.
- **Ceremonies**: tall cards in portrait, two-section cards (painting left, details right) in landscape; one band per date (a day rail fixed under the navbar while the schedule is on screen, and a sticky date heading), same-day ceremonies in a horizontal
  snap-scrolling track, live "in N days" per date, reckoned in India time.

## Local development

ES modules need a web server (opening `index.html` from disk will not run the scripts):

```bash
python -m http.server 8000      # then open http://localhost:8000
node tools/build-calendar.mjs   # after editing anything in content/
node tools/build-icons.mjs      # after editing a ceremony icon drawing
```

## Quality checks that were run

- **Safari (WebKit 27.2 via Playwright)** on iPhone 14 portrait and landscape, iPhone SE (320px), iPad and desktop,
  in English and Hindi: no script errors, no broken requests, no horizontal overflow,
  no tap target under 24px, no text under 11px.
- **axe-core 4** (WCAG 2.0/2.1/2.2 AA plus best practices): zero violations on every device and language.
- **Screen-reader tree**: the ARIA snapshot reads in order with real names (tabs, tab panels, lists, links).
- **JavaScript off**: the page shell, hero and invitation show; the ceremony and family lists ask for JavaScript.

Not covered: a physical iPhone and a real screen reader (VoiceOver / TalkBack) session; WebKit emulation and the
accessibility tree are close proxies, not substitutes.

## Privacy

Every page is `noindex, nofollow` and `robots.txt` disallows crawling, because the pages list family phone numbers
and a home address.
