import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface LoveLetterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CELEBRATION_HEARTS = [
  { id: 1, x: -108, y: -96, rotate: -18, delay: 0.25, size: 18, color: '#f43f5e' },
  { id: 2, x: 106, y: -90, rotate: 16, delay: 0.32, size: 20, color: '#ec4899' },
  { id: 3, x: -78, y: -124, rotate: -8, delay: 0.38, size: 14, color: '#a855f7' },
  { id: 4, x: 74, y: -128, rotate: 12, delay: 0.42, size: 15, color: '#fb7185' },
  { id: 5, x: 0, y: -138, rotate: 0, delay: 0.3, size: 22, color: '#e11d48' },
];

export function LoveLetterModal({ isOpen, onClose }: LoveLetterModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="love-letter-message"
      className="animate-modal-fade fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Scrim backdrop */}
      <button
        type="button"
        aria-label="Close love letter backdrop"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-slate-950/60"
      />

      {/* Envelope + Letter stage */}
      <div className="animate-envelope-pop relative z-10 w-full max-w-md">
        {/* Celebratory burst hearts */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-6 flex justify-center"
        >
          {CELEBRATION_HEARTS.map((heart) => (
            <div
              key={heart.id}
              className="animate-burst-heart absolute"
              style={
                {
                  width: heart.size,
                  height: heart.size,
                  '--burst-x': `${heart.x}px`,
                  '--burst-y': `${heart.y}px`,
                  '--burst-rot': `${heart.rotate}deg`,
                  '--burst-delay': `${heart.delay}s`,
                } as React.CSSProperties
              }
            >
              <svg viewBox="0 0 24 24" fill={heart.color} className="h-full w-full">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
          ))}
        </div>

        {/* Envelope + letter composition */}
        <div className="relative mx-auto w-full max-w-[350px] pt-10 sm:max-w-[400px]">
          {/* Close button positioned cleanly above top-right of the letter */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close love letter"
            className="absolute top-0 right-0 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/95 text-rose-900 shadow-md ring-1 ring-rose-200/80 transition-transform duration-150 hover:scale-105 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Animated open envelope top flap behind the letter */}
          <div className="pointer-events-none relative mx-auto h-14 w-[92%] sm:h-16">
            <div className="animate-flap-open h-24 w-full origin-bottom">
              <svg
                viewBox="0 0 400 110"
                preserveAspectRatio="none"
                className="h-full w-full"
              >
                <path
                  d="M8,108 L192,10 Q200,4 208,10 L392,108 Z"
                  fill="#fbcfe8"
                />
              </svg>
            </div>
          </div>

          {/* Stationery love letter card — completely unobstructed above the envelope pocket */}
          <div className="animate-letter-slide relative z-30 mx-auto w-[90%] rounded-2xl bg-[#fffcf9] px-6 py-7 text-center shadow-xl shadow-purple-950/15 ring-1 ring-rose-200/90 sm:px-8 sm:py-8">
            {/* Delicate inner frame */}
            <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-rose-200/60" />

            {/* Wax seal heart motif */}
            <div
              aria-hidden="true"
              className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-fuchsia-600 text-white shadow-sm"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>

            <p className="text-xs font-medium tracking-wide text-rose-500">
              Sealed with love
            </p>

            <h2
              id="love-letter-message"
              className="font-display mt-2 text-2xl font-bold leading-snug text-rose-950 text-balance sm:text-[1.7rem]"
            >
              Yes, he absolutely does! ❤️
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-rose-900/75">
              Every single day, a little bit more than yesterday.
            </p>

            <button
              type="button"
              onClick={onClose}
              className="relative z-10 mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-rose-50 px-6 py-2.5 text-sm font-semibold text-rose-700 ring-1 ring-rose-200 transition-colors duration-150 hover:bg-rose-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 active:scale-[0.98]"
            >
              Aww, close
            </button>
          </div>

          {/* Decorative envelope pocket cradling the bottom of the letter */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative z-20 -mt-10 h-20 w-full overflow-hidden rounded-b-2xl bg-gradient-to-b from-rose-200 to-pink-200 shadow-2xl shadow-purple-950/25 ring-1 ring-white/70"
          >
            <svg
              viewBox="0 0 400 90"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <path d="M0,0 L200,56 L0,90 Z" fill="#f9a8d4" opacity="0.72" />
              <path d="M400,0 L200,56 L400,90 Z" fill="#f472b6" opacity="0.58" />
              <path d="M0,90 L200,34 L400,90 Z" fill="#fdf2f8" opacity="0.95" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
