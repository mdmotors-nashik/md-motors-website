import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const SSR_TMP_DIR = path.join(ROOT_DIR, '.ssr-tmp');

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT_DIR, relPath), 'utf8'));
}

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeCsv(val, forceQuote = false) {
  const str = String(val ?? '');
  if (forceQuote || /[",\n\r]/.test(str) || str.includes(' ')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function syncProductsCsv(inventory, siteUrl) {
  const header =
    'item_id,title,description,url,brand,seller_name,image_url,availability,price,target_countries,store_country,condition,product_category';

  const rows = inventory.vehicles.map((v) => {
    const itemId =
      v.csvItemId ||
      `MDM-${v.year}-${v.brand.toUpperCase().replace(/[^A-Z0-9]+/g, '')}-${v.slug
        .toUpperCase()
        .replace(/[^A-Z0-9]+/g, '-')
        .slice(0, 12)}`;
    const title = v.csvTitle || `${v.year} ${v.brand} ${v.model} ${v.fuelType}`;
    const description = v.csvDescription || v.description;
    const url = `${siteUrl}/cars/${v.slug}/`;
    const imageUrl = v.csvImageUrl || `${siteUrl}${v.images?.[0]?.src || ''}`;
    const availability = v.feedAvailability || 'in_stock';
    const price = `${Number(v.priceINR).toFixed(2)} INR`;
    const brandCell = v.brand.includes(' ') ? escapeCsv(v.brand, true) : v.brand;

    return [
      itemId,
      escapeCsv(title, true),
      escapeCsv(description, true),
      url,
      brandCell,
      '"MD Motors"',
      imageUrl,
      availability,
      price,
      '"[""IN""]"',
      'IN',
      v.condition || 'used',
      '"Vehicles & Parts > Vehicles > Motor Vehicles > Cars, Trucks & Vans"',
    ].join(',');
  });

  const csvContent = `${header}\n${rows.join('\n')}\n`;
  fs.writeFileSync(path.join(PUBLIC_DIR, 'products.csv'), csvContent, 'utf8');
  fs.writeFileSync(path.join(DIST_DIR, 'products.csv'), csvContent, 'utf8');
}

function syncSitemapXml(inventory, guides, siteUrl) {
  const staticUrls = [
    { loc: `${siteUrl}/`, changefreq: 'weekly', priority: '1.0' },
    { loc: `${siteUrl}/inventory`, changefreq: 'daily', priority: '0.9' },
    { loc: `${siteUrl}/about`, changefreq: 'monthly', priority: '0.7' },
    { loc: `${siteUrl}/contact`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${siteUrl}/faq`, changefreq: 'weekly', priority: '0.8' },
    { loc: `${siteUrl}/guides`, changefreq: 'weekly', priority: '0.8' },
  ];

  const guideUrls = guides.guides.map((g) => ({
    loc: `${siteUrl}/guides/${g.slug}`,
    changefreq: 'monthly',
    priority: '0.8',
  }));

  const carUrls = inventory.vehicles
    .filter((v) => v.feedAvailability !== 'out_of_stock')
    .map((v) => ({
      loc: `${siteUrl}/cars/${v.slug}/`,
      changefreq: 'daily',
      priority: '0.9',
    }));

  const allUrls = [...staticUrls, ...guideUrls, ...carUrls];
  const xmlEntries = allUrls
    .map(
      (u) => `  <url>
    <loc>${u.loc}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlEntries}
</urlset>
`;

  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), xml, 'utf8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), xml, 'utf8');
}

function syncLlmsTxt(business, inventory, guides, faq, siteUrl) {
  const activeCars = inventory.vehicles.filter((v) => v.feedAvailability !== 'out_of_stock');

  const carLines = activeCars
    .map((v) => {
      const km = `${Number(v.kilometres).toLocaleString('en-IN')} km`;
      return `### ${v.year} ${v.brand} ${v.model} (${v.variant})
- URL: ${siteUrl}/cars/${v.slug}/
- Price: ${v.priceDisplay} (₹${Number(v.priceINR).toLocaleString('en-IN')})
- Specs: ${v.fuelType} | ${v.transmission} | ${km} | ${v.ownership}
- Registration & Insurance: ${v.registration} | ${v.insurance}
- Summary: ${v.description}`;
    })
    .join('\n\n');

  const guideLines = guides.guides
    .map(
      (g) => `- [${g.title}](${siteUrl}/guides/${g.slug}): ${g.excerpt}`
    )
    .join('\n');

  const faqHighlights = faq.faqs
    .slice(0, 5)
    .map((f) => `- **${f.question}** ${f.answer}`)
    .join('\n');

  const llms = `# ${business.fullTitle}

> ${business.description}

## Showroom & Contact Details (NAP)
- Business Name: ${business.fullTitle}
- Address: ${business.address.formatted}
- Phone & WhatsApp: ${business.contact.phoneDisplay} (https://wa.me/${business.contact.whatsappNumber})
- Website: ${siteUrl}/
- Experience: ${business.experienceYears} years serving Nashik and North Maharashtra
- Services: Quality-inspected pre-owned hatchbacks, sedans, SUVs, and luxury cars; verified service history checks; Maharashtra RTO & MH15 Nashik RC transfer assistance; used car finance / loan EMI guidance; car exchange / trade-in evaluation.

## Key Website Pages
- [Home](${siteUrl}/): Certified second hand cars & best used car showroom in Nashik
- [Live Used Car Inventory](${siteUrl}/inventory): Second hand cars for sale in Nashik with filters
- [About MD Motors](${siteUrl}/about): Dealer background, inspection process, RC transfer & EMI help
- [Contact & Map](${siteUrl}/contact): Showroom address at Nandur Naka, directions, test drive booking
- [Buyer FAQs](${siteUrl}/faq): Answers on used car buying, MH15 RC transfer, finance & inspection
- [Nashik Buying Guides](${siteUrl}/guides): Local guides on RTO transfer and model comparisons

## Available Showroom Stock (${activeCars.length} Vehicles)

${carLines}

## Nashik Car Buying Guides
${guideLines}

## Common Buyer Questions
${faqHighlights}

## Machine-Readable Feeds
- Product Catalog CSV (ChatGPT Business Hub format): ${siteUrl}/products.csv
- XML Sitemap: ${siteUrl}/sitemap.xml
`;

  fs.writeFileSync(path.join(PUBLIC_DIR, 'llms.txt'), llms, 'utf8');
  fs.writeFileSync(path.join(DIST_DIR, 'llms.txt'), llms, 'utf8');
}

function injectRouteIntoTemplate(templateHtml, appHtml, seo) {
  let out = templateHtml;

  // Replace <title>
  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(seo.title)}</title>`);

  // Replace meta description
  out = out.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`
  );

  // Replace canonical link
  out = out.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/i,
    `<link rel="canonical" href="${escapeHtmlAttr(seo.canonicalUrl)}" />`
  );

  // Replace Open Graph tags
  out = out.replace(
    /<meta\s+property="og:type"[\s\S]*?\/>/i,
    `<meta property="og:type" content="${escapeHtmlAttr(seo.ogType)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/i,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/i,
    `<meta property="og:url" content="${escapeHtmlAttr(seo.canonicalUrl)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image"[\s\S]*?\/>/i,
    `<meta property="og:image" content="${escapeHtmlAttr(seo.ogImage)}" />`
  );

  // Replace Twitter tags
  out = out.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/>/i,
    `<meta name="twitter:image" content="${escapeHtmlAttr(seo.ogImage)}" />`
  );

  // Strip template JSON-LD script block(s) and inject route-specific JSON-LD scripts
  out = out.replace(/<script\s+type="application\/ld\+json"[\s\S]*?<\/script>/gi, '');
  const jsonLdScripts = seo.structuredData
    .map(
      (schema, idx) =>
        `<script id="mdm-dynamic-jsonld-${idx}" data-mdm-jsonld="true" type="application/ld+json">${JSON.stringify(
          schema
        )}</script>`
    )
    .join('\n    ');
  out = out.replace('</head>', `    ${jsonLdScripts}\n  </head>`);

  // Inject rendered React HTML into #root
  out = out.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  return out;
}

async function main() {
  const business = readJson('src/data/business.json');
  const inventory = readJson('src/data/inventory.json');
  const guides = readJson('src/data/guides.json');
  const faq = readJson('src/data/faq.json');

  const siteUrl = business.siteUrl.replace(/\/+$/, '');

  // 1. Sync public & dist crawler files from live JSON data
  syncProductsCsv(inventory, siteUrl);
  syncSitemapXml(inventory, guides, siteUrl);
  syncLlmsTxt(business, inventory, guides, faq, siteUrl);

  // 2. Load compiled SSR bundle and base dist/index.html template
  const templateHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
  const serverEntryPath = path.join(SSR_TMP_DIR, 'entry-server.js');
  const { renderRoute } = await import(pathToFileURL(serverEntryPath).href);

  const routesToRender = [
    { url: '/', outFile: path.join(DIST_DIR, 'index.html') },
    { url: '/inventory', outFile: path.join(DIST_DIR, 'inventory', 'index.html') },
    { url: '/about', outFile: path.join(DIST_DIR, 'about', 'index.html') },
    { url: '/contact', outFile: path.join(DIST_DIR, 'contact', 'index.html') },
    { url: '/faq', outFile: path.join(DIST_DIR, 'faq', 'index.html') },
    { url: '/guides', outFile: path.join(DIST_DIR, 'guides', 'index.html') },
    ...guides.guides.map((g) => ({
      url: `/guides/${g.slug}`,
      outFile: path.join(DIST_DIR, 'guides', g.slug, 'index.html'),
    })),
    ...inventory.vehicles.map((v) => ({
      url: `/cars/${v.slug}/`,
      outFile: path.join(DIST_DIR, 'cars', v.slug, 'index.html'),
    })),
  ];

  for (const route of routesToRender) {
    const { html, seo } = renderRoute(route.url);
    const fullHtml = injectRouteIntoTemplate(templateHtml, html, seo);
    fs.mkdirSync(path.dirname(route.outFile), { recursive: true });
    fs.writeFileSync(route.outFile, fullHtml, 'utf8');
  }

  // 3. Clean up temporary SSR build folder
  fs.rmSync(SSR_TMP_DIR, { recursive: true, force: true });

  console.log(`Pre-rendered ${routesToRender.length} routes and synced sitemap.xml, llms.txt, products.csv.`);
}

main().catch((err) => {
  console.error('Pre-render & sync failed:', err);
  process.exit(1);
});
