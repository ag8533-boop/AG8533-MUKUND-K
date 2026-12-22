import { useEffect, useState } from 'react';

export function CreativeBackground() {
  const [pointer, setPointer] = useState({ x: 50, y: 28 });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    let frameId = 0;
    const handleMove = (e: MouseEvent) => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        const x = Math.round((e.clientX / Math.max(window.innerWidth, 1)) * 100);
        const y = Math.round((e.clientY / Math.max(window.innerHeight, 1)) * 100);
        setPointer({ x, y });
      });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      {/* Interactive cursor-responsive soft prism glow */}
      <div
        className="absolute inset-0 transition-[background] duration-300 ease-out"
        style={{
          background: `radial-gradient(620px circle at ${pointer.x}% ${pointer.y}%, rgba(0, 240, 255, 0.085), transparent 62%)`,
        }}
      />

      {/* Drifting aurora color nebulas */}
      <div className="animate-aurora-a absolute -top-28 -left-24 h-[440px] w-[440px] rounded-full bg-[#00F0FF]/[0.12] blur-[120px]" />
      <div className="animate-aurora-b absolute top-[12%] -right-28 h-[480px] w-[480px] rounded-full bg-[#8A2BE2]/[0.16] blur-[130px]" />
      <div className="animate-aurora-a absolute -bottom-32 left-[28%] h-[420px] w-[520px] rounded-full bg-indigo-500/[0.11] blur-[135px]" />

      {/* Architectural studio dot & line grid */}
      <div className="absolute inset-0 studio-grid opacity-80" />

      {/* Subtle 3D perspective studio floor horizon */}
      <div className="absolute inset-x-0 bottom-0 h-[42vh] overflow-hidden opacity-45">
        <div className="mx-auto h-full w-[140%] -ml-[20%] studio-horizon-grid" />
      </div>

      {/* Geometric creative wireframe accents */}
      <svg
        className="animate-orbital-slow absolute -top-24 right-[8%] h-[420px] w-[420px] opacity-[0.16]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <defs>
          <linearGradient id="zinterOrbitCyan" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#8A2BE2" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#00F0FF" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="165" stroke="url(#zinterOrbitCyan)" strokeWidth="1" strokeDasharray="6 10" />
        <ellipse cx="200" cy="200" rx="185" ry="72" transform="rotate(-24 200 200)" stroke="url(#zinterOrbitCyan)" strokeWidth="1" />
        <ellipse cx="200" cy="200" rx="185" ry="72" transform="rotate(32 200 200)" stroke="#8A2BE2" strokeOpacity="0.45" strokeWidth="1" />
        <polygon points="200,90 295,145 295,255 200,310 105,255 105,145" stroke="#00F0FF" strokeOpacity="0.35" strokeWidth="1" />
      </svg>

      {/* Left lower subtle wireframe prism */}
      <svg
        className="animate-float-slow absolute bottom-[12%] -left-12 h-[260px] w-[260px] opacity-[0.14]"
        viewBox="0 0 260 260"
        fill="none"
      >
        <polygon points="130,22 232,84 196,210 64,210 28,84" stroke="#00F0FF" strokeWidth="1" />
        <polygon points="130,54 198,96 172,182 88,182 62,96" stroke="#8A2BE2" strokeWidth="1" />
        <line x1="130" y1="22" x2="130" y2="54" stroke="#00F0FF" strokeWidth="1" />
        <line x1="232" y1="84" x2="198" y2="96" stroke="#00F0FF" strokeWidth="1" />
        <line x1="28" y1="84" x2="62" y2="96" stroke="#00F0FF" strokeWidth="1" />
      </svg>
    </div>
  );
}
