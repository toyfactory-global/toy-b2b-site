const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://toyfactoryglobal.com';
const TODAY = new Date().toISOString().split('T')[0];

// Static pages
// Keep in sync with src/pages: this list is the ONLY source of sitemap entries
// for non-product pages, so a page that exists but is missing here silently
// drops out of the sitemap on the next regeneration. That happened on 2026-11-02
// (/products and /contact disappeared while both pages were live and indexed).
const pages = [
  { loc: '/', priority: 1.0, changefreq: 'weekly' },
  { loc: '/products', priority: 0.9, changefreq: 'weekly' },
  { loc: '/industries', priority: 0.8, changefreq: 'monthly' },
  { loc: '/industries/party-supplies-distributors', priority: 0.7, changefreq: 'monthly' },
  { loc: '/industries/gift-and-novelty-retailers', priority: 0.7, changefreq: 'monthly' },
  { loc: '/industries/online-sellers', priority: 0.7, changefreq: 'monthly' },
  { loc: '/industries/schools-and-educational-distributors', priority: 0.7, changefreq: 'monthly' },
  { loc: '/industries/private-label-brands', priority: 0.7, changefreq: 'monthly' },
  { loc: '/industries/wholesale-distributors', priority: 0.7, changefreq: 'monthly' },
  { loc: '/packing-data', priority: 0.7, changefreq: 'monthly' },
  { loc: '/container-calculator', priority: 0.7, changefreq: 'monthly' },
  { loc: '/factory', priority: 0.8, changefreq: 'monthly' },
  { loc: '/oem-odm', priority: 0.8, changefreq: 'monthly' },
  { loc: '/about', priority: 0.7, changefreq: 'monthly' },
  { loc: '/contact', priority: 0.8, changefreq: 'monthly' },
  { loc: '/privacy', priority: 0.3, changefreq: 'monthly' },
  { loc: '/terms', priority: 0.3, changefreq: 'monthly' },
  { loc: '/return', priority: 0.3, changefreq: 'monthly' },
  { loc: '/blog', priority: 0.7, changefreq: 'weekly' },
  { loc: '/blog/bubble-machine-buyer-guide', priority: 0.6, changefreq: 'monthly' },
  { loc: '/blog/stem-toys-import-guide', priority: 0.6, changefreq: 'monthly' },
  { loc: '/blog/water-gun-wholesale-guide', priority: 0.6, changefreq: 'monthly' },
  { loc: '/blog/track-car-wholesale-guide', priority: 0.6, changefreq: 'monthly' },
  { loc: '/blog/china-toy-sourcing-guide', priority: 0.6, changefreq: 'monthly' },
  { loc: '/blog/importing-toys-into-us', priority: 0.8, changefreq: 'monthly' },
  { loc: '/blog/battery-toys-shipping', priority: 0.8, changefreq: 'monthly' },
  { loc: '/blog/amazon-fba-toy-packaging', priority: 0.7, changefreq: 'monthly' },
  { loc: '/blog/aql-inspection-toys', priority: 0.8, changefreq: 'monthly' },
  { loc: '/blog/toy-moq-cartons-guide', priority: 0.8, changefreq: 'monthly' },
  { loc: '/blog/20gp-vs-40hq-toys', priority: 0.8, changefreq: 'monthly' },
  { loc: '/blog/toy-packaging-formats', priority: 0.7, changefreq: 'monthly' },
  { loc: '/blog/how-to-pay-china-toy-supplier', priority: 0.7, changefreq: 'monthly' },
  { loc: '/blog/water-gun-models-compared', priority: 0.7, changefreq: 'monthly' },
  { loc: '/blog/verify-china-toy-factory', priority: 0.7, changefreq: 'monthly' },
  { loc: '/category/bubble-toys', priority: 0.7, changefreq: 'weekly' },
  { loc: '/category/water-guns', priority: 0.7, changefreq: 'weekly' },
  { loc: '/category/track-toys', priority: 0.7, changefreq: 'weekly' },
  { loc: '/category/educational-toys', priority: 0.7, changefreq: 'weekly' },
];

const xmlEscape = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

// Load products and generate product detail URLs
const productsPath = path.join(__dirname, '..', 'src', 'data', 'products.json');
const products = JSON.parse(fs.readFileSync(productsPath, 'utf-8'));
const productPages = products.map(p => ({
  loc: `/product/${p.id}`,
  priority: 0.8,
  changefreq: 'monthly',
  // Google Images is a real traffic channel for toys: declare the photos we
  // actually ship on the product page (main gallery shots, max 3).
  images: (p.images || []).slice(0, 3).map(src => ({
    loc: `${BASE_URL}${src}`,
    title: p.name,
  })),
}));

const allPages = [...pages, ...productPages];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${allPages.map(p => {
  const imgs = (p.images || [])
    .map(i => `\n    <image:image>\n      <image:loc>${xmlEscape(i.loc)}</image:loc>\n      <image:title>${xmlEscape(i.title)}</image:title>\n    </image:image>`)
    .join('');
  return `  <url>\n    <loc>${BASE_URL}${p.loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>${imgs}\n  </url>`;
}).join('\n')}
</urlset>`;

const outputPath = path.join(__dirname, '..', 'public', 'sitemap.xml');
fs.writeFileSync(outputPath, sitemap);
console.log(`Sitemap generated: ${outputPath}`);
console.log(`Total URLs: ${allPages.length} (${pages.length} static + ${productPages.length} product)`);
