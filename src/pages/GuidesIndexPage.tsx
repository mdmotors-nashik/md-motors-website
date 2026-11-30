import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import guidesData from '../data/guides.json';
import { BuyingGuide } from '../types/seo';
import { getRouteSeoMeta } from '../utils/seo';
import { getWhatsAppUrl } from '../utils/links';

export default function GuidesIndexPage() {
  const seo = getRouteSeoMeta('/guides');
  const guides = guidesData.guides as BuyingGuide[];

  return (
    <>
      <SeoHead
        title={seo.title}
        description={seo.description}
        canonicalPath="/guides"
        ogImage={seo.ogImage}
        structuredData={seo.structuredData}
      />

      {/* Header */}
      <section className="bg-zinc-950 text-white py-12 sm:py-16 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="inline-flex items-center gap-1 p-1 bg-zinc-900 border border-zinc-800 rounded-lg">
            <Link
              to="/faq"
              className="px-4 py-1.5 text-xs sm:text-sm font-medium rounded-md text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Frequently Asked Questions
            </Link>
            <Link
              to="/guides"
              className="px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-md bg-[#1B86C9] text-white whitespace-nowrap shrink-0"
            >
              Nashik Buying Guides
            </Link>
          </div>

          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-semibold text-[#38BDF8]">
              Local Automotive Insights · Nashik
            </p>
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Used Car Buying Guides for Nashik Buyers
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Practical checklists, MH15 Nashik RTO RC transfer steps, and head-to-head model comparisons built around our inspected showroom inventory.
            </p>
          </div>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="py-12 lg:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {guides.map((guide, index) => (
              <article
                key={guide.slug}
                className="bg-white border border-zinc-200 rounded-lg p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-zinc-300"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <span className="font-mono font-semibold text-[#126AA2]">
                      0{index + 1}.
                    </span>
                    <span>{guide.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{guide.readTime}</span>
                  </div>

                  <Link
                    to={`/guides/${guide.slug}`}
                    className="block group focus-visible:outline-2 focus-visible:outline-[#1B86C9]"
                  >
                    <h2 className="text-xl font-bold text-zinc-950 tracking-tight group-hover:text-[#126AA2] transition-colors">
                      {guide.title}
                    </h2>
                  </Link>

                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {guide.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-zinc-100 flex items-center justify-between gap-3">
                  <Link
                    to={`/guides/${guide.slug}`}
                    className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-semibold text-[#126AA2] hover:underline"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <span className="text-xs text-zinc-400 tabular-nums">
                    {guide.publishedDate}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="bg-white border border-zinc-200 rounded-lg p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-zinc-950">
                Want Personalized Advice for Your Budget in Nashik?
              </h2>
              <p className="text-sm text-zinc-600">
                Compare available cars in person at Aurangabad Road, Nandur Naka or message us on WhatsApp.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/inventory"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-zinc-900 bg-zinc-100 hover:bg-zinc-200 rounded-md transition-colors whitespace-nowrap"
              >
                <span>View Available Cars</span>
              </Link>
              <a
                href={getWhatsAppUrl('Hello MD Motors Nashik, I read your buying guides and want car recommendations.')}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B86C9] hover:bg-[#126AA2] rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Advisor</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
