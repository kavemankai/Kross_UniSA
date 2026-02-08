import React, { useEffect, useMemo, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from './src/screens/HomeScreen';
import { RunScreen } from './src/screens/RunScreen';
import { CampScreen } from './src/screens/CampScreen';
import { UpgradesScreen } from './src/screens/UpgradesScreen';
import { HowToPlayScreen } from './src/screens/HowToPlayScreen';
import { RunEndScreen } from './src/screens/RunEndScreen';
import { RootStackParamList } from './src/types/navigation';
import { GameProvider, useGameDispatch, useGameState } from './src/state/GameContext';
import { MetaProvider, useMeta } from './src/state/MetaContext';
import {
  loadLastRun,
  loadLifetimeRenown,
  loadUpgrades,
  saveLastRun,
  saveLifetimeRenown,
  saveUpgrades,
} from './src/state/storage';
import { Upgrades } from './src/game/types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const defaultUpgrades: Upgrades = { stamina: 0, health: 0, armor: 0 };

type MetaState = {
  upgrades: Upgrades;
  lifetimeRenown: number;
  setLifetimeRenown: (value: number) => void;
  setUpgrades: (value: Upgrades) => void;
  spendRenown: (updater: (current: Upgrades) => Upgrades, cost: number) => void;
};

const useMetaState = (): MetaState => {
  const [upgrades, setUpgrades] = useState<Upgrades>(defaultUpgrades);
  const [lifetimeRenown, setLifetimeRenown] = useState(0);

  useEffect(() => {
    const load = async () => {
      const [storedRenown, storedUpgrades] = await Promise.all([
        loadLifetimeRenown(),
        loadUpgrades(),
        loadLastRun(),
      ]);
      setLifetimeRenown(storedRenown);
      setUpgrades(storedUpgrades);
    };
    load();
  }, []);

  const spendRenown = (updater: (current: Upgrades) => Upgrades, cost: number) => {
    const nextRenown = Math.max(0, lifetimeRenown - cost);
    const nextUpgrades = updater(upgrades);
    setLifetimeRenown(nextRenown);
    setUpgrades(nextUpgrades);
    saveLifetimeRenown(nextRenown);
    saveUpgrades(nextUpgrades);
  };

  return { upgrades, lifetimeRenown, setLifetimeRenown, setUpgrades, spendRenown };
};

const AppNavigator: React.FC = () => {
  const dispatch = useGameDispatch();
  const runState = useGameState();
  const { upgrades, lifetimeRenown, setLifetimeRenown, setUpgrades } = useMeta();

  useEffect(() => {
    if (runState.phase === 'end' && !runState.recorded) {
      const newTotal = lifetimeRenown + runState.renown;
      setLifetimeRenown(newTotal);
      saveLifetimeRenown(newTotal);
      saveLastRun({
        result: runState.result,
        nodesCleared: Math.min(runState.currentIndex + 1, runState.nodes.length),
        renown: runState.renown,
      });
      dispatch({ type: 'RECORD_RUN' });
    }
  }, [
    dispatch,
    lifetimeRenown,
    runState.currentIndex,
    runState.nodes.length,
    runState.phase,
    runState.recorded,
    runState.renown,
    runState.result,
    setLifetimeRenown,
  ]);

  const startRun = () => {
    dispatch({ type: 'START_RUN', upgrades, seed: Date.now() });
  };

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#0f1216' },
          headerTitleStyle: { color: '#f5f5f5' },
          headerTintColor: '#f5f5f5',
        }}
      >
        <Stack.Screen name="Home" options={{ headerShown: false }}>
          {(props) => (
            <HomeScreen
              {...props}
              onStartRun={() => {
                startRun();
                props.navigation.navigate('Run');
              }}
              onResetSave={() => {
                setLifetimeRenown(0);
                setUpgrades(defaultUpgrades);
              }}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="Run" component={RunScreen} options={{ title: 'On the March' }} />
        <Stack.Screen name="Camp" component={CampScreen} options={{ title: 'Camp' }} />
        <Stack.Screen name="Upgrades" component={UpgradesScreen} />
        <Stack.Screen name="HowToPlay" component={HowToPlayScreen} options={{ title: 'How to Play' }} />
        <Stack.Screen name="RunEnd" options={{ title: 'Run Complete' }}>
          {(props) => (
            <RunEndScreen
              {...props}
              onStartRun={() => {
                startRun();
                props.navigation.navigate('Run');
              }}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const AppRoot: React.FC = () => {
  const metaState = useMetaState();

  const providerValue = useMemo(
    () => ({
      upgrades: metaState.upgrades,
      lifetimeRenown: metaState.lifetimeRenown,
      spendRenown: metaState.spendRenown,
      setLifetimeRenown: metaState.setLifetimeRenown,
      setUpgrades: metaState.setUpgrades,
    }),
    [
      metaState.lifetimeRenown,
      metaState.setLifetimeRenown,
      metaState.setUpgrades,
      metaState.spendRenown,
      metaState.upgrades,
    ]
  );

  return (
    <MetaProvider {...providerValue}>
      <GameProvider>
        <AppNavigator />
      </GameProvider>
    </MetaProvider>
  );
};

export default AppRoot;
