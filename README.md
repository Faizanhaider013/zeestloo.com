# Zestloo — Amazon Affiliate Landing Page

A clean, modern, mobile-responsive affiliate product landing platform.
This repository contains the full source code for the Zestloo main site, articles, and the internal admin link generator tool.

---

## Architecture Overview

The system is designed to be highly dynamic without requiring a traditional backend database. 

1. **Link Generator (`admin.html`)**: 
   - Takes an Amazon product link.
   - Fetches product data (title, image, description) via the local Node.js backend (`server.js`) which proxies requests to the Rainforest API.
   - Encodes the product data into a Base64 string.
   - Generates a dynamic link (e.g., `index.html?data=...`) containing all the necessary product details. No separate HTML landing pages are created for generated links.

2. **Universal Landing Page (`index.html`)**:
   - Acts as the main landing page.
   - Parses the `?data=` URL parameter on load.
   - Dynamically decodes the Base64 product payload and renders a beautiful, premium product showcase directly on the homepage.
   - If no parameter is passed, it displays the standard Freeticle-style homepage with featured articles.

3. **Backend (`server.js`)**:
   - A lightweight Express server that handles external API requests to prevent CORS issues and protect your Rainforest API key.

---

## Quick Start

1. **Start the Backend**:
   ```bash
   npm install
   node server.js
   ```
   *(Make sure to add your Rainforest API Key inside `server.js` first!)*

2. **Use the Generator**:
   - Open `admin.html` in your browser.
   - Paste an Amazon product URL and click **Fetch & Generate Link**.
   - Copy the generated dynamic link and share it!

3. **View the Product**:
   - Open the generated link. It will automatically load the extracted product data beautifully within `index.html` while preserving your affiliate tracking.

---

## Customisation

- **Colors**: Edit CSS variables at the top of `style.css` (`:root { ... }`).
- **Articles**: Run `node generate_blogs.js` to rebuild the static long-form article pages.
- **Dynamic Link Logic**: The Base64 encoding/decoding happens at the bottom of `admin.html` and `index.html`.

## Legal

- "As an Amazon Associate, I earn from qualifying purchases." is a required disclosure.
- The Terms & Conditions section is included in the footer of every page.
- Always comply with the Amazon Associates Program Operating Agreement:
  https://affiliate-program.amazon.com/help/operating/agreement
