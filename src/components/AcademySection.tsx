import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  IMAGES,
  WORKSHOP_CATEGORIES,
  WORKSHOPS,
  type WorkshopCategory,
} from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface AcademySectionProps {
  onEnrollWorkshop: (workshopTitle: string) => void;
}

export function AcademySection({ onEnrollWorkshop }: AcademySectionProps) {
  const [activeCategory, setActiveCategory] = useState<WorkshopCategory>('all');

  const visibleWorkshops =
    activeCategory === 'all'
      ? WORKSHOPS
      : WORKSHOPS.filter((w) => w.category === activeCategory);

  return (
    <section id="academy" className="bg-[#0D0D0E] text-white py-14 sm:py-20 lg:py-28">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
        {/* Top Feature Split: single column on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pb-10 sm:pb-14 border-b border-white/12">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wide text-[#F0452C] mb-3">
              Ektara Media Academy
            </p>
            <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-white text-balance">
              Practical media workshops taught by working filmmakers.
            </h2>
            <p className="mt-4 sm:mt-5 text-sm sm:text-base text-zinc-300 leading-relaxed">
              Our academy bridges the studio floor and the classroom. Aspiring storytellers, students, and independent creators learn directly with real cameras, acoustic vocal booths, editing suites, and field crews across nine core disciplines.
            </p>

            <div className="mt-6 sm:mt-7 pt-5 sm:pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <div className="font-mono tabular-nums text-2xl font-medium text-white">09</div>
                <div className="mt-1 text-xs text-zinc-400">Specialized disciplines</div>
              </div>
              <div>
                <div className="font-mono tabular-nums text-2xl font-medium text-white">Studio + Field</div>
                <div className="mt-1 text-xs text-zinc-400">Small mentor-led cohorts</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <div className="relative w-full aspect-[16/9] lg:aspect-auto lg:flex-1 lg:min-h-[380px] rounded-sm overflow-hidden border border-white/10 bg-[#0D0D0E]">
              <ResilientImage
                src={IMAGES.filmWorkshop}
                alt="Cinematography workshop led by a senior Malayalee cinematographer with students around a cinema camera"
                fallbackTitle="Ektara Media Academy"
                className="w-full h-full object-contain lg:object-cover object-center"
              />
            </div>
            <p className="mt-3 text-xs text-zinc-400">
              Cinematography workshop
            </p>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-zinc-300">
            Showing <span className="font-mono tabular-nums text-white">{visibleWorkshops.length}</span>{' '}
            workshop {visibleWorkshops.length === 1 ? 'track' : 'tracks'}
          </p>

          <div
            role="tablist"
            aria-label="Filter workshop disciplines"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-white/5 border border-white/10 rounded-sm w-full sm:w-auto"
          >
            {WORKSHOP_CATEGORIES.map((cat) => {
              const isActive = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex-1 sm:flex-none min-h-[40px] sm:min-h-0 px-3 sm:px-3.5 py-2 sm:py-1.5 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0452C] ${
                    isActive
                      ? 'bg-[#D62E18] text-white'
                      : 'text-zinc-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial workshop index: single column on mobile */}
        <div className="mt-7 sm:mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/12">
          {visibleWorkshops.map((workshop) => (
            <div
              key={workshop.id}
              className="p-5 sm:p-7 border-r border-b border-white/12 bg-[#0D0D0E] hover:bg-[#161618] transition-colors duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-zinc-400 mb-3">
                  <span className="font-mono tabular-nums text-[#F0452C] font-medium shrink-0">
                    {workshop.index}.
                  </span>
                  <span className="text-right">{workshop.categoryLabel}</span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white tracking-tight">
                  {workshop.title}
                </h3>

                <p className="mt-1.5 text-xs text-zinc-400">
                  {workshop.format}
                </p>

                <p className="mt-4 text-sm text-zinc-300 leading-relaxed">
                  {workshop.summary}
                </p>

                <ul className="mt-5 pt-4 border-t border-white/10 space-y-1.5 text-xs text-zinc-400">
                  {workshop.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-zinc-600 shrink-0">—</span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 sm:mt-6">
                <button
                  type="button"
                  onClick={() => onEnrollWorkshop(workshop.title)}
                  className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 text-xs font-semibold text-white hover:text-[#F0452C] transition-colors cursor-pointer"
                >
                  Request upcoming batch dates
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
