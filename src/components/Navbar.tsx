import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../types/studio';

interface NavbarProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'studio', label: 'zinter AI' },
  { id: 'guides', label: 'Guides' },
  { id: 'tools', label: 'Tools' },
  { id: 'learn', label: 'Learn' },
  { id: 'about', label: 'About' },
];

export function Navbar({ activeRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (route: PageRoute) => {
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#09090E]/82 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="whitespace-nowrap shrink-0 font-display text-lg font-bold tracking-tight text-[#F2F4F8] transition-colors hover:text-[#00F0FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]/60 rounded"
        >
          Zinter studio
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative whitespace-nowrap shrink-0 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]/60 rounded ${
                  isActive ? 'text-[#00F0FF]' : 'text-slate-300 hover:text-[#F2F4F8]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-[19px] h-[2px] rounded-full bg-gradient-to-r from-[#00F0FF] to-[#8A2BE2] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('studio')}
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-[#00F0FF] px-4 py-2 text-xs font-semibold text-[#09090E] cyan-glow-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 cursor-pointer"
          >
            Ask zinter AI
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 hover:border-[#00F0FF]/40 hover:text-[#00F0FF] transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.07] bg-[#0D0D15]/98 backdrop-blur-xl px-5 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex items-center justify-between rounded-lg px-3 py-3 text-left text-sm font-medium transition-colors min-h-[44px] ${
                    isActive
                      ? 'bg-[#00F0FF]/10 text-[#00F0FF]'
                      : 'text-slate-300 hover:bg-white/[0.05] hover:text-[#F2F4F8]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs text-[#00F0FF]">Current</span>}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('studio')}
              className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#00F0FF] px-4 py-2.5 text-sm font-semibold text-[#09090E] cyan-glow-btn"
            >
              Ask zinter AI
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
