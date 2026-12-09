import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { LoveLetterModal } from './components/LoveLetterModal';
import {
  clampToViewport,
  computeSafeJumpPosition,
  JumpResult,
  Point,
  Rect,
} from './utils/evasion';

export default function App() {
  const [escapedPos, setEscapedPos] = useState<JumpResult | null>(null);
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  const runawayBtnRef = useRef<HTMLButtonElement | null>(null);
  const acceptBtnRef = useRef<HTMLButtonElement | null>(null);
  const placeholderSizeRef = useRef<{ width: number; height: number }>({
    width: 144,
    height: 52,
  });

  const getAcceptButtonRect = useCallback((): Rect | null => {
    const el = acceptBtnRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    return {
      x: rect.left,
      y: rect.top,
      width: rect.width,
      height: rect.height,
    };
  }, []);

  const triggerDodge = useCallback(
    (pointerPos?: Point | null) => {
      const btn = runawayBtnRef.current;
      if (!btn || isLetterOpen) return;

      const rect = btn.getBoundingClientRect();
      const width = rect.width || placeholderSizeRef.current.width;
      const height = rect.height || placeholderSizeRef.current.height;
      placeholderSizeRef.current = { width, height };

      const currentPos: Point = escapedPos
        ? { x: escapedPos.x, y: escapedPos.y }
        : { x: rect.left, y: rect.top };

      const nextJump = computeSafeJumpPosition({
        viewport: {
          width: window.innerWidth,
          height: window.innerHeight,
          padding: 20,
        },
        buttonSize: { width, height },
        currentPos,
        pointerPos: pointerPos ?? null,
        avoidRect: getAcceptButtonRect(),
      });

      if (!escapedPos) {
        // Seed initial fixed position at current inline rect before springing to nextJump
        setEscapedPos({ x: Math.round(rect.left), y: Math.round(rect.top), tiltDeg: 0 });
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setEscapedPos(nextJump);
          });
        });
      } else {
        setEscapedPos(nextJump);
      }
    },
    [escapedPos, getAcceptButtonRect, isLetterOpen]
  );

  // Keep escaped button strictly inside viewport on window resize / mobile orientation change
  useEffect(() => {
    if (!escapedPos) return;

    const handleResize = () => {
      const btn = runawayBtnRef.current;
      const width = btn?.offsetWidth ?? placeholderSizeRef.current.width;
      const height = btn?.offsetHeight ?? placeholderSizeRef.current.height;

      const clamped = clampToViewport(escapedPos.x, escapedPos.y, width, height, {
        width: window.innerWidth,
        height: window.innerHeight,
        padding: 20,
      });

      if (clamped.x !== escapedPos.x || clamped.y !== escapedPos.y) {
        setEscapedPos((prev) =>
          prev
            ? {
                ...prev,
                x: Math.round(clamped.x),
                y: Math.round(clamped.y),
              }
            : null
        );
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [escapedPos]);

  const handlePointerEnter = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'mouse') {
      triggerDodge({ x: e.clientX, y: e.clientY });
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    triggerDodge({ x: e.clientX, y: e.clientY });
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const touch = e.touches[0];
    triggerDodge(touch ? { x: touch.clientX, y: touch.clientY } : null);
  };

  const handleRunawayClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    triggerDodge({ x: e.clientX, y: e.clientY });
  };

  const handleCloseLetter = () => {
    setIsLetterOpen(false);
    setEscapedPos(null);
  };

  return (
    <div className="starry-night-bg relative flex min-h-dvh w-full items-center justify-center overflow-hidden px-5 py-8 sm:px-8">
      <AmbientBackdrop />

      <main className="relative z-10 w-full max-w-xl">
        <section className="animate-card-enter relative rounded-3xl bg-gradient-to-br from-white/[0.08] via-white/[0.04] to-white/[0.02] px-6 py-10 text-center shadow-[0_24px_64px_-16px_rgba(0,0,0,0.6)] backdrop-blur-[5px] ring-1 ring-white/15 sm:px-12 sm:py-14">
          {/* Delicate romantic heart crest */}
          <div
            aria-hidden="true"
            className="animate-heart-crest mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-rose-400 shadow-sm ring-1 ring-white/20"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-wide text-white text-balance drop-shadow-sm sm:text-5xl">
            Who loves more?
          </h1>

          <p className="mx-auto mt-3 max-w-sm text-base leading-relaxed tracking-wide text-slate-200/85 sm:text-lg">
            There is only one right answer—go ahead and pick yours.
          </p>

          {/* Action buttons */}
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
            {escapedPos ? (
              <div
                aria-hidden="true"
                className="shrink-0"
                style={{
                  width: placeholderSizeRef.current.width,
                  height: placeholderSizeRef.current.height,
                }}
              />
            ) : (
              <button
                ref={runawayBtnRef}
                type="button"
                onPointerEnter={handlePointerEnter}
                onPointerDown={handlePointerDown}
                onTouchStart={handleTouchStart}
                onClick={handleRunawayClick}
                className="inline-flex min-h-[48px] min-w-[144px] shrink-0 cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-full bg-white px-7 py-3 text-base font-semibold text-rose-950 shadow-sm ring-1 ring-rose-200 transition-transform duration-150 hover:bg-rose-50/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
              >
                I do ❤️
              </button>
            )}

            <button
              ref={acceptBtnRef}
              type="button"
              onClick={() => setIsLetterOpen(true)}
              className="inline-flex min-h-[48px] min-w-[180px] shrink-0 cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-fuchsia-600 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-rose-500/25 transition-all duration-150 hover:scale-[1.03] hover:shadow-xl hover:shadow-rose-500/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 active:scale-[0.97]"
            >
              No, he does 💕
            </button>
          </div>
        </section>
      </main>

      {/* Escaped floating "I do ❤️" button */}
      {escapedPos && !isLetterOpen && (
        <button
          ref={runawayBtnRef}
          type="button"
          onPointerEnter={handlePointerEnter}
          onPointerDown={handlePointerDown}
          onTouchStart={handleTouchStart}
          onClick={handleRunawayClick}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            zIndex: 40,
            touchAction: 'none',
            transform: `translate3d(${escapedPos.x}px, ${escapedPos.y}px, 0) rotate(${escapedPos.tiltDeg}deg)`,
            transition: 'transform 260ms cubic-bezier(0.34, 1.56, 0.64, 1)',
            willChange: 'transform',
          }}
          className="inline-flex min-h-[48px] min-w-[144px] shrink-0 cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-full bg-white/95 px-7 py-3 text-base font-semibold text-rose-950 shadow-xl shadow-purple-950/15 ring-1 ring-rose-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
        >
          I do ❤️
        </button>
      )}

      <LoveLetterModal isOpen={isLetterOpen} onClose={handleCloseLetter} />
    </div>
  );
}
