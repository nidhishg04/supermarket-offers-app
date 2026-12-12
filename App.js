import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { fetchOffers } from './src/services/offerService';
import { filterOffers, extractFilterOptions } from './src/utils/filterOffers';
import OffersListScreen from './src/screens/OffersListScreen';
import OfferDetailsScreen from './src/screens/OfferDetailsScreen';

export default function App() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSupermarket, setSelectedSupermarket] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedOffer, setSelectedOffer] = useState(null);

  const loadOffers = useCallback(async (simulateError = false) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchOffers({ simulateError });
      setOffers(data);
    } catch (err) {
      setError(err.message || 'Failed to load offers.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOffers(false);
  }, [loadOffers]);

  const { supermarkets, categories } = useMemo(
    () => extractFilterOptions(offers),
    [offers]
  );

  const filteredOffers = useMemo(
    () =>
      filterOffers(offers, {
        searchQuery,
        supermarket: selectedSupermarket,
        category: selectedCategory,
      }),
    [offers, searchQuery, selectedSupermarket, selectedCategory]
  );

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedSupermarket('All');
    setSelectedCategory('All');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />
      {selectedOffer ? (
        <OfferDetailsScreen
          offer={selectedOffer}
          onBack={() => setSelectedOffer(null)}
        />
      ) : (
        <OffersListScreen
          offers={filteredOffers}
          loading={loading}
          error={error}
          onRetry={() => loadOffers(false)}
          onSimulateError={() => loadOffers(true)}
          searchQuery={searchQuery}
          onChangeSearch={setSearchQuery}
          supermarkets={supermarkets}
          selectedSupermarket={selectedSupermarket}
          onSelectSupermarket={setSelectedSupermarket}
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onResetFilters={handleResetFilters}
          onSelectOffer={setSelectedOffer}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0F172A' },
});
