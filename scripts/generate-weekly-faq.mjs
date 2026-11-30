import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildLlmsTxtContent } from './lib/llms.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const FAQS_PATH = path.join(ROOT_DIR, 'src/data/faqs.json');
const BUSINESS_PATH = path.join(ROOT_DIR, 'src/data/business.json');
const INVENTORY_PATH = path.join(ROOT_DIR, 'src/data/inventory.json');
const GUIDES_PATH = path.join(ROOT_DIR, 'src/data/guides.json');
const LLMS_PATH = path.join(ROOT_DIR, 'public/llms.txt');

const GEMINI_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-3.6-flash',
  'gemini-3.8-flash',
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const TOPIC_POOL = [
  'MH15 Nashik RTO RC transfer, NOC, or Form 29/30/35 rules',
  'Used diesel vs petrol car maintenance, mileage, and BS4/BS6 rules in Nashik',
  'Used car loan, down payment, CIBIL score, and EMI rules in Maharashtra',
  'Pre-delivery inspection (PDI) checklist for second hand cars in Nashik',
  'Motor insurance transfer, NCB retention, and renewal before used car delivery',
  'Buying a certified pre-owned car from MD Motors at Aurangabad Road, Nandur Naka, Nashik',
];

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function normalizeQuestion(q) {
  return String(q || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function slugifyId(text, existingIds) {
  const base = String(text || 'nashik-faq')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .split('-')
    .slice(0, 6)
    .join('-') || 'nashik-faq';

  if (!existingIds.has(base)) return base;
  const dateSuffix = new Date().toISOString().slice(0, 10);
  const dated = `${base}-${dateSuffix}`;
  if (!existingIds.has(dated)) return dated;

  let counter = 2;
  while (existingIds.has(`${dated}-${counter}`)) {
    counter += 1;
  }
  return `${dated}-${counter}`;
}

async function requestNewFaqFromGemini(apiKey, existingQuestions, suggestedTopic, attempt) {
  const existingListText = existingQuestions
    .map((q, idx) => `${idx + 1}. ${q}`)
    .join('\n');

  const prompt = `You are writing one new, helpful, accurate FAQ entry for used car buyers in Nashik, Maharashtra, India for the dealership website "MD Motors – The Best Used Car Mall in Nashik" (located at Aurangabad Road, Nandur Naka, Nashik, Maharashtra 422003, Phone/WhatsApp: +91 74982 65885).

Target focus for this week's FAQ (if not already covered): ${suggestedTopic}

CRITICAL RULES:
1. Do NOT repeat, rephrase, or duplicate ANY of the existing questions listed below. Pick a fresh, specific, practical angle that a real Nashik second-hand car buyer searches for.
2. Keep the answer concise, accurate, practical, and helpful (2 to 4 clear sentences, around 45–85 words).
3. Ground all dealership references accurately:
   - Business: MD Motors
   - Location: Aurangabad Road, Nandur Naka, Nashik 422003
   - Phone/WhatsApp: +91 74982 65885
   - Do NOT invent fake discounts, fake warranty years, fake bank tie-ups, or unverified cars in stock.
4. Use one clear category name such as: "RTO & Paperwork", "Inspection & Quality", "Finance & EMI", "Diesel vs Petrol", "Insurance", or "Showroom & Buying".
5. Respond with valid JSON only matching the requested schema.

Existing questions (DO NOT REPEAT ANY OF THESE):
${existingListText}${attempt > 1 ? '\n\nNote: Previous attempt overlapped with an existing question—choose a completely distinct question topic.' : ''}`;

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
          category: { type: 'STRING' },
          question: { type: 'STRING' },
          answer: { type: 'STRING' },
        },
        required: ['category', 'question', 'answer'],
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
    if (!parsed?.question?.trim() || !parsed?.answer?.trim() || !parsed?.category?.trim()) {
      throw new Error(`Incomplete FAQ JSON returned from ${model}: ${rawText}`);
    }

    console.log(`Generated FAQ using model: ${model}`);
    return {
      category: parsed.category.trim(),
      question: parsed.question.trim(),
      answer: parsed.answer.trim(),
    };
  }

  throw lastError || new Error('All Gemini fallback models failed.');
}

async function main() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('Error: GEMINI_API_KEY environment variable is not set.');
    process.exit(1);
  }

  const faqsData = readJson(FAQS_PATH);
  const business = readJson(BUSINESS_PATH);
  const inventory = readJson(INVENTORY_PATH);
  const guides = readJson(GUIDES_PATH);

  const existingFaqs = Array.isArray(faqsData.faqs) ? faqsData.faqs : [];
  const existingQuestions = existingFaqs.map((f) => f.question);
  const normalizedExisting = new Set(existingQuestions.map(normalizeQuestion));
  const existingIds = new Set(existingFaqs.map((f) => f.id));

  const topicIndex = existingFaqs.length % TOPIC_POOL.length;
  const suggestedTopic = TOPIC_POOL[topicIndex];

  let generated = null;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const candidate = await requestNewFaqFromGemini(
      apiKey,
      existingQuestions,
      suggestedTopic,
      attempt
    );
    const normCandidate = normalizeQuestion(candidate.question);
    if (!normalizedExisting.has(normCandidate)) {
      generated = candidate;
      break;
    }
    console.warn(`Attempt ${attempt} generated a duplicate question, retrying...`);
  }

  if (!generated) {
    throw new Error('Failed to generate a unique non-duplicate FAQ after 3 attempts.');
  }

  const newEntry = {
    id: slugifyId(generated.question, existingIds),
    category: generated.category,
    question: generated.question,
    answer: generated.answer,
    createdAt: new Date().toISOString().slice(0, 10),
  };

  faqsData.faqs = [...existingFaqs, newEntry];
  fs.writeFileSync(FAQS_PATH, `${JSON.stringify(faqsData, null, 2)}\n`, 'utf8');

  const llmsContent = buildLlmsTxtContent(
    business,
    inventory,
    guides,
    faqsData,
    business.siteUrl
  );
  fs.writeFileSync(LLMS_PATH, llmsContent, 'utf8');

  console.log(`Added weekly FAQ (${newEntry.id}): ${newEntry.question}`);
  console.log('Updated src/data/faqs.json and public/llms.txt successfully.');
}

main().catch((err) => {
  console.error('generate-weekly-faq failed:', err);
  process.exit(1);
});
