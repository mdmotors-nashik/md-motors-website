export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  createdAt?: string;
}

export interface GuideTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  table?: GuideTable;
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface BuyingGuide {
  slug: string;
  title: string;
  metaTitle?: string;
  metaDescription: string;
  category: string;
  publishedDate: string;
  readTime: string;
  excerpt: string;
  atAGlanceSummary?: string[];
  atAGlance?: string[];
  sections: GuideSection[];
  relatedCarSlugs: string[];
  faqs: GuideFaq[];
}
