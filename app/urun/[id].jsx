import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { products } from '../../data/products';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const product = products.find((item) => item.id === id);

  if (!product) {
    return (
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.errorTitle}>Ürün bulunamadı</Text>
          <Text style={styles.errorText}>
            "{id}" kodlu bir ürün katalogda mevcut değil.
          </Text>
          <Pressable style={styles.button} onPress={() => router.back()}>
            <Text style={styles.buttonText}>Kataloğa Dön</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  const inStock = product.stock > 0;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>{product.price} ₺</Text>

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
            {inStock ? `Stokta (${product.stock} adet)` : 'Stokta yok'}
          </Text>
        </View>

        <Text style={styles.label}>Açıklama</Text>
        <Text style={styles.description}>{product.description}</Text>

        <Pressable style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Listeye Dön</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  category: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 4,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  price: {
    fontSize: 20,
    fontWeight: '700',
    color: '#6D28D9',
    marginBottom: 12,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    marginBottom: 18,
  },
  inStockBadge: {
    backgroundColor: '#F0FDF4',
  },
  outOfStockBadge: {
    backgroundColor: '#FEF2F2',
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  inStockText: {
    color: '#15803D',
  },
  outOfStockText: {
    color: '#B91C1C',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  description: {
    fontSize: 15,
    color: '#4B5563',
    lineHeight: 22,
    marginBottom: 24,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#B91C1C',
    marginBottom: 8,
  },
  errorText: {
    fontSize: 15,
    color: '#4B5563',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#6D28D9',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
