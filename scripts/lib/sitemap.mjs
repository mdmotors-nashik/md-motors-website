export function buildSitemapXmlContent(inventory, guides, siteUrl) {
  const cleanSiteUrl = siteUrl.replace(/\/+$/, '');

  const staticUrls = [
    { loc: `${cleanSiteUrl}/`, changefreq: 'weekly', priority: '1.0' },
    { loc: `${cleanSiteUrl}/inventory`, changefreq: 'daily', priority: '0.9' },
    { loc: `${cleanSiteUrl}/about`, changefreq: 'monthly', priority: '0.7' },
    { loc: `${cleanSiteUrl}/contact`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${cleanSiteUrl}/faq`, changefreq: 'weekly', priority: '0.8' },
    { loc: `${cleanSiteUrl}/guides`, changefreq: 'weekly', priority: '0.8' },
  ];

  const guideUrls = (guides.guides || []).map((g) => ({
    loc: `${cleanSiteUrl}/guides/${g.slug}`,
    changefreq: 'monthly',
    priority: '0.8',
  }));

  const carUrls = (inventory.vehicles || [])
    .filter((v) => v.feedAvailability !== 'out_of_stock')
    .map((v) => ({
      loc: `${cleanSiteUrl}/cars/${v.slug}/`,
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

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlEntries}
</urlset>
`;
}
