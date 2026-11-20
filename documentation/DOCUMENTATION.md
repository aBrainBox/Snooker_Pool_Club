# BREAKPOINT Snooker & Pool Club — Technical Documentation (v1.0.0)

Welcome to the official documentation for the **BREAKPOINT Snooker & Pool Club** HTML5 template.

## Contents
1. [Installation Guide](#1-installation-guide)
2. [Customisation Guide](#2-customisation-guide)
3. [Page Structure & Section Map](#3-page-structure--section-map)
4. [Credits & Attribution](#4-credits--attribution)
5. [Changelog (v1.0.0)](#5-changelog-v100)
6. [Support & Help](#6-support--help)

---

## 1. Installation Guide

1. Extract the `breakpoint-snooker-club` folder.
2. Open `pages/index.html` directly in any web browser, or serve the root directory via any static HTTP host (Nginx, Apache, Netlify, Cloudflare Pages, GitHub Pages).
3. All icons (`assets/js/plugins/lucide-icons.js`), charts (`assets/js/plugins/charts-lite.js`), and 50 WebP photographs (`assets/images/`) are bundled locally—no build tools or npm packages are required.

---

## 2. Customisation Guide

- **Brand Name:** Update `window.BREAKPOINT_CONFIG` in `assets/js/main.js` and the `.brand-logo` block in the HTML header.
- **Colours:** Edit `:root` in `assets/css/style.css` (Dark Mode Hero Default) and `[data-theme="light"]` in `assets/css/dark-mode.css` ("Ivory and Baize").
- **Fonts:** Up to 3 Google Fonts (`Cormorant Garamond`, `Inter`, `Oswald`) are loaded with `display=swap`.
- **Images:** Replace any `.webp` file in `assets/images/<subfolder>/` with an image of identical filename and aspect ratio. Consult `assets/images/IMAGE-MANIFEST.md` to ensure zero duplicate usage across pages.
- **RTL & Theme Toggles:** Managed automatically by `initThemeManager()` and `initRTLManager()` in `assets/js/main.js`.

---

## 3. Page Structure & Section Map

All 36 pages inside `pages/` follow a strict **no-repeated-sections** architecture:
- **Public Pages (20):** `index.html` (Home 1), `home-2.html` (Home 2), `about.html`, `services.html`, `book-now.html`, `booking-confirmation.html`, `pricing.html`, `tournaments.html`, `tournament-details.html`, `gallery.html`, `blog.html`, `blog-single.html`, `contact.html`, `login.html`, `signup.html`, `forgot-password.html`, `404.html`, `coming-soon.html`, `terms.html`, `privacy.html`.
- **Member Dashboard (9):** `dashboard.html`, `dashboard-book-table.html`, `dashboard-my-bookings.html`, `dashboard-hours-tracker.html`, `dashboard-membership.html`, `dashboard-tournaments.html`, `dashboard-messages.html`, `dashboard-profile.html`, `dashboard-settings.html`.
- **Admin Dashboard (7):** `admin-dashboard.html`, `admin-bookings.html`, `admin-members.html`, `admin-tables.html`, `admin-tournaments.html`, `admin-reports.html`, `admin-settings.html`.

---

## 4. Credits & Attribution

- **Google Fonts:** Cormorant Garamond, Inter, Oswald (OFL-1.1).
- **Lucide Icons:** Local bundled SVG icon set in `assets/js/plugins/lucide-icons.js` (ISC License).
- **Charts Lite:** Local SVG bar and breakdown chart renderer in `assets/js/plugins/charts-lite.js` (MIT License).
- **Photography:** 50 unique local `.webp` photographs in `assets/images/` (see `assets/images/IMAGE-MANIFEST.md`).

---

## 5. Changelog (v1.0.0)

- **v1.0.0 (2026-11-20):** Initial production release. All 36 pages, 50 unique WebP photographs, 3D tilt cards, strict mobile/tablet centre alignment, dark/light themes, RTL support, and W3C/WCAG 2.1 AA compliance verified.

---

## 6. Support & Help

For help connecting backend webhooks (Stripe/Razorpay, Formspree/Netlify Forms, Google Calendar, Mailchimp/ConvertKit, Google Maps JS SDK), search for `<!-- TODO:` comments across the HTML and JS files or contact `support@breakpointclub.in`.
