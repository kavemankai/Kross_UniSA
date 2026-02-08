import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useGameDispatch, useGameState } from '../state/GameContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Camp'>;

type CampChoice = 'rest' | 'tend' | 'sharpen' | 'press';

const choiceCopy: Record<CampChoice, { title: string; desc: string }> = {
  rest: { title: 'Rest', desc: '+2 Stamina (max)' },
  tend: { title: 'Tend Wounds', desc: '+1 Health (max)' },
  sharpen: { title: 'Sharpen Arms', desc: '+1 to next node only' },
  press: { title: 'Press On', desc: 'No recovery. Next success +2 Renown.' },
};

export const CampScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useGameDispatch();
  const state = useGameState();
  const [choice, setChoice] = useState<CampChoice>('rest');

  const handleContinue = () => {
    dispatch({ type: 'CAMP', choice });
    dispatch({ type: 'ADVANCE_NODE' });
    if (state.currentIndex + 1 >= state.nodes.length) {
      navigation.navigate('RunEnd');
    } else {
      navigation.navigate('Run');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Camp</Text>
      <Text style={styles.subtitle}>Choose your recovery plan.</Text>
      {Object.entries(choiceCopy).map(([key, value]) => {
        const option = key as CampChoice;
        return (
          <Pressable
            key={key}
            onPress={() => setChoice(option)}
            style={[styles.choiceCard, choice === option && styles.choiceActive]}
          >
            <Text style={styles.choiceTitle}>{value.title}</Text>
            <Text style={styles.choiceDesc}>{value.desc}</Text>
          </Pressable>
        );
      })}
      <Pressable style={styles.continueButton} onPress={handleContinue}>
        <Text style={styles.continueText}>Continue</Text>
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
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    color: '#b8c0cc',
    textAlign: 'center',
    marginBottom: 16,
  },
  choiceCard: {
    backgroundColor: '#1f2937',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  choiceActive: {
    borderColor: '#f59e0b',
    borderWidth: 2,
  },
  choiceTitle: {
    color: '#f5f5f5',
    fontWeight: '700',
    marginBottom: 4,
  },
  choiceDesc: {
    color: '#b8c0cc',
  },
  continueButton: {
    backgroundColor: '#d97706',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  continueText: {
    color: '#0f1216',
    fontSize: 18,
    fontWeight: '700',
  },
});
