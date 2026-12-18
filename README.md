# KGlow Store – website (IT/EN)

Website for **KGlow Store by N**, an Italian Korean-skincare shop run by Nicole & Noemi Traniello (Instagram @kglowstorebyn, WhatsApp +39 349 111 7104). The current shop at kglowstore.it is built on Lovable; this site replaces it and will later sell through Shopify.

Italian is the default language. The IT/EN switch in the header translates everything, including prices, cart, quiz and the prefilled WhatsApp messages. It is a single-page app: products open as `#/p/<product-id>` views on the same page.

## Structure
```
index.html                 page markup (home + product-page template, cart drawer, menus, modals)
css/style.css              all styles; mobile fixes live in max-width media queries
js/main.js                 data (10 products, categories, concerns), IT/EN texts, cart, bundles,
                           instalments, smart upsell, quiz, hero slider, routing, lightbox
js/research.js             long product descriptions (IT/EN) from brand/retailer sheets
js/research-short.js       short, scannable product copy (IT/EN) shown on product pages
js/motion-kit.js           scroll reveal animations
js/lenis.min.js, lenis.css local copy of Lenis smooth scroll
fonts/                     General Sans, Switzer, Instrument Serif (local woff2, no Google requests)
img/                       product photos, hero slides, Instagram stills, customer stories (WebP)
video/                     4 Instagram reels that play inside the page (MP4)
reference/                 the approved mockup as single files (KGLOW.html IT, KGLOW-EN.html EN).
                           Open with a double click; the live site must look and behave exactly like these.
vercel.json                cache headers for Vercel
CLAUDE-PROMPT.md           the task for Claude Code
```
Run locally: `python -m http.server 8000` in this folder, then open http://127.0.0.1:8000.

## Key settings in `js/main.js`
- `SHIP_FREE = 49`: free-shipping threshold (announcement bar, product page, cart progress bar).
- `BUNDLE_PCT = 0.10`: example bundle discount used by `bundlePrice()` everywhere (routine, "Abbinalo con", quiz, cart).
- `WA`: WhatsApp number used for every "Ordina su WhatsApp" / consultation button.
- `PRODUCTS`: the 10 products with prices, images, concerns, routine step and pairings:
  mud-mask 18 €, althea-mist 20 €, pdrn-balm 22 €, body-peel 18 €, boj-eye-serum 13 €, althea-eye-roller 18 €, pdrn-eye-cream 15 €, mochi-cleanser 18 €, zero-foam 15 €, cosrx-salicylic 15 €.
- `routineSafe()`: blocks unsafe routine combinations (one retinoid per area, no retinoid plus strong acid, at most one exfoliant, no duplicate step).

## What the site does
- Full-screen hero slider with 4 slides; the "In foto" product chip changes with each slide and links to that product.
- Free shipping from 49 € shown in the top bar, on the product page (live "Ti mancano X €") and as a progress bar in the cart.
- Product grid with filters by category and skin concern, search, and a 4-step routine quiz with a safe result.
- Product pages: gallery with zoom, price with "3 rate" instalments (Scalapay/Klarna), scannable bullets, a "Da sapere" box, how-to steps, FAQ, "Abbinalo con" bundle, founder-video block, customer stories, and an empty reviews widget.
- Cart drawer: bundle discount lines, smart upsell (scored pairings, max 2), and a checkout modal placeholder (the real checkout will be Shopify).
- Instagram reels play in an on-page lightbox; nothing opens Instagram for videos.

## Placeholders – confirm with the client before launch
Everything labelled `[da confermare]` / `[to be confirmed]` on the page:
- the free-shipping threshold of 49 €;
- the example −10 % bundle discount;
- Scalapay / Klarna instalments and the payment methods;
- whether the KGlow gift bag ("shopper") comes with every order;
- the P. IVA (VAT number) in the footer;
- product sizes marked `[da verificare]` (e.g. PDRN eye cream 30 ml).

Other open points:
- The founders' story, and who appears in the mud-mask reel.
- The founder videos: one per product, which Nicole & Noemi will record; all except the mud mask are placeholders.
- Reviews: these will come from a Shopify reviews app. No reviews, ratings or counts are invented on the site.
- The hero women are AI-generated stand-ins. Replace them with real photos of the founders or customers when available.
- Checkout: this is a placeholder modal until the shop is connected to Shopify.

## Launch changes (Phase 1)
- **Domain**: canonical, Open Graph, JSON-LD, `sitemap.xml` and `robots.txt` use `https://kglowstorebyn.vercel.app`. If the site goes live on another domain, search-and-replace it in `index.html`, the legal pages, `sitemap.xml` and `robots.txt`.
- **SEO/sharing**: Italian title + description, Open Graph/Twitter tags with `img/og-kglow.jpg` (1200×630, cropped from hero slide 1), `favicon.ico/.svg`, `apple-touch-icon.png`, `site.webmanifest`, `OnlineStore` JSON-LD (no ratings), hreflang IT/EN (`?lang=en`).
- **Legal pages** (IT + EN, clean URLs on Vercel): `/termini-e-condizioni`, `/privacy`, `/cookie-policy`, `/en/terms-of-sale`, `/en/privacy`, `/en/cookie-policy`, styled by `css/legal.css`. Owner data are yellow `[… – da inserire]` placeholders; texts are drafts to be checked by a legal adviser. Footer "Assistenza" column links to them (switches with IT/EN).
- **No cookies/tracking**: only `localStorage` (`kg_cart`, `kg_bundles`, `kg_wish`, `kg_lang`). If analytics are added, add a consent banner first and update the cookie policy.
- **Performance**: scripts `defer`, first hero image preloaded (with 800w / 1600w variants), General Sans 600 preloaded, width/height on every image (`IMG_WH` in `js/main.js` for rendered ones), product-view images lazy, slider dots pre-rendered (no layout shift). Slides 2–4 and reel videos still load on demand.
- **Accessibility**: `js/a11y.js` adds focus trap + inert background + focus return for mobile menu, cart, checkout/info modals and reel lightbox; keyboard zoom on the product gallery; quiz focus follows the question; localized alt/aria texts.
- `.vercelignore` keeps `reference/`, `README.md` and `CLAUDE-PROMPT.md` off the live site.

## Deploy on Vercel
Import the GitHub repo in Vercel → Framework preset **Other**, Build command **empty** (override, none), Output directory **`.`** (root), Install command empty. `vercel.json` sets cache headers and clean URLs.
