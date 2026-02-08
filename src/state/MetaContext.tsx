import React, { createContext, useContext } from 'react';
import { Upgrades } from '../game/types';

type MetaState = {
  lifetimeRenown: number;
  upgrades: Upgrades;
  spendRenown: (updater: (current: Upgrades) => Upgrades, cost: number) => void;
  setLifetimeRenown: (value: number) => void;
  setUpgrades: (value: Upgrades) => void;
};

const MetaContext = createContext<MetaState | null>(null);

export const MetaProvider: React.FC<{ children: React.ReactNode } & MetaState> = ({
  children,
  lifetimeRenown,
  upgrades,
  spendRenown,
  setLifetimeRenown,
  setUpgrades,
}) => (
  <MetaContext.Provider
    value={{ lifetimeRenown, upgrades, spendRenown, setLifetimeRenown, setUpgrades }}
  >
    {children}
  </MetaContext.Provider>
);

export const useMeta = (): MetaState => {
  const ctx = useContext(MetaContext);
  if (!ctx) {
    throw new Error('useMeta must be used within MetaProvider');
  }
  return ctx;
};
