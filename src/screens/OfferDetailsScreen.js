import React, { useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import SupermarketBadge from '../components/SupermarketBadge';
import { formatCurrency } from '../utils/filterOffers';

export default function OfferDetailsScreen({ offer, onBack }) {
  const [imgError, setImgError] = useState(false);
  const savings = Math.max(0, offer.originalPrice - offer.discountedPrice);

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backText}>← Back to Offers</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroBox}>
          {!imgError ? (
            <Image
              source={{ uri: offer.imageUrl }}
              style={styles.heroImage}
              resizeMode="cover"
              onError={() => setImgError(true)}
            />
          ) : (
            <View style={styles.fallbackHero}>
              <Text style={styles.fallbackText}>{offer.category}</Text>
            </View>
          )}
          <View style={styles.discountPill}>
            <Text style={styles.discountPillText}>SAVE {offer.discountPercentage}%</Text>
          </View>
        </View>

        <View style={styles.body}>
          <View style={styles.metaRow}>
            <SupermarketBadge name={offer.supermarket} />
            <View style={styles.categoryTag}>
              <Text style={styles.categoryTagText}>{offer.category}</Text>
            </View>
          </View>

          <Text style={styles.productName}>{offer.productName}</Text>
          <Text style={styles.description}>{offer.description}</Text>

          <View style={styles.pricingCard}>
            <View>
              <Text style={styles.priceLabel}>Offer Price</Text>
              <View style={styles.priceValueRow}>
                <Text style={styles.discounted}>{formatCurrency(offer.discountedPrice)}</Text>
                <Text style={styles.original}>{formatCurrency(offer.originalPrice)}</Text>
              </View>
            </View>
            <View style={styles.savingsBox}>
              <Text style={styles.savingsLabel}>You Save</Text>
              <Text style={styles.savingsAmount}>{formatCurrency(savings)}</Text>
            </View>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoHeading}>Offer Validity & Details</Text>
            <View style={styles.infoRow}>
              <Text style={styles.infoKey}>Supermarket</Text>
              <Text style={styles.infoVal}>{offer.supermarket}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoKey}>Valid From</Text>
              <Text style={styles.infoVal}>{offer.validFrom}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoKey}>Valid Until</Text>
              <Text style={styles.infoVal}>{offer.validUntil}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoKey}>Offer ID</Text>
              <Text style={styles.infoVal}>#{offer.id}</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  topBar: { backgroundColor: '#0F172A', paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: { alignSelf: 'flex-start', paddingVertical: 4 },
  backText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  scrollContent: { paddingBottom: 32 },
  heroBox: { position: 'relative', width: '100%', height: 260, backgroundColor: '#E2E8F0' },
  heroImage: { width: '100%', height: '100%' },
  fallbackHero: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  fallbackText: { fontSize: 18, fontWeight: '700', color: '#475569' },
  discountPill: {
    position: 'absolute',
    bottom: 14,
    right: 14,
    backgroundColor: '#DC2626',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  discountPillText: { color: '#FFFFFF', fontWeight: '800', fontSize: 13 },
  body: { padding: 18 },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  categoryTag: { backgroundColor: '#E0F2FE', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  categoryTagText: { color: '#0369A1', fontSize: 12, fontWeight: '700' },
  productName: { fontSize: 24, fontWeight: '800', color: '#0F172A', marginBottom: 8 },
  description: { fontSize: 15, color: '#475569', lineHeight: 22, marginBottom: 18 },
  pricingCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
  },
  priceLabel: { fontSize: 12, color: '#64748B', fontWeight: '600', marginBottom: 4 },
  priceValueRow: { flexDirection: 'row', alignItems: 'baseline', gap: 10 },
  discounted: { fontSize: 26, fontWeight: '800', color: '#059669' },
  original: { fontSize: 16, color: '#94A3B8', textDecorationLine: 'line-through' },
  savingsBox: { backgroundColor: '#ECFDF5', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, alignItems: 'flex-end' },
  savingsLabel: { fontSize: 11, color: '#047857', fontWeight: '600' },
  savingsAmount: { fontSize: 16, color: '#059669', fontWeight: '800' },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 12,
  },
  infoHeading: { fontSize: 16, fontWeight: '700', color: '#0F172A', marginBottom: 2 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#F1F5F9', paddingBottom: 8 },
  infoKey: { fontSize: 14, color: '#64748B' },
  infoVal: { fontSize: 14, fontWeight: '600', color: '#0F172A' },
});
