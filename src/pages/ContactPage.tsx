import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import EnquiryForm from '../components/EnquiryForm';
import {
  business,
  getGoogleMapsDirectionsUrl,
  getGoogleMapsEmbedUrl,
  getPhoneHref,
  getWhatsAppUrl,
} from '../utils/links';
import { getRouteSeoMeta } from '../utils/seo';

export default function ContactPage() {
  const seo = getRouteSeoMeta('/contact');

  return (
    <>
      <SeoHead
        title={seo.title}
        description={seo.description}
        canonicalPath="/contact"
        ogImage={seo.ogImage}
        structuredData={seo.structuredData}
      />

      <section className="bg-zinc-950 text-white py-14 sm:py-18 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-3">
          <p className="text-sm font-semibold text-[#38BDF8]">Contact MD Motors</p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Visit Our Showroom in Nashik
          </h1>
          <p className="text-base text-zinc-300 leading-relaxed">
            Reach us directly by phone or WhatsApp, get directions to Nandur Naka on Aurangabad Road, or send an enquiry below.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Address, Phone, WhatsApp, Editable Hours */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-zinc-200 rounded-lg p-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#1B86C9] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <h2 className="text-base font-bold text-zinc-950">Showroom Address</h2>
                    <p className="text-sm text-zinc-600 leading-relaxed">
                      {business.address.formatted}
                    </p>
                    <a
                      href={getGoogleMapsDirectionsUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#126AA2] hover:underline pt-1"
                    >
                      <span>Open Google Maps Directions</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-5 border-t border-zinc-100">
                  <Phone className="w-5 h-5 text-[#1B86C9] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-2 w-full">
                    <h2 className="text-base font-bold text-zinc-950">Phone & WhatsApp</h2>
                    <p className="text-sm text-zinc-600">
                      Call or message our Nashik desk directly:
                    </p>
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      <a
                        href={getPhoneHref()}
                        className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-zinc-950 hover:bg-zinc-800 rounded-md transition-colors tabular-nums"
                      >
                        <Phone className="w-4 h-4" aria-hidden="true" />
                        <span>{business.contact.phoneDisplay}</span>
                      </a>
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#1B86C9] hover:bg-[#126AA2] rounded-md transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Editable Business Hours */}
                <div className="flex items-start gap-3.5 pt-5 border-t border-zinc-100">
                  <Clock className="w-5 h-5 text-[#1B86C9] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-2.5 w-full">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-base font-bold text-zinc-950">Business Hours</h2>
                      <span className="text-xs font-medium text-zinc-500">
                        {business.businessHours.isConfirmed ? 'Confirmed' : 'Pending Confirmation'}
                      </span>
                    </div>
                    <dl className="space-y-1.5 text-sm">
                      {business.businessHours.schedule.map((row) => (
                        <div key={row.day} className="flex justify-between gap-4">
                          <dt className="text-zinc-600">{row.day}</dt>
                          <dd className="font-medium text-zinc-900 text-right tabular-nums">
                            {row.hours}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <p className="text-xs text-zinc-500 bg-zinc-50 border border-zinc-200 rounded-md p-2.5 leading-relaxed">
                      {business.businessHours.editableNotice}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>

          {/* Google Maps Embed (Zero paid API key required) */}
          <div className="bg-white border border-zinc-200 rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-zinc-950">
                  MD Motors Location Map
                </h2>
                <p className="text-xs sm:text-sm text-zinc-500">
                  {business.address.formatted}
                </p>
              </div>
              <a
                href={getGoogleMapsDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#1B86C9] hover:bg-[#126AA2] rounded-md transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                <span>Launch Navigation</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="aspect-[16/9] max-h-[420px] w-full bg-zinc-100">
              <iframe
                title="MD Motors Nashik Location on Google Maps"
                src={getGoogleMapsEmbedUrl()}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
