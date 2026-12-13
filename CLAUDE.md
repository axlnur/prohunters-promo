# CLAUDE.md

Landing page for the invitation-only ProHunters 2026 event: December 11, 2026, 09:15–13:30, Holiday Inn Almaty. Site copy is in Russian. See `README.md` for setup and the project layout.

## Deployment

GitHub Pages publishes the repository root of `main` directly, so `index.html`, `css/`, and `js/app.js` ship as written and `dist/` stays out of the release path. Merging to `main` updates the live site.

The repository and every published file are public. Keep secrets in the Apps Script project's Script Properties.

## Local preview

The Content Security Policy in `index.html` blocks the dev server's WebSocket, so `npm start` serves the page without live reload. Refresh manually.

On `localhost` and `127.0.0.1` the form uses Cloudflare's test Turnstile key, which always passes in the browser. Apps Script rejects its token, so a local submission never reaches the sheet.

There is no test suite. Verify changes in a browser at widths from 320 to 1440 px, including the speaker dialogs.

## Content that lives in several places

Update every location when a fact changes:

- **Event date, time, venue:** `index.html` (body and meta tags), `prohunters.ics`, `llms.txt`
- **Registration deadline:** `data-closes-at` on `#registration-form` and `CLOSES_AT_MS` in `apps-script/Code.gs`, which must match
- **Post-event page:** `data-shows-from` on `#finale`; from that moment only the finale screen is shown
- **Holiday decor:** `data-until` on `.finale-decor`; until then the finale screen shows the tree and garlands drawn in `js/app.js`, afterwards its plain layout
- **Program:** `index.html`, `llms.txt`
- **Speaker name or role:** cards and program in `index.html`, `speakersData` in `js/app.js`, `llms.txt`
- **Speaker bio or topic:** `speakersData` in `js/app.js`
- **Speaker added or removed:** also the avatar list in `.bento-avatars__track` in `index.html`

The `speakersData` key also forms the shareable dialog link (`#zaura-karakozhaeva`; older links with underscores still work), so renaming a key breaks links people have already sent.

`prohunters.ics` needs CRLF line endings and lines folded at 75 octets (RFC 5545).

## Russian typography

Line breaks are controlled by hand:

- Bind short prepositions and conjunctions, dates, numbers, brand names, and the `·` separator to the neighbouring word with `&nbsp;` in HTML and `\u00A0` in `js/app.js`.
- Wrap hyphenated words in `<span class="nowrap">`.
- `topic` values and form messages render through `textContent`, so they use `\u00A0` only.

## Speaker portraits

Process photos with the `speaker-portrait` skill in `.claude/skills/speaker-portrait/`. Keep source photos in `.tmp/`, which git ignores.

Files live in `img/speakers/` and use the speaker's `data-speaker` slug: `<slug>.jpg` (960×1200) and `<slug>-avatar.jpg` (280×280), both JPEG sRGB. In the full portrait, centre the eyes horizontally, place the eye line at 38% of the height, and make the face (forehead to chin) 36% of the height, so cards, dialogs, and avatars line up. The avatar is the 696×696 square at (132, 164) of the full portrait, scaled down. Save both at JPEG quality 88 with 4:4:4 chroma and an embedded sRGB profile.

Exceptions:

- Eye line at 35%, because a tilted head or a hand near the chin makes the face sit low: Zaura, Asel, Moldir, Maksat.
- Maksat: the avatar square starts at y 72 so his face sits lower in the circle, and the portrait is sharpened because the source was upscaled about 2×.

## Registration

- `apps-script/Code.gs` is a copy of the deployed back end. Changes reach production only after a new Apps Script deployment version.
- The form reads its endpoint and Turnstile site key from `data-*` attributes on `#registration-form`.
- Turnstile runs on page load and appears only when Cloudflare asks for a click. The submit button stays disabled until the check passes.
- Requests use `Content-Type: text/plain` because Apps Script cannot answer a CORS preflight.
- Any new external origin must be added to the Content Security Policy meta tag in `index.html`.

## CSS

- `--winter-effects-display` in `css/style.css` switches snow and the starry sky together (`none` or `block`).
- Bento cards use `animation-timeline: view()`. Use `overflow: clip` on their ancestors, because `overflow: hidden` creates a scroll container and stalls the animation.
- Glass elements use `backdrop-filter`. Keep `filter` and lasting `opacity` off their ancestors so the backdrop stays visible.
