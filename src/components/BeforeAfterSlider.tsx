import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  altTitle: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel,
  afterLabel,
  altTitle,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(48);
  const [dragging, setDragging] = useState(false);

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, raw)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setDragging(false);
    }
  };

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative aspect-[16/9] w-full select-none overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0D0D14] cursor-ew-resize touch-none"
        role="slider"
        aria-label={`Before and after comparison for ${altTitle}`}
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(position)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setPosition((p) => Math.max(4, p - 4));
          if (e.key === 'ArrowRight') setPosition((p) => Math.min(96, p + 4));
        }}
      >
        {/* After layer (full base) */}
        <ImageWithFallback
          src={afterImage}
          alt={`${altTitle} — ${afterLabel}`}
          className="absolute inset-0 h-full w-full object-cover pointer-events-none"
          fallbackTitle={afterLabel}
        />

        {/* Before layer (clipped) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <ImageWithFallback
            src={beforeImage}
            alt={`${altTitle} — ${beforeLabel}`}
            className="h-full w-full object-cover"
            fallbackTitle={beforeLabel}
          />
        </div>

        {/* Measured bottom gradient scrim for clean readable labels */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
          aria-hidden="true"
        />

        {/* Divider line & handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#00F0FF] shadow-[0_0_16px_rgba(0,240,255,0.85)]"
          style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
          aria-hidden="true"
        >
          <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#00F0FF]/70 bg-[#09090E]/90 text-[#00F0FF] backdrop-blur-md">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        {/* Unboxed corner captions */}
        <span className="pointer-events-none absolute bottom-3 left-4 text-xs font-medium text-white drop-shadow">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute bottom-3 right-4 text-xs font-medium text-[#00F0FF] drop-shadow">
          {afterLabel}
        </span>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>Drag horizontally or use arrow keys to compare stages</span>
        <span className="font-mono tabular-nums text-slate-300">{Math.round(position)}% split</span>
      </div>
    </div>
  );
}
