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

assets/css/styles.css          All styles (brand tokens at the top of the site styles)
assets/js/main.js              Mobile menu, FAQ accordions, filters, enquiry form
assets/fonts/                  Montserrat and Inter, self-hosted (SIL Open Font License)
brand/                         Approved logos, icons and brand sweep. Use as-is; don't edit.
favicon.ico, favicon.svg, og-image.png, site.webmanifest, robots.txt, sitemap.xml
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
- Licensed or consented learner photos (the home hero currently shows a "From learning to earning" card instead)
- Real, consented testimonials (no testimonial section until there are some)
- Social profile URLs, street address, office hours, WhatsApp number
- A privacy policy page
- Full faculty bios

Names, numbers and IDs shown on the branding board are mockups and aren't used.
