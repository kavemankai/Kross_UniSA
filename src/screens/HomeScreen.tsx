import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { resetSave } from '../state/storage';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

type HomeScreenProps = Props & {
  onStartRun: () => void;
  onResetSave: () => void;
};

export const HomeScreen: React.FC<HomeScreenProps> = ({
  navigation,
  onStartRun,
  onResetSave,
}) => {
  const handleReset = () => {
    Alert.alert('Reset Save', 'This clears lifetime renown and upgrades. Continue?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Reset',
        style: 'destructive',
        onPress: async () => {
          await resetSave();
          onResetSave();
          Alert.alert('Reset complete', 'Your save has been cleared.');
        },
      },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Knightfall March</Text>
      <Text style={styles.subtitle}>A commitment dice journey through a fallen realm.</Text>
      <Pressable style={styles.primaryButton} onPress={onStartRun}>
        <Text style={styles.primaryText}>Start Run</Text>
      </Pressable>
      <Pressable style={styles.button} onPress={() => navigation.navigate('Upgrades')}>
        <Text style={styles.buttonText}>Upgrades</Text>
      </Pressable>
      <Pressable style={styles.button} onPress={() => navigation.navigate('HowToPlay')}>
        <Text style={styles.buttonText}>How to Play</Text>
      </Pressable>
      <Pressable style={styles.button} onPress={handleReset}>
        <Text style={styles.buttonText}>Reset Save</Text>
      </Pressable>
      <View style={styles.footer}>
        <Text style={styles.footerText}>Offline • Single Player • 20 Nodes per Run</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: '#0f1216',
    justifyContent: 'center',
  },
  title: {
    color: '#f5f5f5',
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    color: '#b8c0cc',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
  },
  primaryButton: {
    backgroundColor: '#d97706',
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 16,
  },
  primaryText: {
    color: '#0f1216',
    fontSize: 18,
    textAlign: 'center',
    fontWeight: '700',
  },
  button: {
    backgroundColor: '#1f2937',
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  buttonText: {
    color: '#f5f5f5',
    textAlign: 'center',
    fontSize: 16,
  },
  footer: {
    marginTop: 32,
  },
  footerText: {
    color: '#6b7280',
    textAlign: 'center',
    fontSize: 12,
  },
});
