# Come Achieve website

Plain HTML, CSS and JavaScript. No framework, no build step, no dependencies.

## Files

```
index.html                     Home
courses/index.html             All programs (level filter + search)
courses/<program>/index.html   8 program pages
career-paths/index.html        10 career domains (search)
career-paths/<domain>/index.html
job-assistance/index.html
about/index.html
faculty/index.html
faq/index.html
contact/index.html             Enquiry form
404.html

assets/css/styles.css          All styles: fonts, the supplied theme tokens (unchanged), then site styles
assets/js/main.js              Theme toggle, mobile menu, FAQ accordions, filters, enquiry form
assets/fonts/                  Montserrat and Inter, self-hosted (SIL Open Font License)
brand/light/, brand/dark/      Approved light and dark brand kit: logos, CA symbol, pillar icons,
                               app icons, favicons. Copied unchanged from the kit; don't edit.
favicon.ico (light kit copy), og-image.png, site.webmanifest, robots.txt, sitemap.xml
```

Each page folder holds an `index.html`, so URLs stay clean: `/courses/data-and-ai`.

## Preview locally

All links are relative, so it runs from any folder. Use a local server so folder links like `courses/` open their `index.html`:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Publish (GitHub Pages)

Live at **https://hellouxram.github.io/Come-Achieve/** once Pages is on:

1. Repo → **Settings → Pages**
2. **Source:** Deploy from a branch. **Branch:** `main`, folder `/ (root)`. Save.
3. Wait a minute or two, then open the address above. Every push to `main` republishes automatically.

`.nojekyll` tells Pages to serve the files exactly as they are. `404.html` is used for unknown URLs; its `<base href="/Come-Achieve/">` keeps its links working at any depth.

**If you rename the repo or add a custom domain**, update the absolute URLs (canonical, `og:url`, `og:image`, the JSON-LD block, `sitemap.xml`, `robots.txt`) with a find-and-replace on `https://hellouxram.github.io/Come-Achieve`, and change the `<base href>` in `404.html` (to `/` for a custom domain).

## Light and dark themes

- Light: off-white page, white cards, navy text, navy brand bands. Dark: neutral charcoal (`#121416` page, `#1C1F22` cards, `#25292D` raised panels), never navy or pure black.
- On a first visit the site follows the device's light/dark setting. The moon/sun button in the header switches theme and the choice is saved (`localStorage`, key `ca-theme`). With no saved choice, the site follows the device if it changes. A script in each page's `<head>` applies the theme before anything is drawn, and sets `color-scheme` and the browser bar colour.
- Colours come only from the supplied `theme-tokens.css` (unchanged, at the top of `styles.css`) through semantic variables (`--c-heading`, `--c-surface`, `--c-band`, `--c-line-strong`…). Brand navy, teal and gold are identical in both themes; `--link` and `--focus` are accessibility colours and never recolour the logo. Gold buttons use charcoal text (`--on-accent`) in both themes.
- Interactive controls use `--control-border`; hover uses `--surface-hover`; focus is a two-ring outline in `--focus`; pressed, disabled, error and success states are distinct.
- Logos: light and dark kit files are used unchanged; the header shows the one for the active theme (the other is never downloaded). Below 360px wide it switches to the CA symbol. Footer and other dark panels use the dark-ground files. No CSS filters.
- Pillar icons sit on a light neutral tile in dark mode, because the dark-kit laptop and briefcase outlines are too low-contrast on charcoal.
- Favicon: the light icon is the default; the dark icon is offered to devices in dark mode.

## Home hero

- Artwork in `brand/hero/`: `hero-background.webp` (light), `hero-background-dark.webp` (charcoal, supplied separately), mobile versions of both, and `hero-student.webp` / `hero-student-mobile.webp`. The background is a CSS image so only the active theme's file downloads; the portrait uses `srcset`.
- Layers: background (0), portrait (1), text and buttons (3). Text, logo and buttons are real HTML, never baked into images. The artwork is decorative (`aria-hidden`, empty alt). The learner is illustrative, not a testimonial.
- One visible wave: the portrait's lower edge is clipped along the backgrounds' own gold curve (traced from the artwork; both backgrounds share it within 2px), so the student stands behind the wave. `hero-ribbon.webp` from the kit is not used: its curve is much steeper and would cover the student's backpack and shoulder, and adding it would show a second gold ribbon.
- "Get Hired." uses `#B8690A` on the light hero (3.66:1, passes for large text) and brand gold `#F59E0B` in dark mode (8.6:1).
- The artwork box keeps the background's 1672 × 941 proportions, anchored bottom-right; on wide screens its left edge fades into a matching colour behind it. Below 900px wide the copy stacks above the artwork.

## Performance

- The home page's largest element (LCP) is the hero background. Because it's a theme-specific CSS image, a small script in the home page `<head>` preloads the exact file for the active theme and screen size at high priority.
- `assets/css/styles.css` and `assets/js/main.js` are minified (GitHub Pages gzips them on delivery: CSS ~8 KB, JS ~4.5 KB). Readable sources live in the project the site is generated from.
- Only the Montserrat 800 heading font is preloaded; Inter swaps in without blocking text.
- The portrait offers 400 / 637 / 1086 px versions with `sizes` matching its real rendered width. `hero-student-400.webp` was made from the kit's original PNG.
- Lighthouse, mobile (7 Dec 2026, local server with gzip like GitHub Pages): performance 97, LCP 2.34 s simulated / ~1.7 s with applied throttling, CLS 0. Desktop: 100, LCP 0.56 s.

## Enquiry form

GitHub Pages only serves files; it can't receive form submissions. So on Pages the form validates the visitor's input, then tells them online enquiries aren't connected yet and gives the phone number and email. It never shows a fake "sent" message.

To make it send enquiries, point it at a form backend. In `assets/js/main.js`, change `fetch('/api/contact', ...)` to the backend's full URL. The request body is JSON:

```
{ fullName, email, phone, background, interestedDomain, message, website, startedAt }
```

and the script expects `{ "ok": true }` back (or `{ "ok": false, "message": "...", "fieldErrors": { ... } }`). The previous site's Netlify Function used exactly this format, so deploying it anywhere (Netlify, Vercel, Cloudflare Workers) and allowing requests from `hellouxram.github.io` (CORS) is the shortest path. `website` is a spam honeypot and `startedAt` a time-on-page check.

## Editing content

Text lives directly in each HTML file. Shared parts (header, footer, enquiry section) are repeated on every page, so change them everywhere: a find-and-replace across `*.html` works.

To add a program's duration, fees or mode, edit the summary box on its page in `courses/<program>/index.html` and the matching card in `courses/index.html` and `index.html`.

## Content still needed from the business

- Program duration, fees and training mode (shown as "On request" / "Ask the career team" until confirmed)
- Licensed or consented learner photos (the home hero currently shows a "How every program runs" card instead)
- Real, consented testimonials (no testimonial section until there are some)
- Social profile URLs, street address, office hours, WhatsApp number
- A privacy policy page
- Full faculty bios

Names, numbers and IDs shown on the branding board are mockups and aren't used.
