# Digital Websynation — Production Architecture

This is your original single-page project (Home page: Hero, Services, Process,
Pricing, Why Us, Contact, FAQ, Testimonials, Header, Footer) refactored into a
scalable, multi-page, component-based structure. **Visually it is pixel-identical
to what you provided** — every color, spacing value, font size, animation
timing, and breakpoint was carried over as-is. Only the *organization* of the
code changed.

## What changed and why

| Before | After |
|---|---|
| One giant HTML file with header/footer HTML pasted inline twice | `components/header.html` + `components/footer.html`, loaded once via `fetch()` and injected into every page |
| One giant CSS file (~2,700 lines), fonts/resets imported 3 times | 17 focused files: `variables.css`, `fonts.css`, `reset.css`, `common.css`, `buttons.css`, `cards.css`, `animations.css`, `header.css`, `footer.css`, `home.css`, `responsive.css`, plus a page-specific file per page |
| Every color hardcoded as hex (`#cc0000`, `#111111`, ...) | ~70 named CSS custom properties in `variables.css` — change a color once, it updates everywhere |
| No shared button/card system | Every `.btn-*` class lives in `buttons.css`; every `.service-card` / `.price-card` / `.tm-card` / etc. lives in `cards.css` |
| Accordion JS wasn't wired up anywhere | `js/accordion.js` (your exact script) now runs on every page automatically |
| No mobile menu logic outside the header's own inline `<script>` | `js/common.js` handles the mobile nav, active-link highlighting, and smooth scroll globally |

## Folder structure

```
project/
├── index.html              Home page (fully built — all your sections)
├── about.html               Scaffolded, ready for content
├── services.html            Scaffolded, ready for content
├── portfolio.html           Scaffolded, ready for content
├── pricing.html             Scaffolded, ready for content
├── contact.html             Scaffolded, ready for content
├── faq.html                 Scaffolded, ready for content
├── blog.html                Scaffolded, ready for content
│
├── components/
│   ├── header.html          Single source of truth for the header
│   └── footer.html          Single source of truth for the footer
│
├── css/
│   ├── variables.css        Colors, radii, shadows, transitions, spacing, z-index
│   ├── fonts.css            Font imports (Poppins + Playfair Display) + type scale
│   ├── reset.css            Universal reset (was duplicated 3x — now once)
│   ├── common.css           Cross-page utility classes (.text-red, .container, etc.)
│   ├── buttons.css          Every .btn-* / .cta-btn style, in one place
│   ├── cards.css            Every card component style, in one place
│   ├── animations.css       Scroll-reveal system (.fade-up etc.) — opt-in, unused by default
│   ├── header.css           Header layout + mobile drawer + responsive
│   ├── footer.css           Footer layout + responsive
│   ├── home.css             Home-page-only section layout (hero → testimonials)
│   ├── responsive.css       Global responsive helpers + breakpoint reference
│   └── about.css / services.css / portfolio.css / pricing.css / faq.css /
│       contact.css / blog.css   Page-specific stylesheets (currently empty
│       scaffolds — see note below)
│
├── js/
│   ├── component-loader.js  Fetches header.html/footer.html into every page
│   ├── common.js            Mobile nav, active nav link, smooth scroll
│   ├── animation.js         IntersectionObserver engine for animations.css
│   ├── accordion.js         Your FAQ accordion script, wired to run everywhere
│   ├── slider.js             Reserved for a future carousel/slider
│   └── home.js / about.js / services.js / pricing.js / contact.js /
│       faq.js / portfolio.js / blog.js   Per-page entry points (currently empty)
│
├── assets/
│   ├── images/    ← add your real image assets here (see images/README.txt)
│   ├── icons/
│   ├── logos/
│   └── fonts/
│
└── vendor/        FontAwesome is still CDN-loaded (unchanged); see vendor/README.txt
```

## Important, honest notes (please read)

