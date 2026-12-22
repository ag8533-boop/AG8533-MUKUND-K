import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import type { ShowcaseItem } from '../types/studio';
import { ImageWithFallback } from './ImageWithFallback';

interface LightboxModalProps {
  item: ShowcaseItem | null;
  onClose: () => void;
  onAskAi: (item: ShowcaseItem) => void;
}

export function LightboxModal({ item, onClose, onAskAi }: LightboxModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  useEffect(() => {
    setCopied(false);
  }, [item]);

  if (!item) return null;

  const handleCopyBreakdown = async () => {
    try {
      await navigator.clipboard.writeText(
        `${item.title} (${item.engine})\nLighting: ${item.lightingRecipe}\nBreakdown: ${item.breakdownNote}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div
        className="relative grid w-full max-w-[1060px] max-h-[90vh] overflow-y-auto rounded-2xl border border-white/12 bg-[#0E0E17] lg:grid-cols-[1.45fr_1fr]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-[#09090E]/85 text-slate-200 backdrop-blur-md transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF] cursor-pointer"
          aria-label="Close preview"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="bg-[#09090E] flex items-center justify-center overflow-hidden rounded-t-2xl lg:rounded-l-2xl lg:rounded-tr-none min-h-[280px]">
          <ImageWithFallback
            src={item.image}
            alt={item.title}
            className="h-full w-full max-h-[75vh] object-cover"
            fallbackTitle={item.title}
            loading="eager"
          />
        </div>

        <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span className="text-[#00F0FF]">{item.category}</span>
              <span aria-hidden="true">·</span>
              <span>{item.engine}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{item.resolution}</span>
            </div>

            <h3 className="font-display text-2xl font-bold tracking-tight text-[#F2F4F8]">
              {item.title}
            </h3>

            <div className="space-y-2 pt-2 border-t border-white/[0.08]">
              <p className="text-xs font-medium text-slate-400">Look-Dev Breakdown</p>
              <p className="text-sm leading-relaxed text-slate-200 bg-white/[0.03] border border-white/[0.07] rounded-xl p-3.5">
                {item.breakdownNote}
              </p>
            </div>

            <div className="space-y-1.5 text-xs">
              <p className="font-medium text-[#00F0FF]">Lighting &amp; Shader Setup</p>
              <p className="font-mono leading-relaxed text-slate-300">{item.lightingRecipe}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.08]">
            <button
              type="button"
              onClick={() => onAskAi(item)}
              className="inline-flex flex-1 min-w-[170px] items-center justify-center gap-2 rounded-lg bg-[#00F0FF] px-4 py-2.5 text-sm font-semibold text-[#09090E] cyan-glow-btn cursor-pointer whitespace-nowrap"
            >
              <span>Ask zinter AI How to Build</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleCopyBreakdown}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/14 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-[#00F0FF]/40 hover:text-[#00F0FF] cursor-pointer whitespace-nowrap"
            >
              {copied ? <Check className="h-4 w-4 text-[#00F0FF]" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Copied' : 'Copy notes'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
