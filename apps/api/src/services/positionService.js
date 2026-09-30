/**
 * Deterministic pseudo-random position generator.
 * Uses the failure code as a seed so positions are stable.
 */
function hashCode(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return Math.abs(hash);
}

function seededRandom(seed) {
  let s = seed;
  return function () {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

/**
 * Generate a position for a failure based on its code.
 * Positions are spread across a large virtual canvas.
 */
export function generatePosition(code) {
  const hash = hashCode(code);
  const rand = seededRandom(hash);

  // Spread across a large canvas (roughly -5000 to 5000 in each direction)
  const x = (rand() - 0.5) * 10000;
  const y = (rand() - 0.5) * 10000;

  // Small rotation between -8 and 8 degrees
  const rotation = (rand() - 0.5) * 16;

  // Scale between 0.85 and 1.15
  const scale = 0.85 + rand() * 0.3;

  // Layer 0-5 for depth
  const layer = Math.floor(rand() * 6);

  return { x, y, rotation, scale, layer };
}