1. **Only the Home page had real content.** The material you gave me (the big
   pasted HTML/CSS file, plus the 9 screenshots) is entirely the *Home page*:
   Hero, Services, Process, Pricing, Why Us, Contact, FAQ, and Testimonials
   sections, plus the Header and Footer. There was no independent content for
   About, Services, Portfolio, Pricing, Contact, FAQ, or Blog as *separate
   pages* — the images and code you shared are that same content rendered as
   sections of one Home page. So:
   - `index.html` is fully built out, exactly matching your design.
   - `about.html`, `services.html`, `portfolio.html`, `pricing.html`,
     `contact.html`, `faq.html`, and `blog.html` are real, working pages
     (header/footer load correctly, all stylesheets/scripts are wired up)
     but only contain a placeholder intro block using your existing button/
     badge styles, plus a note about what to add. When you have real content
     for these pages, build them the same way Home was built: reuse
     `cards.css` / `buttons.css`, and put only the new layout rules in that
     page's own CSS file (e.g. `css/pricing.css`).

2. **The uploaded screenshots (Hero.png, Services.png, etc.) are full-page
   renders, not raw image assets.** They include the header/text baked into
   the picture, so they can't be dropped into `assets/images/` as-is. The
   `<img src="assets/images/hero.png">` in `index.html` is wired up and ready
   — just add your actual hero photo/graphic there (see
   `assets/images/README.txt`).

3. **`brands` / `cta` / `newsletter` / `consultation` were not turned into
   shared components.** Your design has several different partner-logo bars
   and CTA bars (bottom of Hero, bottom of Why Us, the Testimonials strip,
   bottom of Services, bottom of Process) — each one is styled differently
   for its section. Forcing them into one shared component would have
   changed how at least some of them look, which conflicted with "look
   exactly the same." `component-loader.js` is already written generically
   (see the comment inside it) — if you later design one consistent
   brands/CTA block, drop it in `components/` and add one line to the loader.

4. **Colors: ~95% variableized, a few kept as literal `rgba()`.** Every solid
   hex color in the project now comes from `variables.css`. A handful of
   *translucent* shadow values (e.g. `rgba(204, 0, 0, 0.2)` on the process
   step badge) were intentionally left as literal `rgba()` rather than forced
   into new opacity-variant variables — turning every one-off shadow alpha
   into its own token would have added dozens of narrow, single-use variables
   for no real reusability benefit. All of the shadows people actually reuse
   (`--shadow-card`, `--shadow-bar`, `--shadow-header`, etc.) are in
   `variables.css`.

5. **Button/card classes were moved, not merged.** `buttons.css` and
   `cards.css` contain every button/card style *verbatim*, just relocated out
   of the old per-section CSS blocks. I deliberately did **not** collapse
   e.g. `.btn-price-outline` and `.btn-faq-contact` into one shared
   `.btn-outline` class, even though they're visually similar — a couple of
   them differ by a pixel or two in padding/font-size, and merging them
   risked a "not exactly the same" regression somewhere. If you want that
   next level of de-duplication, it's a safe follow-up now that everything
   is already organized by category.

## How to run it

No build step — it's static HTML/CSS/JS. Because `component-loader.js` uses
`fetch()` to load `components/header.html` and `components/footer.html`,
opening `index.html` directly via `file://` **will not work** in most browsers
(fetch is blocked for local files by CORS policy). Serve the folder locally
instead, for example:

```bash
# Python 3
cd project
python3 -m http.server 8000
# then open http://localhost:8000
```

or use any static server (VS Code's "Live Server" extension, `npx serve`, etc.)

## Accordion, mobile nav, and scroll animations

- **Accordion** — `js/accordion.js` is your script, unchanged, now loaded on
  every page. It works on any `.accordion-item` / `.accordion-header` pair.
- **Mobile nav** — `js/common.js` listens for a `components:loaded` event
  fired by `component-loader.js` once the header is injected, then wires up
  the hamburger toggle exactly as your original inline `<script>` did.
- **Scroll animations** — `css/animations.css` + `js/animation.js` implement
  the `.fade-up` / `.fade-left` / `.fade-right` / `.zoom-in` system the brief
  asked for, using `IntersectionObserver`. **No existing element uses these
  classes**, so nothing animates differently than before — add a class to an
  element whenever you want it to reveal on scroll.
