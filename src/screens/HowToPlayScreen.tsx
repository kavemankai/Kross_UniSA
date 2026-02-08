import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export const HowToPlayScreen: React.FC = () => (
  <ScrollView contentContainerStyle={styles.container}>
    <Text style={styles.title}>How to Play</Text>
    <Text style={styles.section}>Commitment Dice</Text>
    <Text style={styles.body}>
      Each threat asks you to commit stamina to dice. Choose 1 to all of your current stamina, then
      roll that many d6. Add your Armor and any temporary buffs to the total.
    </Text>
    <Text style={styles.section}>Success & Failure</Text>
    <Text style={styles.body}>
      If your total meets or exceeds the difficulty, you succeed and earn Renown. If you fail, you
      lose 1 Health plus the threat’s penalty, but you still advance.
    </Text>
    <Text style={styles.section}>Camp Choices</Text>
    <Text style={styles.body}>
      After every node, pick one camp option: Rest (+2 Stamina), Tend Wounds (+1 Health), Sharpen
      Arms (+1 to the next node), or Press On (no recovery, but next success gives +2 Renown).
    </Text>
    <Text style={styles.section}>Exhaustion</Text>
    <Text style={styles.body}>
      If you reach 0 Stamina at the start of a node, you become Exhausted: stamina is set to 1 and
      you lose 1 Health immediately.
    </Text>
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Example</Text>
      <Text style={styles.body}>
        Difficulty 9. You commit 3 dice and roll 2, 4, 5 = 11. With Armor +1 your total is 12, so you
        succeed.
      </Text>
    </View>
  </ScrollView>
);

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#0f1216',
  },
  title: {
    color: '#f5f5f5',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
  },
  section: {
    color: '#f59e0b',
    fontWeight: '700',
    marginTop: 12,
    marginBottom: 4,
  },
  body: {
    color: '#b8c0cc',
    lineHeight: 20,
  },
  card: {
    backgroundColor: '#1f2937',
    padding: 16,
    borderRadius: 16,
    marginTop: 16,
  },
  cardTitle: {
    color: '#f5f5f5',
    fontWeight: '700',
    marginBottom: 8,
  },
});
