import { FailureEffect, RunState, Threat } from './types';

export const applyFailureEffect = (state: RunState, threat: Threat): RunState => {
  const effect: FailureEffect = threat.onFail;
  let nextState: RunState = { ...state };

  switch (effect.type) {
    case 'staminaLoss': {
      const loss = effect.value ?? 0;
      nextState.stamina = Math.max(0, nextState.stamina - loss);
      break;
    }
    case 'extraHealthLoss': {
      const loss = effect.value ?? 0;
      nextState.health = Math.max(0, nextState.health - loss);
      break;
    }
    case 'nextNodeDifficultyPlus': {
      nextState.nextDifficultyPlus += effect.value ?? 0;
      break;
    }
    case 'rerollPenalty': {
      nextState.rerollPenalty = true;
      break;
    }
    case 'none':
    default:
      break;
  }

  return nextState;
};

export const isBoss = (threat: Threat): boolean => Boolean(threat.isBoss);
