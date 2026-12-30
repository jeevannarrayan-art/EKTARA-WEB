import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_INFO, PRODUCTION_TRACKS, type ProductionTrack } from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface ProductionPartnerSectionProps {
  onSelectProductionInquiry: (subject: string) => void;
}

export function ProductionPartnerSection({
  onSelectProductionInquiry,
}: ProductionPartnerSectionProps) {
  const [activeId, setActiveId] = useState<ProductionTrack['id']>('line-production');
  const activeTrack =
    PRODUCTION_TRACKS.find((track) => track.id === activeId) ?? PRODUCTION_TRACKS[0];

  return (
    <section id="production" className="bg-white border-b border-zinc-200 py-14 sm:py-20 lg:py-28">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
        {/* Section Intro */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 pb-8 sm:pb-12 border-b border-zinc-200">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#D62E18] mb-3">
              For Production Houses &amp; Directors
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#111113] text-balance">
              Partner with a trusted Line Production &amp; Post-Production team.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-zinc-600 max-w-md leading-relaxed">
            We work closely with producers, executive teams, and directors to safeguard budgets, schedules, and creative continuity on set and in post.
          </p>
        </div>

        {/* Interactive Track Switcher: stacked full-width on narrow phones */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Production leadership roles"
            className="flex flex-col sm:inline-flex sm:flex-row items-stretch sm:items-center gap-1 p-1 bg-zinc-100 rounded-sm w-full sm:w-auto"
          >
            {PRODUCTION_TRACKS.map((track) => {
              const isActive = track.id === activeId;
              return (
                <button
                  key={track.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveId(track.id)}
                  className={`min-h-[42px] sm:min-h-0 px-4 py-2 text-xs sm:text-sm font-semibold rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D62E18] ${
                    isActive
                      ? 'bg-[#111113] text-white'
                      : 'text-zinc-600 hover:text-[#111113]'
                  }`}
                >
                  {track.tabLabel}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onSelectProductionInquiry(activeTrack.tabLabel)}
            className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 text-sm font-semibold text-[#D62E18] hover:text-[#B32310] transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request availability &amp; schedule brief
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Asymmetric 2-column content grid: single column on mobile */}
        <div className="mt-7 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl sm:text-3xl font-semibold text-[#111113] leading-snug text-balance">
                {activeTrack.heading}
              </h3>
              <p className="mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed">
                {activeTrack.summary}
              </p>

              <div className="mt-7 sm:mt-8 divide-y divide-zinc-200 border-t border-b border-zinc-200">
                {activeTrack.deliverables.map((item, idx) => (
                  <div key={item.title} className="py-4 flex gap-3.5 sm:gap-4">
                    <span className="font-mono tabular-nums text-xs text-zinc-400 pt-1 shrink-0">
                      0{idx + 1}.
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-sm sm:text-base font-semibold text-[#111113]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm text-zinc-600 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-y-2 sm:gap-x-6 text-sm text-zinc-600">
              <span>
                Production desk:{' '}
                <a
                  href={BRAND_INFO.phoneHref}
                  className="font-mono tabular-nums font-medium text-[#111113] hover:text-[#D62E18] transition-colors whitespace-nowrap"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-zinc-300">·</span>
              <a
                href={BRAND_INFO.emailHref}
                className="font-medium text-[#111113] hover:text-[#D62E18] transition-colors break-all sm:break-normal"
              >
                {BRAND_INFO.email}
              </a>
            </div>
          </div>

          {/* Right visual frame: full uncropped 4:3 on mobile, stretched on desktop */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[440px] overflow-hidden bg-[#0D0D0E] rounded-sm border border-zinc-200">
              <ResilientImage
                src={activeTrack.image}
                alt={activeTrack.imageAlt}
                fallbackTitle={activeTrack.tabLabel}
                className="w-full h-full object-contain lg:object-cover object-center transition-transform duration-500"
              />
            </div>
            <p className="mt-3 text-xs text-zinc-500 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
              <span>{activeTrack.imageCaption}</span>
              <span className="text-zinc-400 shrink-0">{BRAND_INFO.name}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
