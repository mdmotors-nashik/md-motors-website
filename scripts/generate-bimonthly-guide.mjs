import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildLlmsTxtContent } from './lib/llms.mjs';
import { buildSitemapXmlContent } from './lib/sitemap.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const GUIDES_PATH = path.join(ROOT_DIR, 'src/data/guides.json');
const INVENTORY_PATH = path.join(ROOT_DIR, 'src/data/inventory.json');
const BUSINESS_PATH = path.join(ROOT_DIR, 'src/data/business.json');
const FAQS_PATH = path.join(ROOT_DIR, 'src/data/faqs.json');
const SITEMAP_PATH = path.join(ROOT_DIR, 'public/sitemap.xml');
const LLMS_PATH = path.join(ROOT_DIR, 'public/llms.txt');

const GEMINI_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-3.6-flash',
  'gemini-3.8-flash',
];

const TOPIC_IDEAS = [
  'MH15 Nashik RTO hypothecation removal (Form 35 & Bank NOC) and inter-district ownership transfer',
  'Used diesel vs petrol car maintenance costs and highway mileage for Nashik, Sinnar, and Igatpuri commuters',
  'Monsoon and Sahyadri ghat (Kasara / Igatpuri) driving pre-purchase checks for second hand cars in Nashik',
  'Best family hatchbacks and compact SUVs under ₹7–12 lakhs in Nashik with resale value comparison',
  'Second-hand car insurance renewal, name transfer, IDV, and NCB rules when buying a used car in Maharashtra',
  'Complete Pre-Delivery Inspection (PDI) and service-history verification checklist at MD Motors Nashik',
  'Used car loan eligibility, CIBIL score, down payment, and EMI calculation guide for Nashik salaried & business buyers',
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function getIstDateParts() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);

  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day),
    isoDate: `${map.year}-${map.month}-${map.day}`,
  };
}

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function slugify(value, existingSlugs) {
  const base = String(value || 'nashik-used-car-guide')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72) || 'nashik-used-car-guide';

  if (!existingSlugs.has(base)) return base;

  const { isoDate } = getIstDateParts();
  const dated = `${base}-${isoDate}`;
  if (!existingSlugs.has(dated)) return dated;

  let n = 2;
  while (existingSlugs.has(`${dated}-${n}`)) {
    n += 1;
  }
  return `${dated}-${n}`;
}

