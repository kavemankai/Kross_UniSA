import { Threat } from './types';
import { randomInt } from './rng';
import { threats, bossThreat } from './threats';

const pickWeighted = (
  seed: number,
  options: Threat[],
  preferredRange: [number, number]
): { threat: Threat; seed: number } => {
  const [min, max] = preferredRange;
  const weighted = options.map((threat) => ({
    threat,
    weight: threat.difficulty >= min && threat.difficulty <= max ? 3 : 1,
  }));
  const totalWeight = weighted.reduce((sum, entry) => sum + entry.weight, 0);
  const roll = randomInt(seed, totalWeight);
  let cursor = roll.value;
  for (const entry of weighted) {
    if (cursor < entry.weight) {
      return { threat: entry.threat, seed: roll.seed };
    }
    cursor -= entry.weight;
  }
  return { threat: options[0], seed: roll.seed };
};

const rangeForNode = (index: number): [number, number] => {
  if (index <= 4) {
    return [7, 9];
  }
  if (index <= 13) {
    return [8, 11];
  }
  return [10, 12];
};

export const generateRunNodes = (seed: number): { nodes: Threat[]; seed: number } => {
  let currentSeed = seed;
  const nodes: Threat[] = [];
  for (let i = 0; i < 19; i += 1) {
    const preferred = rangeForNode(i);
    let pick = pickWeighted(currentSeed, threats, preferred);
    currentSeed = pick.seed;
    if (nodes.length > 0 && pick.threat.id === nodes[nodes.length - 1].id) {
      pick = pickWeighted(currentSeed, threats.filter((t) => t.id !== pick.threat.id), preferred);
      currentSeed = pick.seed;
    }
    nodes.push(pick.threat);
  }
  nodes.push(bossThreat);
  return { nodes, seed: currentSeed };
};
