# Kyarise Solutions website

Next.js (App Router) and JavaScript only. GSAP and ScrollTrigger drive the motion, Lenis handles smooth scrolling,
and next-themes provides light and dark modes.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Local development uses `Disallow: /` in robots.txt on purpose.

## Build and run in production

```bash
npm run build
npm start
```

## Configuration

Copy `.env.example` to `.env.local` and fill in:

- `NEXT_PUBLIC_SITE_URL`: the live address. Canonical URLs, the sitemap, JSON-LD and llms.txt all use it.
  Robots.txt only allows crawling when this is set to a non-localhost address and the build runs in production.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION`: optional verification codes.

## Where content lives

| What | File |
| --- | --- |
| Company details, navigation, social links | `data/site.js` |
| Featured case studies and earlier client work | `data/projects.js` |
| Services and their wireframe visuals | `data/services.js` (visuals in `components/ui/ServiceVisual.jsx`) |
| Process, reasons to work with us, testimonials, FAQs, technology list | `data/content.js` |
| Colours, type scale, spacing, motion tokens | `app/globals.css` (`:root` and `[data-theme="dark"]`) |
| Photo credits | `data/credits.js` (photos live in `public/images/external`) |
| Contact channels (email, WhatsApp, phone) | `components/sections/Contact.jsx` |
| Sitemap, robots, llms.txt | `app/sitemap.js`, `app/robots.js`, `app/llms.txt/route.js` |

## Motion

- `components/layout/Preloader.jsx`: short opening sequence, shown once per browser session.
- `components/animations/SmoothScroll.jsx`: Lenis, driven by the GSAP ticker.
- `components/layout/PageTransition.jsx`: curtain between pages.
- `components/sections/Services.jsx`: pinned horizontal scroll on desktop, stacked on smaller screens.
- `components/sections/Process.jsx`: pinned storytelling on desktop.
- `hooks/useGsap.js`: wraps every GSAP setup in `gsap.context` so ScrollTriggers are reverted on unmount.

All motion is skipped for visitors who request reduced motion. The custom cursor is only rendered for fine pointers.

## Notes

- Fonts are self-hosted in `public/fonts` (Instrument Serif and Hanken Grotesk). No third-party CSS, JS or font CDN is used.
- The site has no contact form. Visitors reach the team by email, WhatsApp or phone.
- Photos are downloaded from Wikimedia Commons and served from the site. Their licences and credits are in `data/credits.js`.
- The only outside requests are links the visitor chooses to follow (Instagram, GitHub, WhatsApp, the Capital Edge site).
