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

- On a first visit the site follows the device's light/dark setting. The moon/sun button in the header switches theme and the choice is saved in the browser (`localStorage`, key `ca-theme`). With no saved choice, the site follows the device if it changes.
- A small script in each page's `<head>` applies the theme before anything is drawn, so there's no flash of the wrong theme.
- Colours come from the supplied tokens (`--brand-navy`, `--brand-teal`, `--brand-gold`, `--surface`, `--text`, `--text-muted`) at the top of `styles.css`. Components use semantic variables built from them (`--c-heading`, `--c-surface`, `--c-band`…), each with a dark value under `[data-theme="dark"]`. Teal text on light backgrounds uses `#006D63` because the token teal is too light for small text on white.
- Logos and icons: every themed image is in the page twice (light and dark file). CSS shows the one for the active theme; the other is lazy-loaded and so never downloaded. No CSS filters or recolouring.
- The header uses `logo-header-640.webp`; below 360px wide it switches to `logo-symbol.webp`. The footer, the hero card and other navy bands are dark in both themes, so they always use the dark-ground logo files.
- Favicons and the browser bar colour follow the device theme (`media="(prefers-color-scheme: …)"`); the toggle also updates the browser bar colour.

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
