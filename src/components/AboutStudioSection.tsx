import { useState } from 'react';
import { Check, Copy, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/studioData';

export function AboutStudioSection() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <section id="about" className="bg-white border-b border-zinc-200 py-14 sm:py-20 lg:py-28">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: Official Full Ektara Art Studios Logo */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-zinc-200 rounded-sm p-6 sm:p-12 flex flex-col items-center justify-center">
              <img
                src={BRAND_INFO.logoFullWhite}
                alt="Ektara Art Studios — Media Production House and Academy official logo"
                className="w-full max-w-[300px] sm:max-w-[340px] h-auto object-contain"
              />
            </div>

            <p className="mt-4 text-xs text-zinc-500 text-center lg:text-left">
              {BRAND_INFO.name} · {BRAND_INFO.tagline}
            </p>
          </div>

          {/* Right: Studio Team Contact Directory */}
          <div className="lg:col-span-7 min-w-0">
            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#111113] text-balance">
              {BRAND_INFO.name}
            </h2>
            <p className="mt-1.5 text-sm font-medium text-zinc-500">
              {BRAND_INFO.tagline}
            </p>

            <p className="mt-5 sm:mt-6 text-sm sm:text-base text-zinc-600 leading-relaxed max-w-2xl">
              We operate at the meeting point of disciplined cinema production and hands-on media education. For visiting and regional production houses, our team delivers clear budgeting, on-ground logistics, and dependable post-production supervision. For emerging storytellers, we open our studio into practical workshops across writing, direction, cinematography, sound, performance, and print.
            </p>

            {/* Clean Contact Directory with Copy Actions */}
            <div className="mt-7 sm:mt-8 border-t border-zinc-200 divide-y divide-zinc-200">
              <div className="py-4 flex flex-col min-[400px]:flex-row min-[400px]:items-center justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <Phone className="w-4 h-4 text-[#D62E18] mt-1 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs text-zinc-500">Phone / Production Desk</div>
                    <a
                      href={BRAND_INFO.phoneHref}
                      className="font-mono tabular-nums text-sm sm:text-base font-medium text-[#111113] hover:text-[#D62E18] transition-colors whitespace-nowrap"
                    >
                      {BRAND_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(BRAND_INFO.phoneDisplay, 'phone')}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-0 px-3 py-1.5 text-xs font-medium text-zinc-600 hover:text-[#111113] border border-zinc-200 hover:border-zinc-300 rounded-sm transition-colors whitespace-nowrap shrink-0 self-start min-[400px]:self-auto cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#D62E18]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex flex-col min-[400px]:flex-row min-[400px]:items-center justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <Mail className="w-4 h-4 text-[#D62E18] mt-1 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-zinc-500">Email</div>
                    <a
                      href={BRAND_INFO.emailHref}
                      className="text-sm sm:text-base font-medium text-[#111113] hover:text-[#D62E18] transition-colors break-all block"
                    >
                      {BRAND_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(BRAND_INFO.email, 'email')}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-0 px-3 py-1.5 text-xs font-medium text-zinc-600 hover:text-[#111113] border border-zinc-200 hover:border-zinc-300 rounded-sm transition-colors whitespace-nowrap shrink-0 self-start min-[400px]:self-auto cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#D62E18]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D62E18] mt-1 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs text-zinc-500">Studio Address</div>
                  <address className="not-italic text-sm sm:text-base text-[#111113] leading-relaxed">
                    {BRAND_INFO.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Globe className="w-4 h-4 text-[#D62E18] mt-1 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs text-zinc-500">Website</div>
                  <a
                    href={BRAND_INFO.websiteHref}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm sm:text-base font-medium text-[#111113] hover:text-[#D62E18] transition-colors break-all"
                  >
                    {BRAND_INFO.website}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
