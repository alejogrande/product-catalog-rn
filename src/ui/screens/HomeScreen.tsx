import React from 'react';
import {
  FlatList, TouchableOpacity, ActivityIndicator, Text, View, StyleSheet, Dimensions
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useDispatch } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
// import { showNativeToast } from '../../core/native/ToastModule';

import { ProductCard } from '../components/ProductCard';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useProducts } from '../hooks/useProducts';
import { addItem } from '../../data/stores/cartSlice';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = width / 2 - 20;

type NavProps = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export const HomeScreen = () => {
  const { products, loading, error } = useProducts();
  const navigation = useNavigation<NavProps>();
  const dispatch = useDispatch();

  if (loading) return <View style={styles.centered}><ActivityIndicator size="large" color="#007AFF" /></View>;

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id.toString()}
      numColumns={2}
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <View style={styles.cardWrapper}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Detail', { product: item })}
          >
            <ProductCard product={item} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cartButton}
            onPress={() => {
             
              dispatch(addItem({ ...item, quantity: 1 }));

           
              // showNativeToast("El bridge funciona");
            }}
            activeOpacity={0.9}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="cart-outline" size={20} color="#685ec0" />
              <Ionicons name="add" size={12} color="#6362bd" style={{ marginLeft: -2, marginTop: -5 }} />
            </View>
          </TouchableOpacity>
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  list: { padding: 10 },
  row: { justifyContent: 'space-between', marginBottom: 10 },
  cardWrapper: {
    width: COLUMN_WIDTH,
    position: 'relative',
  },
  cartButton: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: '#ffffff',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
  },
});