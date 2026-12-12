import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import SupermarketBadge from './SupermarketBadge';
import { formatCurrency } from '../utils/filterOffers';

export default function OfferCard({ offer, onPress, cardWidth }) {
  const [imgError, setImgError] = useState(false);

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => onPress(offer)}
      style={[styles.card, cardWidth ? { width: cardWidth } : null]}
    >
      <View style={styles.imageBox}>
        {!imgError ? (
          <Image
            source={{ uri: offer.imageUrl }}
            style={styles.image}
            resizeMode="cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <View style={styles.fallbackBox}>
            <Text style={styles.fallbackText}>{offer.category}</Text>
          </View>
        )}
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>-{offer.discountPercentage}%</Text>
        </View>
      </View>

      <View style={styles.content}>
        <SupermarketBadge name={offer.supermarket} />
        <Text style={styles.title} numberOfLines={2}>{offer.productName}</Text>

        <View style={styles.priceRow}>
          <Text style={styles.discountedPrice}>{formatCurrency(offer.discountedPrice)}</Text>
          <Text style={styles.originalPrice}>{formatCurrency(offer.originalPrice)}</Text>
        </View>

        <Text style={styles.validity}>Valid until {offer.validUntil}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
    shadowColor: '#0F172A',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  imageBox: { position: 'relative', width: '100%', height: 150, backgroundColor: '#F8FAFC' },
  image: { width: '100%', height: '100%' },
  fallbackBox: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#E2E8F0' },
  fallbackText: { fontSize: 13, fontWeight: '600', color: '#475569' },
  discountBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#DC2626',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  discountText: { color: '#FFFFFF', fontWeight: '800', fontSize: 12 },
  content: { padding: 12, gap: 6 },
  title: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8, marginTop: 2 },
  discountedPrice: { fontSize: 18, fontWeight: '800', color: '#059669' },
  originalPrice: { fontSize: 14, color: '#94A3B8', textDecorationLine: 'line-through' },
  validity: { fontSize: 12, color: '#64748B', marginTop: 2 },
});
