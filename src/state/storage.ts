import AsyncStorage from '@react-native-async-storage/async-storage';
import { RunSummary, Upgrades } from '../game/types';

const LIFETIME_RENOWN_KEY = 'knightfall:lifetimeRenown';
const UPGRADES_KEY = 'knightfall:upgrades';
const LAST_RUN_KEY = 'knightfall:lastRun';

export const loadLifetimeRenown = async (): Promise<number> => {
  const stored = await AsyncStorage.getItem(LIFETIME_RENOWN_KEY);
  return stored ? Number(stored) : 0;
};

export const saveLifetimeRenown = async (value: number): Promise<void> => {
  await AsyncStorage.setItem(LIFETIME_RENOWN_KEY, String(value));
};

export const loadUpgrades = async (): Promise<Upgrades> => {
  const stored = await AsyncStorage.getItem(UPGRADES_KEY);
  if (!stored) {
    return { stamina: 0, health: 0, armor: 0 };
  }
  return JSON.parse(stored) as Upgrades;
};

export const saveUpgrades = async (value: Upgrades): Promise<void> => {
  await AsyncStorage.setItem(UPGRADES_KEY, JSON.stringify(value));
};

export const loadLastRun = async (): Promise<RunSummary | null> => {
  const stored = await AsyncStorage.getItem(LAST_RUN_KEY);
  return stored ? (JSON.parse(stored) as RunSummary) : null;
};

export const saveLastRun = async (summary: RunSummary): Promise<void> => {
  await AsyncStorage.setItem(LAST_RUN_KEY, JSON.stringify(summary));
};

export const resetSave = async (): Promise<void> => {
  await AsyncStorage.multiRemove([LIFETIME_RENOWN_KEY, UPGRADES_KEY, LAST_RUN_KEY]);
};
