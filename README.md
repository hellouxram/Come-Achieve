# Come Achieve website (redesign)

React 18 + TypeScript + Vite, plain CSS on top of the approved brand tokens. Deploys to Netlify as a single-page app.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run lint
npm run build      # outputs dist/
npm run preview    # serves dist/ at http://localhost:4173
```

Node 18+ is fine (built and tested on Node 22).

## Merging into the existing repo

I couldn't reach the current repository, so this was built from an audit of the live site (https://come-achieve.netlify.app, 7 Dec 2026), its routes and its JS bundle. To ship it:

1. Copy `src/`, `public/`, `index.html`, `vite.config.ts`, `tsconfig.json`, `eslint.config.js` and `package.json` deps into the repo (or replace the frontend wholesale).
2. **Keep the existing Netlify Function that serves `POST /api/contact`.** It isn't in this package. The form sends exactly what the live form sends: `{ fullName, email, phone, background, interestedDomain, message, website, startedAt }`, and expects `{ ok, message?, fieldErrors? }` back.
3. Merge `netlify.toml`. Keep the repo's functions settings and any `/api/*` redirect above the SPA fallback.
4. Without that function, the form tells visitors online enquiries aren't connected and gives the phone and email. It never shows a fake success.

## Routes

Every live URL still works: `/`, `/courses`, `/courses/:slug` (8 programs), `/career-paths`, `/career-paths/:slug` (10 domains), `/about`, `/faculty`, `/faq`, `/contact`. New: `/job-assistance` (it's in the main nav per the brief). Unknown paths render a 404 page.

`/contact?interest=<course-or-domain-id>#enquiry` pre-selects the course in the form, same as before.

## Structure

```
src/
  content/        all copy and data, kept apart from presentation
    courses.ts    8 programs (curriculum, projects, cert prep, roles, FAQs)
    domains.ts    10 career domains
    faqs.ts       grouped FAQs
    site.ts       contact details, nav, pillars, journey, job services, faculty,
                  testimonials (empty), heroImage (null)
  components/     Header, Footer, Icon, EnquiryForm, CourseGrid (CourseCard, CourseExplorer),
                  sections.tsx (Hero, Pillars, WhySection, CareerJourney, JobAssistanceSection,
                  FaqList/FaqSection, EnquirySection, PageHero, CtaBand)
  pages/          Home, Courses (+detail), CareerPaths (+detail), Info (About, Faculty,
                  JobAssistance, FAQ, Contact), NotFound
  lib/            enquiry.ts (validation + /api/contact client), useSeo.ts
  styles/         brand-tokens.css/json (unchanged from the kit), global.css
public/brand/     approved logos, icons, sweep, copied as-is from the brand kit
public/og-image.png  1200×630 social preview built from the approved logo and sweep
```

## Brand usage

- Header: `logo-horizontal.svg`. Footer: `logo-horizontal-reversed.svg`. Hero card: `logo-symbol-white.svg`. Favicon: kit `favicon.ico`/`favicon.svg`. Pillars: the four supplied icons. No logo was redrawn, recoloured or stretched; sizes are set by height with the native aspect ratio.
- The full horizontal logo fits at 320px wide (rendered 175×36), so the symbol-only fallback wasn't needed.
- Montserrat 600–800 and Inter (variable) are self-hosted through `@fontsource` (SIL OFL).
- Gold text on light backgrounds uses `#A3520A` (5.2:1). Gold buttons use navy text (7.7:1). Teal text is `#006D63`.

## Content still needed from the business

These are deliberately left out or marked "on request" rather than guessed:

| Item | Where to add it |
| --- | --- |
| Program duration, fees, training mode (classroom / online / hybrid) | `duration`, `fees`, `mode` on each course in `src/content/courses.ts`. Cards and detail pages show them automatically. |
| Learner or classroom photography (licensed or consented) | `heroImage` in `src/content/site.ts`. Until then the hero shows the five-step path illustration. |
| Real, consented testimonials and outcomes | `testimonials` in `src/content/site.ts`. The section stays hidden while the array is empty. |
| Social profile URLs (live site shows LinkedIn/Instagram/YouTube/Facebook as "coming soon") | `site.social` |
| Street address, office hours, WhatsApp number | `site.contact` |
| Privacy policy page | Not on the live site. The form carries the live site's one-line notice; a full policy should be added before running ads. |
| Full faculty bios and photos | `faculty` in `src/content/site.ts` |
| Custom domain | Update `site.url`, `index.html` canonical/OG URLs, `robots.txt`, `sitemap.xml` |

Names, phone numbers, emails and certificate IDs that appear on the branding board are mockups and are not used anywhere.

## Validation (7 Dec 2026)

- `tsc -b`, `eslint .` (incl. jsx-a11y), `vite build`: pass, no warnings.
- Playwright + Chrome on every route at 1440, 1280, 768, 390 and 320px: no horizontal overflow, no console errors, logo never clipped.
- axe-core (WCAG 2.0/2.1/2.2 A+AA + best practice) on 11 routes at 1280 and 390px: 0 violations.
- Keyboard: skip link is the first tab stop; mobile menu traps focus, closes on Escape (focus returns to the toggle), on navigation and on resize to desktop; FAQ accordion works with Enter/Space.
- Form: client validation focuses the first invalid field; missing endpoint shows the "not connected" notice; server `fieldErrors` map onto fields; a malformed 500 shows a retry message; success only on `{ ok: true }` with a 2xx, then focus moves to the confirmation.
- Course filters (level + search) and career-path search work, including the empty state.

Not tested: the real `/api/contact` function (not available), real devices or Safari/Firefox, screen readers beyond axe, Lighthouse scores.
