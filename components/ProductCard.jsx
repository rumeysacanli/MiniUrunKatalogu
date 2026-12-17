import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function ProductCard({ product, onPress }) {
  const inStock = product.stock > 0;

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>{product.price} ₺</Text>
      </View>

      <Text style={styles.category}>{product.category}</Text>

      <View
        style={[
          styles.badge,
          inStock ? styles.inStockBadge : styles.outOfStockBadge,
        ]}
      >
        <Text
          style={[
            styles.badgeText,
            inStock ? styles.inStockText : styles.outOfStockText,
          ]}
        >
          {inStock ? 'Stokta' : 'Stokta yok'}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
    marginRight: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#6D28D9',
  },
  category: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 10,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  inStockBadge: {
    backgroundColor: '#F0FDF4',
  },
  outOfStockBadge: {
    backgroundColor: '#FEF2F2',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  inStockText: {
    color: '#15803D',
  },
  outOfStockText: {
    color: '#B91C1C',
  },
});