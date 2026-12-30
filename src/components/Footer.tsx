import { BRAND_INFO } from '../data/studioData';

export function Footer() {
  return (
    <footer className="bg-[#0D0D0E] text-zinc-300 border-t border-white/10">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-9 sm:gap-10 pb-10 sm:pb-12 border-b border-white/10">
          {/* Brand Column with full uploaded logo */}
          <div className="md:col-span-5 min-w-0">
            <a
              href="#top"
              className="inline-flex items-center bg-white px-3.5 py-2.5 rounded-sm max-w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0452C]"
            >
              <img
                src={BRAND_INFO.logoFullWhite}
                alt="Ektara Art Studios"
                className="h-12 sm:h-14 w-auto max-w-full object-contain"
              />
            </a>

            <p className="mt-5 text-sm text-zinc-400 leading-relaxed max-w-sm">
              We provide line production, post-production coordination, cinema works, audio production, publishing, and media workshops from Kerala.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-white mb-4">
              Sections
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <a href="#production" className="hover:text-white transition-colors">
                  Line Production
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Studio Services
                </a>
              </li>
              <li>
                <a href="#academy" className="hover:text-white transition-colors">
                  Media Academy
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Address Column */}
          <div className="md:col-span-4 min-w-0">
            <h3 className="text-xs font-semibold tracking-wide text-white mb-4">
              Studio Address
            </h3>
            <address className="not-italic text-sm text-zinc-400 leading-relaxed">
              {BRAND_INFO.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <div className="mt-4 space-y-1.5 text-sm">
              <a
                href={BRAND_INFO.phoneHref}
                className="block font-mono tabular-nums text-zinc-200 hover:text-[#F0452C] transition-colors"
              >
                {BRAND_INFO.phoneDisplay}
              </a>
              <a
                href={BRAND_INFO.emailHref}
                className="block text-zinc-200 hover:text-[#F0452C] transition-colors break-all"
              >
                {BRAND_INFO.email}
              </a>
              <a
                href={BRAND_INFO.websiteHref}
                target="_blank"
                rel="noreferrer"
                className="block text-zinc-400 hover:text-white transition-colors break-all"
              >
                {BRAND_INFO.website}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} {BRAND_INFO.name}. All rights reserved.</p>
          <p>Ettumanoor, Kottayam, Kerala</p>
        </div>
      </div>
    </footer>
  );
}
