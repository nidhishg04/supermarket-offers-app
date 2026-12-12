import React from 'react';
import { View, TextInput, ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function SearchAndFilterBar({
  searchQuery,
  onChangeSearch,
  supermarkets,
  selectedSupermarket,
  onSelectSupermarket,
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.searchWrapper}>
        <TextInput
          value={searchQuery}
          onChangeText={onChangeSearch}
          placeholder="Search groceries, beverages, dairy..."
          placeholderTextColor="#94A3B8"
          style={styles.searchInput}
          clearButtonMode="while-editing"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => onChangeSearch('')} style={styles.clearBtn}>
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.filterLabel}>Supermarket</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
        {supermarkets.map((store) => {
          const active = store === selectedSupermarket;
          return (
            <TouchableOpacity
              key={store}
              onPress={() => onSelectSupermarket(store)}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{store}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <Text style={styles.filterLabel}>Category</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
        {categories.map((cat) => {
          const active = cat === selectedCategory;
          return (
            <TouchableOpacity
              key={cat}
              onPress={() => onSelectCategory(cat)}
              style={[styles.chip, active && styles.chipActiveSecondary]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{cat}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#FFFFFF', paddingHorizontal: 16, paddingTop: 10, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  searchWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F1F5F9', borderRadius: 10, paddingHorizontal: 12, marginBottom: 10 },
  searchInput: { flex: 1, height: 42, fontSize: 15, color: '#0F172A' },
  clearBtn: { paddingLeft: 8, paddingVertical: 4 },
  clearText: { fontSize: 13, fontWeight: '600', color: '#2563EB' },
  filterLabel: { fontSize: 11, fontWeight: '700', color: '#64748B', textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 6, marginTop: 2 },
  chipRow: { gap: 8, paddingBottom: 6 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: '#F1F5F9', borderWidth: 1, borderColor: '#E2E8F0' },
  chipActive: { backgroundColor: '#2563EB', borderColor: '#2563EB' },
  chipActiveSecondary: { backgroundColor: '#059669', borderColor: '#059669' },
  chipText: { fontSize: 13, fontWeight: '500', color: '#334155' },
  chipTextActive: { color: '#FFFFFF', fontWeight: '600' },
});
