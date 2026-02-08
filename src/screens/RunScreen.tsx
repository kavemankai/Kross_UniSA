import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useGameDispatch, useGameState } from '../state/GameContext';
import { StatPill } from '../components/StatPill';

type Props = NativeStackScreenProps<RootStackParamList, 'Run'>;

export const RunScreen: React.FC<Props> = ({ navigation }) => {
  const state = useGameState();
  const dispatch = useGameDispatch();
  const threat = state.nodes[state.currentIndex];
  const [committed, setCommitted] = useState(1);

  const effectiveDifficulty = threat.difficulty + state.nextDifficultyPlus;

  const canRoll = state.phase === 'threat' && state.health > 0;

  useEffect(() => {
    if (state.phase === 'camp') {
      navigation.navigate('Camp');
    }
    if (state.phase === 'end') {
      navigation.navigate('RunEnd');
    }
  }, [navigation, state.phase]);

  const diceOptions = useMemo(() => {
    const options = [];
    const max = Math.max(1, state.stamina);
    for (let i = 1; i <= max; i += 1) {
      options.push(i);
    }
    return options;
  }, [state.stamina]);

  const handleRoll = () => {
    dispatch({ type: 'ROLL', committedDice: committed });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.nodeText}>Node {state.currentIndex + 1} / 20</Text>
      <View style={styles.card}>
        <Text style={styles.threatName}>{threat.name}</Text>
        <Text style={styles.threatDesc}>{threat.description}</Text>
        <Text style={styles.threatDifficulty}>Difficulty: {effectiveDifficulty}</Text>
        {state.nextDifficultyPlus > 0 && (
          <Text style={styles.modifier}>+{state.nextDifficultyPlus} difficulty (penalty)</Text>
        )}
        {state.rerollPenalty && <Text style={styles.modifier}>Reroll penalty active</Text>}
      </View>

      <View style={styles.statsRow}>
        <StatPill label="Health" value={`${state.health}/${state.maxHealth}`} />
        <StatPill label="Stamina" value={`${state.stamina}/${state.maxStamina}`} />
        <StatPill label="Armor" value={state.armor} />
      </View>
      {state.tempBuff && <Text style={styles.buffText}>Sharpened Arms: +1 this roll</Text>}
      {state.pressOnBonus && (
        <Text style={styles.buffText}>Press On: +2 renown on success</Text>
      )}
      {state.exhaustedThisNode && (
        <Text style={styles.exhausted}>Exhausted! Stamina set to 1 and -1 Health.</Text>
      )}

      <Text style={styles.sectionTitle}>Commitment Dice</Text>
      <View style={styles.diceRow}>
        {diceOptions.map((count) => (
          <Pressable
            key={count}
            onPress={() => setCommitted(count)}
            style={[styles.diceOption, committed === count && styles.diceOptionActive]}
          >
            <Text style={styles.diceText}>{count}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable style={[styles.rollButton, !canRoll && styles.rollButtonDisabled]} onPress={handleRoll}>
        <Text style={styles.rollText}>Roll</Text>
      </Pressable>

      {state.lastOutcome && (
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>{state.lastOutcome.message}</Text>
          <Text style={styles.resultText}>Dice: {state.lastOutcome.dice.join(', ')}</Text>
          {state.lastOutcome.rerolled && (
            <Text style={styles.resultText}>
              Rerolled die {state.lastOutcome.rerolled.index + 1}: {state.lastOutcome.rerolled.original}{' '}
              → {state.lastOutcome.rerolled.rerolled}
            </Text>
          )}
          <Text style={styles.resultText}>Total: {state.lastOutcome.total}</Text>
          <Text style={styles.resultText}>Difficulty: {state.lastOutcome.difficulty}</Text>
          <Text style={styles.resultText}>
            {state.lastOutcome.success ? 'Success' : 'Failure'}
          </Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#0f1216',
  },
  nodeText: {
    color: '#b8c0cc',
    textAlign: 'center',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#1f2937',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
  },
  threatName: {
    color: '#f5f5f5',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  threatDesc: {
    color: '#b8c0cc',
    marginBottom: 8,
  },
  threatDifficulty: {
    color: '#f59e0b',
    fontWeight: '700',
  },
  modifier: {
    color: '#fb7185',
    marginTop: 6,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  buffText: {
    color: '#a3e635',
    marginBottom: 8,
  },
  exhausted: {
    color: '#f87171',
    marginBottom: 8,
  },
  sectionTitle: {
    color: '#f5f5f5',
    fontSize: 16,
    marginBottom: 8,
  },
  diceRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  diceOption: {
    backgroundColor: '#1f2937',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  diceOptionActive: {
    backgroundColor: '#f59e0b',
  },
  diceText: {
    color: '#f5f5f5',
    fontWeight: '700',
  },
  rollButton: {
    backgroundColor: '#d97706',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 16,
  },
  rollButtonDisabled: {
    opacity: 0.5,
  },
  rollText: {
    color: '#0f1216',
    fontSize: 18,
    fontWeight: '700',
  },
  resultCard: {
    backgroundColor: '#111827',
    padding: 16,
    borderRadius: 16,
  },
  resultTitle: {
    color: '#f5f5f5',
    fontWeight: '700',
    marginBottom: 8,
  },
  resultText: {
    color: '#b8c0cc',
    marginBottom: 4,
  },
});
