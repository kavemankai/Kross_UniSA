import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type StatPillProps = {
  label: string;
  value: string | number;
};

export const StatPill: React.FC<StatPillProps> = ({ label, value }) => (
  <View style={styles.container}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#22272e',
    borderRadius: 12,
    marginRight: 8,
  },
  label: {
    color: '#b8c0cc',
    fontSize: 12,
    textTransform: 'uppercase',
  },
  value: {
    color: '#f5f5f5',
    fontWeight: '700',
    fontSize: 16,
  },
});
