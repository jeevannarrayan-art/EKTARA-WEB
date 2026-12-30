import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_INFO } from '../data/studioData';

interface HeaderProps {
  onBookConsultation: () => void;
}

const NAV_LINKS = [
  { href: '#production', label: 'Line Production' },
  { href: '#services', label: 'Services' },
  { href: '#academy', label: 'Academy' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ onBookConsultation }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solidHeader = scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        solidHeader
          ? 'bg-white/95 backdrop-blur-md border-b border-zinc-200 text-[#111113]'
          : 'bg-[#0D0D0E]/75 backdrop-blur-sm border-b border-white/10 text-white'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: Ektara Art Studios logo + prominent single-line brand title */}
        <a
          href="#top"
          className="flex items-center gap-2 sm:gap-3 min-w-0 shrink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D62E18] rounded-sm"
        >
          <span className="inline-flex items-center bg-white rounded-[3px] px-1 py-0.5 sm:px-1.5 shrink-0">
            <img
              src={BRAND_INFO.logoFullWhite}
              alt="Ektara Art Studios logo"
              className="h-8 sm:h-10 w-auto object-contain shrink-0"
            />
          </span>
          <span className="font-display text-base sm:text-xl font-semibold tracking-tight whitespace-nowrap truncate">
            {BRAND_INFO.name}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className={`hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium ${
            solidHeader ? 'text-zinc-600' : 'text-zinc-200'
          }`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap shrink-0 transition-colors duration-150 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 hover:after:w-full after:transition-all after:duration-200 ${
                solidHeader
                  ? 'hover:text-[#111113] after:bg-[#D62E18]'
                  : 'hover:text-white after:bg-[#F0452C]'
              } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D62E18] rounded-sm`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookConsultation();
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide text-white bg-[#D62E18] hover:bg-[#B32310] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D62E18]"
          >
            Book Consultation
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm cursor-pointer transition-colors ${
              solidHeader
                ? 'text-[#111113] hover:bg-zinc-100'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-200 bg-white px-5 py-5">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-zinc-800 border-b border-zinc-100 hover:text-[#D62E18] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookConsultation();
            }}
            className="mt-4 w-full py-3 px-4 text-sm font-semibold text-white bg-[#D62E18] hover:bg-[#B32310] rounded-sm transition-colors cursor-pointer"
          >
            Book Consultation
          </button>
        </div>
      )}
    </header>
  );
}
