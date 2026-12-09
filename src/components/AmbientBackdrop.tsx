import React from 'react';

interface StarSpec {
  id: number;
  leftPct: number;
  topPct: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  minOpacity: number;
  maxOpacity: number;
}

interface NeonOrbSpec {
  id: number;
  leftPct: number;
  topPct: number;
  sizePx: number;
  coreColor: string;
  midColor: string;
  glowColor: string;
  durationSec: number;
  delaySec: number;
  dx1: number;
  dy1: number;
  dx2: number;
  dy2: number;
}

const STARS: StarSpec[] = [
  { id: 1, leftPct: 6, topPct: 12, sizePx: 2, durationSec: 3.4, delaySec: -0.5, minOpacity: 0.25, maxOpacity: 0.9 },
  { id: 2, leftPct: 14, topPct: 28, sizePx: 1.5, durationSec: 4.2, delaySec: -1.8, minOpacity: 0.2, maxOpacity: 0.8 },
  { id: 3, leftPct: 21, topPct: 8, sizePx: 2.5, durationSec: 3.8, delaySec: -2.1, minOpacity: 0.35, maxOpacity: 1 },
  { id: 4, leftPct: 29, topPct: 44, sizePx: 1.5, durationSec: 5.0, delaySec: -0.9, minOpacity: 0.2, maxOpacity: 0.75 },
  { id: 5, leftPct: 36, topPct: 16, sizePx: 2, durationSec: 4.5, delaySec: -3.1, minOpacity: 0.3, maxOpacity: 0.95 },
  { id: 6, leftPct: 44, topPct: 76, sizePx: 2, durationSec: 3.6, delaySec: -1.2, minOpacity: 0.25, maxOpacity: 0.85 },
  { id: 7, leftPct: 52, topPct: 11, sizePx: 2.5, durationSec: 4.8, delaySec: -2.7, minOpacity: 0.35, maxOpacity: 1 },
  { id: 8, leftPct: 61, topPct: 31, sizePx: 1.5, durationSec: 3.9, delaySec: -0.4, minOpacity: 0.2, maxOpacity: 0.8 },
  { id: 9, leftPct: 68, topPct: 84, sizePx: 2, durationSec: 4.4, delaySec: -2.3, minOpacity: 0.3, maxOpacity: 0.9 },
  { id: 10, leftPct: 75, topPct: 18, sizePx: 2.5, durationSec: 3.5, delaySec: -1.5, minOpacity: 0.3, maxOpacity: 0.95 },
  { id: 11, leftPct: 83, topPct: 42, sizePx: 1.5, durationSec: 5.2, delaySec: -3.6, minOpacity: 0.2, maxOpacity: 0.75 },
  { id: 12, leftPct: 91, topPct: 14, sizePx: 2, durationSec: 4.1, delaySec: -0.7, minOpacity: 0.3, maxOpacity: 0.95 },
  { id: 13, leftPct: 8, topPct: 68, sizePx: 2, durationSec: 4.7, delaySec: -2.0, minOpacity: 0.25, maxOpacity: 0.85 },
  { id: 14, leftPct: 19, topPct: 86, sizePx: 2.5, durationSec: 3.7, delaySec: -1.1, minOpacity: 0.3, maxOpacity: 0.95 },
  { id: 15, leftPct: 33, topPct: 62, sizePx: 1.5, durationSec: 4.9, delaySec: -2.9, minOpacity: 0.2, maxOpacity: 0.7 },
  { id: 16, leftPct: 57, topPct: 67, sizePx: 2, durationSec: 4.0, delaySec: -0.8, minOpacity: 0.25, maxOpacity: 0.9 },
  { id: 17, leftPct: 78, topPct: 72, sizePx: 1.5, durationSec: 4.6, delaySec: -3.2, minOpacity: 0.2, maxOpacity: 0.8 },
  { id: 18, leftPct: 88, topPct: 88, sizePx: 2.5, durationSec: 3.3, delaySec: -1.7, minOpacity: 0.35, maxOpacity: 1 },
  { id: 19, leftPct: 94, topPct: 56, sizePx: 2, durationSec: 4.3, delaySec: -2.4, minOpacity: 0.25, maxOpacity: 0.85 },
  { id: 20, leftPct: 47, topPct: 26, sizePx: 1.5, durationSec: 5.1, delaySec: -1.4, minOpacity: 0.2, maxOpacity: 0.75 },
];

