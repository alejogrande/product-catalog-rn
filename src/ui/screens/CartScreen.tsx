import React, { useMemo } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { RootState } from '../../data/stores/store';
import { addItem, removeItem, decrementItem } from '../../data/stores/cartSlice';

export const CartScreen = () => {
    const cartItems = useSelector((state: RootState) => state.cart.items);
    const dispatch = useDispatch();

    const total = useMemo(() => {
        return cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    }, [cartItems]);

    if (cartItems.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Ionicons name="cart-outline" size={64} color="#ccc" />
                <Text style={{ marginTop: 10, color: '#666' }}>Tu carrito está vacío</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={cartItems}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.itemContainer}>
                        <Image source={{ uri: item.thumbnail }} style={styles.image} />

                        <View style={styles.info}>
                            <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
                            <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                        </View>

                        {/* Control de cantidad */}
                        <View style={styles.controls}>
                            <TouchableOpacity onPress={() => dispatch(decrementItem(item.id))}>
                                <Ionicons name="remove-circle-outline" size={24} color="#FF3B30" />
                            </TouchableOpacity>

                            <Text style={styles.quantity}>{item.quantity}</Text>

                            <TouchableOpacity onPress={() => dispatch(addItem({ ...item, quantity: 1 }))}>
                                <Ionicons name="add-circle-outline" size={24} color="#007AFF" />
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            />

            <View style={styles.footer}>
                <Text style={styles.totalLabel}>Total a pagar:</Text>
                <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee'
    },
    image: { width: 60, height: 60, borderRadius: 8 },
    info: { flex: 1, marginLeft: 15 },
    title: { fontSize: 16, fontWeight: '600' },
    price: { color: '#888', marginTop: 4 },
    controls: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    quantity: { fontSize: 16, fontWeight: 'bold', width: 30, textAlign: 'center' },
    footer: { padding: 20, borderTopWidth: 1, borderColor: '#eee', alignItems: 'center' },
    totalLabel: { fontSize: 14, color: '#666' },
    totalValue: { fontSize: 24, fontWeight: 'bold', color: '#007AFF' }
});