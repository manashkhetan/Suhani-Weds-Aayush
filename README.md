# Suhani & Aayush · Wedding Invitation

A bilingual (English / हिन्दी) wedding invitation for Suhani Khetan and Aayush Agarwal: nine ceremonies from
6 to 12 December 2026 in Jhunjhunu, Rajasthan.

Live: https://manashkhetan.github.io/Suhani-Weds-Aayush/

Plain HTML, CSS and JavaScript (ES modules). No framework, no bundler; hosted on GitHub Pages.
The previous version is kept in git history under the tag `v1`.

## Layout

```
index.html              page shell: header, hero, invitation, ceremonies, family, footer
404.html  robots.txt  site.webmanifest  .nojekyll
data/                   everything a visitor reads, bilingual { en, hi }
  site.js               couple, wedding day, map links, media paths
  ceremonies.js         the nine ceremonies (fixed facts + wording)
  family.js             family groups and phone numbers
  copy.js               interface copy (labels, headings, sentences)
assets/                 media
  images/ceremonies/    {id}-480.webp, {id}-896.webp
  images/hero/  emblem/  favicons/  social/og-share.jpg
  images/art/haveli-arch.svg    cusped arch used as a mask for ceremony paintings
  images/icons/ceremonies.svg   ceremony icon sprite (<use href="…#icon-{id}">), generated
  audio/                wedding-music.webm (Opus) + wedding-music.mp3 (fallback)
styles/
  index.css             entry: cascade layers reset < tokens < base < layout < components < utilities
  tokens/               palette, color, type, space, size, shape, depth, motion, themes
  base/                 reset, document, type, a11y (incl. animations switch), interaction
  layout/               section, wrap
  components/           one file per component
  utilities/
scripts/
  main.js               applies the language, mounts components, starts behaviours
  core/                 dom, i18n, store, time (India), motion, mount, assets
  components/           header, lang-switch, countdown, schedule, family, sound, motion-switch
  behaviors/            reveal, press (ripple)
tools/build-icons.mjs   writes the ceremony icon sprite
```

## Principles

- **Content is data.** Edit `data/`; the page follows. Interface copy is keyed (`data-t`, `data-t-attr`).
- **Tokens only.** Raw colours, sizes and durations live in `styles/tokens/`; components reference tokens.
- **Fluid everywhere.** Text sizes follow the viewport width; display sizes follow the smaller of width
  and height, so landscape phones are not given laptop headings. Every size has a rem floor and ceiling,
  so browser zoom and text size settings always apply.
- **Components fit their container.** The couple, countdown, schedule, cards and family grid adapt with
  container queries. Ceremony cards are tall in portrait and two-part (painting left, details right)
  in landscape when the card has room.
- **No ceremony is skipped.** When a day has more cards than fit, the day is pinned and scrolling the page
  (down or up) slides its cards sideways; the next day only arrives after the last card. Swipes and the
  arrow buttons move the page by the same amount, so the two always agree.
- **One hover language.** Bride and groom cards, ceremony cards and family cards all rise slightly, take an
  accent border and a matching glow (`components/hover-card.css`). Buttons fill smoothly from the centre
  instead of snapping colour (`components/control.css`).
- **No script needed for structure.** The day rail is CSS-sticky inside the schedule; the header links
  stay visible without JavaScript; the schedule and family lists show a text summary when scripts are off.
- **Accessible by default.** Landmarks and one heading outline, skip link, visible focus, real buttons and
  switches with states, hidden labels for icon controls, the ticking countdown hidden from screen readers
  behind a quiet summary, 44px targets, and Windows high-contrast support.
- **Language.** First visit follows the browser language; the choice is stored as `suhani-aayush-lang`.
- **Opening screen.** Every visit and every reload opens on a pair of haveli doors (`components/gate`). The
  only way in is choosing English or हिन्दी: that sets the language, counts as the visitor's own tap so
  the browser lets the music start, and the doors part to the hero (at once with animations off). It cannot
  be skipped, keeps keyboard focus on the two choices, and steps aside if scripts fail or are off.
- **Music.** Starts with the language choice on the opening screen; where a browser still blocks it, the
  next tap, click or key press starts it. The floating button pauses and resumes it.
- **Motion is the visitor's choice.** Animations are on by default; the footer switch turns them off and
  is remembered (`suhani-aayush-motion`, applied before first paint).

## Local development

ES modules need a web server (opening `index.html` from disk will not run the scripts):

```bash
python -m http.server 8000      # then open http://localhost:8000
node tools/build-icons.mjs      # after editing a ceremony icon drawing
```

## Checks that were run

Safari's engine (WebKit via Playwright) in English and Hindi on: 280px phone, iPhone SE, iPhone 14
portrait and landscape, Pixel 7, iPad portrait and landscape, 1280×800 laptop, 1440×900 desktop,
2560×1440, and 200% browser zoom. On every one: no script errors, no missing files, no sideways
overflow, no tap target under 24px, no text under 12px, one family-name size, and zero axe-core
(WCAG 2.2 AA) violations. Menu, language switch, track arrows, animations switch (persists),
music button and the no-JavaScript fallback were exercised.

Not covered: a physical iPhone and a real screen reader session.

## Privacy

Every page is `noindex` and `robots.txt` disallows crawling, because the pages list family phone numbers.
