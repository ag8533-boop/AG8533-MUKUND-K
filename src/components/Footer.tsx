import type { PageRoute } from '../types/studio';
import { CREATOR_PROFILE } from '../data/creatorConfig';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-24 border-t border-white/[0.07] bg-[#09090E]">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-display text-lg font-bold tracking-tight text-[#F2F4F8] hover:text-[#00F0FF] transition-colors cursor-pointer"
          >
            Zinter studio
          </button>
          <p className="mt-1.5 text-sm text-slate-400">
            Free open studio for graphics Q&amp;A, 3D workflows, VFX guides, and tutorials.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400" aria-label="Footer navigation">
          <button type="button" onClick={() => onNavigate('home')} className="hover:text-[#F2F4F8] transition-colors whitespace-nowrap cursor-pointer">
            Home
          </button>
          <button type="button" onClick={() => onNavigate('studio')} className="hover:text-[#F2F4F8] transition-colors whitespace-nowrap cursor-pointer">
            zinter AI
          </button>
          <button type="button" onClick={() => onNavigate('guides')} className="hover:text-[#F2F4F8] transition-colors whitespace-nowrap cursor-pointer">
            Guides
          </button>
          <button type="button" onClick={() => onNavigate('tools')} className="hover:text-[#F2F4F8] transition-colors whitespace-nowrap cursor-pointer">
            Tools Directory
          </button>
          <button type="button" onClick={() => onNavigate('learn')} className="hover:text-[#F2F4F8] transition-colors whitespace-nowrap cursor-pointer">
            Learning Hub
          </button>
          <button type="button" onClick={() => onNavigate('about')} className="text-[#00F0FF] hover:text-white transition-colors whitespace-nowrap cursor-pointer">
            About &amp; Creator
          </button>
        </nav>

        <div className="text-xs text-slate-500 md:text-right">
          <p className="whitespace-nowrap">
            Made by{' '}
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="text-slate-300 underline decoration-white/20 underline-offset-4 hover:text-[#00F0FF] transition-colors cursor-pointer"
            >
              {CREATOR_PROFILE.name}
            </button>
          </p>
          <p className="mt-1 whitespace-nowrap">© {new Date().getFullYear()} Zinter studio</p>
        </div>
      </div>
    </footer>
  );
}
