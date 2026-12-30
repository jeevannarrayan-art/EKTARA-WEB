import { useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { STUDIO_SERVICES, type StudioService } from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onInquireService: (serviceTitle: string) => void;
}

export function ServicesSection({ onInquireService }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<StudioService | null>(null);

  const featured = STUDIO_SERVICES[0];
  const secondary = STUDIO_SERVICES.slice(1);

  return (
    <section id="services" className="bg-[#FAFAFA] border-b border-zinc-200 py-14 sm:py-20 lg:py-28">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
        {/* Heading */}
        <div className="max-w-2xl mb-10 sm:mb-14">
          <p className="text-xs font-medium tracking-wide text-[#D62E18] mb-3">
            Studio Capabilities
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#111113] text-balance">
            Every craft under one roof—cinema, sound, finishing, print, and stills.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed">
            Built to serve feature filmmakers, independent creators, authors, and brands needing reliable production quality without fragmented vendors.
          </p>
        </div>

        {/* Asymmetric Bento Layout: single column on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* Featured full-width service banner */}
          <article className="lg:col-span-12 group bg-white border border-zinc-200 rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative w-full aspect-[16/9] lg:aspect-auto lg:min-h-[360px] overflow-hidden bg-[#0D0D0E]">
              <ResilientImage
                src={featured.image}
                alt={featured.imageAlt}
                fallbackTitle={featured.title}
                className="w-full h-full object-contain lg:object-cover object-center transition-transform duration-500 lg:group-hover:scale-[1.02]"
              />
            </div>

            <div className="lg:col-span-5 p-5 sm:p-8 lg:p-9 flex flex-col justify-between">
              <div>
                <p className="text-xs text-zinc-500 flex flex-wrap items-center gap-x-2 gap-y-1 mb-3">
                  <span className="font-mono tabular-nums text-[#D62E18] font-medium">
                    {featured.index}.
                  </span>
                  <span>{featured.categoryLabel}</span>
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#111113] tracking-tight">
                  {featured.title}
                </h3>
                <p className="mt-3.5 sm:mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed">
                  {featured.summary}
                </p>

                <ul className="mt-5 sm:mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm text-zinc-700">
                  {featured.capabilities.slice(0, 4).map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#D62E18] shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 sm:mt-8 pt-5 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(featured)}
                  className="min-h-[44px] sm:min-h-0 text-sm font-semibold text-[#111113] hover:text-[#D62E18] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  View full scope
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onInquireService(featured.title)}
                  className="min-h-[44px] sm:min-h-0 px-4 py-2.5 sm:py-2 text-xs font-semibold text-white bg-[#111113] hover:bg-[#D62E18] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Discuss Project
                </button>
              </div>
            </div>
          </article>

          {/* Secondary 4 services: single column on mobile, 2x2 on desktop */}
          {secondary.map((service) => (
            <article
              key={service.id}
              className="lg:col-span-6 group bg-white border border-zinc-200 rounded-sm overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D0D0E]">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  fallbackTitle={service.title}
                  className="w-full h-full object-contain lg:object-cover object-center transition-transform duration-500 lg:group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-5 sm:p-8 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-xs text-zinc-500 flex flex-wrap items-center gap-x-2 gap-y-1 mb-2.5">
                    <span className="font-mono tabular-nums text-[#D62E18] font-medium">
                      {service.index}.
                    </span>
                    <span>{service.categoryLabel}</span>
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#111113] tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="min-h-[44px] sm:min-h-0 text-sm font-semibold text-[#111113] hover:text-[#D62E18] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    Service details
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onInquireService(service.title)}
                    className="min-h-[44px] sm:min-h-0 text-xs font-semibold text-zinc-600 hover:text-[#D62E18] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Request Quote
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="relative bg-white w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-sm border border-zinc-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`relative w-full bg-[#0D0D0E] ${
                selectedService.featured ? 'aspect-[16/9]' : 'aspect-[4/3]'
              }`}
            >
              <ResilientImage
                src={selectedService.image}
                alt={selectedService.imageAlt}
                fallbackTitle={selectedService.title}
                className="w-full h-full object-contain object-center"
              />
              <button
                type="button"
                aria-label="Close details"
                onClick={() => setSelectedService(null)}
                className="absolute top-2.5 right-2.5 w-11 h-11 rounded-sm bg-black/75 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-8">
              <p className="text-xs text-zinc-500 flex flex-wrap items-center gap-x-2 gap-y-1 mb-2">
                <span className="font-mono tabular-nums text-[#D62E18] font-medium">
                  {selectedService.index}.
                </span>
                <span>{selectedService.categoryLabel}</span>
              </p>
              <h3
                id="service-modal-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#111113]"
              >
                {selectedService.title}
              </h3>
              <p className="mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed">
                {selectedService.description}
              </p>

              <div className="mt-6 pt-6 border-t border-zinc-200">
                <h4 className="text-sm font-semibold text-[#111113] mb-3">
                  Key Deliverables &amp; Scope
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-zinc-700">
                  {selectedService.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#D62E18] shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-zinc-500 max-w-sm">
                  <span className="font-semibold text-zinc-700">Ideal for:</span>{' '}
                  {selectedService.idealFor}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedService.title;
                    setSelectedService(null);
                    onInquireService(title);
                  }}
                  className="w-full sm:w-auto min-h-[46px] px-5 py-2.5 text-sm font-semibold text-white bg-[#D62E18] hover:bg-[#B32310] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Enquire About This Service
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
