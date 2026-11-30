import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import AppRoutes from '../src/AppRoutes';
import { buyingGuides } from '../src/data/guides';
import businessData from '../src/data/business.json';
import inventoryData from '../src/data/inventory.json';
import { faqItems } from '../src/data/faq';
import { InventoryData, Vehicle } from '../src/types/vehicle';
import { getRouteSeo } from '../src/utils/seoBuilder';

const SITE_URL = 'https://mdmotors.aclclouds.online';
const ROOT_DIR = process.cwd();
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const inventory = inventoryData as InventoryData;
const activeVehicles = inventory.vehicles.filter((v) => v.feedAvailability !== 'out_of_stock');

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeCsvCell(value: string): string {
  const needsQuotes = /[",\n\r]/.test(value);
  const escaped = value.replace(/"/g, '""');
  return needsQuotes ? `"${escaped}"` : escaped;
}

/**
 * Preserves the exact OpenAI ChatGPT Business Hub CSV formatting while dynamically
 * syncing availability, pricing, and any new/updated vehicles from src/data/inventory.json.
 */
const LEGACY_CSV_OVERRIDES: Record<
  string,
  {
    itemId: string;
    title: string;
    description: string;
    imageUrl: string;
  }
> = {
  'mdm-vw-polo-highline-2013': {
    itemId: 'MDM-2013-VW-POLO-HL-01',
    title: '2013 Volkswagen Polo Highline 1.2 TDI Diesel',
    description:
      'December 2013 Volkswagen Polo Highline Diesel, 45,000 km with complete service history, 1st Owner, 5-Speed Manual, Insurance valid till December 2026. Offer price ₹3,71,000 (Slightly Negotiable) at MD Motors, Nashik.',
    imageUrl: `${SITE_URL}/assets/aistudio/polo-2013-front_43838edf.jpg`,
  },
  'mdm-ms-brezza-zdi-plus-2016': {
    itemId: 'MDM-2016-MS-BREZZA-ZDI-01',
    title: '2016 Maruti Suzuki Vitara Brezza ZDi+ Dual Tone Diesel',
    description:
      '2016 Maruti Suzuki Vitara Brezza ZDi+ Dual Tone (Push Button Start) Diesel Manual, MH15 Nashik registered, Single Owner, 91,000 km, Brand New Tyres, Full Insurance. Offer price ₹6,75,000 (Slightly Negotiable) at MD Motors, Nashik.',
    imageUrl: `${SITE_URL}/assets/brezza-2016-front.jpg`,
  },
  'mdm-kia-seltos-htxp-2019': {
    itemId: 'MDM-2019-KIA-SELTOS-HTXP-01',
    title: '2019 Kia Seltos HTX Plus 1.5 Diesel Manual',
    description:
      '2019 Kia Seltos HTX+ Top-End Diesel Manual, 1st Owner, 51,000 km with timely showroom service history, Brand New Tyres & New Battery, Sunroof, Ventilated Power Seats, Push Start, Projector Headlamps, Climate Control AC, Parking Sensors. Price ₹11,90,000 at MD Motors, Nashik.',
    imageUrl: `${SITE_URL}/assets/seltos-2019-front.jpg`,
  },
};

function generateProductsCsv(vehicles: Vehicle[]): string {
  const header =
    'item_id,title,description,url,brand,seller_name,image_url,availability,price,target_countries,store_country,condition,product_category';

  const rows = vehicles.map((v, index) => {
    const legacy = LEGACY_CSV_OVERRIDES[v.id];
    const itemId =
      legacy?.itemId ??
      `MDM-${v.year}-${v.brand.toUpperCase().replace(/[^A-Z0-9]+/g, '')}-${String(index + 1).padStart(2, '0')}`;
    const title = legacy?.title ?? `${v.year} ${v.brand} ${v.model} ${v.fuelType}`.trim();
    const description = legacy?.description ?? v.description;
    const url = `${SITE_URL}/cars/${v.slug}/`;
    const brand = v.brand;
    const sellerName = 'MD Motors';
    const imageUrl = legacy?.imageUrl ?? `${SITE_URL}${v.images[0]?.src ?? ''}`;
    const availability = v.feedAvailability;
    const price = `${v.priceINR}.00 INR`;
    const targetCountries = '["IN"]';
    const storeCountry = 'IN';
    const condition = v.condition || 'used';
    const productCategory = 'Vehicles & Parts > Vehicles > Motor Vehicles > Cars, Trucks & Vans';

    const quoteAlways = (val: string) => `"${val.replace(/"/g, '""')}"`;

    return [
      escapeCsvCell(itemId),
      quoteAlways(title),
      quoteAlways(description),
      escapeCsvCell(url),
      escapeCsvCell(brand),
      quoteAlways(sellerName),
      escapeCsvCell(imageUrl),
      escapeCsvCell(availability),
      escapeCsvCell(price),
      quoteAlways(targetCountries),
      escapeCsvCell(storeCountry),
      escapeCsvCell(condition),
      quoteAlways(productCategory),
    ].join(',');
  });

  return `${header}\n${rows.join('\n')}\n`;
}

function generateSitemapXml(vehicles: Vehicle[]): string {
  const urls: { loc: string; changefreq: string; priority: string }[] = [
    { loc: `${SITE_URL}/`, changefreq: 'weekly', priority: '1.0' },
    { loc: `${SITE_URL}/inventory`, changefreq: 'daily', priority: '0.9' },
    { loc: `${SITE_URL}/faq`, changefreq: 'weekly', priority: '0.8' },
    { loc: `${SITE_URL}/guides`, changefreq: 'weekly', priority: '0.8' },
    ...buyingGuides.map((g) => ({
      loc: `${SITE_URL}/guides/${g.slug}`,
      changefreq: 'monthly',
      priority: '0.8',
    })),
    { loc: `${SITE_URL}/about`, changefreq: 'monthly', priority: '0.7' },
    { loc: `${SITE_URL}/contact`, changefreq: 'monthly', priority: '0.8' },
    ...vehicles.map((v) => ({
      loc: `${SITE_URL}/cars/${v.slug}/`,
      changefreq: 'daily',
      priority: '0.9',
    })),
  ];

  const entries = urls
    .map(
      (u) => `  <url>
    <loc>${u.loc}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

function generateLlmsTxt(vehicles: Vehicle[]): string {
  const vehicleLines = vehicles
    .map(
      (v) =>
        `- **${v.year} ${v.brand} ${v.model}** (${v.fuelType}, ${v.transmission}, ${v.ownership}, ${v.kilometres.toLocaleString('en-IN')} km) — Offer Price: ${v.priceDisplay} | Status: ${v.availabilityStatus} | URL: ${SITE_URL}/cars/${v.slug}/`
    )
    .join('\n');

  const guideLines = buyingGuides
    .map((g) => `- [${g.title}](${SITE_URL}/guides/${g.slug}): ${g.excerpt}`)
    .join('\n');

  const topFaqs = faqItems
    .slice(0, 5)
    .map((f) => `- **${f.question}** ${f.answer}`)
    .join('\n');

  return `# ${businessData.fullTitle}

> ${businessData.description}

## Showroom & Contact Details
- **Business Name**: ${businessData.fullTitle}
- **Address**: ${businessData.address.formatted}
- **Phone & WhatsApp**: ${businessData.contact.phoneDisplay} (${SITE_URL}/contact)
- **Website**: ${SITE_URL}/
- **Experience**: ${businessData.experienceYears} years in Nashik's pre-owned car market

## Key Pages
- [Home](${SITE_URL}/): Overview of MD Motors showroom at Nandur Naka, Nashik and featured stock
- [Used Car Inventory in Nashik](${SITE_URL}/inventory): Live filterable stock of inspected second hand cars
- [Buyer FAQs & MH15 RC Transfer](${SITE_URL}/faq): Answers on inspection, used car loans/EMI, MH15 RTO transfer, and test drives
- [Nashik Car Buying Guides](${SITE_URL}/guides): Detailed local buying guides and price comparisons
- [About MD Motors](${SITE_URL}/about): Dealership history and multi-point inspection standards
- [Contact & Test Drive Booking](${SITE_URL}/contact): Showroom map, directions, and WhatsApp booking
- [OpenAI ChatGPT Business Product Feed](${SITE_URL}/products.csv): Live CSV inventory feed

## Live Pre-Owned Car Inventory (Nashik)
${vehicleLines}

## Local Car Buying Guides (Nashik)
${guideLines}

## Frequently Asked Questions Summary
${topFaqs}
`;
}

function injectHeadAndApp(templateHtml: string, routePath: string): string {
  const seo = getRouteSeo(routePath, SITE_URL);
  const appHtml = renderToString(
    React.createElement(StaticRouter, { location: routePath }, React.createElement(AppRoutes))
  );

  let html = templateHtml.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlAttr(seo.title)}</title>`);

  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/?>/i,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`
  );

  html = html.replace(
    /<link\s+rel="canonical"[\s\S]*?\/?>/i,
    `<link rel="canonical" href="${escapeHtmlAttr(seo.canonicalUrl)}" />`
  );

  html = html.replace(
    /<meta\s+property="og:type"[\s\S]*?\/?>/i,
    `<meta property="og:type" content="${escapeHtmlAttr(seo.ogType)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/?>/i,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/?>/i,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/?>/i,
    `<meta property="og:url" content="${escapeHtmlAttr(seo.canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"[\s\S]*?\/?>/i,
    `<meta property="og:image" content="${escapeHtmlAttr(seo.ogImage)}" />`
  );

  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/?>/i,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/?>/i,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/?>/i,
    `<meta name="twitter:image" content="${escapeHtmlAttr(seo.ogImage)}" />`
  );

  const jsonLdScripts = seo.jsonLd
    .map(
      (schema, idx) =>
        `    <script type="application/ld+json" data-mdm-jsonld="true" id="mdm-jsonld-${idx}">${JSON.stringify(schema)}</script>`
    )
    .join('\n');

  html = html.replace(
    /<script\s+type="application\/ld\+json"[\s\S]*?<\/script>/i,
    jsonLdScripts
  );

  return html;
}

function main() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error('dist directory does not exist. Run vite build before prerendering.');
  }

  const templateHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf-8');

  // 1. Sync public/ & dist/ sitemap.xml, llms.txt, and products.csv from inventory.json
  const sitemapContent = generateSitemapXml(activeVehicles);
  const llmsContent = generateLlmsTxt(activeVehicles);
  const productsCsvContent = generateProductsCsv(inventory.vehicles);

  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapContent, 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapContent, 'utf-8');

  fs.writeFileSync(path.join(PUBLIC_DIR, 'llms.txt'), llmsContent, 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'llms.txt'), llmsContent, 'utf-8');

  fs.writeFileSync(path.join(PUBLIC_DIR, 'products.csv'), productsCsvContent, 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'products.csv'), productsCsvContent, 'utf-8');

  // 2. Collect all routes to statically pre-render
  const routesToRender: string[] = [
    '/',
    '/inventory',
    '/about',
    '/contact',
    '/faq',
    '/guides',
    ...buyingGuides.map((g) => `/guides/${g.slug}`),
    ...activeVehicles.map((v) => `/cars/${v.slug}/`),
  ];

  for (const route of routesToRender) {
    const renderedHtml = injectHeadAndApp(templateHtml, route);
    if (route === '/') {
      fs.writeFileSync(path.join(DIST_DIR, 'index.html'), renderedHtml, 'utf-8');
    } else {
      const cleanRel = route.replace(/^\/+|\/+$/g, '');
      const outDir = path.join(DIST_DIR, cleanRel);
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, 'index.html'), renderedHtml, 'utf-8');
    }
  }

  console.log(`Pre-rendered ${routesToRender.length} static routes and synced sitemap.xml, llms.txt, and products.csv.`);
}

main();
