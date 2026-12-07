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
netlify.toml
```

Each page folder holds an `index.html`, so URLs stay clean: `/courses/data-and-ai`.

## Preview locally

Links and assets use root paths (`/assets/...`), so open the site through a local server rather than double-clicking a file:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy (Netlify)

Connect this repo. No build command; publish directory is the repo root (`netlify.toml` already says so).

## Enquiry form

`assets/js/main.js` sends the form as JSON to `POST /api/contact`, the same request the previous site made:

```
{ fullName, email, phone, background, interestedDomain, message, website, startedAt }
```

and expects `{ ok: true }` back (or `{ ok: false, message, fieldErrors }`). That endpoint is a Netlify Function from the previous site and isn't in this repo yet. Until it's added, the form says online enquiries aren't connected and gives the phone number and email. It never shows a fake "sent" message.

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