function countGuideWords(guide) {
  const chunks = [
    guide.title,
    guide.excerpt,
    ...(guide.atAGlanceSummary || []),
    ...(guide.sections || []).flatMap((s) => [
      s.heading,
      ...(s.paragraphs || []),
      ...(s.table ? [s.table.caption, ...(s.table.headers || []), ...(s.table.rows || []).flat()] : []),
    ]),
    ...(guide.faqs || []).flatMap((f) => [f.question, f.answer]),
  ];

  return chunks
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

async function requestNewGuideFromGemini(apiKey, existingGuides, activeVehicles, suggestedTopic, attempt) {
  const existingTitlesList = existingGuides
    .map((g, i) => `${i + 1}. "${g.title}" (slug: ${g.slug})`)
    .join('\n');

  const stockSummary = activeVehicles
    .map(
      (v) =>
        `- slug: "${v.slug}" | title: "${v.year} ${v.brand} ${v.model} (${v.variant})" | price: ${v.priceDisplay} | fuel: ${v.fuelType} | transmission: ${v.transmission} | km: ${Number(v.kilometres).toLocaleString('en-IN')} km | ownership: ${v.ownership} | registration: ${v.registration} | insurance: ${v.insurance}`
    )
    .join('\n');

  const prompt = `You are writing one comprehensive, locally grounded Nashik used-car buying guide for "MD Motors – The Best Used Car Mall in Nashik" (Aurangabad Road, Nandur Naka, Nashik, Maharashtra 422003; Phone/WhatsApp: +91 74982 65885; Website: https://mdmotors.aclclouds.online).

Suggested focus area for this edition (adapt if needed so it stays distinct): ${suggestedTopic}

EXISTING GUIDES (DO NOT REPEAT OR OVERLAP ANY OF THESE TOPICS/SLUGS):
${existingTitlesList}

CURRENT LIVE STOCK IN NASHIK AT MD MOTORS (ONLY reference/link real cars from this exact list; do NOT invent unverified vehicles or prices):
${stockSummary || '(No active stock listed — keep examples grounded in Maharashtra/Nashik car buying rules.)'}

REQUIREMENTS:
1. Write a deeply helpful, practical, locally grounded guide specifically for car buyers in Nashik & Maharashtra (total length MUST be at least 800 words across the summary, sections, table, and FAQs).
2. Include:
   - slug: SEO-friendly lowercase hyphenated URL slug ending with "-nashik" (must differ from existing slugs)
   - title: Clear, search-friendly H1 article title tailored for Nashik used car buyers
   - metaTitle: Concise 55–68 character page title ending with "– MD Motors"
   - metaDescription: Compelling 140–160 character meta description
   - category: e.g. "RTO & Paperwork", "Inspection & Quality", "Budget Comparison", "Insurance & Finance", or "Nashik Ownership Guide"
   - readTime: Realistic read time such as "6 min read" or "7 min read"
   - excerpt: 1–2 sentence summary (25–40 words)
   - atAGlanceSummary: 4 crisp bullet-point takeaways summarizing key numbers, rules, and showroom facts
   - sections: 4 to 5 thorough sections. Each section MUST have a question-based H2 heading (ending with "?") and 2–3 informative paragraphs (each 60–110 words). At least ONE section MUST include a structured comparison/checklist "table" object with "caption", "headers" (array of 3–4 column headers), and "rows" (4–6 rows matching headers count).
   - faqs: Exactly 3 specific, practical Q&As (each answer 2–4 sentences) relevant to the article and Nashik buyers.
   - relatedCarSlugs: Array of 1 to 3 slugs selected STRICTLY from the live stock slugs listed above that match the topic.
3. Ground all MD Motors mentions accurately (Aurangabad Road, Nandur Naka, Nashik 422003, WhatsApp +91 74982 65885). Mentioning real active vehicles where helpful makes the guide genuinely useful for local shoppers.
4. Respond with valid JSON strictly matching the responseSchema.${attempt > 1 ? '\n\nIMPORTANT: Ensure word count is well over 800 words and that the topic and slug do not duplicate any existing guide.' : ''}`;

  const payload = {
    contents: [
      {
        role: 'user',
        parts: [{ text: prompt }],
      },
    ],
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties: {
          slug: { type: 'STRING' },
          title: { type: 'STRING' },
          metaTitle: { type: 'STRING' },
          metaDescription: { type: 'STRING' },
          category: { type: 'STRING' },
          readTime: { type: 'STRING' },
          excerpt: { type: 'STRING' },
          atAGlanceSummary: {
            type: 'ARRAY',
            items: { type: 'STRING' },
          },
          sections: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                heading: { type: 'STRING' },
                paragraphs: {
                  type: 'ARRAY',
                  items: { type: 'STRING' },
                },
                table: {
                  type: 'OBJECT',
                  properties: {
                    caption: { type: 'STRING' },
                    headers: {
                      type: 'ARRAY',
                      items: { type: 'STRING' },
                    },
                    rows: {
                      type: 'ARRAY',
                      items: {
                        type: 'ARRAY',
                        items: { type: 'STRING' },
                      },
                    },
                  },
                  required: ['caption', 'headers', 'rows'],
                },
              },
              required: ['heading', 'paragraphs'],
            },
          },
          relatedCarSlugs: {
            type: 'ARRAY',
            items: { type: 'STRING' },
          },
          faqs: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                question: { type: 'STRING' },
                answer: { type: 'STRING' },
              },
              required: ['question', 'answer'],
            },
          },
        },
        required: [
          'slug',
          'title',
          'metaTitle',
          'metaDescription',
          'category',
          'readTime',
          'excerpt',
          'atAGlanceSummary',
          'sections',
          'relatedCarSlugs',
          'faqs',
        ],
      },
    },
  };

  let lastError = null;

  for (let i = 0; i < GEMINI_MODELS.length; i += 1) {
    const model = GEMINI_MODELS[i];
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (response.status === 503 || response.status === 429) {
      const errText = await response.text();
      lastError = new Error(`Model ${model} returned HTTP ${response.status}: ${errText}`);
      console.warn(`Model ${model} returned HTTP ${response.status}.`);
      if (i < GEMINI_MODELS.length - 1) {
        console.warn('Waiting 3 seconds before falling back to the next model...');
        await sleep(3000);
      }
      continue;
    }

    if (!response.ok) {
      const errText = await response.text();
      lastError = new Error(`Model ${model} HTTP ${response.status}: ${errText}`);
      if (response.status === 404 || response.status >= 500) {
        console.warn(`Model ${model} unavailable (HTTP ${response.status}). Trying next model...`);
        continue;
      }
      throw lastError;
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      throw new Error(`Unexpected Gemini API response structure from ${model}: ${JSON.stringify(data)}`);
    }

    const parsed = JSON.parse(rawText);
    console.log(`Generated buying guide candidate using model: ${model}`);
    return parsed;
  }

  throw lastError || new Error('All Gemini fallback models failed.');
}

