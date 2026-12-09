export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Point {
  x: number;
  y: number;
}

export interface ViewportBounds {
  width: number;
  height: number;
  padding?: number;
}

export interface JumpOptions {
  viewport: ViewportBounds;
  buttonSize: { width: number; height: number };
  currentPos: Point | null;
  pointerPos?: Point | null;
  avoidRect?: Rect | null;
  randomFn?: () => number;
}

export interface JumpResult {
  x: number;
  y: number;
  tiltDeg: number;
}

const DEFAULT_EDGE_PADDING = 20;
const AVOID_RECT_MARGIN = 16;

export function rectsOverlap(a: Rect, b: Rect, margin = 0): boolean {
  return !(
    a.x + a.width + margin <= b.x ||
    b.x + b.width + margin <= a.x ||
    a.y + a.height + margin <= b.y ||
    b.y + b.height + margin <= a.y
  );
}

export function distanceBetween(a: Point, b: Point): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

export function clampToViewport(
  x: number,
  y: number,
  buttonWidth: number,
  buttonHeight: number,
  viewport: ViewportBounds
): Point {
  const pad = viewport.padding ?? DEFAULT_EDGE_PADDING;
  const maxX = Math.max(pad, viewport.width - buttonWidth - pad);
  const maxY = Math.max(pad, viewport.height - buttonHeight - pad);

  return {
    x: Math.min(Math.max(pad, x), maxX),
    y: Math.min(Math.max(pad, y), maxY),
  };
}

export function computeSafeJumpPosition(options: JumpOptions): JumpResult {
  const {
    viewport,
    buttonSize,
    currentPos,
    pointerPos = null,
    avoidRect = null,
    randomFn = Math.random,
  } = options;

  const pad = viewport.padding ?? DEFAULT_EDGE_PADDING;
  const minX = pad;
  const minY = pad;
  const maxX = Math.max(minX, viewport.width - buttonSize.width - pad);
  const maxY = Math.max(minY, viewport.height - buttonSize.height - pad);

  const usableWidth = Math.max(0, maxX - minX);
  const usableHeight = Math.max(0, maxY - minY);

  const minJumpDist = Math.min(
    140,
    Math.max(60, Math.min(viewport.width, viewport.height) * 0.22)
  );
  const minPointerDist = Math.min(
    130,
    Math.max(55, Math.min(viewport.width, viewport.height) * 0.2)
  );

  let bestCandidate: Point | null = null;
  let bestScore = -Infinity;

  const attempts = 28;
  for (let i = 0; i < attempts; i++) {
    const candidateX = minX + randomFn() * usableWidth;
    const candidateY = minY + randomFn() * usableHeight;
    const clamped = clampToViewport(
      candidateX,
      candidateY,
      buttonSize.width,
      buttonSize.height,
      viewport
    );

    const candidateRect: Rect = {
      x: clamped.x,
      y: clamped.y,
      width: buttonSize.width,
      height: buttonSize.height,
    };
    const candidateCenter: Point = {
      x: clamped.x + buttonSize.width / 2,
      y: clamped.y + buttonSize.height / 2,
    };

    const overlapsAvoid =
      avoidRect !== null &&
      rectsOverlap(candidateRect, avoidRect, AVOID_RECT_MARGIN);

    const distFromCurrent = currentPos
      ? distanceBetween(clamped, currentPos)
      : minJumpDist;

    const distFromPointer = pointerPos
      ? distanceBetween(candidateCenter, pointerPos)
      : minPointerDist;

    // Immediate accept if it satisfies all playful constraints
    if (
      !overlapsAvoid &&
      distFromCurrent >= minJumpDist &&
      distFromPointer >= minPointerDist
    ) {
      bestCandidate = clamped;
      break;
    }

    // Otherwise score candidate so fallback is always as clean as possible
    let score = 0;
    if (!overlapsAvoid) score += 1000;
    score += Math.min(distFromCurrent, 220);
    score += Math.min(distFromPointer, 220);

    if (score > bestScore) {
      bestScore = score;
      bestCandidate = clamped;
    }
  }

  const finalPos =
    bestCandidate ??
    clampToViewport(minX, minY, buttonSize.width, buttonSize.height, viewport);

  // Gentle playful tilt between -7 and +7 degrees
  const tiltDeg = Math.round((randomFn() * 14 - 7) * 10) / 10;

  return {
    x: Math.round(finalPos.x),
    y: Math.round(finalPos.y),
    tiltDeg,
  };
}
