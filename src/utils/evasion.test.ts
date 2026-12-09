import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampToViewport,
  computeSafeJumpPosition,
  distanceBetween,
  rectsOverlap,
} from './evasion';

test('clampToViewport keeps button strictly inside desktop and mobile bounds', () => {
  const desktop = { width: 1440, height: 900, padding: 20 };
  const clampedNegative = clampToViewport(-50, -100, 140, 52, desktop);
  assert.equal(clampedNegative.x, 20);
  assert.equal(clampedNegative.y, 20);

  const clampedOverflow = clampToViewport(1400, 880, 140, 52, desktop);
  assert.equal(clampedOverflow.x, 1440 - 140 - 20);
  assert.equal(clampedOverflow.y, 900 - 52 - 20);

  const mobile = { width: 390, height: 844, padding: 20 };
  const clampedMobile = clampToViewport(360, 820, 150, 52, mobile);
  assert.equal(clampedMobile.x, 390 - 150 - 20);
  assert.equal(clampedMobile.y, 844 - 52 - 20);
});

test('computeSafeJumpPosition stays within screen and avoids overlap across runs', () => {
  const viewports = [
    { width: 1440, height: 900, padding: 20 },
    { width: 390, height: 844, padding: 20 },
  ];

  for (const viewport of viewports) {
    const avoidRect = {
      x: viewport.width / 2 - 90,
      y: viewport.height / 2,
      width: 180,
      height: 56,
    };
    let seed = 0.17;
    const deterministicRandom = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };

    let currentPos = { x: viewport.width / 2 - 70, y: viewport.height / 2 - 70 };

    for (let step = 0; step < 25; step++) {
      const result = computeSafeJumpPosition({
        viewport,
        buttonSize: { width: 140, height: 52 },
        currentPos,
        pointerPos: {
          x: currentPos.x + 70,
          y: currentPos.y + 26,
        },
        avoidRect,
        randomFn: deterministicRandom,
      });

      assert.ok(result.x >= 20, `x=${result.x} should be >= 20`);
      assert.ok(result.y >= 20, `y=${result.y} should be >= 20`);
      assert.ok(
        result.x + 140 <= viewport.width - 20,
        `right edge ${result.x + 140} exceeds viewport ${viewport.width - 20}`
      );
      assert.ok(
        result.y + 52 <= viewport.height - 20,
        `bottom edge ${result.y + 52} exceeds viewport ${viewport.height - 20}`
      );
      assert.equal(
        rectsOverlap(
          { x: result.x, y: result.y, width: 140, height: 52 },
          avoidRect,
          16
        ),
        false,
        'escaped button should not overlap clickable button'
      );
      assert.ok(
        distanceBetween(result, currentPos) >= 60,
        'escaped button should move meaningfully from previous position'
      );
      assert.ok(result.tiltDeg >= -7 && result.tiltDeg <= 7);

      currentPos = { x: result.x, y: result.y };
    }
  }
});

test('computeSafeJumpPosition handles ultra-compact viewports gracefully', () => {
  const tinyViewport = { width: 220, height: 180, padding: 12 };
  const result = computeSafeJumpPosition({
    viewport: tinyViewport,
    buttonSize: { width: 140, height: 52 },
    currentPos: { x: 12, y: 12 },
    randomFn: () => 0.5,
  });

  assert.ok(result.x >= 12 && result.x + 140 <= 208);
  assert.ok(result.y >= 12 && result.y + 52 <= 168);
});
