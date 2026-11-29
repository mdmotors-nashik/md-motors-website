import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import VehicleCard from '../components/VehicleCard';
import EnquiryForm from '../components/EnquiryForm';
import { inventory } from '../utils/productFeed';
import {
  business,
  getGoogleMapsDirectionsUrl,
  getPhoneHref,
  getWhatsAppUrl,
} from '../utils/links';

const HERO_IMAGE = '/src/assets/images/hero_md_motors_showroom_clean_1795694237803.jpg';
const INSPECTION_IMAGE = '/src/assets/images/showroom_inspection_clean_1795694237087.jpg';

const pillars = [
  {
    num: '01.',
    title: 'Multi-Point Quality Inspection',
    body: 'Every pre-owned vehicle undergoes thorough mechanical, bodyline, and interior checks before reaching our showroom floor.',
  },
  {
    num: '02.',
    title: 'Transparent History & Paperwork',
    body: 'Clear ownership details, odometer verification, insurance status, and guided RC transfer assistance with no hidden surprises.',
  },
  {
    num: '03.',
    title: 'Hatchbacks to Luxury Cars',
    body: 'Thoughtfully curated selection across compact hatchbacks, executive sedans, family SUVs, MPVs, and luxury pre-owned sedans.',
  },
  {
    num: '04.',
    title: '10+ Years Serving Nashik',
    body: 'Over a decade of personalized automotive guidance at our Nandur Naka, Aurangabad Road showroom.',
  },
];

