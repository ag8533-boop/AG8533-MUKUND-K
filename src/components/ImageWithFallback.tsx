import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  loading?: 'lazy' | 'eager';
  onLoad?: () => void;
  onError?: () => void;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  loading = 'lazy',
  onLoad,
  onError,
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#131320] via-[#101018] to-[#1a1026] text-center p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#00F0FF]">
          <ImageOff className="h-5 w-5" aria-hidden="true" />
        </div>
        {fallbackTitle && (
          <p className="text-sm font-semibold text-[#F2F4F8] max-w-[220px]">{fallbackTitle}</p>
        )}
        {fallbackSubtitle && (
          <p className="mt-1 text-xs text-slate-400 max-w-[220px]">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onLoad={onLoad}
      onError={() => {
        setFailed(true);
        onError?.();
      }}
      className={className}
    />
  );
}
