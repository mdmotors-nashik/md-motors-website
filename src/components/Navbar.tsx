import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, MessageCircle, X } from 'lucide-react';
import { business, getWhatsAppUrl } from '../utils/links';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Inventory', to: '/inventory' },
  { label: 'FAQ & Guides', to: '/faq' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const isRouteActive = (to: string) => {
    if (to === '/') return pathname === '/';
    if (to === '/faq') return pathname === '/faq' || pathname.startsWith('/guides');
    return pathname.startsWith(to);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Original MD Motors Logo (white background, unmodified proportions) */}
        <Link
          to="/"
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B86C9]"
          aria-label="MD Motors – Home"
          onClick={() => setMobileOpen(false)}
        >
          <img
            src={business.logos.lightBg}
            alt="MD Motors – The Car's Nation"
            className="h-11 sm:h-14 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-zinc-700"
        >
          {navLinks.map((item) => {
            const active = isRouteActive(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={() =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B86C9] ${
                    active
                      ? 'text-[#126AA2] font-semibold after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-0.5 after:bg-[#1B86C9]'
                      : 'text-zinc-700 hover:text-zinc-950'
                  }`
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1B86C9] hover:bg-[#126AA2] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B86C9]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp Us</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-zinc-200 text-zinc-900 hover:bg-zinc-50 transition-colors focus-visible:outline-2 focus-visible:outline-[#1B86C9]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-zinc-200 px-4 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {navLinks.map((item) => {
              const active = isRouteActive(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={() =>
                    `min-h-[44px] flex items-center px-3 rounded-md text-base font-medium transition-colors ${
                      active
                        ? 'bg-[#EFF8FF] text-[#126AA2] font-semibold'
                        : 'text-zinc-800 hover:bg-zinc-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
            <Link
              to="/guides"
              onClick={() => setMobileOpen(false)}
              className="min-h-[44px] flex items-center px-3 rounded-md text-base font-medium text-zinc-800 hover:bg-zinc-50"
            >
              Nashik Buying Guides
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-3 min-h-[44px] flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1B86C9] hover:bg-[#126AA2] rounded-md transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp {business.contact.phoneDisplay}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
