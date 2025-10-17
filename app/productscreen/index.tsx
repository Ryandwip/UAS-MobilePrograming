import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../Type';

export default function ProductScreen() {
  const route = useRoute<RouteProp<RootStackParamList, 'Product'>>();
  const data = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{data.name}</Text>

        <View style={styles.infoBox}>
          <Text style={styles.label}>Brand</Text>
          <Text style={styles.value}>{data.brand}</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>Price</Text>
          <Text style={styles.price}>Rp {data.price}</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>Stock</Text>
          <Text style={styles.value}>{data.stock} Pcs</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>Created At</Text>
          <Text style={styles.value}>{data.createdAt}</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>Description</Text>
          <Text style={[styles.value, styles.desc]}>{data.description}</Text>
        </View>
      </View>
    </View>
  );
}

// ...existing code...
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF6FB', // lembut, menjaga nuansa pink tanpa kuat
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    width: '92%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#5E35B1', // ungu gelap elegan
    textAlign: 'center',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  infoBox: {
    marginBottom: 15,
  },
  
  label: {
    fontSize: 13,
    color: '#757575', // abu netral untuk label
    fontWeight: '600',
  },
  value: {
    fontSize: 15,
    color: '#212121', // teks utama
    fontWeight: '600',
  },
  price: {
    fontSize: 18,
    color: '#D81B60', // aksen kuat untuk harga
    fontWeight: '800',
  },
  stockPill: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: '#E8F5E9', // latar hijau muda untuk stok ok
  },
  stockText: {
    color: '#2E7D32', // hijau teks
    fontWeight: '700',
    fontSize: 13,
  },
  divider: {
    height: 1,
    backgroundColor: '#F0E6F7',
    marginVertical: 10,
  },
  desc: {
    textAlign: 'justify',
    marginTop: 6,
    lineHeight: 20,
    color: '#424242',
    fontSize: 14,
  },
});
// ...existing code...