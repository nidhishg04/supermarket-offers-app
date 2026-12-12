import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const STORE_COLORS = {
  SuperMart: '#2563EB',
  FreshGrocer: '#059669',
  GreenBasket: '#16A34A',
  ValueMart: '#D97706',
};

export default function SupermarketBadge({ name }) {
  const accent = STORE_COLORS[name] || '#4F46E5';
  const initials = name
    .split(/(?=[A-Z])/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <View style={styles.row}>
      <View style={[styles.logoCircle, { backgroundColor: accent }]}>
        <Text style={styles.logoText}>{initials}</Text>
      </View>
      <Text style={styles.storeName} numberOfLines={1}>{name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  logoCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  storeName: { fontSize: 12, fontWeight: '600', color: '#475569' },
});
