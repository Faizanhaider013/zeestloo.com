# AffiliLink — Amazon Affiliate Landing Page

A clean, modern, mobile-responsive affiliate product landing page.
No framework. No build step. Just open `index.html` in a browser.

---

## Files

| File        | Purpose                                      |
|-------------|----------------------------------------------|
| index.html  | Page structure and markup                    |
| style.css   | All styling — responsive, light/dark-ready   |
| app.js      | Logic: URL parsing, affiliate tag, rendering |
| README.md   | This file                                    |

---

## Quick Start

1. Open `index.html` in any browser — it works immediately offline.
2. Paste an Amazon product URL and click **Generate**.
3. Or click one of the demo chips (AirPods Pro, Kindle, Echo Dot).

---

## Setup Your Affiliate Tag

Open `app.js` and update line 14:

```js
const AFFILIATE_TAG = 'yourtag-20'; // ← replace with your Associates tag
```

Your tag will be injected into every outgoing Amazon link automatically.

---

## Add Real Product Data (Production)

This demo uses mock data. To use live product data:

1. Sign up for the **Amazon Product Advertising API (PA-API 5.0)**:
   https://webservices.amazon.com/paapi5/documentation/

2. Replace the `fetchProduct()` function in `app.js` with a PA-API call.
   The API returns: title, images, price, description, features, ratings.

3. Since PA-API requires a signed server-side request (AWS credentials),
   you'll need a small backend (Node.js, Python, etc.) to proxy the request.
   Example Node.js wrapper: https://github.com/jorgegomez100/paapi5-nodejs-sdk

> ⚠️ Direct Amazon scraping violates Amazon's Terms of Service.
> Always use the official PA-API for live data.

---

## Deploying

Since it's plain HTML/CSS/JS, you can host it anywhere:

- **GitHub Pages** — push files, enable Pages in repo settings
- **Netlify** — drag and drop the folder at netlify.com/drop
- **Vercel** — `vercel --prod` from the folder
- **Any static host** — upload the 3 files to any web server

---

## Customisation

- **Colors**: edit CSS variables at the top of `style.css` (`:root { ... }`)
- **Font**: swap the Google Fonts import in `index.html`
- **CTA button text**: change "View on Amazon" in `index.html` line ~78
- **Disclaimer text**: edit the footer section in `index.html`
- **Add products to demo**: add entries to `MOCK_PRODUCTS` in `app.js`

---

## Legal

- "As an Amazon Associate, I earn from qualifying purchases." is required disclosure.
- The Terms & Conditions section is included in the footer.
- Always comply with Amazon Associates Program Operating Agreement:
  https://affiliate-program.amazon.com/help/operating/agreement
