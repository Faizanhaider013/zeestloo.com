/**
 * AffiliLink — Affiliate Landing Page JavaScript
 * -----------------------------------------------
 * - Extracts ASIN from Amazon URLs
 * - Injects affiliate tag into outbound links
 * - Simulates product data fetch (replace with PA-API call in production)
 * - Renders a full product card with rating, pricing, features, and CTA
 */

// ============================================================
// CONFIGURATION — Update this with your actual affiliate tag
// ============================================================
const AFFILIATE_TAG = 'myaffiliatetag-20';

// ============================================================
// MOCK PRODUCT DATABASE
// In production, replace fetchProduct() with a real call to
// Amazon's Product Advertising API (PA-API 5.0):
// https://webservices.amazon.com/paapi5/documentation/
// ============================================================
const MOCK_PRODUCTS = {
  'B0CHWRXH8B': {
    asin: 'B0CHWRXH8B',
    category: 'Electronics · Headphones',
    title: 'Apple AirPods Pro (2nd Generation) with MagSafe Case (USB-C)',
    description: 'The most powerful AirPods Pro ever. With up to 2× more Active Noise Cancellation than before, Adaptive Audio that seamlessly transitions between ANC and Transparency modes, and Conversation Awareness for natural conversations without removing your earbuds.',
    features: [
      'Up to 2× more Active Noise Cancellation vs. previous generation',
      'Adaptive Audio with seamless Transparency mode blending',
      '30-hour total battery life with MagSafe charging case',
      'USB-C MagSafe case — compatible with Apple Watch chargers',
      'IP54 water and dust resistance on buds and case',
    ],
    price: '$189.99',
    originalPrice: '$249.00',
    savings: 'Save $59.01 (24%)',
    rating: 4.7,
    reviews: 142318,
    prime: true,
    image: 'https://m.media-amazon.com/images/I/51Hd5LdFkRL._AC_SY500_.jpg',
  },
  'B08KTZ8249': {
    asin: 'B08KTZ8249',
    category: 'Electronics · E-readers',
    title: 'Kindle Paperwhite (16 GB) — Aglaonema Green — With Ads',
    description: 'The thinnest, lightest Kindle Paperwhite ever — with a crisp 7" glare-free display, adjustable warm light, and weeks of battery life. Drop it in the pool, the bath, or the ocean — it\'s fully waterproof.',
    features: [
      '7" glare-free 300 ppi Paperwhite display',
      'Adjustable warm light — read comfortably day or night',
      'Up to 10 weeks of battery on a single charge',
      'IPX8 waterproof — safe in up to 2 metres of water',
      '16 GB storage — thousands of books in your pocket',
    ],
    price: '$139.99',
    originalPrice: '$159.99',
    savings: 'Save $20.00 (13%)',
    rating: 4.6,
    reviews: 87412,
    prime: true,
    image: 'https://m.media-amazon.com/images/I/71xLP8JQNKL._AC_SY500_.jpg',
  },
  'B09B8V1LZ3': {
    asin: 'B09B8V1LZ3',
    category: 'Smart Home · Smart Speakers',
    title: 'Echo Dot (5th Gen, 2022 release) — With bigger vibrant sound and motion detection',
    description: 'Our best-sounding Echo Dot ever — with a bigger speaker for richer bass and cleaner highs. The built-in motion sensor can detect when someone enters the room and automatically trigger your smart home routines.',
    features: [
      'Improved speaker with deeper, richer bass response',
      'Built-in motion detection for automatic routines',
      'Alexa built-in — ask questions, play music, control smart home',
      'Temperature sensor for climate-aware automations',
      'Works with Alexa Guard for home security while away',
    ],
    price: '$34.99',
    originalPrice: '$49.99',
    savings: 'Save $15.00 (30%)',
    rating: 4.8,
    reviews: 312940,
    prime: true,
    image: 'https://m.media-amazon.com/images/I/71xvKe7TOHL._AC_SY500_.jpg',
  },
};

