# BREAKPOINT Snooker & Pool Club — Luxury Multi-Page HTML5 Template

**BREAKPOINT Snooker & Pool Club** is a complete, multi-page HTML5, CSS3, and vanilla ES6+ JavaScript website and booking/membership system designed with a **luxury private-club aesthetic** (dim, moody cue-room lighting, championship Strachan baize greens, warm burnished brass trim, oxblood leather pockets, and chalk ivory).

Ready to open directly in any modern browser via [`pages/index.html`](pages/index.html) (or the root [`index.html`](index.html) redirect) with **zero build step** and **zero external CDN scripts**.

---

## 1. Installation Guide (Step-by-Step)

1. **Unpack or Clone Repository:**
   Place the project folder on your workstation or web server.
2. **Open Directly in Browser (Zero Build Step):**
   Double-click `pages/index.html` (or `index.html` in the root directory) to launch immediately in Chrome, Firefox, Safari, or Edge.
3. **Local Development Server (Optional):**
   ```bash
   python -m http.server 8080
   # Visit http://localhost:8080/pages/index.html
   ```
4. **Production Deployment (Netlify / Vercel / Apache / Nginx / cPanel):**
   Upload the entire root directory (`index.html`, `robots.txt`, `sitemap.xml`, `assets/`, `pages/`, `documentation/`). To use minified production bundles, point `<link>` and `<script>` tags to `style.min.css`, `main.min.js`, and `dashboard.min.js`.

---

## 2. Customisation Guide

### A. Brand Name & Tariffs (Single-Point Customisation)
- **JavaScript Config:** Open [`assets/js/main.js`](assets/js/main.js) and edit `window.BREAKPOINT_CONFIG` at the top of the file to update the club name (`brandShort`, `brandFull`), currency symbol (`₹`), and default table hourly tariffs.
- **HTML Header Logo:** Search for `<!-- TODO: customise club brand name & monogram here -->` inside the header `.brand-logo` component to replace the `147` monogram and `BREAKPOINT` text.

### B. Colours & Theme Tokens (`:root`)
All colours live exclusively as CSS Custom Properties at the top of [`assets/css/style.css`](assets/css/style.css) and [`assets/css/dark-mode.css`](assets/css/dark-mode.css). No colours are hardcoded in component styles:
| CSS Variable | Dark Mode (Hero Default) | Light Mode ("Ivory & Baize") | Inspiration |
|---|---|---|---|
| `--baize-900` / `--baize-700` / `--baize-500` | `#04140D` / `#0B3B26` / `#14764A` | `#E9F2EC` / `#BFD9C9` / `#14764A` | West of England Strachan snooker baize |
| `--brass-500` / `--brass-300` | `#C9A24A` / `#E6C879` | `#A8812F` / `#C9A24A` | Burnished brass pocket plates & trophies |
| `--oxblood-600` | `#7A1426` | `#8E1B30` | Crimson snooker reds & saddle leather |
| `--ivory-100` | `#F5EFE0` | `#1A1A17` | Phenolic cue ball & master chalk |
| `--charcoal-900` | `#0B0D0C` | `#F7F5EE` | Mahogany cabinet shadow / Ivory surface |
| `--neon-accent` | `#2DFFA0` | `#0E9F63` | Live table availability indicator |

### C. Typography (Max 3 Google Fonts)
Defined in `:root` in [`assets/css/style.css`](assets/css/style.css):
- `--font-display`: `'Cormorant Garamond', Georgia, serif` (Headings & editorial titles)
- `--font-sans`: `'Inter', -apple-system, sans-serif` (Body copy, forms, tables)
- `--font-sport`: `'Oswald', Impact, sans-serif` (Scoreboards, eyebrow tags, rates, counters)

### D. Images & Zero-Duplication Manifest
All 50 photographic `.webp` images live locally inside [`assets/images/`](assets/images/) organised into `home/`, `tables/`, `about/`, `team/`, `gallery/`, `blog/`, `tournaments/`, `auth/`, and `dashboard/`. See [`assets/images/IMAGE-MANIFEST.md`](assets/images/IMAGE-MANIFEST.md) for exact dimensions and page slots.

