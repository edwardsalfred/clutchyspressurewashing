# Phase 3 — Website Build Brief
**Clutchy's Pressure Washing | Houston, TX**
*April 2026 — Approved before build*

---

## Design Direction

### Color Palette
| Role | Hex | Notes |
|------|-----|-------|
| Background | `#0A0A0A` | Signature dark — unique in Houston market |
| Primary Blue | `#00AAFF` | Electric blue from logo gradient highlight |
| Deep Blue | `#0066CC` | Logo gradient base, secondary accents |
| CTA Cyan | `#00DDFF` | High-contrast call-to-action color |
| Off-White Text | `#F0F0F0` | Body text on dark backgrounds |
| Muted Text | `#8899AA` | Secondary copy, labels, captions |
| Card Background | `#111827` | Slightly lighter than bg for service cards |
| Dividers | `#1E2D40` | Subtle separators on dark bg |

### Typography
- **Headings:** Bebas Neue (Google Fonts) — bold, condensed display font, matches logo energy
- **Body:** Inter (Google Fonts) — clean, readable, modern
- **Heading sizes:** H1 clamp(3.5rem, 8vw, 7rem) | H2 clamp(2rem, 5vw, 3.5rem) | H3 1.5rem
- **Letter-spacing on headings:** 0.03em to 0.08em (condensed fonts benefit from slight tracking)

### Photography Style (Placeholder Direction)
- Before/after shots: high contrast, dirty (left) vs. pristine (right)
- Action shots: water spray in motion, high-speed photography look
- Dark background overlay on hero imagery (dark semi-transparent layer over image)
- Real job photos > stock imagery — if using stock, search "pressure washing residential driveway"
- Avoid: clip art, cartoon water graphics, generic "happy customer" stock

### Animation (GSAP + ScrollTrigger)
- Hero: Fade up + subtle scale on load (0.8s ease-out)
- Section entries: Elements "spray" in from left/right (translateX ±80px, opacity 0→1)
- Before/after sliders: Drag reveal (CSS clip-path, no JS library needed)
- Service cards: Stagger up on scroll (0.1s delay between cards)
- Numbers (review count, jobs, years): Count-up animation on enter viewport
- Parallax: Hero background moves at 0.5x scroll speed
- `prefers-reduced-motion`: All animations disabled, content visible from load

