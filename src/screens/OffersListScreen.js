import React from 'react';
import { View, FlatList, Text, TouchableOpacity, useWindowDimensions, StyleSheet } from 'react-native';
import SearchAndFilterBar from '../components/SearchAndFilterBar';
import OfferCard from '../components/OfferCard';
import { LoadingView, ErrorView, EmptyView } from '../components/StateViews';

export default function OffersListScreen({
  offers,
  loading,
  error,
  onRetry,
  onSimulateError,
  searchQuery,
  onChangeSearch,
  supermarkets,
  selectedSupermarket,
  onSelectSupermarket,
  categories,
  selectedCategory,
  onSelectCategory,
  onResetFilters,
  onSelectOffer,
}) {
  const { width } = useWindowDimensions();
  const numColumns = width >= 700 ? 2 : 1;
  const horizontalPadding = 16;
  const gap = 14;
  const cardWidth = numColumns === 2 ? (width - horizontalPadding * 2 - gap) / 2 : undefined;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Supermarket Deals</Text>
          <Text style={styles.headerSub}>Compare daily grocery discounts</Text>
        </View>
        <TouchableOpacity onPress={onSimulateError} style={styles.testErrorBtn}>
          <Text style={styles.testErrorText}>Test Error</Text>
        </TouchableOpacity>
      </View>

      <SearchAndFilterBar
        searchQuery={searchQuery}
        onChangeSearch={onChangeSearch}
        supermarkets={supermarkets}
        selectedSupermarket={selectedSupermarket}
        onSelectSupermarket={onSelectSupermarket}
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
      />

      {loading ? (
        <LoadingView />
      ) : error ? (
        <ErrorView message={error} onRetry={onRetry} />
      ) : offers.length === 0 ? (
        <EmptyView onReset={onResetFilters} />
      ) : (
        <FlatList
          key={numColumns}
          data={offers}
          numColumns={numColumns}
          keyExtractor={(item) => String(item.id)}
          columnWrapperStyle={numColumns === 2 ? { justifyContent: 'space-between' } : undefined}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <Text style={styles.countText}>
              Showing {offers.length} {offers.length === 1 ? 'offer' : 'offers'}
            </Text>
          }
          renderItem={({ item }) => (
            <OfferCard offer={item} onPress={onSelectOffer} cardWidth={cardWidth} />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#0F172A',
  },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#FFFFFF' },
  headerSub: { fontSize: 12, color: '#94A3B8', marginTop: 2 },
  testErrorBtn: { backgroundColor: '#1E293B', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: '#334155' },
  testErrorText: { color: '#CBD5E1', fontSize: 11, fontWeight: '600' },
  listContent: { padding: 16, paddingBottom: 32 },
  countText: { fontSize: 13, fontWeight: '600', color: '#64748B', marginBottom: 10 },
});
