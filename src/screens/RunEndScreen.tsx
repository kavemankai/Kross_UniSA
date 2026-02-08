import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useGameState } from '../state/GameContext';

type Props = NativeStackScreenProps<RootStackParamList, 'RunEnd'> & {
  onStartRun: () => void;
};

export const RunEndScreen: React.FC<Props> = ({ navigation, onStartRun }) => {
  const state = useGameState();
  const nodesCleared = Math.min(state.currentIndex + 1, state.nodes.length);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{state.result === 'win' ? 'Victory!' : 'Defeat'}</Text>
      <Text style={styles.subtitle}>Nodes cleared: {nodesCleared} / 20</Text>
      <Text style={styles.subtitle}>Renown earned: {state.renown}</Text>
      <Pressable style={styles.primary} onPress={onStartRun}>
        <Text style={styles.primaryText}>New Run</Text>
      </Pressable>
      <Pressable style={styles.secondary} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.secondaryText}>Back to Home</Text>
      </Pressable>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#0f1216',
    justifyContent: 'center',
  },
  title: {
    color: '#f5f5f5',
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    color: '#b8c0cc',
    textAlign: 'center',
    marginBottom: 8,
  },
  primary: {
    backgroundColor: '#d97706',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 16,
  },
  primaryText: {
    color: '#0f1216',
    fontWeight: '700',
    fontSize: 16,
  },
  secondary: {
    backgroundColor: '#1f2937',
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  secondaryText: {
    color: '#f5f5f5',
  },
});