// ============================================================
// STATE
// ============================================================
let currentAffiliateUrl = '';

// ============================================================
// UTILITY — Extract ASIN from Amazon URL
// Handles formats like:
//   amazon.com/dp/B0CHWRXH8B
//   amazon.com/gp/product/B0CHWRXH8B
//   amazon.com/.../?asin=B0CHWRXH8B
// ============================================================
function extractASIN(url) {
  const patterns = [
    /\/dp\/([A-Z0-9]{10})/i,
    /\/gp\/product\/([A-Z0-9]{10})/i,
    /[?&]asin=([A-Z0-9]{10})/i,
  ];
  for (const re of patterns) {
    const m = url.match(re);
    if (m) return m[1].toUpperCase();
  }
  return null;
}

// ============================================================
// UTILITY — Inject affiliate tag into URL
// ============================================================
function injectTag(url, tag) {
  try {
    const u = new URL(url);
    u.searchParams.set('tag', tag);
    return u.toString();
  } catch {
    const sep = url.includes('?') ? '&' : '?';
    return `${url}${sep}tag=${tag}`;
  }
}

// ============================================================
// UTILITY — Build star string from numeric rating
// ============================================================
function buildStars(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return '★'.repeat(full) + (half ? '⯨' : '') + '☆'.repeat(empty);
}

// ============================================================
// LOAD DEMO — called by demo chip buttons
// ============================================================
function loadDemo(key) {
  const asinMap = { airpods: 'B0CHWRXH8B', kindle: 'B08KTZ8249', echo: 'B09B8V1LZ3' };
  const asin = asinMap[key];
  if (!asin) return;
  const url = `https://www.amazon.com/dp/${asin}/?tag=${AFFILIATE_TAG}`;
  document.getElementById('urlInput').value = url;
  generateCard();
}

// ============================================================
// GENERATE CARD — main entry point
// ============================================================
function generateCard() {
  const input = document.getElementById('urlInput');
  const url   = input.value.trim();
  const errEl = document.getElementById('errorMsg');
  errEl.style.display = 'none';

  // Basic validation
  if (!url || !/amazon\./i.test(url)) {
    errEl.style.display = 'block';
    input.focus();
    return;
  }

  // Extract ASIN
  const asin = extractASIN(url);

  // Build affiliate URL (preserve existing tag if present, or inject ours)
  const affiliateUrl = injectTag(url, AFFILIATE_TAG);
  currentAffiliateUrl = affiliateUrl;

  // Show loading
  setUIState('loading');

  // Simulate async fetch (1.2–1.8s delay)
  const delay = 1200 + Math.random() * 600;
  setTimeout(() => {
    const product = asin && MOCK_PRODUCTS[asin]
      ? MOCK_PRODUCTS[asin]
      : buildGenericProduct(asin, url);
    renderProduct(product, affiliateUrl);
  }, delay);
}

// ============================================================
// BUILD GENERIC PRODUCT — fallback for unknown ASINs
// In production this would call PA-API and return real data.
// ============================================================
function buildGenericProduct(asin, url) {
  return {
    asin: asin || 'UNKNOWN',
    category: 'Amazon Product',
    title: asin ? `Amazon Product — ASIN: ${asin}` : 'Amazon Product',
    description: 'Product details would be fetched here via the Amazon Product Advertising API (PA-API 5.0). Set up PA-API credentials and replace the fetchProduct() function in app.js to pull live titles, images, prices, and descriptions.',
    features: [
      'Connect PA-API to pull real product data',
      'Affiliate tag is already preserved in the link below',
      'Pricing and availability fetched in real-time',
      'Customise this card once PA-API is wired up',
    ],
    price: 'See on Amazon',
    originalPrice: null,
    savings: null,
    rating: 0,
    reviews: 0,
    prime: false,
    image: null,
  };
}

