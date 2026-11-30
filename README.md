# MD Motors – The Best Used Car Mall in Nashik

Official website project for **MD Motors**, a pre-owned car dealership located at Aurangabad Road, Nandur Naka, Nashik, Maharashtra 422003, India.

## Key Features

- **Brand-Aligned Design**: Built around the official MD Motors logo palette (obsidian black `#09090B`, showroom white `#FFFFFF`, and cerulean ice-blue `#1B86C9`) using the original unmodified logos.
- **Dedicated Pages**:
  - `/` — Homepage with showroom hero, featured available vehicles, 10+ years trust narrative, enquiry form, and location details.
  - `/inventory` — Filterable inventory by brand, price budget, manufacturing year, fuel type, transmission, body type, and search.
  - `/cars/:slug/` — Individual public vehicle detail pages (e.g., `/cars/volkswagen-polo-highline-2013/`) with multi-photo gallery, full specs, buyer FAQs, Schema.org `Vehicle`/`Car` + `Offer` + `FAQPage` JSON-LD, click-to-call, and WhatsApp enquiry.
  - `/faq` — Dedicated buyer FAQ page covering test drives, vehicle inspection, MH15 Nashik RTO RC transfer, used car loan/EMI, and car exchange (`FAQPage` schema).
  - `/guides` & `/guides/:slug` — Local Nashik buying guides covering MH15 RC transfer, best used diesel cars under ₹7 lakhs, and top used SUVs under ₹12 lakhs (`Article` + `FAQPage` schema).
  - `/about` — Dealership story, inspection philosophy, and vehicle segments.
  - `/contact` — Address, phone (`+91 74982 65885`), WhatsApp link, editable business hours, Google Maps directions, and enquiry form.
  - `/products.csv` — Static UTF-8 CSV product feed formatted for OpenAI ChatGPT Business Hub (`https://mdmotors.aclclouds.online/products.csv`).
  - `/llms.txt` — Structured plain-Markdown showroom summary for AI search and generative engines (`https://mdmotors.aclclouds.online/llms.txt`).
  - `/feed-schema` — Live JSON preview and export utility for vehicle feed data.
- **Static Pre-Rendering & Auto-Sync Build**: `npm run build` compiles the Vite bundle and pre-renders every public route (`/`, `/inventory`, `/about`, `/contact`, `/faq`, `/guides`, `/guides/*`, and all active `/cars/*`) into static HTML with baked-in titles, meta descriptions, canonical tags, and JSON-LD structured data, while automatically syncing `sitemap.xml`, `llms.txt`, and `products.csv` from `src/data/inventory.json`.

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build and statically pre-render for production:
   ```bash
   npm run build
   ```

## Updating Inventory, Product Feed, Sitemap & LLMs Summary

- **Vehicle Inventory**: Edit `src/data/inventory.json` to add, update, or mark vehicles as sold (`"feedAvailability": "out_of_stock"` / `"availabilityStatus": "Sold"`).
- **Automated Sync**: Running `npm run build` automatically synchronizes `public/sitemap.xml`, `public/llms.txt`, and `public/products.csv` (plus their copies inside `dist/`) from `src/data/inventory.json` and pre-renders all live routes.
- **Business Hours & Contact**: Edit `src/data/business.json`.

## Deploying to Netlify

This project includes `netlify.toml` and `public/_redirects` for zero-configuration Netlify deployment:

1. Push this repository to GitHub, GitLab, or Bitbucket (or run `npm run build` and upload the `dist/` folder).
2. In Netlify, set:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
3. Verify `siteUrl` in `src/data/business.json`, `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, and `public/products.csv` match your production domain (`https://mdmotors.aclclouds.online`).
