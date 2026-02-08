import React, { createContext, useContext, useMemo, useReducer } from 'react';
import { GameAction, createNewRun, gameReducer } from '../game/reducer';
import { RunState, Upgrades } from '../game/types';

const defaultUpgrades: Upgrades = { stamina: 0, health: 0, armor: 0 };

const initialState: RunState = createNewRun(Date.now(), defaultUpgrades);

const GameStateContext = createContext<RunState | null>(null);
const GameDispatchContext = createContext<React.Dispatch<GameAction> | null>(null);

export const GameProvider: React.FC<{ children: React.ReactNode; initialRun?: RunState }> = ({
  children,
  initialRun,
}) => {
  const [state, dispatch] = useReducer(gameReducer, initialRun ?? initialState);

  const stateValue = useMemo(() => state, [state]);

  return (
    <GameStateContext.Provider value={stateValue}>
      <GameDispatchContext.Provider value={dispatch}>{children}</GameDispatchContext.Provider>
    </GameStateContext.Provider>
  );
};

export const useGameState = (): RunState => {
  const ctx = useContext(GameStateContext);
  if (!ctx) {
    throw new Error('useGameState must be used within GameProvider');
  }
  return ctx;
};

export const useGameDispatch = (): React.Dispatch<GameAction> => {
  const ctx = useContext(GameDispatchContext);
  if (!ctx) {
    throw new Error('useGameDispatch must be used within GameProvider');
  }
  return ctx;
};