// Overlapping, gently drifting glowing neon orbs (no hearts)
const NEON_ORBS: NeonOrbSpec[] = [
  // Top-left overlapping pair (neon pink + electric violet)
  {
    id: 1,
    leftPct: 14,
    topPct: 18,
    sizePx: 130,
    coreColor: 'rgba(255, 77, 166, 0.85)',
    midColor: 'rgba(236, 72, 153, 0.42)',
    glowColor: 'rgba(255, 46, 147, 0.45)',
    durationSec: 15,
    delaySec: -2,
    dx1: 42,
    dy1: 28,
    dx2: -26,
    dy2: 40,
  },
  {
    id: 2,
    leftPct: 21,
    topPct: 24,
    sizePx: 96,
    coreColor: 'rgba(168, 85, 247, 0.85)',
    midColor: 'rgba(139, 92, 246, 0.4)',
    glowColor: 'rgba(168, 85, 247, 0.48)',
    durationSec: 18,
    delaySec: -7,
    dx1: -34,
    dy1: 36,
    dx2: 30,
    dy2: -24,
  },
  // Center-behind-card subtle overlapping glowing orbs (visible through transparent glass card)
  {
    id: 3,
    leftPct: 40,
    topPct: 36,
    sizePx: 150,
    coreColor: 'rgba(244, 63, 94, 0.65)',
    midColor: 'rgba(217, 70, 239, 0.34)',
    glowColor: 'rgba(244, 63, 94, 0.38)',
    durationSec: 20,
    delaySec: -4,
    dx1: 48,
    dy1: -30,
    dx2: -38,
    dy2: 26,
  },
  {
    id: 4,
    leftPct: 52,
    topPct: 46,
    sizePx: 120,
    coreColor: 'rgba(56, 189, 248, 0.72)',
    midColor: 'rgba(99, 102, 241, 0.35)',
    glowColor: 'rgba(56, 189, 248, 0.4)',
    durationSec: 17,
    delaySec: -9,
    dx1: -44,
    dy1: -26,
    dx2: 36,
    dy2: 32,
  },
  // Top-right neon cyan & magenta orb
  {
    id: 5,
    leftPct: 76,
    topPct: 16,
    sizePx: 110,
    coreColor: 'rgba(34, 211, 238, 0.78)',
    midColor: 'rgba(59, 130, 246, 0.35)',
    glowColor: 'rgba(34, 211, 238, 0.42)',
    durationSec: 16,
    delaySec: -3,
    dx1: -38,
    dy1: 32,
    dx2: 24,
    dy2: -28,
  },
  // Bottom-left neon coral orb
  {
    id: 6,
    leftPct: 18,
    topPct: 70,
    sizePx: 104,
    coreColor: 'rgba(251, 113, 133, 0.78)',
    midColor: 'rgba(236, 72, 153, 0.36)',
    glowColor: 'rgba(251, 113, 133, 0.4)',
    durationSec: 19,
    delaySec: -11,
    dx1: 32,
    dy1: -38,
    dx2: -22,
    dy2: -18,
  },
  // Bottom-right overlapping pair (neon magenta + indigo-violet)
  {
    id: 7,
    leftPct: 72,
    topPct: 68,
    sizePx: 138,
    coreColor: 'rgba(232, 121, 249, 0.8)',
    midColor: 'rgba(168, 85, 247, 0.38)',
    glowColor: 'rgba(232, 121, 249, 0.45)',
    durationSec: 17.5,
    delaySec: -6,
    dx1: -42,
    dy1: -30,
    dx2: 28,
    dy2: 26,
  },
  {
    id: 8,
    leftPct: 80,
    topPct: 74,
    sizePx: 88,
    coreColor: 'rgba(244, 63, 94, 0.82)',
    midColor: 'rgba(219, 39, 119, 0.38)',
    glowColor: 'rgba(244, 63, 94, 0.44)',
    durationSec: 14.5,
    delaySec: -1,
    dx1: 28,
    dy1: -34,
    dx2: -32,
    dy2: 20,
  },
  // Small lively floating accent neon balls
  {
    id: 9,
    leftPct: 62,
    topPct: 24,
    sizePx: 54,
    coreColor: 'rgba(244, 114, 182, 0.9)',
    midColor: 'rgba(236, 72, 153, 0.4)',
    glowColor: 'rgba(244, 114, 182, 0.5)',
    durationSec: 13,
    delaySec: -5,
    dx1: -30,
    dy1: 26,
    dx2: 34,
    dy2: -22,
  },
  {
    id: 10,
    leftPct: 32,
    topPct: 78,
    sizePx: 62,
    coreColor: 'rgba(129, 140, 248, 0.88)',
    midColor: 'rgba(99, 102, 241, 0.38)',
    glowColor: 'rgba(129, 140, 248, 0.5)',
    durationSec: 15.5,
    delaySec: -8,
    dx1: 34,
    dy1: -24,
    dx2: -28,
    dy2: -32,
  },
];

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden select-none"
    >
      {/* Twinkling starfield */}
      {STARS.map((star) => (
        <span
          key={`star-${star.id}`}
          className="animate-star-twinkle absolute rounded-full bg-white"
          style={
            {
              left: `${star.leftPct}%`,
              top: `${star.topPct}%`,
              width: `${star.sizePx}px`,
              height: `${star.sizePx}px`,
              boxShadow: '0 0 6px rgba(224, 242, 254, 0.85)',
              '--twinkle-duration': `${star.durationSec}s`,
              '--twinkle-delay': `${star.delaySec}s`,
              '--star-min-opacity': `${star.minOpacity}`,
              '--star-max-opacity': `${star.maxOpacity}`,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Overlapping, drifting glowing neon orbs */}
      {NEON_ORBS.map((orb) => (
        <div
          key={`orb-${orb.id}`}
          className="animate-orb-drift absolute rounded-full"
          style={
            {
              left: `${orb.leftPct}%`,
              top: `${orb.topPct}%`,
              width: `${orb.sizePx}px`,
              height: `${orb.sizePx}px`,
              background: `radial-gradient(circle at 35% 35%, ${orb.coreColor} 0%, ${orb.midColor} 45%, rgba(0, 0, 0, 0) 74%)`,
              boxShadow: `0 0 ${Math.round(orb.sizePx * 0.45)}px ${orb.glowColor}`,
              '--orb-duration': `${orb.durationSec}s`,
              '--orb-delay': `${orb.delaySec}s`,
              '--orb-dx1': `${orb.dx1}px`,
              '--orb-dy1': `${orb.dy1}px`,
              '--orb-dx2': `${orb.dx2}px`,
              '--orb-dy2': `${orb.dy2}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
