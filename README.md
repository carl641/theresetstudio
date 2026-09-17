# The Reset Studio

Marketing site for The Reset Studio, a luxury wellness and recovery studio. Built with
[Astro](https://astro.build) as a fully static site: no server, no database, deploys anywhere that
serves files.

Chiropractic services are provided by **Dr. Candy, LLC**, an independent professional practice.
The Reset Studio is the consumer-facing brand throughout, and the attribution appears wherever
chiropractic care is described.

---

## Running it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output into dist/
npm run preview  # serve the built site locally
```

Deploy `dist/` to Netlify, Vercel, Cloudflare Pages, or any static host. There is no build-time
API dependency.

### GitHub Pages

Live at **https://carl641.github.io/theresetstudio/**.

`.github/workflows/deploy.yml` builds the site and publishes it on every push to `main`. It also
sets the Pages source to the Actions builder, which is the same thing as choosing **GitHub
Actions** under **Settings → Pages → Build and deployment → Source**.

That setting matters because Pages defaults to a legacy branch source that runs Jekyll. Jekyll
reads Astro's `---` component fences as YAML front matter and fails with
`Invalid YAML front matter in ... .astro`, so GitHub's auto-generated "pages build and deployment"
workflow goes red on every push. It is harmless (a failed Jekyll build never publishes, so it
cannot overwrite this workflow's deployment) but it is noise, and switching the source removes it.

If the workflow log says it could not change the setting automatically, change it by hand at
**Settings → Pages**. Astro is not a Jekyll site and cannot be built by Jekyll at all.

The workflow reads the origin and subpath from `actions/configure-pages`, so the same build works
whether the site is served from `carl641.github.io/theresetstudio/` or from a custom domain at the
root. Nothing needs editing when the domain goes live.

Internal links and asset paths go through `src/lib/url.ts`, which applies the base path. **Do not
hardcode root-relative paths in templates** (`href="/services/"`), or they will break on the
project-page URL. Use `url('/services/')` instead.

To add a custom domain, put the hostname in `public/CNAME`, point DNS at GitHub, and update the
`site` fallback in `astro.config.mjs` plus the sitemap URL in `public/robots.txt`.

---

## Before launch

Everything below is a placeholder. The site is wired so each item is a one-line change.

| What | Where | Notes |
|---|---|---|
| Studio address | `src/data/site.ts` → `address` | Leave the fields empty and the contact page and footer render a considered "announced soon" state. Fill them in and the address, a directions link and the map embed all appear. |
| Phone number | `src/data/site.ts` → `phone`, `phoneHref` | Currently a 555 number, which is reserved for fiction. Must not go live. |
| Email | `src/data/site.ts` → `email` | |
| Boulevard business id | `src/data/site.ts` → `booking.businessId` | From Manage Business → Client Experience → Self-booking overlay code. Every "Book a Visit" control on the site opens the Boulevard overlay over the current page. Empty the string to switch the overlay off. |
| Opening hours | `src/data/site.ts` → `hours` | A day with `open: null` renders as "By appointment". |
| Social handles | `src/data/site.ts` → `social` | Delete a row to remove the icon. |
| Booking fallback link | `src/data/site.ts` → `bookingUrl` | Where booking links point when the overlay cannot open, meaning no JavaScript or a blocked injector. Defaults to the booking section on the contact page, which carries the phone number. |
| Chiropractic booking link | `src/data/site.ts` → `chiroBookingUrl` | The Dr. Candy, LLC patient portal on ChiroTouch. Every "Book an Appointment" control on a chiropractic page points here. |
| Membership pricing | `src/data/memberships.ts` | Set a tier's `price` to `null` to render "Pricing on request" instead of a number. |
| Session durations | `src/data/services.ts` → `duration` | Typical lengths per modality. Confirm against your booking grid. |
| Production domain | `astro.config.mjs` → `site` | Drives canonical URLs, Open Graph tags and `sitemap-index.xml`. Also update `public/robots.txt`. |
| Dr. Ellis credentials | `src/pages/about.astro` → `credentials` | Placeholder list. Replace with her actual qualifications. |
| FAQ answers | `src/data/faqs.ts` | Review all of them with Dr. Ellis, especially the medical screening and contraindication wording. |

### Photography

The site currently ships with generated abstract light fields in `public/media/`, produced by
`scripts/generate-media.py`. They are deliberately abstract art direction rather than stock
photography pretending to be the studio, and each one is tuned to the temperature of the service
it sits beside.

Replace them with real photography by dropping files into `public/media/` under the same
filenames, or by pointing the `media` field of a service at a new file. The shots worth
commissioning:

- **Hero** (`field-thermal.webp`, portrait, roughly 1400 × 1900) - the strongest single image on the site.
- **Dr. Candy Ellis portrait** (`portrait-placeholder.webp`, portrait, roughly 1000 × 1300) - renders in an arch frame on the home and about pages.
- **One shot per service** (landscape, roughly 1400 × 1000) - sauna interior, plunge, contrast room, red light, Flowpresso in use, NormaTec boots, the sound therapy table, the treatment room.
- **The space itself** (`field-hollow.webp`, portrait) - used beside the studio story on the about page.
- **Social card** (`og-default.webp`, 1200 × 630).

To regenerate the placeholders after editing the palettes:

```bash
pip install pillow numpy
python3 scripts/generate-media.py
```

---

## Adding content

**A new service.** Add an entry to the `services` array in `src/data/services.ts`. That single
entry generates a detail page at `/services/<slug>/`, a card on the services index, an item in the
navigation mega menu, and a row in the footer. Set
`featured: true` to surface it on the home page (keep the featured set to five, since the home
grid is built for exactly that many cells).

**A new service category.** Add a key to `ServiceCategory` and an entry to `categories`. Set
`providedBy` on it if the category is delivered by a separate legal entity, and the attribution
propagates to the cards, the mega menu and the detail pages automatically.

**A new article.** Drop a Markdown file into `src/content/education/`. Frontmatter is validated
against the schema in `src/content.config.ts`, so a typo in `topic` fails the build rather than
shipping quietly. Set `draft: true` to keep it out of the build.

```markdown
---
title: 'Headline'
description: 'One or two sentences. Used as the excerpt and the meta description.'
date: 2026-08-01
topic: 'Sleep Optimization'
readingTime: '5 min read'
image: '/media/field-cold.webp'
---
```

**A new page.** Add a `.astro` file under `src/pages/`, use the `Base` layout, and add it to `nav`
in `src/data/site.ts` if it belongs in the header.

---

## How it is built

```
src/
  data/            site config, service catalogue, memberships, FAQs
  content/
    education/     articles as Markdown, validated by src/content.config.ts
  components/      Header, Footer, ServiceCard, CtaBand, PageHero, Accordion, Reveal, Logo
  layouts/Base     head, SEO, JSON-LD, theme handling, header and footer
  pages/           routes, including [slug] templates for services and articles
  styles/global    design tokens and base styles
scripts/
  generate-media   regenerates the placeholder imagery
  shots            renders pages to PNG for visual review
  a11y             axe-core accessibility audit
  smoke            functional test of the interactive pieces
```

### Design system

Tokens live at the top of `src/styles/global.css`.

- **Palette.** Derived from the logo. The identity is four colours - cream `#eae4d8`, sage
  `#868776` and clay `#c9ad93` in the icon, plus warm grey `#707067` in the text - which reduce to
  two hue axes: olive/sage around hue 60-64 and clay around hue 29. Every token is a step on one
  of those two axes, so nothing on the page sits outside the logo's colour world. The hot/cold
  split is the brand's own mechanic, so clay carries heat, action and emphasis and nothing else.
- **Exact logo values ship where they clear AA.** Cream is `--paper-3` and `--on-brand`; clay is
  `--accent-quiet` in light and `--accent` in dark; sage is used verbatim in the mark itself
  (`Logo.astro`, `public/favicon.svg`), where WCAG exempts logotypes from contrast. The warm grey
  is the one that cannot ship verbatim as type: it reaches only 3.9:1 on a cream ground where body
  copy needs 4.5:1, so `--ink-soft` is the same hue two steps down at `#67685d`. Sage as *text* on
  a brand surface is 3.3:1, so `--on-brand-soft` is the lightened `#b6b7a5`.
- **Brand surfaces** (`--brand`, `--brand-deep`) hold their value in both light and dark mode.
  They are surfaces, never text colours, and must not invert. Clay clears AA on both of them
  (5.6:1 and 7.1:1), so `--on-brand-accent` is safe for body copy there, not just for headings and
  marks the way the previous ember accent was.
- **Type.** Outfit for display, Karla for body, both self-hosted through Fontsource so no request
  ever leaves your domain for a font.
- **Shape.** Buttons and chips are pill, cards and media are 16px, inputs are 10px. No exceptions.
- **Motion.** Entrance reveals and hover response only. Driven by `IntersectionObserver`, never a
  scroll listener, and fully disabled under `prefers-reduced-motion: reduce`.

### Dark mode

Follows the visitor's system preference, with a manual toggle in the header that writes to
`localStorage` under `trs-theme`. The choice is applied before first paint so the theme never
flashes. Clearing the key returns the site to following the system.

### Booking

Booking is the Boulevard self-booking overlay. The injector is loaded once, asynchronously, from
`src/layouts/Base.astro`, and a single delegated click handler there opens the overlay for anything
carrying `data-blvd-book`. That attribute is the only thing a new booking control needs.

```html
<a href={url(site.bookingUrl)} class="btn" data-blvd-book>Book a Visit</a>
<button type="button" class="btn" data-blvd-book>Book a Visit</button>
```

Add `data-blvd-path="/cart/menu/Contrast Therapy"` to deep-link the overlay straight at one service
or category. Boulevard generates those paths under Sharing Options in the business dashboard.

The overlay is treated as something that can fail. Booking **links** keep a real `href`, so a
blocked injector degrades to an ordinary navigation to `bookingUrl`. Booking **buttons** have
nowhere to go, so they reveal the `[data-blvd-fallback]` note on the contact page instead of dying
quietly, and they are hidden outright when JavaScript is off. Both paths land the visitor on the
phone number rather than a dead end, and both are covered by `npm run test:smoke`.

### Chiropractic booking

Chiropractic appointments are not booked through Boulevard. They are scheduled with Dr. Candy,
LLC directly in the ChiroTouch patient portal, which is `chiroBookingUrl` in `src/data/site.ts`.
The six chiropractic service pages, the chiropractic band on the services index, the practitioner
section on the about page and the booking section on the contact page all carry a
"Book an Appointment" link to it. On the chiropractic service pages it replaces the Boulevard
button, in the hero and in the closing band, so a visitor is never sent to a system that cannot
book the thing on the page.

```html
<a href={site.chiroBookingUrl} class="btn" target="_blank" rel="noopener">{cta.bookChiro}</a>
```

It is an ordinary external link: it opens in a new tab and must never carry `data-blvd-book`, or
the delegated click handler would open the overlay instead. `CtaBand` takes a `primary` prop for
the same purpose. `npm run test:smoke` checks that the link is present on each of those pages,
that clicking it leaves the overlay closed, and that recovery pages still open the overlay.

### Accessibility

Skip link, visible focus rings, keyboard
accessible navigation including the services mega menu, `aria-pressed` on the article topic
filter, and reduced-motion support throughout.

### SEO

Per-page titles, descriptions, canonical URLs and Open Graph tags. `HealthAndBeautyBusiness`
structured data sitewide, `Service` on each service page, `Article` on each post, and `FAQPage` on
the first visit page. `sitemap-index.xml` is generated at build time.

---

## Checks

All three need the built site running (`npm run build && npm run preview`) in another shell.

```bash
npm run test:a11y    # axe-core, WCAG 2.1 A + AA, every main page in both themes
npm run test:smoke   # article filter, theme toggle, booking triggers, both menus
npm run shots        # renders pages to PNG in ./shots for visual review
```

`test:a11y` currently reports clean across nine pages in light and dark. Run it after any colour
or component change, since the token pairings are tuned close to the AA threshold in places.

One caveat on `shots`: full-page captures of very long pages can drop images during stitching.
That is a Playwright artifact, not a site bug. Check a suspect section in a normal browser window
before chasing it.

---

## A note on the copy

The service descriptions and articles are written to be evidence-informed and appropriately
hedged. Claims use "may support" and "research suggests" rather than promising outcomes, and every
article carries a disclaimer pointing readers to their own healthcare provider.

**Have Dr. Ellis review all clinical and health copy before launch**, particularly the
contraindication wording in `src/data/faqs.ts` and the chiropractic service descriptions in
`src/data/services.ts`. Scope-of-practice language varies by state and the copy should match what
her licence actually permits her to claim.
