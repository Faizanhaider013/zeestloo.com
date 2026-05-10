const express = require('express');
const axios = require('axios');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// ==========================================
// 🔴 IMPORTANT: PASTE YOUR RAINFOREST API KEY HERE!
// Go to https://rainforestapi.com/ to get your free key
const RAINFOREST_API_KEY = 'YOUR_KEY'; 
// ==========================================

function extractASIN(url) {
  const match = url.match(/\/(?:dp|o|asin|product)\/([a-zA-Z0-9]{10})/i);
  if (match) return match[1];
  
  const match2 = url.match(/([a-zA-Z0-9]{10})(?:[/?]|$)/);
  if (match2) return match2[1];
  
  return null;
}

app.post('/fetch-product', async (req, res) => {
  const { url } = req.body;

  if (!url || !url.includes('amazon')) {
    return res.status(400).json({ error: 'Please provide a valid Amazon URL.' });
  }

  // 1. Extract the ASIN from the URL
  const asin = extractASIN(url);
  if (!asin) {
    return res.status(400).json({ error: 'Could not detect an ASIN (Product ID) from that URL.' });
  }

  // 2. Prevent running without an API key
  if (RAINFOREST_API_KEY === 'YOUR_KEY') {
    return res.status(401).json({ error: 'API Key Missing! Please open server.js and paste your key on line 10.' });
  }

  try {
    // 3. Make the exact API request you requested (Rainforest API format)
    const params = {
      api_key: RAINFOREST_API_KEY,
      type: 'product',
      amazon_domain: 'amazon.com',
      asin: asin
    };

    console.log(`Fetching ASIN: ${asin} via Rainforest API...`);
    const response = await axios.get('https://api.rainforestapi.com/request', { params });
    const product = response.data.product;

    if (!product) {
      throw new Error("No product data found in the API response.");
    }

    // 4. Extract Real Data
    const title = product.title || null;
    const image = product.main_image?.link || product.images?.[0]?.link || null;
    
    // Rainforest features are usually in an array
    let description = '';
    if (product.feature_bullets && product.feature_bullets.length > 0) {
      description = product.feature_bullets.slice(0, 3).join(' ');
    } else {
      description = product.description || 'No description provided.';
    }

    // Prevent oversized descriptions
    if (description.length > 250) {
        description = description.substring(0, 250) + '...';
    }

    // 5. Hard Error if Fake/No Data
    if (!title || !image) {
      return res.status(404).json({ error: 'API could not extract a verifiable Amazon image or title.' });
    }

    // 6. Return purely authentic data back to frontend
    res.json({
      title: title,
      image: image,
      description: description
    });

  } catch (err) {
    console.error("Rainforest Fetch Error:", err.message);
    res.status(500).json({ error: 'Failed to extract data using Rainforest API. Check your API key or Amazon URL.' });
  }
});

app.post('/save-product', (req, res) => {
  const data = req.body;
  if (!data || !data.url) {
    return res.status(400).json({ error: 'Product data and URL are required' });
  }

  const dbPath = path.join(__dirname, 'products.json');
  let products = [];
  if (fs.existsSync(dbPath)) {
    try {
      products = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
    } catch (e) {
      console.error("Error reading products.json", e);
    }
  }

  // Check if product already exists by URL
  let existingIndex = products.findIndex(p => p.url === data.url);
  let id;
  
  if (existingIndex >= 0) {
    id = products[existingIndex].id;
    data.id = id;
    products.splice(existingIndex, 1);
  } else {
    // Generate unique short ID
    id = Math.random().toString(36).substr(2, 6);
    data.id = id;
  }
  
  products.unshift(data);
  products = products.slice(0, 6);

  try {
    fs.writeFileSync(dbPath, JSON.stringify(products, null, 2));
    res.json({ success: true, id: id });
  } catch (e) {
    console.error("Error saving to products.json", e);
    res.status(500).json({ error: 'Failed to save product data locally' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend is running at http://localhost:${PORT}`);
  console.log(`Remember to add your API key on line 12 of server.js!`);
});
