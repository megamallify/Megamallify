/**
 * generateProducts.js
 * Run: node generateProducts.js
 * Creates static product pages & sitemap.xml for SEO
 */

import fs from "fs";
import path from "path";
import fetch from "node-fetch";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs } from "firebase/firestore";

// ---------------- Firebase Config ----------------
const firebaseConfig = {
  apiKey: "AIzaSyA4o_hLDaWwFnCO6AnoBKuh7WKZwpRvNTM",
  authDomain: "megamallify.firebaseapp.com",
  projectId: "megamallify",
  storageBucket: "megamallify.appspot.com",
  messagingSenderId: "352669337900",
  appId: "1:352669337900:web:79ed6f17a1efef95a90489",
};

// ---------------- Firebase Init ----------------
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ---------------- Paths ----------------
const distDir = path.join(process.cwd(), "dist");
const productsDir = path.join(distDir, "products");
const sitemapPath = path.join(distDir, "sitemap.xml");

if (!fs.existsSync(distDir)) fs.mkdirSync(distDir);
if (!fs.existsSync(productsDir)) fs.mkdirSync(productsDir);

// ---------------- Helper: HTML Template ----------------
function generateHTML(product) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1.0" />
<title>${product.name} - Buy Now at MegaMallify</title>
<meta name="description" content="${product.description?.slice(0,150) || "Shop the best deals on MegaMallify"}">
<meta property="og:title" content="${product.name}">
<meta property="og:description" content="${product.description?.slice(0,150)}">
<meta property="og:image" content="${product.imageUrl || "https://megamallify.netlify.app/logo.png"}">
<meta property="og:url" content="https://megamallify.netlify.app/products/${product.id}.html">
<link rel="canonical" href="https://megamallify.netlify.app/products/${product.id}.html">
</head>
<body>
<h1>${product.name}</h1>
<img src="${product.imageUrl}" alt="${product.name}" style="max-width:300px">
<p>${product.description || "No description available"}</p>
<p><strong>Price:</strong> ৳${product.price}</p>
<p><strong>Discount:</strong> ${product.discount || 0}%</p>
<p><strong>Category:</strong> ${product.category || "General"}</p>
<a href="https://megamallify.netlify.app">← Back to Home</a>
</body>
</html>`;
}

// ---------------- Main Function ----------------
async function generateStaticPages() {
  console.log("🚀 Generating static product pages...");
  const snapshot = await getDocs(collection(db, "products"));
  const products = [];
  const baseUrl = "https://megamallify.netlify.app";

  for (const doc of snapshot.docs) {
    const product = { id: doc.id, ...doc.data() };
    const html = generateHTML(product);
    const filePath = path.join(productsDir, `${product.id}.html`);
    fs.writeFileSync(filePath, html);
    console.log(`✅ Created: ${product.id}.html`);
    products.push(product);
  }

  // Create sitemap.xml
  const sitemapEntries = products
    .map(
      (p) => `
  <url>
    <loc>${baseUrl}/products/${p.id}.html</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
    )
    .join("\n");

  const sitemapXML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="https://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}</loc>
    <priority>1.0</priority>
  </url>
  ${sitemapEntries}
</urlset>`;

  fs.writeFileSync(sitemapPath, sitemapXML);
  console.log("🗺️  Generated sitemap.xml");
}

generateStaticPages()
  .then(() => console.log("✅ Build complete."))
  .catch((err) => console.error("❌ Error generating pages:", err));