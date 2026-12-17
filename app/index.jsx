import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function ProductListScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => router.push(`/urun/${item.id}`)}
          />
        )}
        ListFooterComponent={
          <Pressable
            style={styles.testButton}
            onPress={() => router.push('/urun/p999')}
          >
            <Text style={styles.testButtonText}>
              Hatalı Ürün ID Testi (/urun/p999)
            </Text>
          </Pressable>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  listContent: {
    padding: 16,
  },
  testButton: {
    marginTop: 8,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  testButtonText: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
});