### E. Dark/Light Theme & RTL Support
- **Theme:** Automatically detects `prefers-color-scheme` on first load and persists user choice in `localStorage.getItem('bp_theme')`.
- **RTL (Arabic/Hebrew):** Clicking the `RTL` button in the header toggles `<html dir="rtl">`, activating [`assets/css/rtl.css`](assets/css/rtl.css) and persisting in `localStorage.getItem('bp_dir')`.

---

## 3. Page Structure & Strict Section Map (36 Pages + Root Redirect)

Every section layout appears on **one page only** (zero repeated sections across pages):

### Public Pages (20 Pages)
1. [`pages/index.html`](pages/index.html) — **Home 1 ("Cinematic Club Night")**: Hero Model A (full-screen overhead Ken Burns table + light-beam sweep + live table availability chip), live-frames ticker strip, "Meet the tables" 3D tilt showcase, "The BREAKPOINT standard" cards, "Book in 4 steps" stepper, animated stats counters, membership teaser, next-tournament spotlight with live countdown, patron testimonials slider, closing CTA band.
2. [`pages/home-2.html`](pages/home-2.html) — **Home 2 ("Editorial Split-Screen Club")**: Hero Model B (diagonal split hero + parallax stack of 3 angled photos + interactive mouse-reactive CSS-3D snooker ball rack), horizontal-scroll "A night at the club" timeline (5 PM to 2 AM), bento-grid amenities, live occupancy gauge + opening hours, resident-coach Arvind Mehta spotlight, top-5 league leaderboard preview, private-events & corporate-hire cards, club rules & etiquette strip, digital member-perks showcase, newsletter signup.
3. [`pages/about.html`](pages/about.html) — **About**: Club story timeline (2014–2026), mission & 3 pillars, team profiles (Founder, WPBSA Head Referee, Coaching Director, Hospitality Director), awards & BSFI/MSBA affiliations wall, behind-the-cues Strachan cloth craftsmanship.
4. [`pages/services.html`](pages/services.html) — **Tables & Services**: 5 detailed table specs (12ft Star, 10ft Heritage, 9ft Diamond, 7ft Supreme, Sovereign VIP), WPBSA coaching programs, equipment & pro-shop workshop, private events & film hire, artisanal café & bar menu highlights, weekly corporate & league nights, interactive ₹ Service Rate Calculator, custom inquiry form with file upload.
5. [`pages/book-now.html`](pages/book-now.html) — **Book Now**: 7-step public booking wizard (1 Game type, 2 Date, 3 Time slot, 4 Interactive visual floor-plan map, 5 Players & add-ons, 6 Details & payment placeholder, 7 Confirm) + sticky live reservation summary.
6. [`pages/booking-confirmation.html`](pages/booking-confirmation.html) — **Booking Confirmation**: Hydrated reservation summary, QR gate pass block, calendar integration actions, pre-frame checklist & cancellation policy.
7. [`pages/pricing.html`](pages/pricing.html) — **Pricing**: Hourly table rate matrix (off-peak, prime, weekend, member rate), monthly/yearly membership toggle (Casual, Regular, Pro Century, Sovereign VIP), feature comparison table, prepaid hour-bundle wallets, add-ons price list, pricing FAQ accordion.
8. [`pages/tournaments.html`](pages/tournaments.html) — **Tournaments**: Featured Bombay Gold Cup card with ₹3,50,000 prize-pool breakdown, filterable upcoming events, Monsoon Masters knockout bracket visual, past winners Hall of Fame table, WPBSA format & rules accordion, player registration form.
9. [`pages/tournament-details.html`](pages/tournament-details.html) — **Tournament Details**: 6-day session schedule & draw, registered top seeds roster, referees & official sponsors, entry CTA & share triggers.
10. [`pages/gallery.html`](pages/gallery.html) — **Gallery**: Filterable photography archive (Tables, Tournaments, Lounge, Events, Members) + 240fps atmosphere reel frame + keyboard-accessible Lightbox modal.
11. [`pages/blog.html`](pages/blog.html) & [`pages/blog-single.html`](pages/blog-single.html) — **The Baize Journal**: Featured biomechanics post, category filters, live search, article grid, and single article reader with Table of Contents, author box, and comment form.
12. [`pages/contact.html`](pages/contact.html) — **Contact**: Direct concierge lines, Formspree/Netlify-compatible contact form, styled Google Maps API placeholder, and valet parking & directions guide.
13. [`pages/login.html`](pages/login.html), [`pages/signup.html`](pages/signup.html), [`pages/forgot-password.html`](pages/forgot-password.html) — **Member Auth Portal**: Split-screen photography & validated forms with show/hide passkey, remember me, membership ID field, and demo dashboard redirect.
14. [`pages/404.html`](pages/404.html), [`pages/coming-soon.html`](pages/coming-soon.html), [`pages/terms.html`](pages/terms.html), [`pages/privacy.html`](pages/privacy.html) — **Utility Pages**: Custom "Scratched on the Break!" 404 page, Bandra West Heritage Wing launch countdown, Terms of Service, and Privacy Policy.

