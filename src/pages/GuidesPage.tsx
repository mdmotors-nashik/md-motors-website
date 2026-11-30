import { Link } from 'react-router-dom';
import { ArrowRight, HelpCircle, MessageCircle } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { buyingGuides } from '../data/guides';
import { getWhatsAppUrl } from '../utils/links';

export default function GuidesPage() {
  return (
    <>
      <SeoHead canonicalPath="/guides" />

      <section className="bg-zinc-950 text-white py-14 sm:py-18 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-semibold text-[#38BDF8]">
              Nashik Pre-Owned Car Resources
            </p>
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Local Used Car Buying Guides for Nashik Buyers
            </h1>
            <p className="text-base text-zinc-300 leading-relaxed max-w-2xl">
              Practical, transparent comparisons covering MH15 Nashik RTO RC transfers, diesel hatchbacks under ₹7 lakhs, and pre-owned SUVs under ₹12 lakhs.
            </p>
          </div>

          <Link
            to="/faq"
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-md transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <HelpCircle className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
            <span>View All FAQs</span>
          </Link>
        </div>
      </section>

      <section className="py-12 lg:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {buyingGuides.map((guide, index) => (
              <article
                key={guide.slug}
                className="bg-white border border-zinc-200 rounded-lg p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-[#1B86C9] transition-colors"
              >
                <div className="space-y-3">
                  <p className="text-xs text-zinc-500">
                    <span className="font-mono font-semibold text-[#126AA2]">
                      0{index + 1}.
                    </span>{' '}
                    {guide.category} <span aria-hidden="true">·</span> {guide.readTime}
                  </p>

                  <h2 className="text-xl font-bold text-zinc-950 leading-snug tracking-tight">
                    <Link
                      to={`/guides/${guide.slug}`}
                      className="hover:text-[#126AA2] transition-colors"
                    >
                      {guide.title}
                    </Link>
                  </h2>

                  <p className="text-sm text-zinc-600 leading-relaxed">{guide.excerpt}</p>

                  <ul className="pt-2 border-t border-zinc-100 space-y-1.5 text-xs text-zinc-600">
                    {guide.atAGlance.slice(0, 2).map((point) => (
                      <li key={point} className="leading-relaxed">
                        • {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/guides/${guide.slug}`}
                  className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#1B86C9] hover:bg-[#126AA2] rounded-md transition-colors"
                >
                  <span>Read Complete Guide</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          <div className="bg-white border border-zinc-200 rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-zinc-950">
                Looking to Inspect Live Cars in Nashik?
              </h2>
              <p className="text-sm text-zinc-600">
                Browse our current stock online or message MD Motors directly on WhatsApp.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/inventory"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-zinc-900 bg-zinc-100 hover:bg-zinc-200 rounded-md transition-colors"
              >
                <span>Browse Inventory</span>
              </Link>
              <a
                href={getWhatsAppUrl('Hello MD Motors Nashik, I read your buying guides and would like to inspect available cars.')}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B86C9] hover:bg-[#126AA2] rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
