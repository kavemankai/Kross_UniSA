export type RngResult = { value: number; seed: number };

export const nextSeed = (seed: number): number => {
  const next = (seed + 0x6d2b79f5) | 0;
  return next;
};

export const nextRandom = (seed: number): RngResult => {
  let t = nextSeed(seed);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  const value = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  return { value, seed: t };
};

export const rollDie = (seed: number): { value: number; seed: number } => {
  const result = nextRandom(seed);
  return { value: Math.floor(result.value * 6) + 1, seed: result.seed };
};

export const randomInt = (seed: number, maxExclusive: number): { value: number; seed: number } => {
  const result = nextRandom(seed);
  return { value: Math.floor(result.value * maxExclusive), seed: result.seed };
};
