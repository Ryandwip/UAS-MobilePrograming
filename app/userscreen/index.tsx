import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../Type';

export default function UserScreen() {
  const route = useRoute<RouteProp<RootStackParamList, 'User'>>();
  const data = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>User Information</Text>

        <View style={styles.infoBox}>
          <Text style={styles.label}>Name</Text>
          <Text style={styles.value}>{data.name}</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>Age</Text>
          <Text style={styles.value}>{data.age}</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{data.email}</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>Address</Text>
          <Text style={[styles.value, styles.desc]}>{data.address}</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>Created At</Text>
          <Text style={styles.value}>{data.createdAt}</Text>
        </View>
      </View>
    </View>
  );
}

// ...existing code...
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBF7FF', // latar lavender lembut
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 22,
    width: '94%',
    borderWidth: 1,
    borderColor: '#F3EFFE',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 18,
    elevation: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#4A148C', // ungu lebih kaya
    textAlign: 'center',
    marginBottom: 14,
  },
  infoBox: {
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    color: '#8A8A8A', // abu yang lembut untuk label
    fontWeight: '600',
    marginBottom: 6,
  },
  value: {
    fontSize: 16,
    color: '#212121', // teks utama kuat
    fontWeight: '600',
  },
  price: {
    fontSize: 20,
    color: '#E91E63', // aksen harga menarik
    fontWeight: '800',
    marginTop: 4,
  },
  stockPill: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: '#E8F5E9', // hijau muda untuk stok
    marginTop: 6,
  },
  stockText: {
    color: '#2E7D32',
    fontWeight: '700',
    fontSize: 13,
  },
  createdAt: {
    fontSize: 12,
    color: '#9E9E9E',
    marginTop: 6,
    fontStyle: 'italic',
  },
  divider: {
    height: 1,
    backgroundColor: '#F3EFFE',
    marginVertical: 14,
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