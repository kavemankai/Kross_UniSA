import { generateRunNodes } from './generation';
import { applyFailureEffect, isBoss } from './effects';
import { rollDie } from './rng';
import { RollOutcome, RunState, Threat, Upgrades } from './types';

export type GameAction =
  | { type: 'START_RUN'; upgrades: Upgrades; seed: number }
  | { type: 'ROLL'; committedDice: number }
  | { type: 'CAMP'; choice: 'rest' | 'tend' | 'sharpen' | 'press' }
  | { type: 'ADVANCE_NODE' }
  | { type: 'RECORD_RUN' };

const baseHealth = 8;
const baseStamina = 6;
const maxHealthBase = 10;
const maxStaminaBase = 8;

const applyExhaustionRule = (state: RunState): RunState => {
  if (state.stamina > 0) {
    return { ...state, exhaustedThisNode: false };
  }
  const newHealth = Math.max(0, state.health - 1);
  return {
    ...state,
    stamina: 1,
    health: newHealth,
    exhaustedThisNode: true,
  };
};

const resolveRoll = (
  state: RunState,
  threat: Threat,
  committedDice: number
): { nextState: RunState; outcome: RollOutcome } => {
  let currentSeed = state.seed;
  const dice: number[] = [];
  for (let i = 0; i < committedDice; i += 1) {
    const roll = rollDie(currentSeed);
    currentSeed = roll.seed;
    dice.push(roll.value);
  }

  let rerolledInfo: RollOutcome['rerolled'];
  if (state.rerollPenalty && dice.length > 0) {
    const highest = Math.max(...dice);
    const index = dice.findIndex((value) => value === highest);
    const reroll = rollDie(currentSeed);
    currentSeed = reroll.seed;
    const lowered = Math.min(highest, reroll.value);
    dice[index] = lowered;
    rerolledInfo = { original: highest, rerolled: reroll.value, index };
  }

  const difficulty = threat.difficulty + state.nextDifficultyPlus;
  const baseTotal = dice.reduce((sum, value) => sum + value, 0);
  const tempBuffValue = state.tempBuff ? 1 : 0;
  const total = baseTotal + state.armor + tempBuffValue;
  const success = total >= difficulty;

  const message = success ? 'Victory! You push forward.' : 'Defeat. You stumble onward.';

  const outcome: RollOutcome = {
    dice,
    rerolled: rerolledInfo,
    total,
    difficulty,
    success,
    message,
  };

  let nextState: RunState = {
    ...state,
    seed: currentSeed,
    stamina: Math.max(0, state.stamina - committedDice),
    tempBuff: false,
    rerollPenalty: false,
    nextDifficultyPlus: 0,
    lastOutcome: outcome,
  };

  nextState.renown += 1;

  if (success) {
    nextState.renown += 1;
    if (state.pressOnBonus) {
      nextState.renown += 2;
    }
  } else {
    nextState.health = Math.max(0, nextState.health - 1);
    nextState = applyFailureEffect(nextState, threat);
  }

  nextState.pressOnBonus = false;

  if (nextState.health <= 0) {
    nextState.phase = 'end';
    nextState.result = 'lose';
  }

  if (isBoss(threat)) {
    if (success) {
      nextState.phase = 'end';
      nextState.result = 'win';
    } else {
      nextState.phase = 'end';
      nextState.result = 'lose';
    }
  }

  return { nextState, outcome };
};

export const createNewRun = (seed: number, upgrades: Upgrades): RunState => {
  const nodesResult = generateRunNodes(seed);
  const maxHealth = maxHealthBase + upgrades.health;
  const maxStamina = maxStaminaBase + upgrades.stamina;
  const state: RunState = {
    seed: nodesResult.seed,
    nodes: nodesResult.nodes,
    currentIndex: 0,
    health: baseHealth + upgrades.health,
    stamina: baseStamina + upgrades.stamina,
    maxHealth,
    maxStamina,
    armor: upgrades.armor,
    tempBuff: false,
    pressOnBonus: false,
    nextDifficultyPlus: 0,
    rerollPenalty: false,
    renown: 0,
    phase: 'threat',
    exhaustedThisNode: false,
    lastOutcome: null,
    result: null,
    recorded: false,
  };
  return applyExhaustionRule(state);
};

export const gameReducer = (state: RunState, action: GameAction): RunState => {
  switch (action.type) {
    case 'START_RUN':
      return createNewRun(action.seed, action.upgrades);
    case 'ROLL': {
      const threat = state.nodes[state.currentIndex];
      const committed = Math.min(Math.max(1, action.committedDice), state.stamina);
      const resolved = resolveRoll(state, threat, committed);
      if (resolved.nextState.phase === 'end') {
        return resolved.nextState;
      }
      return { ...resolved.nextState, phase: 'camp' };
    }
    case 'CAMP': {
      let nextState = { ...state };
      if (action.choice === 'rest') {
        nextState.stamina = Math.min(nextState.maxStamina, nextState.stamina + 2);
      }
      if (action.choice === 'tend') {
        nextState.health = Math.min(nextState.maxHealth, nextState.health + 1);
      }
      if (action.choice === 'sharpen') {
        nextState.tempBuff = true;
      }
      if (action.choice === 'press') {
        nextState.pressOnBonus = true;
      }
      return { ...nextState, phase: 'threat' };
    }
    case 'ADVANCE_NODE': {
      const nextIndex = state.currentIndex + 1;
      if (nextIndex >= state.nodes.length) {
        return { ...state, phase: 'end', result: 'win' };
      }
      const nextState = applyExhaustionRule({
        ...state,
        currentIndex: nextIndex,
        lastOutcome: null,
      });
      if (nextState.health <= 0) {
        return { ...nextState, phase: 'end', result: 'lose' };
      }
      return nextState;
    }
    case 'RECORD_RUN':
      return { ...state, recorded: true };
    default:
      return state;
  }
};
