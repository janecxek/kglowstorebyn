You are taking over a finished, approved website for "KGlow Store by N", an Italian Korean-skincare shop (IT default, EN switch). Read README.md first. `reference/KGLOW.html` (IT) and `reference/KGLOW-EN.html` (EN) are the approved mockup as single files: the live site must match them pixel for pixel, in every animation and interaction. Then run the site locally (`python -m http.server 8000`) and look at it at 1440, 1024, 768, 390 and 320 px before you change anything.

Ground rules:
- Do not redesign, restyle, reorder sections or rewrite copy.
- Never invent reviews, ratings, counts, prices, discounts or claims.
- Keep every `[da confermare]` / `[to be confirmed]` label until I give you confirmed data.
- Mobile is where most sales happen. Every change must work on phones first. Test with touch taps, not mouse clicks.

Phase 1 – put it live (do this now):
1. This folder is the site root: plain static HTML/CSS/JS, no build step. Initialise a git repo, commit everything, and push it to a new private GitHub repository named `kglow-store` on my account. Then make sure the Vercel project for this repo deploys it, with framework preset "Other", no build command and the root as output. `vercel.json` already sets the cache headers.
2. SEO and sharing:
   - `<title>` and meta description in Italian;
   - Open Graph and Twitter tags with an image made from the first hero slide;
   - a favicon set and `apple-touch-icon`;
   - `lang="it"`;
   - `sitemap.xml` and `robots.txt`;
   - `OnlineStore` / `Organization` JSON-LD with the Instagram link. No ratings in the JSON-LD.
3. Italian/EU legal (e-commerce):
   - add Privacy Policy, Cookie Policy and "Termini e condizioni di vendita" pages, with the 14-day right of withdrawal ("diritto di recesso"), in IT and EN;
   - link them in the footer;
   - write clearly marked placeholders for the owners' legal data (company name, P. IVA, address, PEC). Do not make them up.
   - The site sets no tracking cookies now. If you add analytics, add a consent banner first.
4. Performance:
   - Lighthouse mobile 90+;
   - keep the hero slider's lazy loading of slides 2–4;
   - add `width`/`height` to images that lack them;
   - `preload` the first hero image and the display font;
   - keep the reel videos lazy (load on open only).
5. Accessibility: visible focus states, alt texts in both languages, keyboard and screen-reader use of the mobile menu, cart drawer, search, quiz, gallery zoom and video lightbox (focus trap, Esc to close).
6. Test everything, in IT and EN:
   - the hero slider (dots, swipe, autoplay pause), the product chip links and the search;
   - the filters and the quiz with its "add the whole routine" bundle;
   - product pages: "Abbinalo con", the instalment popover and the sticky mobile buy bar;
   - the cart with the shipping progress at 0 €, under 49 € and over 49 €, the bundle discount lines and the upsell;
   - the WhatsApp links and their prefilled messages, the reels lightbox and the mobile menu: the × stays visible after scrolling, and closing returns you to the same scroll position.
   - At 320, 375x667, 390, 430, 768, 1024 and 1440 there must be no horizontal scroll and nothing cut off.

Phase 2 – Shopify (only when I give you the store domain and a Storefront API token):
- Keep this front end, and use Shopify as the backend through the Storefront API (Cart API).
- Map each product `id` in `js/main.js` to a Shopify product handle and variant. Prices and availability come from Shopify; the current numbers are the fallback.
- "Vai al checkout" creates or updates a Shopify cart, including any automatic bundle discount configured in Shopify, and redirects to the Shopify checkout URL.
- Keep "Ordina su WhatsApp" as a second option.
- Reviews come from a Shopify reviews app (for example Judge.me); show them only when they are real.
- Do not put any secret token in the repo. Use a public Storefront token or a Vercel environment variable with a small serverless function.

When done, give me:
- the Vercel URL;
- the GitHub repo link;
- a short list of what you changed;
- the Lighthouse scores;
- the list of placeholders the client still has to fill in.
