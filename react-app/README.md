# FS Business Hub - React (Vite) app

React conversion of the FS Business Hub single-page site
(`../site-v1/`), with exact design/content/feature parity.
The original `style.css` design is reused as
`src/styles/global.css` (dead code pruned only).

## Structure
- `src/components/` Header, Footer, FloatingButtons, LoadingScreen, Globe
- `src/sections/` Hero, SpecialOffer, FlagCarousel, Services, HowItWorks,
  VisaServices, WhyUs, Testimonials, Stats, Packages, Paperwork, Cta,
  Contact, Disclaimer
- `src/data/siteData.js` all content (services, countries, reviews, links)
- `src/hooks/useReveal.js` scroll-reveal animations
- `src/assets/` optimized WebP images
- `public/` favicon + apple-touch-icon

## Build / deploy
- `npm install && npm run build` -> `dist/`
- Vite `base: './'`, so `dist/` works under the GitHub Pages subpath
  `https://abizglobalservices.github.io/fsbusinesshub/`.
- Three.js, Font Awesome, Poppins, flag images and the NASA globe
  textures load from their CDNs, exactly as the original site did;
  Three.js is lazy-loaded when the globe section nears the viewport.
- The contact form POSTs to `contact.php` (unchanged behaviour;
  it does not run on GitHub Pages).

## Verify locally
`node tools/verify.mjs` renders the built site (served from `dist/`
under `/fsbusinesshub/`) in headless Chromium at 1920px and 390x844,
saves screenshots to `screenshots/` and asserts the parity checks.
External CDN URLs are fulfilled from a local cache in that script
because the sandbox proxy cannot be used by headless Chromium.
