// sitemap-generator.js
const fs = require('fs');
const { XMLBuilder } = require('fast-xml-parser');

// আপনার প্রোডাক্ট ডেটা (এটা আপনার实际情况 অনুযায়ী আপডেট করুন)
const products = [
  { id: 1, name: 'red-tshirt', category: 'clothing' },
  { id: 2, name: 'blue-jeans', category: 'clothing' },
  { id: 3, name: 'wireless-earbuds', category: 'electronics' },
  // ... আরও প্রোডাক্ট যোগ করুন
];

function generateSitemap() {
  const baseUrl = 'https://megamallify.netlify.app';
  
  const urls = [
    { loc: `${baseUrl}/`, changefreq: 'daily', priority: '1.0' },
    { loc: `${baseUrl}/products`, changefreq: 'weekly', priority: '0.8' },
    { loc: `${baseUrl}/about`, changefreq: 'monthly', priority: '0.5' },
    { loc: `${baseUrl}/contact`, changefreq: 'monthly', priority: '0.5' },
  ];

  // প্রতিটি প্রোডাক্টের জন্য URL যোগ করুন
  products.forEach(product => {
    urls.push({
      loc: `${baseUrl}/product/${product.id}/${product.name}`,
      changefreq: 'weekly',
      priority: '0.9',
      lastmod: new Date().toISOString().split('T')[0]
    });
  });

  const sitemapObj = {
    urlset: {
      '@_xmlns': 'http://www.sitemaps.org/schemas/sitemap/0.9',
      '@_xmlns:xsi': 'http://www.w3.org/2001/XMLSchema-instance',
      '@_xsi:schemaLocation': 'http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd',
      url: urls
    }
  };

  const builder = new XMLBuilder({
    ignoreAttributes: false,
    format: true
  });

  const xmlContent = builder.build(sitemapObj);
  fs.writeFileSync('./public/sitemap.xml', xmlContent);
  console.log('✅ Sitemap generated successfully!');
}

generateSitemap();