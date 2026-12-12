export function filterOffers(offers, { searchQuery = '', supermarket = 'All', category = 'All' }) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return offers.filter((offer) => {
    const matchesQuery =
      !normalizedQuery ||
      offer.productName.toLowerCase().includes(normalizedQuery) ||
      offer.description.toLowerCase().includes(normalizedQuery);

    const matchesSupermarket =
      supermarket === 'All' || offer.supermarket === supermarket;

    const matchesCategory =
      category === 'All' || offer.category === category;

    return matchesQuery && matchesSupermarket && matchesCategory;
  });
}

export function extractFilterOptions(offers) {
  const supermarkets = ['All', ...new Set(offers.map((item) => item.supermarket))];
  const categories = ['All', ...new Set(offers.map((item) => item.category))];
  return { supermarkets, categories };
}

export function formatCurrency(amount) {
  return `$${Number(amount).toFixed(2)}`;
}