export default function HomePage() {
  const featuredVehicles = inventory.vehicles.filter((v) => v.featured).slice(0, 3);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': ['AutoDealer', 'LocalBusiness'],
    name: business.fullTitle,
    description: business.description,
    telephone: '+91-74982-65885',
    url: business.siteUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.line1,
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      postalCode: business.address.postalCode,
      addressCountry: 'IN',
    },
  };

  return (
    <>
      <SeoHead
        title="MD Motors – The Best Used Car Mall in Nashik"
        description="Find your perfect pre-owned car in Nashik at MD Motors. 10+ years of experience offering inspected hatchbacks, sedans, SUVs, and luxury cars at Nandur Naka."
        canonicalPath="/"
        structuredData={structuredData}
      />

      {/* 1. Hero Section */}
      <section className="relative bg-black text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={HERO_IMAGE}
            alt="MD Motors pre-owned automotive showroom pavilion in Nashik"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-black/92 via-black/75 to-black/35"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl space-y-6">
            <p className="text-sm font-medium text-[#38BDF8] tracking-wide">
              Nashik <span aria-hidden="true">·</span> Aurangabad Road, Nandur Naka
            </p>

            <h1
              className="font-display font-bold text-white tracking-tight leading-[1.08]"
              style={{ fontSize: 'clamp(2.25rem, 4.3vw, 3.75rem)', textWrap: 'balance' }}
            >
              Find Your Perfect Pre-Owned Car in Nashik.
            </h1>

            <p className="text-base sm:text-lg text-zinc-200 leading-relaxed max-w-xl">
              Backed by over <strong className="font-semibold text-white">10+ years of automotive experience</strong>, MD Motors brings quality-inspected hatchbacks, sedans, SUVs, and luxury pre-owned cars together under one roof with transparent guidance.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <Link
                to="/inventory"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#1B86C9] hover:bg-[#126AA2] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <span>Explore Available Cars</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="w-4 h-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
                <span>Contact Us on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Showroom Trust Anchors Strip */}
      <section className="bg-zinc-950 text-zinc-200 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-0.5">
            <p className="text-xl sm:text-2xl font-bold text-white font-display tabular-nums">
              10+ Years
            </p>
            <p className="text-xs sm:text-sm text-zinc-400">Pre-owned market experience</p>
          </div>
          <div className="space-y-0.5">
            <p className="text-xl sm:text-2xl font-bold text-white font-display">
              Inspected Vehicles
            </p>
            <p className="text-xs sm:text-sm text-zinc-400">Hatchbacks, sedans, SUVs & luxury</p>
          </div>
          <div className="space-y-0.5">
            <p className="text-xl sm:text-2xl font-bold text-white font-display">
              Transparent Info
            </p>
            <p className="text-xs sm:text-sm text-zinc-400">Clear paperwork & ownership details</p>
          </div>
          <div className="space-y-0.5">
            <p className="text-xl sm:text-2xl font-bold text-white font-display tabular-nums">
              {business.contact.phoneDisplay}
            </p>
            <p className="text-xs sm:text-sm text-zinc-400">Direct showroom assistance</p>
          </div>
        </div>
      </section>

      {/* 2. Featured Showroom Stock Section */}
      <section className="py-16 lg:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-sm font-semibold text-[#126AA2]">Featured Showroom Stock</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight">
                Available Pre-Owned Vehicles
              </h2>
              <p className="text-base text-zinc-600">
                Quality-inspected vehicles currently available at our Nandur Naka showroom in Nashik with verified service history and transparent pricing.
              </p>
            </div>

            <Link
              to="/inventory"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-zinc-900 bg-white border border-zinc-300 hover:border-[#1B86C9] hover:text-[#126AA2] rounded-md transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>Browse All Inventory</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {featuredVehicles.some((v) => v.isDemoSample) && (
            <div
              role="note"
              className="mb-8 px-4 py-3 bg-white border border-zinc-200 rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-zinc-700"
            >
              <div>
                <strong className="font-semibold text-zinc-950">Sample Demo Listings:</strong>{' '}
                {inventory.disclaimer}
              </div>
              <a
                href={getWhatsAppUrl('Hello MD Motors, please share your current live car stock in Nashik.')}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#126AA2] hover:underline whitespace-nowrap shrink-0"
              >
                Request Live Stock
              </a>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why Choose MD Motors & Experience / Trust Section */}
      <section className="py-16 lg:py-24 bg-white border-y border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Image Column */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative rounded-lg overflow-hidden border border-zinc-200 bg-zinc-100 flex-1 min-h-[320px]">
                <img
                  src={INSPECTION_IMAGE}
                  alt="Technician inspecting a pre-owned SUV inside MD Motors quality inspection bay"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-8">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-[#126AA2]">
                  Why Choose MD Motors
                </p>
                <h2
                  className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  A Decade of Trust in Nashik’s Pre-Owned Car Market
                </h2>
                <p className="text-base text-zinc-600 leading-relaxed">
                  {business.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-2 border-t border-zinc-200">
                {pillars.map((item) => (
                  <div key={item.num} className="space-y-1.5 pt-2">
                    <h3 className="text-base font-bold text-zinc-950">
                      <span className="text-[#1B86C9] font-mono mr-1.5">{item.num}</span>
                      {item.title}
                    </h3>
                    <p className="text-sm text-zinc-600 leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/about"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-zinc-950 hover:bg-zinc-800 rounded-md transition-colors"
                >
                  <span>Read About MD Motors</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <div className="inline-flex items-center gap-2 text-sm text-zinc-700">
                  <ShieldCheck className="w-4 h-4 text-[#1B86C9]" aria-hidden="true" />
                  <span>Quality Assurance & Personalized Assistance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Customer Enquiry & Showroom Location Section */}
      <section className="py-16 lg:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Showroom Info & Trust */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-[#126AA2]">Visit Our Nashik Showroom</p>
                <h2 className="text-3xl font-bold text-zinc-950 tracking-tight">
                  Talk Directly With Our Car Advisors
                </h2>
                <p className="text-base text-zinc-600 leading-relaxed">
                  Looking for a specific model, budget, or body type? Visit MD Motors at Nandur Naka or reach out via call or WhatsApp for personalized recommendations.
                </p>
              </div>

              <div className="bg-white border border-zinc-200 rounded-lg p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#1B86C9] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-950">Showroom Address</h3>
                    <p className="text-sm text-zinc-600 mt-0.5">{business.address.formatted}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-zinc-100">
                  <Phone className="w-5 h-5 text-[#1B86C9] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-950">Phone & WhatsApp</h3>
                    <a
                      href={getPhoneHref()}
                      className="text-sm font-semibold text-[#126AA2] hover:underline tabular-nums mt-0.5 inline-block"
                    >
                      {business.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-zinc-100">
                  <CheckCircle2 className="w-5 h-5 text-[#1B86C9] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-950">Showroom Hours</h3>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      Timings are subject to confirmation — please call before visiting.
                    </p>
                  </div>
                </div>

                <div className="pt-3 flex flex-wrap gap-3">
                  <a
                    href={getGoogleMapsDirectionsUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[42px] inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-zinc-900 bg-zinc-100 hover:bg-zinc-200 rounded-md transition-colors"
                  >
                    Get Google Maps Directions
                  </a>
                  <a
                    href={getPhoneHref()}
                    className="min-h-[42px] inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-zinc-950 hover:bg-zinc-800 rounded-md transition-colors"
                  >
                    Call Now
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