### Member Dashboard (9 Pages)
- [`pages/dashboard.html`](pages/dashboard.html) (Overview with Hours Remaining Conic Ring), [`pages/dashboard-book-table.html`](pages/dashboard-book-table.html) (Interactive Floor Plan & Modal), [`pages/dashboard-my-bookings.html`](pages/dashboard-my-bookings.html) (Filterable Tabs & Cancel/Reschedule), [`pages/dashboard-hours-tracker.html`](pages/dashboard-hours-tracker.html) (Weekly/Monthly SVG Charts & Goal Setter), [`pages/dashboard-membership.html`](pages/dashboard-membership.html) (Upgrade, Freeze Toggle, Referral Copy & GST Invoices), [`pages/dashboard-tournaments.html`](pages/dashboard-tournaments.html), [`pages/dashboard-messages.html`](pages/dashboard-messages.html), [`pages/dashboard-profile.html`](pages/dashboard-profile.html), [`pages/dashboard-settings.html`](pages/dashboard-settings.html).

### Admin Dashboard (7 Pages)
- [`pages/admin-dashboard.html`](pages/admin-dashboard.html) (Floor Telemetry & KPIs), [`pages/admin-bookings.html`](pages/admin-bookings.html) (Approve & Light Table), [`pages/admin-members.html`](pages/admin-members.html) (Patron & Locker Roster), [`pages/admin-tables.html`](pages/admin-tables.html) (Live Status Cycler & Slate Thermostats), [`pages/admin-tournaments.html`](pages/admin-tournaments.html) (Draw & Honours Board Logger), [`pages/admin-reports.html`](pages/admin-reports.html) (Revenue & Department Charts), [`pages/admin-settings.html`](pages/admin-settings.html).

---

## 4. Credits & Licences

- **Typography:** Google Fonts (`Cormorant Garamond`, `Inter`, `Oswald`) — Open Font License (OFL).
- **Icons:** Bundled local SVG paths adapted from Lucide Icons (`assets/js/plugins/lucide-icons.js`) — ISC License.
- **Charts:** Custom local lightweight SVG chart engine (`assets/js/plugins/charts-lite.js`) — MIT License.
- **Photography:** 50 bespoke optical darkroom & raytraced `.webp` photographs generated locally in `assets/images/` (documented in `assets/images/IMAGE-MANIFEST.md`).

---

## 5. Changelog

- **v1.0.0 (2026-11-20):** Initial release featuring 36 pages in `pages/`, root redirect, dark/light themes, full RTL support, 3D tilt cards, 7-step floor-plan booking engine, member hours tracker, admin console, and 50 unique local WebP photographs.

---

## 6. Support

For technical customisation assistance, integration hooks (Stripe/Razorpay, Google Calendar, Formspree, Mailchimp), or template updates, please consult [`documentation/index.html`](documentation/index.html) or contact the template engineering desk at `support@breakpointclub.in`.
