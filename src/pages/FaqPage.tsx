import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import faqData from '../data/faqs.json';
import { FaqItem } from '../types/seo';
import { getRouteSeoMeta } from '../utils/seo';
import { business, getPhoneHref, getWhatsAppUrl } from '../utils/links';

export default function FaqPage() {
  const seo = getRouteSeoMeta('/faq');
  const faqs = faqData.faqs as FaqItem[];

  return (
    <>
      <SeoHead
        title={seo.title}
        description={seo.description}
        canonicalPath="/faq"
        ogImage={seo.ogImage}
        structuredData={seo.structuredData}
      />

      {/* Page Header */}
      <section className="bg-zinc-950 text-white py-12 sm:py-16 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          {/* Segmented Section Switcher: FAQ vs Buying Guides */}
          <div className="inline-flex items-center gap-1 p-1 bg-zinc-900 border border-zinc-800 rounded-lg">
            <Link
              to="/faq"
              className="px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-md bg-[#1B86C9] text-white whitespace-nowrap shrink-0"
            >
              Frequently Asked Questions
            </Link>
            <Link
              to="/guides"
              className="px-4 py-1.5 text-xs sm:text-sm font-medium rounded-md text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Nashik Buying Guides
            </Link>
          </div>

          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-semibold text-[#38BDF8]">
              MD Motors Nashik · Buyer Support
            </p>
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Used Car Buying, Finance &amp; MH15 RC Transfer FAQs
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Clear answers on showroom visits at Aurangabad Road, Nandur Naka, service history checks, used car loan EMI options, car exchange, and Nashik RTO paperwork.
            </p>
          </div>
        </div>
      </section>

      {/* 10 Detailed Q&As */}
      <section className="py-12 lg:py-20 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {faqs.map((item, idx) => (
            <article
              key={item.id}
              className="bg-white border border-zinc-200 rounded-lg p-6 sm:p-7 space-y-2.5"
            >
              <div className="text-xs font-medium text-zinc-500">
                <span className="font-mono text-[#126AA2] font-semibold mr-2">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <span>{item.category}</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-zinc-950 tracking-tight">
                {item.question}
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                {item.answer}
              </p>
            </article>
          ))}

          {/* Cross-link to Guides + Direct WhatsApp CTA */}
          <div className="bg-zinc-950 text-white rounded-lg p-7 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <h2 className="text-xl font-bold">Still Have a Question About a Specific Car?</h2>
              <p className="text-sm text-zinc-300">
                Chat directly with our Nashik showroom team or read our step-by-step local car buying guides.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={getWhatsAppUrl('Hello MD Motors Nashik, I have a question about buying a pre-owned car.')}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B86C9] hover:bg-[#126AA2] rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </a>
              <a
                href={getPhoneHref()}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-md transition-colors tabular-nums whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#1B86C9]" aria-hidden="true" />
                <span>{business.contact.phoneDisplay}</span>
              </a>
              <Link
                to="/guides"
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-zinc-200 border border-zinc-700 hover:border-zinc-400 rounded-md transition-colors whitespace-nowrap"
              >
                <span>Read Buying Guides</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
