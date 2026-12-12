import React from 'react';
import { View, Text, ActivityIndicator, TouchableOpacity, StyleSheet } from 'react-native';

export function LoadingView() {
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color="#2563EB" />
      <Text style={styles.title}>Loading supermarket offers...</Text>
      <Text style={styles.subtitle}>Fetching the latest grocery discounts near you</Text>
    </View>
  );
}

export function ErrorView({ message, onRetry }) {
  return (
    <View style={styles.center}>
      <Text style={styles.errorIcon}>!</Text>
      <Text style={styles.title}>Something went wrong</Text>
      <Text style={styles.subtitle}>{message}</Text>
      <TouchableOpacity onPress={onRetry} style={styles.primaryBtn}>
        <Text style={styles.primaryBtnText}>Retry</Text>
      </TouchableOpacity>
    </View>
  );
}

export function EmptyView({ onReset }) {
  return (
    <View style={styles.center}>
      <Text style={styles.title}>No matching offers found</Text>
      <Text style={styles.subtitle}>Try adjusting your search term or clearing active filters.</Text>
      <TouchableOpacity onPress={onReset} style={styles.secondaryBtn}>
        <Text style={styles.secondaryBtnText}>Reset All Filters</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 28 },
  errorIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#FEE2E2', color: '#DC2626', fontSize: 22, fontWeight: '800', textAlign: 'center', lineHeight: 44, marginBottom: 12 },
  title: { fontSize: 17, fontWeight: '700', color: '#0F172A', marginTop: 10, textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#64748B', marginTop: 6, textAlign: 'center', lineHeight: 20 },
  primaryBtn: { marginTop: 16, backgroundColor: '#2563EB', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10 },
  primaryBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  secondaryBtn: { marginTop: 16, backgroundColor: '#E2E8F0', paddingHorizontal: 18, paddingVertical: 10, borderRadius: 10 },
  secondaryBtnText: { color: '#0F172A', fontWeight: '700', fontSize: 14 },
});