// ============================================================
// RENDER PRODUCT — populate DOM with product data
// ============================================================
function renderProduct(p, affiliateUrl) {
  // Image
  const img = document.getElementById('productImage');
  if (p.image) {
    img.src = p.image;
    img.alt = p.title;
    img.style.display = '';
  } else {
    img.src = '';
    img.style.display = 'none';
  }

  // Prime badge
  document.getElementById('primeBadge').style.display = p.prime ? '' : 'none';

  // Text fields
  document.getElementById('productCategory').textContent = p.category;
  document.getElementById('productTitle').textContent    = p.title;
  document.getElementById('productDesc').textContent     = p.description;
  document.getElementById('productPrice').textContent    = p.price;

  // Original price + savings
  const origEl    = document.getElementById('productOriginal');
  const savingsEl = document.getElementById('productSavings');
  origEl.textContent    = p.originalPrice || '';
  savingsEl.textContent = p.savings || '';

  // Stars
  const starsEl = document.getElementById('starsEl');
  starsEl.textContent = p.rating ? buildStars(p.rating) : '';
  document.getElementById('ratingVal').textContent   = p.rating ? p.rating.toFixed(1) : '';
  document.getElementById('reviewCount').textContent = p.reviews
    ? `(${p.reviews.toLocaleString()} reviews)`
    : '';

  // Features
  const ul = document.getElementById('featureList');
  ul.innerHTML = '';
  (p.features || []).forEach(f => {
    const li = document.createElement('li');
    li.textContent = f;
    ul.appendChild(li);
  });

  // CTA button
  document.getElementById('ctaBtn').href = affiliateUrl;

  // Copy button reset
  const copyBtn = document.getElementById('copyBtn');
  copyBtn.classList.remove('copied');
  copyBtn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
    Copy Affiliate Link
  `;

  setUIState('product');
}

// ============================================================
// COPY LINK — copy affiliate URL to clipboard
// ============================================================
function copyLink() {
  if (!currentAffiliateUrl) return;
  const copyFn = () => {
    const btn = document.getElementById('copyBtn');
    btn.classList.add('copied');
    btn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      Copied!
    `;
    setTimeout(() => {
      btn.classList.remove('copied');
      btn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
        Copy Affiliate Link
      `;
    }, 2500);
  };

  if (navigator.clipboard) {
    navigator.clipboard.writeText(currentAffiliateUrl).then(copyFn).catch(() => fallbackCopy(currentAffiliateUrl, copyFn));
  } else {
    fallbackCopy(currentAffiliateUrl, copyFn);
  }
}

function fallbackCopy(text, cb) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); cb && cb(); } catch {}
  document.body.removeChild(ta);
}

// ============================================================
// RESET — go back to empty state
// ============================================================
function resetPage() {
  document.getElementById('urlInput').value = '';
  currentAffiliateUrl = '';
  setUIState('empty');
  document.querySelector('.hero').scrollIntoView({ behavior: 'smooth' });
}

// ============================================================
// UI STATE MACHINE
// ============================================================
function setUIState(state) {
  const empty   = document.getElementById('emptyState');
  const loading = document.getElementById('loadingState');
  const card    = document.getElementById('productCard');
  const reset   = document.getElementById('resetRow');
  const btn     = document.getElementById('generateBtn');
  const btnText = document.getElementById('btnText');
  const spinner = document.getElementById('btnSpinner');

  // Reset all
  empty.style.display   = 'none';
  loading.style.display = 'none';
  card.style.display    = 'none';
  reset.style.display   = 'none';
  btn.disabled          = false;
  btnText.style.display = '';
  spinner.style.display = 'none';

  if (state === 'empty') {
    empty.style.display = '';
  } else if (state === 'loading') {
    loading.style.display = '';
    btn.disabled          = true;
    btnText.style.display = 'none';
    spinner.style.display = '';
  } else if (state === 'product') {
    card.style.display  = '';
    reset.style.display = '';
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// ============================================================
// KEYBOARD — submit on Enter
// ============================================================
document.getElementById('urlInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') generateCard();
});
