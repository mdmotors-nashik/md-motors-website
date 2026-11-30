import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, MessageCircle, Phone } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import VehicleCard from '../components/VehicleCard';
import guidesData from '../data/guides.json';
import { inventory } from '../utils/productFeed';
import { BuyingGuide } from '../types/seo';
import { getRouteSeoMeta } from '../utils/seo';
import { business, getPhoneHref, getWhatsAppUrl } from '../utils/links';

export default function GuideDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const normalizedSlug = slug?.replace(/\/+$/, '') ?? '';
  const guides = guidesData.guides as BuyingGuide[];
  const guide = guides.find((g) => g.slug === normalizedSlug);

  if (!guide) {
    const fallbackSeo = getRouteSeoMeta('/guides');
    return (
      <>
        <SeoHead
          title={fallbackSeo.title}
          description={fallbackSeo.description}
          canonicalPath="/guides"
          structuredData={fallbackSeo.structuredData}
        />
        <section className="py-24 bg-[#F8FAFC]">
          <div className="max-w-2xl mx-auto px-4 text-center space-y-4">
            <h1 className="text-3xl font-bold text-zinc-950">Guide Not Found</h1>
            <p className="text-zinc-600">
              Browse all Nashik used car buying guides and MH15 RTO checklists at MD Motors.
            </p>
            <Link
              to="/guides"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B86C9] hover:bg-[#126AA2] rounded-md"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Buying Guides</span>
            </Link>
          </div>
        </section>
      </>
    );
  }

  const canonicalPath = `/guides/${guide.slug}`;
  const seo = getRouteSeoMeta(canonicalPath);
  const summaryPoints = guide.atAGlanceSummary ?? guide.atAGlance ?? [];
  const linkedVehicles = inventory.vehicles.filter((v) =>
    guide.relatedCarSlugs.includes(v.slug)
  );

  return (
    <>
      <SeoHead
        title={seo.title}
        description={seo.description}
        canonicalPath={canonicalPath}
        ogType="article"
        ogImage={seo.ogImage}
        structuredData={seo.structuredData}
      />

      {/* Breadcrumb Bar */}
      <div className="bg-[#F8FAFC] border-b border-zinc-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-zinc-500">
            <Link to="/" className="hover:text-zinc-900">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/guides" className="hover:text-zinc-900">
              Buying Guides
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-zinc-900 font-medium truncate max-w-[240px] sm:max-w-md">
              {guide.title}
            </span>
          </nav>

          <Link
            to="/guides"
            className="inline-flex items-center gap-1.5 font-semibold text-[#126AA2] hover:underline whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All Guides</span>
          </Link>
        </div>
      </div>

      {/* Article Container */}
      <article className="py-10 lg:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Header */}
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-zinc-500">
              <span className="font-semibold text-[#126AA2]">{guide.category}</span>
              <span aria-hidden="true">·</span>
              <span>{guide.readTime}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={guide.publishedDate}>Updated {guide.publishedDate}</time>
            </div>

            <h1
              className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {guide.title}
            </h1>

            <p className="text-base sm:text-lg text-zinc-600 leading-relaxed">
              {guide.excerpt}
            </p>
          </header>

          {/* At-a-Glance Summary Box (Hairline border, clean typography, zero thick left accent bar) */}
          <section
            aria-label="At-a-Glance Summary"
            className="bg-[#EFF8FF] border border-[#1B86C9]/25 rounded-lg p-6 sm:p-7 space-y-3"
          >
            <h2 className="text-base sm:text-lg font-bold text-zinc-950">
              At-a-Glance Summary
            </h2>
            <ul className="space-y-2.5">
              {summaryPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm sm:text-base text-zinc-800">
                  <Check className="w-4 h-4 text-[#126AA2] shrink-0 mt-1" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Article Sections with Question-Based H2s & Comparison Tables */}
          <div className="space-y-10">
            {guide.sections.map((sec) => (
              <section key={sec.heading} className="space-y-4">
                <h2 className="text-2xl font-bold text-zinc-950 tracking-tight">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p) => (
                  <p key={p} className="text-base text-zinc-700 leading-relaxed">
                    {p}
                  </p>
                ))}

                {sec.table && (
                  <div className="pt-2 overflow-x-auto">
                    <table className="w-full text-left border-collapse border border-zinc-200 rounded-lg overflow-hidden text-sm">
                      <caption className="text-left text-xs font-semibold text-zinc-500 pb-2">
                        {sec.table.caption}
                      </caption>
                      <thead className="bg-zinc-950 text-white">
                        <tr>
                          {sec.table.headers.map((h) => (
                            <th key={h} scope="col" className="px-4 py-3 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-200 bg-white tabular-nums">
                        {sec.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-[#F8FAFC]">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 ${
                                  cIdx === 0 ? 'font-semibold text-zinc-950' : 'text-zinc-700'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Guide-Specific Quick FAQs */}
          {guide.faqs.length > 0 && (
            <section className="pt-8 border-t border-zinc-200 space-y-4">
              <h2 className="text-2xl font-bold text-zinc-950 tracking-tight">
                Key Questions Answered
              </h2>
              <div className="space-y-4">
                {guide.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="bg-[#F8FAFC] border border-zinc-200 rounded-lg p-5 space-y-1.5"
                  >
                    <h3 className="text-base font-bold text-zinc-950">{faq.question}</h3>
                    <p className="text-sm text-zinc-600 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Direct WhatsApp & Showroom CTA */}
          <div className="bg-zinc-950 text-white rounded-lg p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1">
              <h2 className="text-xl font-bold">Book a Test Drive at MD Motors Nashik</h2>
              <p className="text-sm text-zinc-300">
                {business.address.formatted}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={getWhatsAppUrl(`Hello MD Motors Nashik, I read "${guide.title}" and would like to enquire about available cars.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B86C9] hover:bg-[#126AA2] rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Book via WhatsApp</span>
              </a>
              <a
                href={getPhoneHref()}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-md transition-colors tabular-nums whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#1B86C9]" aria-hidden="true" />
                <span>{business.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </article>

      {/* Featured Vehicles Referenced in This Guide */}
      {linkedVehicles.length > 0 && (
        <section className="py-14 bg-[#F8FAFC] border-t border-zinc-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold text-zinc-950">
                Available Cars Featured in This Guide
              </h2>
              <Link
                to="/inventory"
                className="text-sm font-semibold text-[#126AA2] hover:underline"
              >
                Explore All Available Cars
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {linkedVehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
