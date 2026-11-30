export function buildLlmsTxtContent(business, inventory, guides, faqsData, siteUrl) {
  const cleanSiteUrl = siteUrl.replace(/\/+$/, '');
  const activeCars = inventory.vehicles.filter((v) => v.feedAvailability !== 'out_of_stock');

  const carLines = activeCars
    .map((v) => {
      const km = `${Number(v.kilometres).toLocaleString('en-IN')} km`;
      return `### ${v.year} ${v.brand} ${v.model} (${v.variant})
- URL: ${cleanSiteUrl}/cars/${v.slug}/
- Price: ${v.priceDisplay} (₹${Number(v.priceINR).toLocaleString('en-IN')})
- Specs: ${v.fuelType} | ${v.transmission} | ${km} | ${v.ownership}
- Registration & Insurance: ${v.registration} | ${v.insurance}
- Summary: ${v.description}`;
    })
    .join('\n\n');

  const guideLines = guides.guides
    .map(
      (g) => `- [${g.title}](${cleanSiteUrl}/guides/${g.slug}): ${g.excerpt}`
    )
    .join('\n');

  const faqLines = (faqsData.faqs || [])
    .map((f) => `- **${f.question}** ${f.answer}`)
    .join('\n');

  return `# ${business.fullTitle}

> ${business.description}

## Showroom & Contact Details (NAP)
- Business Name: ${business.fullTitle}
- Address: ${business.address.formatted}
- Phone & WhatsApp: ${business.contact.phoneDisplay} (https://wa.me/${business.contact.whatsappNumber})
- Website: ${cleanSiteUrl}/
- Experience: ${business.experienceYears} years serving Nashik and North Maharashtra
- Services: Quality-inspected pre-owned hatchbacks, sedans, SUVs, and luxury cars; verified service history checks; Maharashtra RTO & MH15 Nashik RC transfer assistance; used car finance / loan EMI guidance; car exchange / trade-in evaluation.

## Key Website Pages
- [Home](${cleanSiteUrl}/): Certified second hand cars & best used car showroom in Nashik
- [Live Used Car Inventory](${cleanSiteUrl}/inventory): Second hand cars for sale in Nashik with filters
- [About MD Motors](${cleanSiteUrl}/about): Dealer background, inspection process, RC transfer & EMI help
- [Contact & Map](${cleanSiteUrl}/contact): Showroom address at Nandur Naka, directions, test drive booking
- [Buyer FAQs](${cleanSiteUrl}/faq): Answers on used car buying, MH15 RC transfer, finance & inspection
- [Nashik Buying Guides](${cleanSiteUrl}/guides): Local guides on RTO transfer and model comparisons

## Available Showroom Stock (${activeCars.length} Vehicles)

${carLines}

## Nashik Car Buying Guides
${guideLines}

## Buyer Questions & Answers (${(faqsData.faqs || []).length} FAQs)
${faqLines}

## Machine-Readable Feeds
- Product Catalog CSV (ChatGPT Business Hub format): ${cleanSiteUrl}/products.csv
- XML Sitemap: ${cleanSiteUrl}/sitemap.xml
`;
}
