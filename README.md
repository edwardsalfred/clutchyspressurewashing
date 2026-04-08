# Clutchy's Pressure Washing — Website

**Houston, TX | clutchyspressurewashing.com**

> "Where the only thing under pressure is dirt."

---

## Project Structure

```
Clutchy's Pressure Washing/
├── site/                          ← Website files (deploy this folder)
│   ├── index.html                 ← Homepage
│   ├── services.html              ← Services page
│   ├── gallery.html               ← Before & After gallery
│   ├── service-areas.html         ← Service areas (Houston metro)
│   ├── about.html                 ← About page
│   ├── contact.html               ← Contact / Free Quote form
│   ├── 404.html                   ← 404 error page
│   ├── css/
│   │   ├── main.css               ← Design system, layout, components
│   │   ├── animations.css         ← GSAP trigger states, CSS animations
│   │   └── responsive.css         ← Mobile breakpoints
│   ├── js/
│   │   ├── main.js                ← Nav, sliders, forms, count-up
│   │   └── animations.js          ← GSAP ScrollTrigger setup
│   └── assets/
│       ├── logo/                  ← Logo files (add favicon.svg here)
│       ├── images/                ← Before/after photos, OG image
│       └── icons/                 ← SVG service icons
├── competitive-analysis.html      ← PDF-ready competitive analysis report
├── sitemap.xml                    ← XML sitemap (update domain)
├── robots.txt                     ← Search engine directives
├── research/
│   ├── 01-client-brand.md         ← Brand extraction
│   ├── 02-competitor-analysis.md  ← Houston competitor research
│   ├── 03-build-brief.md          ← Full build brief and decisions
│   └── 04-quality-audit.md        ← Pre-launch quality checklist
└── README.md                      ← This file
```

---

## Before You Launch: Required Replacements

Search and replace these placeholders across all HTML files:

| Placeholder | Replace With |
|-------------|-------------|
| `[YOUR-PHONE-NUMBER]` | Your phone number e.g. `(713) 555-0123` |
| `[YOUR-EMAIL]` | Your email e.g. `hello@clutchyspressurewashing.com` |
| `https://clutchyspressurewashing.com` | Your actual domain |

Files to update: `index.html`, `services.html`, `gallery.html`, `service-areas.html`, `about.html`, `contact.html`, `sitemap.xml`

---

## Deployment

### Option A: Vercel (Recommended — Free)
1. Install Vercel CLI: `npm i -g vercel`
2. From the `site/` folder: `vercel`
3. Follow prompts — get a live URL in ~30 seconds
4. Connect your custom domain in Vercel dashboard

### Option B: Netlify (Free)
1. Go to [netlify.com](https://netlify.com) → New site from Git
2. Or drag-and-drop the `site/` folder onto the Netlify dashboard
3. Add your custom domain in site settings

### Option C: Traditional Hosting (GoDaddy, Bluehost, etc.)
1. Upload contents of `site/` folder to your `public_html` or `www` directory via FTP
2. Upload `sitemap.xml` and `robots.txt` to the same root level

---

## Form Setup (Quote Form)

The quote form needs an action endpoint. Choose one:

### Formspree (Free tier: 50 submissions/month)
1. Go to [formspree.io](https://formspree.io) → Create form
2. Replace `action="#"` in contact.html and index.html with:
   ```html
   action="https://formspree.io/f/YOUR-FORM-ID"
   ```

### Netlify Forms (Free if hosted on Netlify)
Add `netlify` attribute to form tags:
```html
<form class="js-quote-form" netlify name="quote">
```

### Custom Backend
Replace the form action with your API endpoint URL.

---

## Adding Real Photos

The site uses placeholder divs throughout. When you have real before/after photos:

1. Place images in `site/assets/images/`
2. Use WebP format for best performance
3. Recommended sizes:
   - Before/after pairs: 800×600px each
   - Hero background: 1920×1080px
   - OG image: 1200×630px
4. Replace placeholder divs with `<img>` tags:
   ```html
   <img src="assets/images/driveway-before.webp"
        alt="Concrete driveway before pressure washing in Katy TX"
        loading="lazy"
        width="800" height="600">
   ```

---

## 3D Hero Asset

The hero section has a clearly marked placeholder:
```html
<!-- 3D SCROLL ASSET HERE (800×600px) -->
<div class="hero__3d-placeholder">...</div>
```

**To replace:**
- Remove the `<div class="hero__3d-placeholder">` element
- Insert a `<video>` tag for a scroll-triggered video:
  ```html
  <video class="hero__video" width="800" height="600"
         autoplay muted loop playsinline
         poster="assets/images/hero-poster.jpg">
    <source src="assets/images/hero-scroll.mp4" type="video/mp4">
  </video>
  ```
- Or a `<model-viewer>` element for a 3D model

---

## Post-Launch SEO Priority List

1. **Google Business Profile** — Create/claim at business.google.com — Critical for local search
2. **Google Search Console** — Submit sitemap.xml after deployment
3. **Reviews** — After every job, send customer a direct Google review link
4. **Photos** — Add real before/after photos as you complete jobs
5. **Suburb pages** — Add individual `/pressure-washing-katy-tx.html` etc. for local keyword capture

---

## Tech Stack

- **HTML5 + CSS3 + Vanilla JS** — No framework, no build step, fully portable
- **GSAP 3.12 + ScrollTrigger** — Scroll animations (loaded from CDN)
- **Google Fonts** — Bebas Neue + Inter (loaded async)
- **No dependencies** to install or maintain

---

## Support

Questions about the website? Contact the developer or refer to:
- `research/03-build-brief.md` — All design decisions explained
- `research/04-quality-audit.md` — Pre-launch checklist
