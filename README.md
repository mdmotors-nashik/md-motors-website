# MD Motors – The Best Used Car Mall in Nashik

Official website project for **MD Motors**, a pre-owned car dealership located at Aurangabad Road, Nandur Naka, Nashik, Maharashtra 422003, India.

## Key Features

- **Brand-Aligned Design**: Built around the official MD Motors logo palette (obsidian black `#09090B`, showroom white `#FFFFFF`, and cerulean ice-blue `#1B86C9`) using the original unmodified logos.
- **Dedicated Pages**:
  - `/` — Homepage with showroom hero, featured available vehicles, 10+ years trust narrative, enquiry form, and location details.
  - `/inventory` — Filterable inventory by brand, price budget, manufacturing year, fuel type, transmission, body type, and search.
  - `/cars/:slug/` — Individual public vehicle detail pages (e.g., `/cars/volkswagen-polo-highline-2013/`) with multi-photo gallery, full specs, Schema.org `Car`/`Product` JSON-LD, click-to-call, and WhatsApp enquiry.
  - `/about` — Dealership story, inspection philosophy, and vehicle segments.
  - `/contact` — Address, phone (`+91 74982 65885`), WhatsApp link, editable business hours, Google Maps directions, and enquiry form.
  - `/products.csv` — Static UTF-8 CSV product feed formatted for OpenAI ChatGPT Business Hub (`https://mdmotors.aclclouds.online/products.csv`).
  - `/feed-schema` — Live JSON preview and export utility for vehicle feed data.
- **Zero Paid Services**: Runs completely on static data and standard browser links (`tel:`, `wa.me`, Google Maps embed) with no paid API keys required.

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Updating Inventory, Product Feed & Sitemap (Important Rule)

- **Vehicle Inventory**: Edit `src/data/inventory.json` to add, update, or mark vehicles as sold.
- **Mandatory Sync Rule**: Whenever any car is added, updated, or marked sold in `src/data/inventory.json`, **always update both `public/products.csv` and `public/sitemap.xml` to match** (for example, updating `availability` to `out_of_stock` or removing/updating the row in `public/products.csv` and syncing vehicle URLs in `public/sitemap.xml`).
- **Business Hours & Contact**: Edit `src/data/business.json`.
  - Update `businessHours.schedule` and set `"isConfirmed": true` once showroom hours are finalized.

## Deploying to Netlify

This project includes `netlify.toml` and `public/_redirects` for zero-configuration Netlify deployment:

1. Push this repository to GitHub, GitLab, or Bitbucket (or run `npm run build` and drag-and-drop the `dist/` folder in Netlify).
2. In Netlify, set:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
3. Verify `siteUrl` in `src/data/business.json`, `public/robots.txt`, `public/sitemap.xml`, and `public/products.csv` match your production domain (`https://mdmotors.aclclouds.online`).
