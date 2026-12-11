FS BUSINESS HUB - Website v2 (2026-12-09)
Fixes: hero watermark opacity .65 -> .92 with lighter overlay; package buttons width:auto so they fit centred; disclaimer shortened into a clean Important Notice card.
Built from the GM Business Hub reference, rebranded for FS Business Hub.
Same layout, sections and services structure as GM. No GM branding,
phone, email, licence, Instagram reels or credentials were copied.

WHAT WAS CHANGED
- Name: FS Business Hub everywhere (title, header, footer, disclaimer, contact)
- Logo: FS monogram from the client's JPEG, cleaned to transparent PNG
  - assets/images/fs-logo.png (black, for light backgrounds)
  - assets/images/fs-logo-white.png (white, for the dark hero watermark)
  - assets/images/logo-header.png (FS monogram + "FS BUSINESS HUB" text)
  - assets/images/favicon.png (64x64)
- Colours: GM blue (#004aad etc.) replaced with black / dark grey to match
  the FS logo. Gold accent #f7b731 kept. Green check icons kept.
- Loading screen now spells FS BUSINESS HUB.
- Instagram: GM's 5 reels REMOVED. Latest Updates section is a placeholder
  until the client's own reel links are provided.
- Social links assumed from the name: facebook.com/fsbusinesshub and
  instagram.com/fsbusinesshub - confirm or correct them.
- Email assumed: info@fsbusinesshub.com - confirm the domain.

PLACEHOLDERS - MUST BE REPLACED BEFORE GOING LIVE
1. Phone / WhatsApp: +971 00 000 0000 (wa.me/971000000000) - 26 links.
   Send the real number and I will replace all 26 in one pass.
2. Office address: "[Office address to be confirmed], Dubai, UAE"
3. Licence No: "[Licence No. to be confirmed]" in the disclaimer.
4. Stats: 10+ years / 5,000+ clients / 100% - these are GM's numbers,
   carried over as structure only. Send the client's real numbers.
5. Services, visa prices (Albania AED 850 etc.) and packages (Business
   Setup from AED 12k etc.) are GM's structure, carried over. Confirm
   or send the client's own list and prices.
6. Special Offer for Indian Citizens: kept with FS name, confirm if
   the client wants this offer at all.
7. contact.php: SMTP password is EMPTY (GM's password was NOT copied).
   The form will not send email until the client's own email password
   is set in contact.php.
8. ai-nav.php: Gemini API key is EMPTY (GM's key was NOT copied).
   The AI Guide widget is also not loaded in index.html, same as GM.
   Provide a key only if the client wants the AI widget.

FILES
- index.html (single page, all sections)
- contact.php (contact form handler)
- ai-nav.php + assets/js/ai-nav.js (AI widget backend, inactive)
- assets/css/style.css, assets/js/script.js
- assets/images/ (FS logos + generic Dubai/service photos from GM)

UPLOAD: upload the contents of this folder to public_html, same as GM.


v3 (2026-12-09) - Animations and UI:
1. Scroll reveal on every section (fs-animations.js)
2. Stats counter on data-count numbers
3. Interactive 3D globe in Visa section (Three.js 0.152.2 CDN, lazy, pauses off-screen, drag on mobile)
4. How It Works 3-step timeline (Apply, Documents, Approval)
5. Testimonials slider at #testimonials - SAMPLE reviews only, replace with real ones
6. Service card hover lift + image zoom
7. Shrinking header + gold scroll progress bar
Note: GitHub Pages is static only, contact.php and ai-nav.php do not run there.

v3.1 (2026-12-10) - photorealistic globe: the wireframe globe is replaced
with a real Earth photo texture (NASA Blue Marble, public domain, via
unpkg three-globe), plus cloud layer, bump/topology, ocean shine and a
blue atmosphere glow. Gold markers for the 8 visa countries and the white
UAE marker stay exactly as before, on top of the photo globe. If the
texture ever fails to load, the globe falls back to the wireframe look
instead of going blank. eChalk's own files/code were NOT copied (their
site forbids it); only the same NASA source imagery they credit is used.

v3.2 (2026-12-10) - View All Countries fix: the link pointed to #contact
(the footer), so it jumped to the bottom of the page. It now points to
#visa-grid, the full country list below the globe. Added scroll-margin
so anchor jumps land below the fixed header, plus smooth scrolling.

v3.5 (2026-12-10) - Golden Visa / Golden Permit removed completely at
Sardar's request: hero slide + dot, services slider card, Popular
Packages card, testimonial (replaced with a Business Setup sample),
contact-form dropdown option, and the Special Offer mention. Hero now
has 3 slides, services slider 6 cards, packages 2 cards.

Cache-busting rule (2026-12-10, Sardar's instruction): EVERY update gets
one new version stamp on ALL local assets (CSS, JS, images) plus a
unique live link with the same stamp, e.g.
https://abizglobalservices.github.io/fsbusinesshub/?v=35
so no browser or CDN ever serves the previous cached copy. Current
stamp: v35 (Golden Visa removal, v3.5).

v3.6 (2026-12-10) - Floating buttons on mobile moved fully to the right
edge (right:12px, bottom:20px, right-aligned stack) instead of sitting
40px in from the edge. Stamp v36.

v3.8 (2026-12-10) - REAL client details received from Sardar (WhatsApp):
WhatsApp/phone +971 50 596 2361 (all 23 wa.me links), licence 9854626,
email Shanawargondal53@gmail.com, office Al Muteena, Deira, Dubai, UAE,
business hours Always Open (24/7). Footer GM address (17 A St, Al
Khabaisi) also replaced with the client's address. Stamp v38.
Note: contact.php now sends to the client's Gmail, but SMTP password
is still empty, so the form still will not send email until the
client's email credentials are set on PHP hosting.

v3.9 (2026-12-11, Sardar voice-call changes) - Visa card sub-text
("Tourist & Business") darkened from #b2bec3 to #3d3d3d on all 8 cards;
Latest Updates / Instagram reels placeholder section deleted (client
Instagram page not made yet); mobile fit-to-screen fixes (logo capped
at 62vw, overflow-x hidden, single-column packages/footer, smaller
headings); footer credit "Design and Developed by Abiz Global
Services" linking to abizglobalservices.com. Stamp v39. Reviews
section untouched (hold, Sardar decision pending).

v3.10 (2026-12-11, Sardar decision) - Testimonials: SAMPLE labelling and
"Sample Client" names removed. Draft review lines kept/written with
service + city attribution only (Business Setup Client, Dubai;
Freelance Permit Client, Dubai; UAE Visa Client, Sharjah), NO invented
personal names. Replace with the client's real reviews when they
arrive. Stamp v40.

v3.11 (2026-12-11) - Mobile menu gap fix: menu was top:80px while the
header shrinks to 64px on scroll, leaving a 16px gap (reproduced at
390x844 before fixing). Menu now top:100%, always flush under the
header. Stamp v41.
