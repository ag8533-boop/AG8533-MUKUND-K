import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { AI_TOOLS } from '../data/studioData';
import type { ToolTag } from '../types/studio';

type FilterOption = 'All' | ToolTag;

const TOOL_FILTERS: FilterOption[] = ['All', 'Free', 'Open Source', '3D', 'VFX', '2D & Design', 'Video'];

export function ToolsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [query, setQuery] = useState('');

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AI_TOOLS.filter((tool) => {
      const matchesFilter =
        activeFilter === 'All' ||
        tool.pricing === activeFilter ||
        tool.categories.includes(activeFilter as Exclude<ToolTag, 'Free' | 'Freemium' | 'Open Source'>);
      if (!matchesFilter) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.bestFor.toLowerCase().includes(q) ||
        tool.categories.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [activeFilter, query]);

  return (
    <div className="mx-auto max-w-[1360px] px-5 pt-10 sm:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium text-[#00F0FF]">Curated Software Stack</p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#F2F4F8] sm:text-4xl">
            AI Tools &amp; Apps Directory
          </h1>
          <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-slate-400">
            Vetted free, open-source, and freemium tools powering modern 2D generative design, 3D
            modeling, and visual effects workflows.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools or skills..."
            aria-label="Search tools directory"
            className="w-full rounded-xl border border-white/12 bg-[#11111A]/85 py-2.5 pl-10 pr-9 text-sm text-[#F2F4F8] placeholder:text-slate-500 focus:border-[#00F0FF]/60 focus:outline-none focus:ring-2 focus:ring-[#00F0FF]/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-white cursor-pointer"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div
          className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#11111A]/80 p-1"
          role="tablist"
          aria-label="Filter tools by category"
        >
          {TOOL_FILTERS.map((filter) => {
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

        <p className="text-xs text-slate-400 tabular-nums">
          Showing {filteredTools.length} of {AI_TOOLS.length} apps
        </p>
      </div>

      {/* Tools Grid */}
      {filteredTools.length === 0 ? (
        <div className="glass-panel mt-10 rounded-2xl p-12 text-center">
          <p className="font-display text-lg font-semibold text-[#F2F4F8]">No matching tools found</p>
          <p className="mt-1 text-sm text-slate-400">
            Try clearing your search or switching back to the All category tab.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveFilter('All');
              setQuery('');
            }}
            className="mt-5 rounded-lg bg-[#00F0FF] px-4 py-2 text-xs font-semibold text-[#09090E] cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <article
              key={tool.id}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                {/* Quiet unboxed metadata row */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span
                    className={
                      tool.pricing === 'Free' || tool.pricing === 'Open Source'
                        ? 'text-[#00F0FF]'
                        : 'text-[#c492ff]'
                    }
                  >
                    {tool.pricing}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{tool.categories.join(' / ')}</span>
                </div>

                <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-[#F2F4F8]">
                  {tool.name}
                </h2>
                <p className="text-xs text-slate-500">{tool.maker}</p>

                <p className="mt-3.5 text-sm leading-relaxed text-slate-300">{tool.description}</p>
              </div>

              <div className="mt-6 space-y-4 border-t border-white/[0.07] pt-4">
                <div className="space-y-1 text-xs">
                  <p className="text-slate-400">
                    Best for: <span className="text-slate-200">{tool.bestFor}</span>
                  </p>
                  <p className="text-slate-500">{tool.platform}</p>
                </div>

                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-between rounded-lg border border-white/12 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-[#F2F4F8] transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF]"
                >
                  <span>Visit official site</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
