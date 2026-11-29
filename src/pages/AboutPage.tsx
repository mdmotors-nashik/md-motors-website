import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { business, getPhoneHref, getWhatsAppUrl } from '../utils/links';

const INSPECTION_IMAGE = '/src/assets/images/showroom_inspection_clean_1795694237087.jpg';

const segments = [
  {
    num: '01.',
    title: 'City Hatchbacks',
    detail: 'Fuel-efficient, nimble daily commuters suited for Nashik city traffic and first-time buyers.',
  },
  {
    num: '02.',
    title: 'Executive Sedans',
    detail: 'Refined highway comfort, spacious rear seating, and smooth automatic or manual drivetrains.',
  },
  {
    num: '03.',
    title: 'Family SUVs & MPVs',
    detail: '5-seater and 7-seater vehicles inspected for family road trips, ground clearance, and reliability.',
  },
  {
    num: '04.',
    title: 'Luxury Pre-Owned Cars',
    detail: 'Curated German and premium marques offering flagship refinement with transparent service backgrounds.',
  },
];

export default function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us | MD Motors – The Best Used Car Mall in Nashik"
        description="Learn about MD Motors in Nashik. Over 10+ years of experience offering quality-inspected pre-owned hatchbacks, sedans, SUVs, and luxury cars with transparent service."
        canonicalPath="/about"
      />

      <section className="bg-zinc-950 text-white py-14 sm:py-20 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl space-y-4">
          <p className="text-sm font-semibold text-[#38BDF8]">About MD Motors</p>
          <h1
            className="text-3xl sm:text-5xl font-bold tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            10+ Years of Trusted Pre-Owned Car Expertise in Nashik
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
            {business.description}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-zinc-950 tracking-tight">
              Quality Assurance & Customer-First Guidance
            </h2>
            <p className="text-base text-zinc-600 leading-relaxed">
              Buying a second-hand vehicle requires clarity at every step—from mechanical condition and odometer authenticity to ownership history and RTO paperwork. Over the past decade at Aurangabad Road, Nandur Naka, MD Motors has built long-standing relationships across Nashik by focusing on honest evaluations rather than hurried sales.
            </p>
            <p className="text-base text-zinc-600 leading-relaxed">
              Whether you are upgrading your family car, buying your first hatchback, or evaluating a pre-owned luxury sedan, our advisors take the time to understand your budget, daily driving requirements, and maintenance expectations.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/inventory"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B86C9] hover:bg-[#126AA2] rounded-md transition-colors"
              >
                <span>Explore Available Cars</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-zinc-900 bg-zinc-100 hover:bg-zinc-200 rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#126AA2]" aria-hidden="true" />
                <span>Speak With Us on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-zinc-200 bg-zinc-100 h-full min-h-[320px]">
              <img
                src={INSPECTION_IMAGE}
                alt="Pre-owned vehicle multi-point inspection at MD Motors Nashik"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-semibold text-[#126AA2]">Vehicle Categories</p>
            <h2 className="text-3xl font-bold text-zinc-950 tracking-tight">
              Curated Across Every Segment & Budget
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {segments.map((seg) => (
              <div
                key={seg.num}
                className="bg-white border border-zinc-200 rounded-lg p-6 space-y-2.5"
              >
                <span className="text-sm font-mono font-semibold text-[#1B86C9] block">
                  {seg.num}
                </span>
                <h3 className="text-lg font-bold text-zinc-950">{seg.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{seg.detail}</p>
              </div>
            ))}
          </div>

          <div className="bg-zinc-950 text-white rounded-lg p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h3 className="text-xl font-bold">Visit MD Motors at Nandur Naka</h3>
              <p className="text-sm text-zinc-300">{business.address.formatted}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={getPhoneHref()}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-md transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#1B86C9]" aria-hidden="true" />
                <span>{business.contact.phoneDisplay}</span>
              </a>
              <Link
                to="/contact"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B86C9] hover:bg-[#126AA2] rounded-md transition-colors"
              >
                <span>Contact & Directions</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
