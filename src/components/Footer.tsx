import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  business,
  getGoogleMapsDirectionsUrl,
  getPhoneHref,
  getWhatsAppUrl,
} from '../utils/links';

export default function Footer() {
  return (
    <footer className="bg-black text-zinc-300 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-zinc-800">
          {/* Brand Column with Original Black-Bg Logo */}
          <div className="md:col-span-5 space-y-5">
            <Link to="/" className="inline-block focus-visible:outline-2 focus-visible:outline-[#38BDF8]">
              <img
                src={business.logos.darkBg}
                alt="MD Motors – The Car's Nation"
                className="h-24 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </Link>
            <p className="text-sm leading-relaxed text-zinc-400 max-w-md">
              {business.tagline} Backed by {business.experienceYears} years of trusted automotive experience across inspected second hand hatchbacks, sedans, SUVs, and luxury cars in Nashik.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wide">Explore</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-zinc-400 hover:text-[#38BDF8] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/inventory" className="text-zinc-400 hover:text-[#38BDF8] transition-colors">
                  Available Cars
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-zinc-400 hover:text-[#38BDF8] transition-colors">
                  FAQ &amp; Buying Help
                </Link>
              </li>
              <li>
                <Link to="/guides" className="text-zinc-400 hover:text-[#38BDF8] transition-colors">
                  Nashik Buying Guides
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-zinc-400 hover:text-[#38BDF8] transition-colors">
                  About MD Motors
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-zinc-400 hover:text-[#38BDF8] transition-colors">
                  Contact &amp; Directions
                </Link>
              </li>
            </ul>
          </div>

          {/* Showroom Contact Column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wide">Showroom Location</h3>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#2997D8] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{business.address.formatted}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#2997D8] shrink-0" aria-hidden="true" />
                <a
                  href={getPhoneHref()}
                  className="text-white hover:text-[#38BDF8] transition-colors tabular-nums font-medium"
                >
                  {business.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#2997D8] shrink-0" aria-hidden="true" />
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#38BDF8] transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
            <div className="pt-2">
              <a
                href={getGoogleMapsDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs font-semibold text-[#38BDF8] hover:text-white transition-colors underline underline-offset-4"
              >
                Open Directions in Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            © 2026 {business.fullTitle}. All rights reserved.
          </p>
          <p>
            Vehicles are subject to prior sale. Confirm current showroom availability directly at {business.contact.phoneDisplay}.
          </p>
        </div>
      </div>
    </footer>
  );
}