async function main() {
  // Schedule guard: runs on the 15th & 30th every month, and on Feb 28th only
  const { month, day, isoDate } = getIstDateParts();
  if (process.env.GITHUB_EVENT_NAME === 'schedule' && day === 28 && month !== 2) {
    console.log(
      `Scheduled run triggered on ${isoDate} (the 28th of month ${month}, which is not February). Exiting cleanly without generating.`
    );
    process.exit(0);
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('Error: GEMINI_API_KEY environment variable is not set.');
    process.exit(1);
  }

  const guidesData = readJson(GUIDES_PATH);
  const inventoryData = readJson(INVENTORY_PATH);
  const businessData = readJson(BUSINESS_PATH);
  const faqsData = readJson(FAQS_PATH);

  const existingGuides = Array.isArray(guidesData.guides) ? guidesData.guides : [];
  const existingTitles = new Set(existingGuides.map((g) => normalizeText(g.title)));
  const existingSlugs = new Set(existingGuides.map((g) => g.slug));

  const activeVehicles = (inventoryData.vehicles || []).filter(
    (v) => v.feedAvailability !== 'out_of_stock'
  );
  const validActiveSlugs = new Set(activeVehicles.map((v) => v.slug));

  const suggestedTopic = TOPIC_IDEAS[existingGuides.length % TOPIC_IDEAS.length];

  let acceptedGuide = null;
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    const candidate = await requestNewGuideFromGemini(
      apiKey,
      existingGuides,
      activeVehicles,
      suggestedTopic,
      attempt
    );

    if (
      !candidate?.title?.trim() ||
      !candidate?.metaDescription?.trim() ||
      !Array.isArray(candidate?.sections) ||
      candidate.sections.length < 3 ||
      !Array.isArray(candidate?.atAGlanceSummary) ||
      candidate.atAGlanceSummary.length === 0 ||
      !Array.isArray(candidate?.faqs) ||
      candidate.faqs.length === 0
    ) {
      console.warn(`Attempt ${attempt} returned incomplete guide fields, retrying...`);
      continue;
    }

    if (existingTitles.has(normalizeText(candidate.title))) {
      console.warn(`Attempt ${attempt} duplicated an existing guide title, retrying...`);
      continue;
    }

    const filteredSlugs = (Array.isArray(candidate.relatedCarSlugs) ? candidate.relatedCarSlugs : [])
      .filter((s) => validActiveSlugs.has(s));

    const finalSlugs =
      filteredSlugs.length > 0
        ? Array.from(new Set(filteredSlugs)).slice(0, 3)
        : activeVehicles.slice(0, 2).map((v) => v.slug);

    const hasTable = candidate.sections.some((s) => s.table && Array.isArray(s.table.rows) && s.table.rows.length > 0);
    if (!hasTable && attempt === 1) {
      console.warn('Attempt 1 missing comparison table, retrying...');
      continue;
    }

    const cleanedSections = candidate.sections.map((sec) => {
      const cleaned = {
        heading: String(sec.heading || '').trim(),
        paragraphs: (Array.isArray(sec.paragraphs) ? sec.paragraphs : [])
          .map((p) => String(p || '').trim())
          .filter(Boolean),
      };
      if (sec.table && Array.isArray(sec.table.headers) && Array.isArray(sec.table.rows) && sec.table.rows.length > 0) {
        cleaned.table = {
          caption: String(sec.table.caption || 'Comparison Overview').trim(),
          headers: sec.table.headers.map((h) => String(h || '').trim()),
          rows: sec.table.rows.map((row) => row.map((cell) => String(cell || '').trim())),
        };
      }
      return cleaned;
    });

    const formatted = {
      slug: slugify(candidate.slug || candidate.title, existingSlugs),
      title: candidate.title.trim(),
      metaTitle: (candidate.metaTitle || `${candidate.title.trim()} – MD Motors`).trim(),
      metaDescription: candidate.metaDescription.trim(),
      category: String(candidate.category || 'Nashik Buying Guide').trim(),
      publishedDate: isoDate,
      readTime: String(candidate.readTime || '6 min read').trim(),
      excerpt: String(candidate.excerpt || candidate.metaDescription).trim(),
      atAGlanceSummary: candidate.atAGlanceSummary.map((p) => String(p || '').trim()).filter(Boolean),
      sections: cleanedSections,
      relatedCarSlugs: finalSlugs,
      faqs: candidate.faqs.slice(0, 3).map((f) => ({
        question: String(f.question || '').trim(),
        answer: String(f.answer || '').trim(),
      })),
    };

    const wordCount = countGuideWords(formatted);
    console.log(`Guide word count: ${wordCount}`);
    if (wordCount < 650 && attempt === 1) {
      console.warn(`Attempt 1 word count too low (${wordCount} words), retrying for 800+ words...`);
      continue;
    }

    acceptedGuide = formatted;
    break;
  }

  if (!acceptedGuide) {
    throw new Error('Failed to generate a valid bi-monthly guide after retries.');
  }

  guidesData.guides = [...existingGuides, acceptedGuide];
  fs.writeFileSync(GUIDES_PATH, `${JSON.stringify(guidesData, null, 2)}\n`, 'utf8');

  const siteUrl = businessData.siteUrl.replace(/\/+$/, '');
  const sitemapXml = buildSitemapXmlContent(inventoryData, guidesData, siteUrl);
  fs.writeFileSync(SITEMAP_PATH, sitemapXml, 'utf8');

  const llmsTxt = buildLlmsTxtContent(businessData, inventoryData, guidesData, faqsData, siteUrl);
  fs.writeFileSync(LLMS_PATH, llmsTxt, 'utf8');

  console.log(`Added bi-monthly guide (/guides/${acceptedGuide.slug}): ${acceptedGuide.title}`);
  console.log('Updated src/data/guides.json, public/sitemap.xml, and public/llms.txt successfully.');
}

main().catch((err) => {
  console.error('generate-bimonthly-guide failed:', err);
  process.exit(1);
});
