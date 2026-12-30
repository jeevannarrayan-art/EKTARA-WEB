import { ArrowRight } from 'lucide-react';
import { BRAND_INFO, IMAGES } from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onHireLineProducer: () => void;
}

const STUDIO_HIGHLIGHTS = [
  {
    value: 'End-to-End',
    label: 'Line Production & Post Coordination',
  },
  {
    value: '05',
    label: 'Cinema, Audio, Print & Visual Divisions',
  },
  {
    value: '09',
    label: 'Hands-On Media Workshop Disciplines',
  },
  {
    value: 'Kerala',
    label: 'On-Ground Unit Base in Ettumanoor',
  },
];

export function HeroSection({ onHireLineProducer }: HeroSectionProps) {
  return (
    <section id="top" className="relative bg-[#0D0D0E] text-white pt-16 overflow-x-clip">
      {/* Main Hero Canvas */}
      <div className="relative lg:min-h-[680px] flex flex-col lg:flex-row lg:items-center">
        {/* Mobile & Tablet Hero Image: full uncropped 16:9 frame above copy */}
        <div className="relative w-full aspect-[16/9] bg-[#0D0D0E] lg:hidden overflow-hidden">
          <ResilientImage
            src={IMAGES.heroCinemaSet}
            alt="Malayalee film crew shooting at dusk in a traditional Kerala nalukettu courtyard"
            className="w-full h-full object-contain object-center"
            fallbackTitle={BRAND_INFO.name}
            loading="eager"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0D0D0E] to-transparent pointer-events-none"
            aria-hidden="true"
          />
        </div>

        {/* Desktop Background Cinema Photograph */}
        <div className="hidden lg:block absolute inset-0">
          <ResilientImage
            src={IMAGES.heroCinemaSet}
            alt="Malayalee film crew shooting at dusk in a traditional Kerala nalukettu courtyard"
            className="w-full h-full object-cover object-center"
            fallbackTitle={BRAND_INFO.name}
            loading="eager"
          />
          {/* Measured high-contrast scrim */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0D0D0E]/94 via-[#0D0D0E]/65 to-[#0D0D0E]/15"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0D0D0E] via-transparent to-[#0D0D0E]/45"
            aria-hidden="true"
          />
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 max-w-[1240px] w-full mx-auto px-4 sm:px-8 pt-6 pb-12 sm:py-16 lg:py-24">
          <div className="max-w-2xl">
            <h1 className="font-display text-[clamp(2.15rem,8vw,4.5rem)] font-bold leading-[1.06] tracking-tight text-white text-balance">
              {BRAND_INFO.name}
            </h1>

            <p className="mt-3 text-xs sm:text-sm font-medium tracking-wide text-zinc-300 flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>{BRAND_INFO.tagline}</span>
              <span aria-hidden="true" className="text-[#F0452C]">·</span>
              <span>Kottayam, Kerala</span>
            </p>

            <h2 className="mt-5 sm:mt-6 font-display text-xl sm:text-3xl font-medium leading-[1.22] tracking-tight text-zinc-100 text-balance max-w-xl">
              Steady production leadership, from first script to final print.
            </h2>

            <p className="mt-4 text-sm sm:text-lg leading-relaxed text-zinc-300 max-w-xl">
              We partner with production houses as a dependable line production and post-production coordination team—alongside cinema production, audio, publishing, and hands-on filmmaking workshops.
            </p>

            <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={onHireLineProducer}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[46px] px-6 py-3.5 text-sm font-semibold text-white bg-[#D62E18] hover:bg-[#B32310] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0D0E] focus-visible:ring-[#F0452C]"
              >
                Hire Our Production Team
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#academy"
                className="inline-flex items-center justify-center w-full sm:w-auto min-h-[46px] px-6 py-3.5 text-sm font-medium text-white border border-white/25 hover:border-white/60 hover:bg-white/5 transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Explore Media Workshops
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width hairline-separated studio summary strip: single column on mobile */}
      <div className="relative z-10 border-t border-white/12 bg-[#0D0D0E]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
          {STUDIO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="py-5 sm:py-6 lg:py-7 lg:px-6 first:lg:pl-0 last:lg:pr-0">
              <div className="font-mono tabular-nums text-xl sm:text-2xl font-medium text-white tracking-tight">
                {item.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-zinc-400 leading-snug">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
