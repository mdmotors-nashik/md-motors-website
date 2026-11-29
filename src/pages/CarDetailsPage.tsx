import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import VehicleCard from '../components/VehicleCard';
import EnquiryForm from '../components/EnquiryForm';
import { inventory } from '../utils/productFeed';
import {
  business,
  formatKilometres,
  getPhoneHref,
  getVehiclePublicPath,
  getVehicleWhatsAppUrl,
} from '../utils/links';

export default function CarDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const normalizedSlug = slug?.replace(/\/+$/, '') ?? '';
  const vehicle = inventory.vehicles.find((v) => v.slug === normalizedSlug);

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveImgIdx(0);
    setLightboxOpen(false);
    window.scrollTo(0, 0);
  }, [normalizedSlug]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight' && vehicle) {
        setActiveImgIdx((i) => (i + 1) % vehicle.images.length);
      }
      if (e.key === 'ArrowLeft' && vehicle) {
        setActiveImgIdx((i) => (i - 1 + vehicle.images.length) % vehicle.images.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, vehicle]);

  if (!vehicle) {
    return (
      <>
        <SeoHead
          title="Vehicle Not Found | MD Motors Nashik"
          description="The requested vehicle listing could not be found. Browse available sample pre-owned cars at MD Motors Nashik."
          canonicalPath="/inventory"
        />
        <section className="py-24 bg-[#F8FAFC]">
          <div className="max-w-2xl mx-auto px-4 text-center space-y-5">
            <h1 className="text-3xl font-bold text-zinc-950">Vehicle Listing Not Found</h1>
            <p className="text-zinc-600">
              This vehicle URL may have changed or been removed. Browse our current sample inventory or contact MD Motors Nashik directly.
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <Link
                to="/inventory"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B86C9] hover:bg-[#126AA2] rounded-md"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Inventory</span>
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const canonicalPath = getVehiclePublicPath(vehicle.slug);
  const relatedVehicles = inventory.vehicles
    .filter((v) => v.id !== vehicle.id)
    .slice(0, 3);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': ['Car', 'Product'],
    name: `${vehicle.year} ${vehicle.brand} ${vehicle.model} ${vehicle.variant}`,
    description: vehicle.description,
    brand: {
      '@type': 'Brand',
      name: vehicle.brand,
    },
    model: vehicle.model,
    vehicleModelDate: String(vehicle.year),
    fuelType: vehicle.fuelType,
    vehicleTransmission: vehicle.transmission,
    bodyType: vehicle.bodyType,
    color: vehicle.color,
    mileageFromOdometer: {
      '@type': 'QuantitativeValue',
      value: vehicle.kilometres,
      unitCode: 'KMT',
    },
    itemCondition: 'https://schema.org/UsedCondition',
    image: vehicle.images.map((img) => `${business.siteUrl}${img.src}`),
    offers: {
      '@type': 'Offer',
      price: vehicle.priceINR,
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url: `${business.siteUrl}${canonicalPath}`,
      seller: {
        '@type': 'AutoDealer',
        name: business.fullTitle,
        telephone: '+91-74982-65885',
      },
    },
  };

  const activeImage = vehicle.images[activeImgIdx] ?? vehicle.images[0];

  const specs = [
    { label: 'Brand', value: vehicle.brand },
    { label: 'Model', value: vehicle.model },
    { label: 'Variant', value: vehicle.variant },
    { label: 'Body Type', value: vehicle.bodyType },
    { label: 'Manufacturing Year', value: String(vehicle.year) },
    { label: 'Fuel Type', value: vehicle.fuelType },
    { label: 'Transmission', value: vehicle.transmission },
    { label: 'Kilometres Driven', value: formatKilometres(vehicle.kilometres) },
    { label: 'Ownership', value: vehicle.ownership },
    { label: 'Exterior Colour', value: vehicle.color },
    { label: 'Registration', value: vehicle.registration },
    { label: 'Insurance', value: vehicle.insurance },
  ];

  return (
    <>
      <SeoHead
        title={`${vehicle.year} ${vehicle.brand} ${vehicle.model} ${vehicle.variant} | MD Motors Nashik`}
        description={`${vehicle.availabilityStatus}: ${vehicle.year} ${vehicle.brand} ${vehicle.model} ${vehicle.variant}, ${vehicle.fuelType}, ${vehicle.transmission}, ${formatKilometres(vehicle.kilometres)}. Enquire at MD Motors Nashik (${business.contact.phoneDisplay}).`}
        canonicalPath={canonicalPath}
        ogImage={vehicle.images[0]?.src}
        ogType="product"
        structuredData={structuredData}
      />

      <div className="bg-[#F8FAFC] border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-zinc-500">
            <Link to="/" className="hover:text-zinc-900">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/inventory" className="hover:text-zinc-900">
              Inventory
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-zinc-900 font-medium truncate">
              {vehicle.year} {vehicle.brand} {vehicle.model}
            </span>
          </nav>

          <Link
            to="/inventory"
            className="inline-flex items-center gap-1.5 font-semibold text-[#126AA2] hover:underline whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All Inventory</span>
          </Link>
        </div>
      </div>

      {/* Main Vehicle Details Module */}
      <section className="py-8 lg:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Demo Disclosure only shown for sample demo listings */}
          {vehicle.isDemoSample && (
            <div
              role="note"
              className="mb-8 px-4 py-3 bg-[#EFF8FF] border border-[#1B86C9]/25 rounded-md text-xs sm:text-sm text-zinc-800"
            >
              <strong className="font-semibold text-[#0B3C5D]">Sample Demonstration Listing:</strong>{' '}
              This vehicle profile demonstrates layout, specifications, and SEO structure. It is not live available inventory—call or WhatsApp{' '}
              <span className="font-semibold tabular-nums">{business.contact.phoneDisplay}</span> to check current cars at our Nashik showroom.
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Multi-Photo Gallery */}
            <div className="lg:col-span-7 space-y-4">
              <div className="relative aspect-[4/3] w-full bg-zinc-100 rounded-lg overflow-hidden border border-zinc-200">
                {activeImage && (
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="w-full h-full block cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#1B86C9]"
                    aria-label="Open full-size image viewer"
                  >
                    <img
                      src={activeImage.src}
                      alt={activeImage.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                )}

                {vehicle.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImgIdx(
                          (i) => (i - 1 + vehicle.images.length) % vehicle.images.length
                        )
                      }
                      aria-label="Previous vehicle photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImgIdx((i) => (i + 1) % vehicle.images.length)
                      }
                      aria-label="Next vehicle photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                {vehicle.images.map((img, idx) => (
                  <button
                    key={img.caption}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    className={`group text-left rounded-md overflow-hidden border transition-all focus-visible:outline-2 focus-visible:outline-[#1B86C9] ${
                      idx === activeImgIdx
                        ? 'border-[#1B86C9] ring-2 ring-[#1B86C9]/25'
                        : 'border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    <div className="aspect-[4/3] bg-zinc-100 overflow-hidden">
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="px-2 py-1.5 text-xs font-medium text-zinc-700 truncate bg-white">
                      {img.caption}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: Contiguous Vehicle Summary & Enquiry Module */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 bg-[#F8FAFC] border border-zinc-200 rounded-lg p-6 sm:p-7 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-zinc-600">
                    {vehicle.brand} <span aria-hidden="true">·</span> {vehicle.bodyType}
                  </span>
                  <span
                    className={`font-semibold ${
                      vehicle.isDemoSample ? 'text-[#126AA2]' : 'text-emerald-700'
                    }`}
                  >
                    {vehicle.availabilityStatus}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
                  {vehicle.year} {vehicle.brand} {vehicle.model}
                </h1>
                <p className="text-base text-zinc-600 font-medium">{vehicle.variant}</p>
              </div>

              <div className="pt-4 border-t border-zinc-200 flex items-baseline justify-between gap-4">
                <div>
                  <span className="text-xs text-zinc-500 block">
                    {vehicle.isDemoSample ? 'Sample Asking Price' : 'Asking Price (Slightly Negotiable)'}
                  </span>
                  <span className="text-3xl font-bold text-zinc-950 font-display tabular-nums">
                    {vehicle.priceDisplay}
                  </span>
                </div>
                <span className="text-xs font-mono text-zinc-500 tabular-nums">
                  ₹{vehicle.priceINR.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Quick 4-stat summary */}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-zinc-200 text-sm tabular-nums">
                <div className="bg-white border border-zinc-200 rounded-md p-3">
                  <span className="text-xs text-zinc-500 block">Kilometres</span>
                  <span className="font-semibold text-zinc-950">
                    {formatKilometres(vehicle.kilometres)}
                  </span>
                </div>
                <div className="bg-white border border-zinc-200 rounded-md p-3">
                  <span className="text-xs text-zinc-500 block">Fuel Type</span>
                  <span className="font-semibold text-zinc-950">{vehicle.fuelType}</span>
                </div>
                <div className="bg-white border border-zinc-200 rounded-md p-3">
                  <span className="text-xs text-zinc-500 block">Transmission</span>
                  <span className="font-semibold text-zinc-950">{vehicle.transmission}</span>
                </div>
                <div className="bg-white border border-zinc-200 rounded-md p-3">
                  <span className="text-xs text-zinc-500 block">Ownership</span>
                  <span className="font-semibold text-zinc-950">{vehicle.ownership}</span>
                </div>
              </div>

              {/* Primary CTAs */}
              <div className="space-y-3 pt-2">
                <a
                  href={getVehicleWhatsAppUrl(vehicle.title, vehicle.year, vehicle.isDemoSample)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-white bg-[#1B86C9] hover:bg-[#126AA2] rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-[#1B86C9]"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>

                <a
                  href={getPhoneHref()}
                  className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-zinc-900 bg-white border border-zinc-300 hover:border-zinc-900 rounded-md transition-colors tabular-nums focus-visible:outline-2 focus-visible:outline-[#1B86C9]"
                >
                  <Phone className="w-4 h-4 text-[#1B86C9]" aria-hidden="true" />
                  <span>Call {business.contact.phoneDisplay}</span>
                </a>
              </div>

              <p className="text-xs text-zinc-500 leading-relaxed">
                Showroom: {business.address.formatted}
              </p>
            </div>
          </div>

          {/* Overview, Specs & Highlights */}
          <div className="mt-14 pt-12 border-t border-zinc-200 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-zinc-950">Vehicle Overview</h2>
                <p className="text-base text-zinc-600 leading-relaxed">
                  {vehicle.description}
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-zinc-950">Key Highlights</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {vehicle.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-zinc-700 bg-[#F8FAFC] border border-zinc-200 rounded-md p-3.5"
                    >
                      <Check className="w-4 h-4 text-[#1B86C9] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-zinc-950">Complete Specifications</h2>
                <dl className="grid grid-cols-1 sm:grid-cols-2 border-t border-zinc-200">
                  {specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-3.5 px-2 border-b border-zinc-200 flex items-center justify-between gap-4 text-sm"
                    >
                      <dt className="text-zinc-500">{spec.label}</dt>
                      <dd className="font-semibold text-zinc-950 text-right tabular-nums">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="lg:col-span-5">
              <EnquiryForm
                defaultCarInterest={`${vehicle.year} ${vehicle.brand} ${vehicle.model}${vehicle.isDemoSample ? ' (Sample Reference)' : ''}`}
                compact
              />
            </div>
          </div>
        </div>
      </section>

      {/* Related Vehicles */}
      {relatedVehicles.length > 0 && (
        <section className="py-14 bg-[#F8FAFC] border-t border-zinc-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 mb-8">
              <h2 className="text-2xl font-bold text-zinc-950">More Vehicles</h2>
              <Link
                to="/inventory"
                className="text-sm font-semibold text-[#126AA2] hover:underline"
              >
                View Full Inventory
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {relatedVehicles.map((rel) => (
                <VehicleCard key={rel.id} vehicle={rel} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Image Lightbox Modal */}
      {lightboxOpen && activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Vehicle photo gallery viewer"
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close image viewer"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="max-w-5xl w-full space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="w-full max-h-[80vh] object-contain rounded-md"
            />
            <p className="text-center text-sm text-zinc-300">{activeImage.caption}</p>
          </div>
        </div>
      )}
    </>
  );
}
