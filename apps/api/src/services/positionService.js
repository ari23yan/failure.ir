/**
 * Deterministic pseudo-random position generator.
 * Uses the failure code as a seed so positions are stable.
 */
function hashCode(str) {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  hash += hash << 13;
  hash ^= hash >>> 7;
  hash += hash << 3;
  hash ^= hash >>> 17;
  hash += hash << 5;
  return hash >>> 0;
}

function seededRandom(seed) {
  let s = seed >>> 0;
  return function () {
    s = (s + 0x6d2b79f5) >>> 0;
    let value = s;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generate a position for a failure based on its code.
 * Positions stay around the initial view while still leaving room to explore.
 */
export function generatePosition(code) {
  const hash = hashCode(code);
  const rand = seededRandom(hash);
  const normal = () => {
    const first = Math.max(rand(), Number.EPSILON);
    return Math.sqrt(-2 * Math.log(first)) * Math.cos(2 * Math.PI * rand());
  };
  const clusters = [
    { x: -2700, y: -950, spreadX: 700, spreadY: 430 },
    { x: -950, y: -1350, spreadX: 650, spreadY: 430 },
    { x: 900, y: -950, spreadX: 760, spreadY: 460 },
    { x: 2750, y: -500, spreadX: 650, spreadY: 420 },
    { x: -2500, y: 250, spreadX: 680, spreadY: 450 },
    { x: -450, y: 0, spreadX: 820, spreadY: 480 },
    { x: 1850, y: 450, spreadX: 750, spreadY: 450 },
    { x: -1450, y: 1150, spreadX: 700, spreadY: 420 },
    { x: 750, y: 1000, spreadX: 760, spreadY: 440 },
    { x: 2700, y: 1250, spreadX: 620, spreadY: 400 },
  ];
  const cluster = clusters[Math.floor(rand() * clusters.length)];

  // Place notes in loose, stable groups so the wall feels arranged, not gridded.
  const x = Math.max(-3600, Math.min(3600, cluster.x + normal() * cluster.spreadX));
  const y = Math.max(-1900, Math.min(1900, cluster.y + normal() * cluster.spreadY * 1.4));

  // Subtle rotation and scale give each note a hand-placed feel.
  const rotation = (rand() - 0.5) * 12;

  // Scale between 0.9 and 1.1
  const scale = 0.9 + rand() * 0.2;

  // Layer 0-5 for depth
  const layer = Math.floor(rand() * 6);

  return { x, y, rotation, scale, layer };
}
