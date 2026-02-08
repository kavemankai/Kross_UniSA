import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useMeta } from '../state/MetaContext';

const upgradesConfig = [
  {
    key: 'stamina',
    title: '+1 Starting Stamina',
    cost: 20,
    max: 2,
    description: 'Begin each run with more stamina.',
  },
  {
    key: 'health',
    title: '+1 Starting Health',
    cost: 20,
    max: 2,
    description: 'Start stronger and raise max health.',
  },
  {
    key: 'armor',
    title: '+1 Armor',
    cost: 30,
    max: 1,
    description: 'Adds to every roll total.',
  },
] as const;

type Props = NativeStackScreenProps<RootStackParamList, 'Upgrades'>;

export const UpgradesScreen: React.FC<Props> = () => {
  const { lifetimeRenown, upgrades, spendRenown } = useMeta();

  const handlePurchase = (key: 'stamina' | 'health' | 'armor', cost: number, max: number) => {
    if (upgrades[key] >= max) {
      Alert.alert('Maxed Out', 'You have already purchased the maximum for this upgrade.');
      return;
    }
    if (lifetimeRenown < cost) {
      Alert.alert('Not enough Renown', 'Earn more Renown in runs to buy this upgrade.');
      return;
    }

    spendRenown(
      (current) => ({
        ...current,
        [key]: current[key] + 1,
      }),
      cost
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Upgrades</Text>
      <Text style={styles.subtitle}>Lifetime Renown: {lifetimeRenown}</Text>
      {upgradesConfig.map((upgrade) => (
        <View key={upgrade.key} style={styles.card}>
          <Text style={styles.cardTitle}>{upgrade.title}</Text>
          <Text style={styles.cardDesc}>{upgrade.description}</Text>
          <Text style={styles.cardDesc}>
            Purchased: {upgrades[upgrade.key]} / {upgrade.max}
          </Text>
          <Pressable
            onPress={() => handlePurchase(upgrade.key, upgrade.cost, upgrade.max)}
            style={styles.purchaseButton}
          >
            <Text style={styles.purchaseText}>Buy for {upgrade.cost} Renown</Text>
          </Pressable>
        </View>
      ))}
    </ScrollView>
  );
};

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
    marginBottom: 8,
  },
  subtitle: {
    color: '#b8c0cc',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#1f2937',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  cardTitle: {
    color: '#f5f5f5',
    fontWeight: '700',
    marginBottom: 6,
  },
  cardDesc: {
    color: '#b8c0cc',
    marginBottom: 6,
  },
  purchaseButton: {
    backgroundColor: '#d97706',
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 6,
  },
  purchaseText: {
    color: '#0f1216',
    fontWeight: '700',
  },
});
