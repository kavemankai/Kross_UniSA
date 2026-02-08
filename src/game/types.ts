export type FailureEffectType =
  | 'staminaLoss'
  | 'extraHealthLoss'
  | 'nextNodeDifficultyPlus'
  | 'rerollPenalty'
  | 'none';

export type FailureEffect = {
  type: FailureEffectType;
  value?: number;
};

export type Threat = {
  id: string;
  name: string;
  difficulty: number;
  description: string;
  onFail: FailureEffect;
  isBoss?: boolean;
};

export type RollOutcome = {
  dice: number[];
  rerolled?: { original: number; rerolled: number; index: number };
  total: number;
  difficulty: number;
  success: boolean;
  message: string;
};

export type RunResult = 'win' | 'lose' | null;

export type RunState = {
  seed: number;
  nodes: Threat[];
  currentIndex: number;
  health: number;
  stamina: number;
  maxHealth: number;
  maxStamina: number;
  armor: number;
  tempBuff: boolean;
  pressOnBonus: boolean;
  nextDifficultyPlus: number;
  rerollPenalty: boolean;
  renown: number;
  phase: 'threat' | 'camp' | 'end';
  exhaustedThisNode: boolean;
  lastOutcome: RollOutcome | null;
  result: RunResult;
  recorded: boolean;
};

export type Upgrades = {
  stamina: number;
  health: number;
  armor: number;
};

export type RunSummary = {
  result: RunResult;
  nodesCleared: number;
  renown: number;
};