### What to AVOID
- Generic blue/white design (every competitor's trap)
- Discount-first messaging ("15% OFF" headline cheapens brand)
- Claiming "#1" without reviews to back it up
- Stock clip art icons — use SVG icons or CSS-drawn icons
- Autoplay videos (accessibility + performance issue)

---

## Site Architecture

### Pages (6)
```
index.html          — Home
services.html       — Services (full detail)
gallery.html        — Before & After Gallery
service-areas.html  — Service Areas (Houston + suburbs)
about.html          — About Clutchy's
contact.html        — Get a Free Quote / Contact
```

### Navigation
```
Logo (left)  |  Home · Services · Before & After · Service Areas · About  |  Get a Quote →  (right, CTA button)
```
Mobile: Hamburger → full-screen overlay menu

### URL Structure
- `/` — Home
- `/services` — Services
- `/gallery` — Before & After Gallery
- `/service-areas` — Service Areas
- `/about` — About
- `/contact` — Get a Free Quote

---

## Page-by-Page Breakdown

### HOME (index.html)

**Section 1: Hero**
- Full viewport height, dark background (#0A0A0A)
- Background: subtle water texture or before/after image with dark overlay
- Logo mark centered top
- Giant headline (Bebas Neue, ~7rem): "HOUSTON'S PRESSURE WASHING PROS"
- Tagline line 2: "WHERE THE ONLY THING UNDER PRESSURE IS DIRT"
- Subtext (Inter, 1.1rem): "Serving Houston and surrounding areas. Residential, commercial, roof & soft washing."
- CTA buttons: [Get a Free Quote →] [Call Now: (XXX) XXX-XXXX]
- `<!-- 3D SCROLL ASSET HERE (800×600px) — drop in scroll-triggered video or 3D model -->`

**Section 2: Trust Bar**
- Single row, dark bg slightly lighter (#111827)
- 5 icons with labels: ✓ Fully Insured · ✓ Licensed · ✓ Houston Local · ⭐ 5-Star Rated · ✓ Family-Owned

**Section 3: Services Grid**
- Section title: "WHAT WE CLEAN"
- 4 cards in 2×2 grid (or row of 4 on desktop)
- Each card: icon + service name + 1-line description + "Learn More →" link
  1. Residential Washing — Houses, driveways, patios, sidewalks
  2. Roof & Soft Washing — Low-pressure roof treatment, mold/algae removal
  3. Commercial Washing — Storefronts, parking lots, fleet vehicles
  4. Deck, Fence & Concrete — Wood restoration, hardscape, pool decks

**Section 4: Before/After Sliders**
- Section title: "THE PROOF IS IN THE PRESSURE"
- 3 interactive drag-to-compare sliders:
  1. Driveway (concrete)
  2. House siding
  3. Roof
- Note: Use placeholder images — client to replace with real before/after photos

**Section 5: Why Clutchy's**
- 3 columns:
  1. "Houston-Local" — We know the climate, the algae, the clay. We live here.
  2. "Full-Service" — One company for every exterior surface. Residential to commercial.
  3. "Soft-Wash Safe" — Roof-safe low-pressure technique for delicate surfaces.

**Section 6: Service Areas**
- Section title: "WE COVER ALL OF GREATER HOUSTON"
- Grid of suburb badges: Houston · Katy · The Woodlands · Sugar Land · Pearland · Cypress · Humble · League City · Spring · Tomball · Pasadena · Friendswood
- Link: "See all service areas →" → service-areas.html

**Section 7: Testimonials**
- 3 review cards
- Each: 5 stars + quote + name + neighborhood
- Placeholder: "[Customer Name] — Katy, TX — ★★★★★ — [Quote about service]"
- Google review badge at bottom of section

**Section 8: Final CTA**
- Dark section, full width
- Headline: "THE ONLY THING UNDER PRESSURE IS DIRT."
- Subtext: "Get your free quote in 60 seconds."
- Inline 3-field form: [Service Type ▾] [Your Address / Suburb] [Phone Number] [→ Get My Free Quote]

---

### SERVICES (services.html)

4 service sections, each with:
- Large heading + icon
- Description paragraph (2-3 sentences)
- Bullet list of surfaces/specific services
- Before/after image (placeholder)
- "Get a Quote" CTA

**Services:**
1. **Residential Pressure Washing** — Houses, driveways, sidewalks, patios, fences, gutters
2. **Roof & Soft Washing** — Asphalt shingles, tile roofs, algae/black streak removal, mold prevention
3. **Commercial Pressure Washing** — Storefronts, restaurants, office buildings, parking lots, fleet vehicles
4. **Deck, Fence & Concrete** — Wood decks, composite decks, vinyl fences, stamped concrete, pool decks

---

### GALLERY (gallery.html)

- Filter tabs: All | Driveways | Roofs | Houses | Commercial | Decks
- Grid of before/after cards (12 placeholder pairs)
- Each card: Image pair + surface type label + suburb label
- Click to enlarge lightbox (CSS-only with :target)

---

### SERVICE AREAS (service-areas.html)

- Hero: "PRESSURE WASHING HOUSTON AND SURROUNDING AREAS"
- Coverage map placeholder (static image of Houston metro)
- City cards grid (each links to an anchor section):
  Houston · Katy · The Woodlands · Sugar Land · Pearland · Cypress · Humble · League City · Spring · Tomball · Pasadena · Friendswood · Missouri City · Stafford · Conroe

Each city section:
- H2: "Pressure Washing in [City], TX"
- 1-2 sentences about the area
- CTA: "Get a Free Quote in [City]"

*Note: These suburb sections are the local SEO goldmine. Each H2 targets "[city] pressure washing" keywords.*

---

### ABOUT (about.html)

- Hero: "THE CLUTCHY'S STORY"
- Brand origin / owner story (placeholder — client to fill)
- Mission: The tagline philosophy — we apply pressure to dirt, not to you
- Team photo placeholder
- Values: Local, Insured, Reliable, Clean
- CTA: "Meet the Team" or direct to Contact

---

### CONTACT (contact.html)

- Hero: "GET YOUR FREE QUOTE"
- Full quote form:
  - Name (required)
  - Phone (required)
  - Email (optional)
  - Service type (dropdown: Residential / Commercial / Roof / Deck-Fence-Concrete)
  - Suburb/Area (text field)
  - How did you hear about us? (optional)
  - Submit button: "GET MY FREE QUOTE →"
- Note: Form action endpoint — client to configure (Formspree, Netlify Forms, or custom)
- Aside: Phone number + Email + Business hours (placeholder)
- Google Map embed placeholder

---

## Headline Options (3 tested formulas)

1. **Local + Tagline**: "Houston's Pressure Washing Pros — Where the Only Thing Under Pressure Is Dirt"
2. **Problem/Solution**: "We Put Houston Under Pressure. Your Dirt Doesn't Stand a Chance."
3. **Direct + Tagline**: "Clutchy's Cleans Houston. The Only Thing Under Pressure Is Dirt."

**Recommendation:** Option 1 — includes "Houston" (SEO), uses the tagline, and positions as "Pros."

---

## SEO Framework

### Title Tag Format
`[Page Topic] Houston TX | Clutchy's Pressure Washing`

Examples:
- Home: `Pressure Washing Houston TX | Clutchy's Pressure Washing`
- Services: `Pressure Washing Services Houston TX | Clutchy's`
- Roof: `Roof Washing Houston TX | Soft Wash Experts | Clutchy's`
- Contact: `Free Pressure Washing Quote Houston TX | Clutchy's`

### Meta Description Formula
`[Service] in Houston, TX. [Differentiator]. [CTA]. Call or get a free quote today.`

Example:
`Expert pressure washing in Houston, TX. Family-owned, fully insured. Residential, commercial, roof & soft washing. Get a free quote today.`

### Schema Markup (Every Page)
```json
{
  "@type": "LocalBusiness",
  "name": "Clutchy's Pressure Washing",
  "address": { "@type": "PostalAddress", "addressLocality": "Houston", "addressRegion": "TX" },
  "telephone": "[CLIENT PHONE]",
  "url": "[CLIENT DOMAIN]",
  "priceRange": "$$",
  "openingHours": "Mo-Sa 07:00-19:00"
}
```

---

## Conversion Playbook

### Primary Goal
Free quote form submission or inbound phone call

### Lead Capture Rules
1. "Get a Free Quote" button appears in: nav header, hero, after services section, after testimonials, in footer
2. Mobile sticky bar: [Call Now] + [Get Quote] always visible at bottom of screen
3. Form = max 3 required fields (name, phone, service type) — friction kills conversions
4. After submit: confirmation message with expected response time ("We'll call you within 2 hours")

### Social Proof Strategy
- Phase 1 (launch): 5 placeholder testimonials — client provides real ones
- Phase 2 (month 3): Google Reviews widget embedded
- Phase 3 (month 6): Before/after photos from real jobs replace all placeholders

### Trust Signal Checklist
- [ ] Fully insured badge (display insurance type if possible)
- [ ] Licensed badge (TX contractor license # if applicable)
- [ ] Family-owned badge
- [ ] Years in business
- [ ] "Houston Local" badge
- [ ] BBB accreditation (to be earned — recommend applying)
- [ ] Google reviews count + star rating

---

## Tech Specs

### Stack
- HTML5 + CSS3 + Vanilla JS
- GSAP 3 + ScrollTrigger (CDN from gsap.com)
- No frameworks — portable, fast, zero build step

### Performance Targets
- Lighthouse Performance: 90+
- Lighthouse SEO: 95+
- Lighthouse Accessibility: 90+
- All images: lazy loaded with `loading="lazy"`
- Fonts: preload critical fonts, `font-display: swap`
- GSAP: loaded async, animations use `will-change: transform`

### File Structure
```
site/
├── index.html
├── services.html
├── gallery.html
├── service-areas.html
├── about.html
├── contact.html
├── css/
│   ├── main.css          — variables, reset, typography, layout
│   ├── animations.css    — GSAP trigger classes, transition states
│   └── responsive.css    — mobile breakpoints (768px, 480px)
├── js/
│   ├── main.js           — nav, mobile menu, misc UI
│   └── animations.js     — GSAP ScrollTrigger setup
├── assets/
│   ├── logo/             — logo files (client to provide SVG)
│   ├── images/           — before/after photos (placeholders)
│   └── icons/            — SVG service icons
├── sitemap.xml
├── robots.txt
└── 404.html
```
