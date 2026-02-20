import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useDispatch } from 'react-redux';
import { addItem } from '../../data/stores/cartSlice';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export const ProductDetailScreen = ({ route }: Props) => {
  const { product } = route.params;
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Imagen del producto */}
      <Image 
        source={{ uri: product.thumbnail }} 
        style={styles.image} 
        resizeMode="contain" 
      />

      <View style={styles.content}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
        <Text style={styles.description}>{product.description}</Text>

        {/* Selector de cantidad */}
        <View style={styles.quantityContainer}>
          <Text style={styles.label}>Cantidad:</Text>
          <View style={styles.counter}>
            <TouchableOpacity style={styles.counterBtn} onPress={() => setQuantity(Math.max(1, quantity - 1))}>
              <Text style={styles.btnText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.qtyText}>{quantity}</Text>
            <TouchableOpacity style={styles.counterBtn} onPress={() => setQuantity(quantity + 1)}>
              <Text style={styles.btnText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Botón Profesional */}
        <TouchableOpacity 
          style={styles.addButton} 
          onPress={() => dispatch(addItem({ ...product, quantity }))}
        >
          <Text style={styles.addButtonText}>Agregar al Carrito ({quantity})</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width: '100%', height: 300, backgroundColor: '#f2f2f2' },
  content: { padding: 20 },
  title: { fontSize: 26, fontWeight: '800', color: '#1a1a1a' },
  price: { fontSize: 22, fontWeight: '700', color: '#007AFF', marginVertical: 10 },
  description: { fontSize: 16, color: '#555', lineHeight: 24, marginBottom: 20 },
  quantityContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 30 },
  label: { fontSize: 16, fontWeight: '600' },
  counter: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f0f0f0', borderRadius: 12, padding: 5 },
  counterBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', borderRadius: 8 },
  btnText: { fontSize: 20, fontWeight: 'bold' },
  qtyText: { fontSize: 18, fontWeight: '700', marginHorizontal: 20 },
  addButton: { 
    backgroundColor: '#007AFF', 
    paddingVertical: 16, 
    borderRadius: 12, 
    alignItems: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5, // Sombra para Android
  },
  addButtonText: { color: '#fff', fontSize: 18, fontWeight: '700' }
});
