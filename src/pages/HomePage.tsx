import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Bot, Maximize2 } from 'lucide-react';
import { SHOWCASE_ITEMS, STUDIO_IMAGES } from '../data/studioData';
import type { AiTopicId, GalleryCategory, PageRoute, ShowcaseItem } from '../types/studio';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { LightboxModal } from '../components/LightboxModal';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onAskAi: (question: string, topic?: AiTopicId) => void;
}

const GALLERY_FILTERS: GalleryCategory[] = [
  'All',
  '3D Render',
  'VFX',
  'Cyberpunk',
  'Unreal Engine 5',
  'Abstract',
];

const MARQUEE_PHRASES = [
  '3D Modeling & Rendering',
  'Volumetric VFX',
  'Unreal Engine 5',
  'Houdini Pyro',
  'Procedural Shaders',
  'Color & Lighting',
  'Built-In zinter AI',
];

function mapCategoryToTopic(category: ShowcaseItem['category']): AiTopicId {
  switch (category) {
    case 'Unreal Engine 5':
      return 'unreal-engine';
    case 'VFX':
      return 'vfx-compositing';
    case 'Abstract':
      return 'shaders-lighting';
    default:
      return '3d-blender';
  }
}

export function HomePage({ onNavigate, onAskAi }: HomePageProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('All');
  const [selectedItem, setSelectedItem] = useState<ShowcaseItem | null>(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All') return SHOWCASE_ITEMS;
    return SHOWCASE_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const handleAskAboutShowcase = (item: ShowcaseItem) => {
    setSelectedItem(null);
    onAskAi(
      `How can I recreate a look like "${item.title}" (${item.engine})? Explain the modeling, material roughness, and lighting setup: ${item.lightingRecipe}`,
      mapCategoryToTopic(item.category)
    );
  };

  return (
    <div>
      {/* Hero Split */}
      <section className="mx-auto max-w-[1360px] px-5 pt-10 pb-12 sm:px-8 lg:pt-14 lg:pb-16">
        <div className="grid items-stretch gap-8 lg:grid-cols-[1.05fr_1.15fr] lg:gap-12">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-center py-2">
            <p className="text-sm font-medium text-[#00F0FF] tracking-wide">
              Free AI Graphics Mentor, 3D &amp; VFX Studio
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.5rem,4.6vw,4.25rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F2F4F8] max-w-[14ch]">
              Sculpt worlds in light, glass, and motion.
            </h1>

            <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-slate-300">
              Ask <span className="text-[#00F0FF] font-medium">zinter AI</span> any question about
              3D modeling, VFX compositing, shaders, lighting, or graphic design. Explore practical
              step-by-step workflows, essential free apps, and helpful video tutorials.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('studio')}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#00F0FF] px-6 py-3 text-sm font-semibold text-[#09090E] cyan-glow-btn cursor-pointer whitespace-nowrap"
              >
                <Bot className="h-4 w-4" aria-hidden="true" />
                <span>Ask zinter AI</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('learn')}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/14 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-[#8A2BE2]/60 hover:text-white cursor-pointer whitespace-nowrap"
              >
                <span>Browse Tutorials</span>
              </button>
            </div>
          </div>

          {/* Right Dominant Visual Stage */}
          <div className="relative min-h-[320px] lg:min-h-[460px]">
            <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0D0D16] shadow-[0_30px_90px_-35px_rgba(0,240,255,0.28)]">
              <ImageWithFallback
                src={STUDIO_IMAGES.heroSculpt}
                alt="Futuristic 3D kinetic glass and dark chrome sculpture illuminated by cyan and violet lighting"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                loading="eager"
                fallbackTitle="Kinetic Glass Turbine"
                fallbackSubtitle="3D Octane Showcase"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#09090E]/85 via-[#09090E]/30 to-transparent"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => setSelectedItem(SHOWCASE_ITEMS[0])}
                className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 rounded-xl border border-white/12 bg-[#09090E]/75 px-4 py-3 text-left backdrop-blur-md transition-colors hover:border-[#00F0FF]/45 cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-[#F2F4F8]">
                    Kinetic Glass Turbine
                  </p>
                  <p className="truncate text-xs text-slate-300">
                    Octane · 3840 × 2160 · Click to inspect shader &amp; lighting breakdown
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#00F0FF]" aria-hidden="true" />
              </button>
            </div>

            {/* Subtle floating secondary preview accent (desktop only) */}
            <div className="hidden xl:block absolute -top-5 -right-5 w-36 overflow-hidden rounded-xl border border-white/14 bg-[#0D0D16] shadow-[0_18px_40px_rgba(0,0,0,0.65)] animate-float-slow">
              <ImageWithFallback
                src={STUDIO_IMAGES.abstractMotion}
                alt="Abstract translucent glass ribbon render"
                className="aspect-square w-full object-cover"
                fallbackTitle="Motion Study"
              />
            </div>

            <div
              className="hidden xl:block absolute -bottom-6 -left-6 w-40 overflow-hidden rounded-xl border border-white/14 bg-[#0D0D16] shadow-[0_18px_40px_rgba(0,0,0,0.65)] animate-float-slow"
              style={{ animationDelay: '1.8s' }}
            >
              <ImageWithFallback
                src={STUDIO_IMAGES.vfxExplosion}
                alt="Volumetric plasma shockwave VFX render"
                className="aspect-[4/3] w-full object-cover"
                fallbackTitle="VFX Plate"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Summary Row */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-8 md:grid-cols-4">
          <div>
            <p className="font-display text-3xl font-bold text-[#00F0FF]">24/7</p>
            <p className="mt-1 text-sm text-slate-400">Built-in zinter AI graphics guide</p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold tabular-nums text-[#F2F4F8]">$0</p>
            <p className="mt-1 text-sm text-slate-400">Completely free with zero sign-up</p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold tabular-nums text-[#F2F4F8]">12</p>
            <p className="mt-1 text-sm text-slate-400">Curated free &amp; open-source apps</p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold tabular-nums text-[#F2F4F8]">3</p>
            <p className="mt-1 text-sm text-slate-400">Beginner-to-Pro tutorial tracks</p>
          </div>
        </div>
      </section>

      {/* Subtle Marquee Section Divider */}
      <div
        className="overflow-hidden border-y border-white/[0.07] bg-white/[0.015] py-3.5"
        aria-hidden="true"
      >
        <div className="marquee-track flex items-center gap-8 text-sm font-medium text-slate-400">
          {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, idx) => (
            <span key={`${phrase}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span>{phrase}</span>
              <span className="text-[#8A2BE2]">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Showcase Masonry Gallery */}
      <section className="mx-auto max-w-[1360px] px-5 pt-16 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F2F4F8] sm:text-4xl">
              Look-Dev Showcase
            </h2>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-slate-400">
              Select any frame to study its shader roughness, lighting recipe, and ask zinter AI how
              to recreate the technique in Blender, Unreal Engine 5, or Houdini.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#11111A]/80 p-1"
            role="tablist"
            aria-label="Filter gallery by style"
          >
            {GALLERY_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#00F0FF] text-[#09090E]'
                      : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento / Masonry Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, index) => {
            const isHeroSpan = activeFilter === 'All' && index === 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedItem(item)}
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11111A] text-left transition-all duration-300 hover:border-[#00F0FF]/45 hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]/70 ${
                  isHeroSpan ? 'sm:col-span-2 lg:row-span-2' : ''
                }`}
              >
                <div
                  className={`w-full overflow-hidden bg-[#0D0D14] ${
                    isHeroSpan ? 'aspect-[16/10] lg:h-full' : 'aspect-[4/3]'
                  }`}
                >
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    fallbackTitle={item.title}
                    fallbackSubtitle={item.category}
                  />
                </div>

                {/* Scrim & Quiet Unboxed Metadata */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090E]/90 via-[#09090E]/20 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />

                <div className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-lg border border-white/14 bg-[#09090E]/70 text-slate-200 opacity-0 backdrop-blur-md transition-all duration-200 group-hover:opacity-100 group-hover:text-[#00F0FF]">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                    <span className="text-[#00F0FF]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.engine}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#F2F4F8] sm:text-xl">
                    {item.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Pathway Strip */}
      <section className="mx-auto max-w-[1360px] px-5 pt-20 sm:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6">
            <div>
              <p className="text-xs font-medium text-[#00F0FF]">01 · Workflows</p>
              <h3 className="mt-2 font-display text-xl font-semibold text-[#F2F4F8]">
                Step-by-Step Guides
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Inspect clay-to-final sliders, lighting checklists, and pipeline notes for 3D
                environments, glass shaders, and VFX shots.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('guides')}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#00F0FF] hover:text-white transition-colors cursor-pointer self-start"
            >
              <span>Open Guides</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6">
            <div>
              <p className="text-xs font-medium text-[#c492ff]">02 · Stack</p>
              <h3 className="mt-2 font-display text-xl font-semibold text-[#F2F4F8]">
                Free Tools Directory
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Filter the best free and open-source software across Blender, Spline, Unreal Engine
                5, DaVinci Resolve, Krita, Figma, and Houdini.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('tools')}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#00F0FF] hover:text-white transition-colors cursor-pointer self-start"
            >
              <span>Browse Directory</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6">
            <div>
              <p className="text-xs font-medium text-[#00F0FF]">03 · Tutorials</p>
              <h3 className="mt-2 font-display text-xl font-semibold text-[#F2F4F8]">
                Helpful Video Learning Hub
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Watch embedded YouTube lessons with key takeaways, practice briefs, and one-click
                zinter AI help whenever you get stuck.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('learn')}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#00F0FF] hover:text-white transition-colors cursor-pointer self-start"
            >
              <span>Start Learning</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <LightboxModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onAskAi={handleAskAboutShowcase}
      />
    </div>
  );
}
